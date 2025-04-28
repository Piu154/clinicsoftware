import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { FaFileDownload } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDataSync,
  fetchDataSyncPopup,
  fetchLogsFile,
} from "../../../redux/dataSyncSlice/DataSyncSlice";
import Skeleton from "react-loading-skeleton";
import moment from "moment";
import { Select } from "antd";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { toast } from "react-toastify";
import useOrientationLock from "./ScreenOrientation";
import * as XLSX from "xlsx";

const DataSync = () => {
  useOrientationLock("landscape");
  const [showPrompt, setShowPrompt] = useState(true);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 768);

  const tableRef = useRef(null);
  const logTableRef = useRef(null);
  const dispatch = useDispatch();
  const [groupBy, setGroupBy] = useState("Practice");
  const [time, setTime] = useState("");
  const changeGroupByName = (type) => {
    setGroupBy(type);
  };
  const { clinicId } = useContext(Context);
  const { clinics } = useSelector((state) => state.clinics);
  const {
    dataSyncPopUpData,
    isLoadingDataSyncPopUp,
    dataSyncPopUpStatus,
    logsData,
  } = useSelector((state) => state.dataSyncSlices);
  const [selectedClinic, setSelectedClinic] = useState(clinicId);
  const [isChecking, setIsChecking] = useState(false);
  const handleUserTap = () => setShowPrompt(false);
  const [isLoading, setIsLoading] = useState(false);
  // console.log("logsData", logsData);
  const options = [
    {
      value: 0,
      label: "All Clinics",
    },
    ...(clinics?.map((el) => ({
      value: el.id,
      label: el.clinicName,
    })) || []),
  ];
  const handleChange = (value) => {
    setSelectedClinic(value);
  };

  useEffect(() => {
    dispatch(fetchDataSync());
  }, []);
  const handleStatusCheck = async () => {
    setIsChecking(true); // show "Checking..." right away

    try {
      const result = await dispatch(
        fetchDataSyncPopup(selectedClinic)
      ).unwrap();
      const data = result?.data;

      if (!data || data.length === 0) {
        toast.info("No status data found");
        setIsChecking(false);
        return;
      }

      const clinicsToCheck =
        selectedClinic === 0
          ? data
          : data.filter((clinic) => clinic.id === selectedClinic);

      setIsChecking(false);

      const formatStatus = (status) =>
        status?.replace("Api Working", "e-Connector Working");

      const showToast = (clinic, index = 0) => {
        const formattedStatus = formatStatus(clinic.status);

        setTimeout(() => {
          if (clinic.isSucess) {
            toast.success(formattedStatus, {
              position: "top-right",
              autoClose: 3000,
            });
          } else {
            toast.error(formattedStatus, {
              position: "top-right",
              autoClose: 3000,
            });
          }
        }, index * 1000);
      };

      if (selectedClinic === 0) {
        clinicsToCheck.forEach((clinic, index) => showToast(clinic, index));
      } else {
        showToast(clinicsToCheck[0], 0);
      }
    } catch (error) {
      console.error("Error fetching popup status", error);

      setIsChecking(false); // fallback
    }
  };

  const [rowData, setRowData] = useState([]);
  const { dataSyncData, isLoadingDataSync } = useSelector(
    (state) => state.dataSyncSlices
  );

  useEffect(() => {
    const handleResize = () => setIsMobileView(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  useEffect(() => {
    if (dataSyncData && dataSyncData.length > 0) {
      setRowData(dataSyncData);
    } else {
      setRowData([]);
    }
  }, [dataSyncData]);

  const getApiHeaders = () => {
    const apiNames = new Set();
    rowData?.forEach((clinic) => {
      clinic.apiUpdates?.forEach((api) => {
        apiNames.add(api.apiName);
      });
    });
    return Array.from(apiNames);
  };

  const apiHeaders = getApiHeaders();

  const renderTableHeader = () => {
    return (
      <thead>
        <tr>
          <th
            colSpan={apiHeaders.length + 1}
            style={{
              backgroundColor: " #66a6ff ",
              padding: "10px",
              textAlign: "center",
              fontSize: "16px",
            }}
          >
            Last Data Updated Time
          </th>
        </tr>

        <tr style={{ backgroundColor: "#d3d3d3" }}>
          {/* Sticky Clinic Name Header */}
          <th
            className="clinic-name-header"
            style={{
              padding: window.innerWidth < 768 ? "5px" : "7px",

              fontSize: window.innerWidth < 768 ? "10px" : "14px",
              textAlign: "center",
              fontWeight: "bold",
              border: "1px solid #ccc",
              position: "sticky",
              left: "-4px",
              zIndex: 3,
            }}
          >
            Clinic Name
          </th>

          {/* Other Headers */}
          {apiHeaders.map((apiName, index) => {
            const formattedName =
              apiName === "Get SecurityLogs"
                ? "Get Security Logs"
                : apiName === "UpsertProcedureLogs"
                ? "Upsert Procedure Logs"
                : apiName === "OPD TreatPlans"
                ? "OPD Treat Plans"
                : apiName;

            return (
              <th
                key={index}
                style={{
                  padding: "5px",
                  minWidth: "120px",
                  textAlign: "center",
                  fontWeight: "bold",
                  border: "1px solid #ccc",
                }}
              >
                {formattedName}
              </th>
            );
          })}
        </tr>
      </thead>
    );
  };
  const getClinicDisplayName = (fullName) => {
    if (window.innerWidth <= 600) {
      const parts = fullName.split(/[-–]/);
      console.log(parts[1]?.trim());
      return parts[1]?.trim() || fullName; // return text after '-' or fullName
    }
    return fullName;
  };

  useEffect(() => {
    dispatch(fetchLogsFile());
  }, []);
  const onBtnExport = useCallback(async () => {
    if (!logsData || typeof logsData !== "string") return;

    try {
      setIsLoading(true); // 🔥 Show Loading start

      const lines = logsData
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0);

      const transformData = lines.map((line) => {
        const parts = line.split(" : ");
        const rawDate = parts[0] || "";
        const logMessage = parts.slice(1).join(" : ") || "";

        const parsedDate = moment(rawDate, "YY/MM/DD HH:mm");
        const formattedDate = parsedDate.isValid()
          ? parsedDate.format("MM-DD-YYYY h:mm:ss A")
          : rawDate;

        return {
          Date: formattedDate,
          Log: logMessage,
        };
      });

      const worksheet = XLSX.utils.json_to_sheet(transformData);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Logs");

      worksheet["!cols"] = [{ wch: 30 }, { wch: 100 }];

      // Simulate small delay (optional)
      await new Promise((resolve) => setTimeout(resolve, 500));

      XLSX.writeFile(workbook, "LogFiles.xlsx");
    } finally {
      setIsLoading(false); // 🔥 Hide Loading end
    }
  }, [logsData]);

  // const handleLog = async () => {
  //   setIsLoading(true);
  //   try {
  //     const result = await dispatch(fetchLogsFile()).unwrap();

  //     if (!result || result.trim().length === 0) {
  //       toast.info("No logs found");
  //       setIsLoading(false);
  //       return;
  //     }

  //     // Create a Blob from the log data
  //     const blob = new Blob([result], { type: "text/plain" });
  //     const url = window.URL.createObjectURL(blob);

  //     // Create a link and trigger download
  //     const link = document.createElement("a");
  //     link.href = url;
  //     link.download = "logs.txt";
  //     document.body.appendChild(link);
  //     link.click();

  //     // Clean up
  //     document.body.removeChild(link);
  //     window.URL.revokeObjectURL(url);

  //     setIsLoading(false);
  //   } catch (error) {
  //     console.error("Error fetching logs", error);
  //     setIsLoading(false);
  //   }
  // };

  return (
    <Container fluid className="mt-2 custom-mobile-margin container-fluid">
      <Card className="mt-3  p-3 rounded_md shadow-md enterprise_card">
        <Row>
          <Col>
            <div className="d-flex flex-column flex-md-row gap-2 gap-md-0 align-items-start align-items-md-center justify-content-md-between w-100">
              <h6 className="text-secondary mb-2 mb-md-0">Data Sync</h6>

              <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center gap-2 yyyyyyy">
                <Form.Group className="mb-2 mb-sm-0 xxxxxx">
                  <Form.Label>Select Clinic</Form.Label>
                  <Select
                    className="select_view"
                    value={selectedClinic}
                    style={{
                      width: "320px",
                      marginLeft: "10px",
                    }}
                    onChange={handleChange}
                    options={options}
                    dropdownClassName="custom-dropdown"
                    dropdownStyle={{ width: "210px" }}
                    popupMatchSelectWidth={false}
                  />
                </Form.Group>

                <div className="d-flex flex-sm-row gap-2 zzzzzzzzz">
                  <Button
                    className="ne_btn ne_btn_primary responsive-check-btn"
                    onClick={handleStatusCheck}
                    disabled={isChecking}
                  >
                    {isChecking ? "Checking..." : "Check e-Connector"}
                  </Button>

                  <Button
                    className="ne_btn ne_btn_primary responsive-check-btn"
                    onClick={onBtnExport}
                    disabled={isLoading}
                  >
                    {isLoading ? "Downloading..." : "Download Logs"}
                  </Button>

                  <DownloadTableExcel
                    filename="DataSync"
                    sheet="ReportSheet"
                    currentTableRef={tableRef.current}
                  >
                    <Button className="export-btn">
                      Export <FaFileDownload className="mx-1" />
                    </Button>
                  </DownloadTableExcel>
                </div>
              </div>
            </div>
          </Col>
        </Row>

        {isLoadingDataSync ? (
          <Skeleton
            count={12}
            style={{ height: "3rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        ) : (
          <div style={{ overflowX: "auto", width: "100%" }}>
            {groupBy === "Practice" ? (
              <table
                className="table table-bordered mt-3"
                ref={tableRef}
                style={{ minWidth: "1000px", whiteSpace: "nowrap" }}
              >
                {renderTableHeader()}
                <tbody>
                  {rowData.length === 0 ? (
                    <tr>
                      <td className="text-center">No data present here</td>
                    </tr>
                  ) : (
                    rowData?.map((clinic, index) => (
                      <tr key={index} style={{ height: "40px" }}>
                        {/* Sticky First Column */}
                        <td
                          className="clinic-name"
                          style={{
                            whiteSpace: "nowrap",
                            background: "white",
                            position: "sticky",
                            left: "-4px",
                            zIndex: 2,
                          }}
                        >
                          {getClinicDisplayName(clinic?.clinicName)}
                        </td>

                        {/* Scrollable Date Columns */}
                        {apiHeaders.map((apiName, apiIndex) => {
                          const apiData = clinic.apiUpdates?.find(
                            (api) => api.apiName === apiName
                          );
                          const isOutdated =
                            apiData &&
                            moment(apiData?.lastUpdateTime).isBefore(
                              moment().subtract(24, "hours")
                            );
                          return (
                            <td
                              key={apiIndex}
                              className={`text-center custom-td`}
                              style={{
                                backgroundColor: isOutdated
                                  ? "rgba(255, 0, 0, 0.2)"
                                  : "transparent",
                                color: isOutdated ? "red" : "black",
                                fontWeight: isOutdated ? "bold" : "normal",
                              }}
                            >
                              {apiData
                                ? moment(apiData.lastUpdateTime).format(
                                    "MM-DD-YYYY h:mm A"
                                  )
                                : "N/A"}
                            </td>
                          );
                        })}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            ) : null}
          </div>
        )}
      </Card>
    </Container>
  );
};

export default DataSync;
