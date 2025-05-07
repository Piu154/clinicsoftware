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
import { DatePicker, Select } from "antd";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { toast } from "react-toastify";
import useOrientationLock from "./ScreenOrientation";
import * as XLSX from "xlsx";
import DataSyncDateRange from "./dataSyncDateRange";
import { OverlayTrigger, Popover } from "react-bootstrap";
import DateSyncRange from "./dataSyncDateRange";

const DataSync = () => {
  // useOrientationLock("landscape");
  const [showPrompt, setShowPrompt] = useState(true);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 768);
  const [calendarOpen, setCalendarOpen] = useState(false);

  const tableRef = useRef(null);
  const logTableRef = useRef(null);
  const dispatch = useDispatch();
  const [groupBy, setGroupBy] = useState("Practice");
  const [time, setTime] = useState("");
  const [showDateRange, setShowDateRange] = useState(false);
  const changeGroupByName = (type) => {
    setGroupBy(type);
  };
  const { clinicId, startDate, endDate } = useContext(Context);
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
  const buttonRef = useRef(null);
  const datePickerRef = useRef(null);
  const [showCalendar, setShowCalendar] = useState(false);

  const [selectAll, setSelectAll] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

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
  const handleDownloadLogs = () => {
    setCalendarOpen(true); // Open the calendar
  };

  // Handle the date selection from the calendar
  const handleDateChange = (date) => {
    setSelectedDate(date);
    setCalendarOpen(false); // Close the calendar after selecting a date
  };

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

      return parts[1]?.trim() || fullName; // return text after '-' or fullName
    }
    return fullName;
  };

  // useEffect(() => {
  //   dispatch(fetchLogsFile());
  // }, []);
  const handleDownloadClick = () => {
    setShowCalendar(true);

    // Slight delay to ensure DatePicker is mounted and open prop is set
    setTimeout(() => {
      const input = datePickerRef.current?.input;
      if (input) {
        input.focus(); // Triggers the calendar popup
      }
    }, 0);
  };
  const handleDownloadLogsByDate = async (selectedDate) => {
    // console.log("second---------->");
    if (!selectedDate) {
      toast.error("Please select a valid date"),
        {
          position: "top-right",
        };
    }

    const dateStr = moment(selectedDate).format("YYYY-MM-DD");

    setIsLoading(true);

    try {
      const response = await dispatch(fetchLogsFile(dateStr));

      if (response?.payload) {
        const blob = new Blob([response.payload], {
          type: "application/octet-stream",
        });

        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `log${moment(selectedDate).format("YYYYMMDD")}.txt`;
        link.click();
        URL.revokeObjectURL(link.href);

        toast.success("Log downloaded for selected date", {
          position: "top-right",
        });
      } else {
        toast.error("No log found for selected date");
      }
    } catch (err) {
      console.error(err);
      toast.error("Error downloading log");
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    if (selectedDate) {
      // console.log("first----------");
      handleDownloadLogsByDate(selectedDate);
    }
  }, [selectedDate]);

  return (
    <Container fluid className="mt-2 custom-mobile-margin container-fluid">
      <Card className="mt-3 p-3 rounded_md shadow-md dataSync_card">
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
                    style={{ width: "320px", marginLeft: "10px" }}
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

                  <div style={{ position: "relative" }}>
                    <Button onClick={handleDownloadClick} disabled={isLoading}>
                      {isLoading ? "Downloading..." : "Download Logs"}
                    </Button>

                    <div style={{ position: "absolute", top: 40, left: 0 }}>
                      <DatePicker
                        ref={datePickerRef}
                        open={showCalendar}
                        defaultValue={moment()}
                        style={{
                          width: 0,
                          height: 0,
                          opacity: 0,
                          position: "absolute",
                        }}
                        onOpenChange={(open) => {
                          setShowCalendar(open);
                          if (!open) {
                            setTimeout(() => datePickerRef.current?.blur(), 0);
                          }
                        }}
                        onChange={(date) => {
                          // (
                          //   "Selected date:",
                          //   date?.format("YYYY-MM-DD")
                          // );console.log
                          setSelectedDate(date);
                        }}
                        disabledDate={(current) =>
                          current && current.isAfter(moment(), "day")
                        }
                      />
                    </div>
                  </div>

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
                                  className="text-center custom-td"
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
          </Col>
        </Row>
      </Card>
    </Container>
  );
};

export default DataSync;
