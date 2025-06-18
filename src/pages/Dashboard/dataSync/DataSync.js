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
  fetchDataSyncCronJob,
  fetchDataSyncPopup,
  fetchLogsFile,
} from "../../../redux/dataSyncSlice/DataSyncSlice";
import Skeleton from "react-loading-skeleton";
import moment from "moment";
import { DatePicker, Select } from "antd";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { toast } from "react-toastify";

import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import dayjs from "dayjs";
import weekday from "dayjs/plugin/weekday";
import localeData from "dayjs/plugin/localeData";
// extend it
// dayjs.extend(weekday);

const DataSync = () => {
  // dayjs.extend(utc);
  // dayjs.extend(timezone);
  // dayjs.extend(localeData);
  // const timezoneStr = "America/Menominee";
  // useOrientationLock("landscape");
  const [showPrompt, setShowPrompt] = useState(true);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 768);
  const [calendarOpen, setCalendarOpen] = useState(false);

  const tableRef = useRef(null);
  const logTableRef = useRef(null);
  const dispatch = useDispatch();
  const [groupBy, setGroupBy] = useState("DataSync");

  const { clinicId, startDate, endDate, inputFields } = useContext(Context);
  const { clinics } = useSelector((state) => state.clinics);
  const { dataSyncCronJobData } = useSelector((state) => state.dataSyncSlices);
  const [selectedClinic, setSelectedClinic] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const handleUserTap = () => setShowPrompt(false);
  const [isLoading, setIsLoading] = useState(false);
  const buttonRef = useRef(null);

  const [selectAll, setSelectAll] = useState(false);

  const [selectedDate, setSelectedDate] = useState(null);
  const datePickerRef = useRef(null);
  const [showCalendar, setShowCalendar] = useState(false);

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
    // console.log("value", value);
    setSelectedClinic(value);
  };

  useEffect(() => {
    dispatch(fetchDataSync());
  }, []);
  const handleStatusCheck = async () => {
    setIsChecking(true);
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
  const [dataSyncTableRowData, setDataSyncTableRowData] = useState([]);
  const { dataSyncData, isLoadingDataSync } = useSelector(
    (state) => state.dataSyncSlices
  );
  // console.log("dataSyncTableRowData", dataSyncTableRowData);
  useEffect(() => {
    dispatch(fetchDataSyncCronJob());
  }, []);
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

  useEffect(() => {
    if (dataSyncCronJobData?.data && dataSyncCronJobData.data.length > 0) {
      // console.log("-----------");
      setDataSyncTableRowData(dataSyncCronJobData?.data);
    } else {
      setDataSyncTableRowData([]);
    }
  }, [dataSyncCronJobData]);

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

              fontSize: window.innerWidth < 768 ? "10px" : "11px",
              textAlign: "center",
              fontWeight: "bold",
              border: "1px solid #ccc",
              position: "sticky",
              left: "-4px",
              zIndex: 3,
              width: "px",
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
                  fontSize: "11px",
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

      return parts[1]?.trim() || fullName;
    }
    return fullName;
  };

  const handleDownloadLogsByDate = async (selectedDate) => {
    if (!selectedDate) {
      toast.error("Please select a valid date", { position: "top-right" });
      return;
    }

    const dateStr = moment(selectedDate).format("YYYY-MM-DD");

    setIsLoading(true);

    try {
      const response = await dispatch(
        fetchLogsFile({ clinicId: selectedClinic, dateStr })
      );

      if (response.type === "logsData/logsDataList/fulfilled") {
        const blob = response.payload;
        // console.log("blob", blob);
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `log${moment(selectedDate).format("YYYYMMDD")}.txt`;
        link.click();
        URL.revokeObjectURL(link.href);

        toast.success("Log downloaded for selected date", {
          position: "top-right",
        });
      } else if (response.type === "logsData/logsDataList/rejected") {
        toast.error(response.payload || "No log found for the selected date", {
          position: "top-right",
        });
      }
    } catch (err) {
      console.error(err);
      toast.error("Error downloading log", { position: "top-right" });
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    setSelectedDate(null); // Clear date when clinic changes
  }, [selectedClinic]);

  const handleDateChange = (date) => {
    if (date) {
      const dateInMenominee = moment.tz(
        date.format("YYYY-MM-DD"),
        "America/Menominee"
      );
      setSelectedDate(dateInMenominee);

      handleDownloadLogsByDate(dateInMenominee);
    } else {
      setSelectedDate(null);
    }
  };

  const handleDownloadClick = () => {
    setShowCalendar(true);
    setTimeout(() => {
      const input = datePickerRef.current?.input;
      if (input) {
        input.focus();
      }
    }, 0);
  };

  const changeGroupByName = (type) => {
    setGroupBy(type);
  };
  const rebderDataSyncTableHeader = () => {
    return (
      <thead>
        <tr style={{ backgroundColor: "#d3d3d3" }}>
          <th
            className="clinic-name-header"
            style={{
              padding: window.innerWidth < 768 ? "5px" : "7px",

              fontSize: window.innerWidth < 768 ? "10px" : "10px",
              textAlign: "center",
              fontWeight: "bold",
              border: "1px solid #ccc",
              position: "sticky",
              left: "-4px",
              zIndex: 3,
              backgroundColor: " #66a6ff ",
              width: "4px",
            }}
          >
            ApiName
          </th>
          <th
            style={{
              backgroundColor: " #66a6ff ",
              fontSize: "10px",
              width: "4px",
            }}
          >
            Description
          </th>
          <th
            style={{
              backgroundColor: " #66a6ff ",
              fontSize: "10px",
              width: "4px",
            }}
          >
            DayStartHour
          </th>
          <th
            style={{
              backgroundColor: " #66a6ff ",
              fontSize: "10px",
              width: "4px",
            }}
          >
            DayEndHour
          </th>
          <th
            style={{
              backgroundColor: " #66a6ff ",
              fontSize: "10px",
              width: "4px",
            }}
          >
            DayInterval
          </th>
          <th
            style={{
              backgroundColor: " #66a6ff ",
              fontSize: "10px",
              width: "4px",
            }}
          >
            NightStartHour
          </th>
          <th
            style={{
              backgroundColor: " #66a6ff ",
              fontSize: "10px",
              width: "4px",
            }}
          >
            NightEndHour
          </th>
          <th
            style={{
              backgroundColor: " #66a6ff ",
              fontSize: "10px",
              width: "4px",
            }}
          >
            NightInterval
          </th>
          <th
            style={{
              backgroundColor: " #66a6ff ",
              fontSize: "10px",
              width: "4px",
            }}
          >
            Status
          </th>
        </tr>
      </thead>
    );
  };

  // console.log("dataSyncTableRowData", dataSyncTableRowData);

  return (
    <Container fluid className="mt-2 custom-mobile-margin container-fluid">
      <Card className="mt-3 p-3 rounded_md shadow-md dataSync_card">
        <Row>
          <div className="d-flex enterprise_filter">
            <div className="filter_enterPrice_btnContainer  mb-1">
              <div
                onClick={() => changeGroupByName("DataSync")}
                className={`filter_enterPrice_btnContainer_left DataSync_btnContainer_left ${
                  groupBy == "DataSync" ? "active" : ""
                } `}
              >
                <p className="m-0 p-0">Data Sync</p>
              </div>
              <div
                onClick={() => changeGroupByName("DataSyncTable")}
                className={`filter_enterPrice_btnContainer_right ${
                  groupBy == "DataSyncTable" ? "active" : ""
                } `}
                // className='filter_enterPrice_btnContainer_right'
              >
                <p className="m-0 p-0">Data Sync Table</p>
              </div>
            </div>
          </div>
        </Row>
        <Row>
          <Col>
            <div className="d-flex flex-column flex-md-row gap-2 gap-md-0 align-items-start align-items-md-center justify-content-md-between w-100">
              <h6
                className={`text-secondary mb-2 mb-md-0 ${
                  groupBy === "DataSyncTable" ? "mt-3" : ""
                }`}
              >
                {/* {groupBy === "DataSyncTable" ? "Data Sync Table" : "Data Sync"} */}
              </h6>

              {groupBy === "DataSync" && (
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
                      className="ne_btn ne_btn_primary responsive-check-btn responsive-btn-dataSync"
                      onClick={handleStatusCheck}
                      disabled={isChecking}
                    >
                      {isChecking ? "Checking..." : "Check e-Connector"}
                    </Button>

                    <div style={{ position: "relative" }}>
                      <Button
                        onClick={handleDownloadClick}
                        disabled={isLoading}
                        className="responsive-btn-dataSync"
                      >
                        {isLoading ? "Downloading..." : "Download Logs"}
                      </Button>

                      <div style={{ position: "absolute", top: 40, left: 0 }}>
                        <DatePicker
                          ref={datePickerRef}
                          open={showCalendar}
                          value={selectedDate}
                          style={{
                            width: 0,
                            height: 0,
                            opacity: 0,
                            position: "absolute",
                          }}
                          onOpenChange={(open) => {
                            setShowCalendar(open);
                            if (!open) {
                              setTimeout(
                                () => datePickerRef.current?.blur(),
                                0
                              );
                            }
                          }}
                          onChange={handleDateChange}
                          disabledDate={(current) => {
                            if (!current) return false;

                            const currentInMenominee = moment.tz(
                              current.format("YYYY-MM-DD"),
                              "America/Menominee"
                            );
                            const nowInMenominee =
                              moment().tz("America/Menominee");

                            const isAfterToday = currentInMenominee.isAfter(
                              nowInMenominee,
                              "day"
                            );
                            const isToday = currentInMenominee.isSame(
                              nowInMenominee,
                              "day"
                            );

                            if (
                              isToday &&
                              nowInMenominee.isBefore(
                                nowInMenominee
                                  .clone()
                                  .startOf("day")
                                  .add(1, "second")
                              )
                            ) {
                              return true;
                            }

                            if (isAfterToday) {
                              return true;
                            }

                            return false;
                          }}
                        />
                      </div>
                    </div>

                    <DownloadTableExcel
                      filename="DataSync"
                      sheet="ReportSheet"
                      currentTableRef={tableRef.current}
                    >
                      <Button className="export-btn responsive-btn-dataSync">
                        Export <FaFileDownload className="mx-1" />
                      </Button>
                    </DownloadTableExcel>
                  </div>
                </div>
              )}

              {groupBy === "DataSyncTable" && (
                <div className="d-flex justify-content-end my-2">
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
              )}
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
                {groupBy === "DataSync" ? (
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
                                fontSize: "11px",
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
                                    fontSize: "11px",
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
                ) : (
                  <table
                    className="table table-bordered mt-3 responsive-table data-sync-table"
                    ref={tableRef}
                    style={{
                      minWidth: "1000px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {rebderDataSyncTableHeader()}
                    <tbody>
                      {dataSyncTableRowData.length === 0 ? (
                        <tr>
                          <td className="text-center">No data present here</td>
                        </tr>
                      ) : (
                        [...dataSyncTableRowData]
                          .sort((a, b) => a.apiName.localeCompare(b.apiName))
                          .map((item, index) => (
                            <tr key={item?.id || index}>
                              <td
                                className="clinic-name"
                                style={{
                                  whiteSpace: "nowrap",
                                  background: "white",
                                  position: "sticky",
                                  left: "-4px",
                                  zIndex: 2,
                                  fontSize: "10px", // smaller font
                                }}
                              >
                                {item?.apiName}
                              </td>
                              <td
                                className="data-cell"
                                style={{
                                  fontSize: "10px",
                                }}
                              >
                                {item?.description
                                  ? item?.description.charAt(0).toUpperCase() +
                                    item?.description.slice(1)
                                  : ""}
                              </td>
                              <td
                                className="data-cell"
                                style={{
                                  fontSize: "10px",
                                }}
                              >
                                {item?.dayStartHour}
                              </td>
                              <td
                                className="data-cell"
                                style={{
                                  fontSize: "10px",
                                }}
                              >
                                {item?.dayEndHour}
                              </td>
                              <td
                                className="data-cell"
                                style={{
                                  fontSize: "10px",
                                }}
                              >
                                {item?.dayInterval}
                              </td>
                              <td
                                className="data-cell"
                                style={{
                                  fontSize: "10px",
                                }}
                              >
                                {item?.nightStartHour}
                              </td>
                              <td
                                className="data-cell"
                                style={{
                                  fontSize: "10px",
                                }}
                              >
                                {item?.nightEndHour}
                              </td>
                              <td
                                className="data-cell"
                                style={{
                                  fontSize: "10px",
                                }}
                              >
                                {item?.nightInterval}
                              </td>
                              <td
                                className="data-cell"
                                style={{
                                  fontSize: "10px",
                                }}
                              >
                                <span
                                  className={
                                    item?.isActive ? "Is_Active" : "In_Active"
                                  }
                                  style={{
                                    fontSize: "10px",
                                  }}
                                >
                                  {item?.isActive ? "Active" : "Inactive"}
                                </span>
                              </td>
                            </tr>
                          ))
                      )}
                    </tbody>
                  </table>
                )}
              </div>
            )}
          </Col>
        </Row>
      </Card>
    </Container>
  );
};

export default DataSync;
