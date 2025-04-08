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
} from "../../../redux/dataSyncSlice/DataSyncSlice";
import Skeleton from "react-loading-skeleton";
import moment from "moment";
import { Select } from "antd";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { toast } from "react-toastify";

const DataSync = () => {
  const tableRef = useRef(null);
  const dispatch = useDispatch();
  const [groupBy, setGroupBy] = useState("Practice");
  const [time, setTime] = useState("");
  const changeGroupByName = (type) => {
    setGroupBy(type);
  };
  const { clinicId } = useContext(Context);
  const { clinics } = useSelector((state) => state.clinics);
  const { dataSyncPopUpData, isLoadingDataSyncPopUp, dataSyncPopUpStatus } =
    useSelector((state) => state.dataSyncSlices);
  const [selectedClinic, setSelectedClinic] = useState(clinicId);
  const [isChecking, setIsChecking] = useState(false);
  // console.log("dataSyncPopUpData", dataSyncPopUpData);
  // console.log("selectedClinic", selectedClinic);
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
    // dispatch(fetchDataSyncPopup());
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

      // ✅ Immediately reset button as data has arrived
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
      // toast.error("Failed to fetch status.");
      setIsChecking(false); // fallback
    }
  };

  const [rowData, setRowData] = useState([]);
  const { dataSyncData, isLoadingDataSync } = useSelector(
    (state) => state.dataSyncSlices
  );
  // console.log("dataSyncData",dataSyncData);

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

  // console.log("apiHeaders", apiHeaders);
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
            style={{
              padding: "7px",
              minWidth: "200px",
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

  return (
    <Container fluid className="mt-2 container-fluid">
      <Card className="mt-3 p-3 rounded_md shadow-md enterprise_card">
        <Row>
          <Col>
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-flex">
                <h6 className="text-secondary">Data Sync</h6>
              </div>
              <div className="d-flex align-items-center gap-3">
                {/* Clinic Selection Dropdown */}
                <div>
                  <Form.Group>
                    <Form.Label style={{ marginRight: "9px" }}>
                      Select Clinic
                    </Form.Label>
                    <Select
                      value={selectedClinic}
                      style={{ width: "320px" }}
                      onChange={handleChange}
                      options={options}
                      dropdownClassName="custom-dropdown"
                      dropdownStyle={{ width: "210px" }}
                      popupMatchSelectWidth={false}
                    />
                  </Form.Group>
                </div>
                <Button
                  style={{ width: "auto" }}
                  className="ne_btn ne_btn_primary"
                  onClick={handleStatusCheck}
                  disabled={isChecking}
                >
                  {isChecking ? "Checking..." : "Check e-Connector"}
                </Button>

                {/* Fixed space for Export Button */}
              </div>
              <div className="d-flex align-items-center gap-3">
                {true > 0 ? (
                  <DownloadTableExcel
                    filename="DataSync"
                    sheet="ReportSheet"
                    currentTableRef={tableRef.current}
                  >
                    <Button>
                      Export
                      <FaFileDownload className="mx-1" />
                    </Button>
                  </DownloadTableExcel>
                ) : null}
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
                            fontWeight: "bold",
                            fontSize: "13px",
                            padding: "10px",
                            textAlign: "left",
                            border: "1px solid #ccc",
                            verticalAlign: "middle",
                            whiteSpace: "nowrap",
                            background: "white",
                            position: "sticky",
                            left: "-4px",
                            zIndex: 2,
                          }}
                        >
                          {clinic.clinicName}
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
                              className="text-center"
                              style={{
                                fontSize: "14px",
                                padding: "10px",
                                width: "150px",
                                textAlign: "center",
                                border: "1px solid #ccc",
                                verticalAlign: "middle",
                                whiteSpace: "nowrap",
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
