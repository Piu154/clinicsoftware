import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { FaFileDownload } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { fetchtagDetails } from "../../../redux/enterPriseslice/EnterPriseSlice";
import Skeleton from "react-loading-skeleton";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import moment from "moment";
import { Select } from "antd";
import { debounce } from "lodash";
import TagPerformancePatientdetails from "./TagPerformencePatientDetails";
const TagPerformence = () => {
  const [newPatientsAddedShow, setNewPatientsAddedShow] = useState(false);
  const [selectedClinicData, setSelectedClinicData] = useState(null);
  const [selectedClinicName, setSelectedClinicname] = useState(null);
  const tableRef = useRef(null);
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const [isDateSelectionDisabled, setIsDateSelectionDisabled] = useState(false);
  // utility to shuffle array
  const { startDate, endDate, setDefaultDate, setStartDate, setEndDate } =
    useContext(Context);
  const { tagDetailsData, isLoadingtagDetails } = useSelector(
    (state) => state.enterPriseReportSlices
  );
  // console.log("tagDetailsData", tagDetailsData);
  const [selectedValue, setSelectedValue] = useState(() => {
    try {
      const today = moment().tz("America/Menominee").startOf("day");
      const isTodayRange =
        startDate &&
        endDate &&
        moment(startDate).isSame(today, "day") &&
        moment(endDate).isSame(today, "day");
      return isTodayRange ? "Today" : "Custom";
    } catch (error) {
      return "Custom";
    }
  });
  useEffect(() => {
    if (tagDetailsData && Array.isArray(tagDetailsData)) {
      setRowData(tagDetailsData);
    }
  }, [tagDetailsData]);
  const debouncedFetchReport = useMemo(
    () =>
      debounce((startDate, endDate) => {
        if (startDate && endDate) {
          dispatch(fetchtagDetails({ startDate, endDate })).finally(() => {
            setIsDateSelectionDisabled(false); // Re-enable dropdowns
          });
        }
      }, 500),
    [dispatch]
  );
  useEffect(() => {
    return () => {
      debouncedFetchReport.cancel();
    };
  }, [debouncedFetchReport]);
  const hanleDateChange = useCallback(
    (value) => {
      // Prevent unnecessary updates if value hasn't changed
      if (value === selectedValue) return;

      setSelectedValue(value);
      setIsDateSelectionDisabled(true);
      const now = moment().tz("America/Menominee");
      let startDate, endDate;

      try {
        switch (value) {
          case "Today":
            startDate = endDate = moment(new Date())
              .tz("America/Menominee")
              .format("YYYY-MM-DD");
            break;
          case "Yesterday":
            startDate = endDate = moment
              .tz("America/Menominee")
              .subtract(1, "day")
              .format("YYYY-MM-DD");
            break;
          case "Current Month":
            startDate = now.clone().startOf("month").format("YYYY-MM-DD");
            endDate = now.clone().endOf("month").format("YYYY-MM-DD");
            break;
          case "Month-to-Date":
            startDate = moment
              .tz("America/Menominee")
              .startOf("month")
              .format("YYYY-MM-DD");
            endDate = moment.tz("America/Menominee").format("YYYY-MM-DD");
            break;
          case "Quarter-to-Date":
            startDate = moment
              .tz("America/Menominee")
              .startOf("quarter")
              .format("YYYY-MM-DD");
            endDate = moment.tz("America/Menominee").format("YYYY-MM-DD");
            break;
          case "Rest of the Month":
            startDate = moment.tz("America/Menominee").format("YYYY-MM-DD");
            endDate = moment
              .tz("America/Menominee")
              .endOf("month")
              .format("YYYY-MM-DD");
            break;
          case "Current Week":
            startDate = moment
              .tz("America/Menominee")
              .startOf("isoWeek")
              .format("YYYY-MM-DD");
            endDate = moment
              .tz("America/Menominee")
              .endOf("isoWeek")
              .format("YYYY-MM-DD");
            break;
          case "Current Year":
            startDate = moment
              .tz("America/Menominee")
              .startOf("year")
              .format("YYYY-MM-DD");
            endDate = moment
              .tz("America/Menominee")
              .endOf("year")
              .format("YYYY-MM-DD");
            break;
          case "Year-to-Date":
            startDate = moment
              .tz("America/Menominee")
              .startOf("year")
              .format("YYYY-MM-DD");
            endDate = moment.tz("America/Menominee").format("YYYY-MM-DD");
            break;
          case "Last Month-to-Date":
            startDate = moment
              .tz("America/Menominee")
              .subtract(1, "month")
              .startOf("month")
              .format("YYYY-MM-DD");
            endDate = moment
              .tz("America/Menominee")
              .subtract(1, "month")
              .format("YYYY-MM-DD");
            break;
          case "Last Month":
            startDate = moment
              .tz("America/Menominee")
              .subtract(1, "month")
              .startOf("month")
              .format("YYYY-MM-DD");
            endDate = moment
              .tz("America/Menominee")
              .subtract(1, "month")
              .endOf("month")
              .format("YYYY-MM-DD");
            break;
          case "Last Year-to-Date":
            startDate = moment
              .tz("America/Menominee")
              .subtract(1, "year")
              .startOf("year")
              .format("YYYY-MM-DD");
            endDate = moment
              .tz("America/Menominee")
              .subtract(1, "year")
              .format("YYYY-MM-DD");
            break;
          case "Last Year":
            startDate = moment
              .tz("America/Menominee")
              .subtract(1, "year")
              .startOf("year")
              .format("YYYY-MM-DD");
            endDate = moment
              .tz("America/Menominee")
              .subtract(1, "year")
              .endOf("year")
              .format("YYYY-MM-DD");
            break;
          case "Last Year This Month":
            startDate = now
              .clone()
              .subtract(1, "year")
              .startOf("month")
              .format("YYYY-MM-DD");
            endDate = now
              .clone()
              .subtract(1, "year")
              .endOf("month")
              .format("YYYY-MM-DD");
            break;

          case "Last Year Month-to-Date":
            startDate = now
              .clone()
              .subtract(1, "year")
              .startOf("month")
              .format("YYYY-MM-DD");
            endDate = now.clone().subtract(1, "year").format("YYYY-MM-DD");
            break;

          case "Last 12 Complete Months":
            startDate = now
              .clone()
              .subtract(12, "months")
              .startOf("month")
              .format("YYYY-MM-DD");
            endDate = now
              .clone()
              .subtract(1, "month")
              .endOf("month")
              .format("YYYY-MM-DD");
            break;
          case "Last 18 Complete Months":
            startDate = moment()
              .subtract(18, "months")
              .startOf("month")
              .format("YYYY-MM-DD");
            endDate = moment()
              .subtract(1, "month")
              .endOf("month")
              .format("YYYY-MM-DD");
            break;

          case "Last 24 Complete Months":
            startDate = moment()
              .subtract(24, "months")
              .startOf("month")
              .format("YYYY-MM-DD");
            endDate = moment()
              .subtract(1, "month")
              .endOf("month")
              .format("YYYY-MM-DD");
            break;
          case "Last Quarter":
            startDate = moment()
              .subtract(1, "quarter")
              .startOf("quarter")
              .format("YYYY-MM-DD");

            endDate = moment()
              .subtract(1, "quarter")
              .endOf("quarter")
              .format("YYYY-MM-DD");
            break;

          case "Last Quarter to Date":
            startDate = moment()
              .subtract(1, "quarter")
              .startOf("quarter")
              .format("YYYY-MM-DD");

            endDate = moment()
              .subtract(1, "quarter")
              .month(moment().month() % 3)
              .format("YYYY-MM-DD");
            break;

          case "Last Year This Quarter":
            startDate = now
              .clone()
              .subtract(1, "year")
              .startOf("quarter")
              .format("YYYY-MM-DD");
            // console.log("startDate", startDate);
            endDate = now
              .clone()
              .subtract(1, "year")
              .endOf("quarter")
              .format("YYYY-MM-DD");
            // console.log("firendDatest", endDate);
            break;

          case "Last Year Quarter-to-Date":
            startDate = moment()
              .subtract(1, "year")
              .startOf("quarter")
              .format("YYYY-MM-DD");

            endDate = moment().subtract(1, "year").format("YYYY-MM-DD");
            break;
          case "Last 30 Days":
            startDate = moment().subtract(30, "days").format("YYYY-MM-DD");

            endDate = moment().format("YYYY-MM-DD");
            break;
          case "Last 60 Days":
            startDate = moment().subtract(60, "days").format("YYYY-MM-DD");

            endDate = moment().format("YYYY-MM-DD");
            break;
          case "Last 90 Days":
            startDate = moment().subtract(90, "days").format("YYYY-MM-DD");

            endDate = moment().format("YYYY-MM-DD");
            break;
          case "Last 3 Months":
            startDate = moment()
              .subtract(3, "months")
              .startOf("month")
              .format("YYYY-MM-DD");

            endDate = moment().endOf("month").format("YYYY-MM-DD");
            break;

          case "Last 12 Months":
            startDate = moment()
              .subtract(12, "months")
              .startOf("month")
              .format("YYYY-MM-DD");

            endDate = moment().endOf("month").format("YYYY-MM-DD");
            break;
          case "Last 18 Months":
            startDate = moment()
              .subtract(18, "months")
              .startOf("month")
              .format("YYYY-MM-DD");

            endDate = moment().endOf("month").format("YYYY-MM-DD");
            break;
          case "Next Week":
            startDate = moment()
              .add(1, "week")
              .startOf("isoWeek")
              .format("YYYY-MM-DD");

            endDate = moment()
              .add(1, "week")
              .endOf("isoWeek")
              .format("YYYY-MM-DD");
            break;
          case "Next Month":
            startDate = moment()
              .add(1, "month")
              .startOf("month")
              .format("YYYY-MM-DD");

            endDate = moment()
              .add(1, "month")
              .endOf("month")
              .format("YYYY-MM-DD");
            break;
          default:
            startDate = "";
            endDate = "";
        }

        // Batch state updates to prevent multiple re-renders
        if (startDate && endDate) {
          setStartDate(startDate);
          setEndDate(endDate);
          setDefaultDate([moment(startDate), moment(endDate)]);
          debouncedFetchReport(startDate, endDate);
        }
      } catch (error) {
        console.error("Error in date change handler:", error);
        setIsDateSelectionDisabled(false);
      }
    },
    [
      selectedValue,
      setStartDate,
      setEndDate,
      setDefaultDate,
      debouncedFetchReport,
    ]
  );

  const handleFilterChnage = useCallback(
    (custom = true) => {
      if (custom && selectedValue !== "Custom") {
        setSelectedValue("Custom");
      }
    },
    [selectedValue]
  );
  const renderEnterpriseTableHeader = () => {
    return (
      <tr>
        <th className="text-center" style={{ padding: "10px 73px" }}>
          User Name
        </th>
        {/* <th className="text-center " style={{ padding: "10px 73px" }}>
          User Name
        </th> */}
        <th className="text-center " style={{ padding: "10px 73px" }}>
          # Tags Assigned
        </th>
        <th className="text-center " style={{ padding: "10px 73px" }}>
          Last Assigned On
        </th>
      </tr>
    );
  };

  const renderEnterpriseTableRows = () => {
    // Group data by clinicName
    const groupedData = rowData?.reduce((acc, item) => {
      const { clinicName } = item;
      if (!acc[clinicName]) acc[clinicName] = [];
      acc[clinicName].push(item);
      return acc;
    }, {});

    return Object.entries(groupedData)?.map(([clinicName, users]) => (
      <React.Fragment key={clinicName}>
        {/* Clinic name row (single full-width row) */}
        <tr>
          <td
            className=" fw-bold test-white"
            colSpan={4}
            style={{
              color: "white",
              padding: "4px ",
              backgroundColor: "#0c4e99",
            }}
          >
            {clinicName}
          </td>
        </tr>

        {/* Users under that clinic */}
        {users.map((data, index) => (
          <tr key={`${clinicName}-${index}`}>
            <td className="">{data?.userName || ""}</td>

            <td
              className=""
              style={{
                cursor: "pointer",
                color: "#1ba8bbff",
                fontSize: "16px",
                fontWeight: "500",
              }}
              onClick={() => {
                setNewPatientsAddedShow(true);
                setSelectedClinicData(data?.clinicId);
                setSelectedClinicname(data);
              }}
            >
              {data?.totalTags || 0}
            </td>

            <td className="">
              {data?.lastAssignedOn
                ? moment(data?.lastAssignedOn).format("MM-DD-YYYY h:mm A")
                : "N/A"}
            </td>
          </tr>
        ))}
      </React.Fragment>
    ));
  };

  return (
    <Container
      fluid
      className="mt-md-2 mt-0 mt-0_9rem overflow-x-auto container-fluid"
    >
      {" "}
      <div className="px-1 py-2 mt-2 rounded position-relative">
        <div className="m-2 d-flex flex-wrap flex-md-nowrap align-items-start flex-mobile-column">
          <Form.Group
            className="mx-3 date-select-group"
            style={{ marginTop: "10px" }}
          >
            <Select
              style={{ width: 185, marginBottom: "6px" }}
              value={selectedValue === "Custom" ? null : selectedValue}
              onChange={hanleDateChange}
              placeholder={
                selectedValue === "Custom" ? "Custom" : "Select Date Range"
              }
              className="date-range-select"
              disabled={isLoadingtagDetails}
            >
              <Option value="Today">Today</Option>
              <Option value="Yesterday">Yesterday</Option>
              <Option value="Month-to-Date">Month-to-Date</Option>
              <Option value="Current Month">Current Month</Option>
              <Option value="Quarter-to-Date">Quarter-to-Date</Option>
              <Option value="Rest of the Month">Rest of the Month</Option>
              <Option value="Current Week">Current Week</Option>
              <Option value="Current Year">Current Year</Option>
              <Option value="Year-to-Date">Year-to-Date</Option>
              <Option value="Last Month-to-Date">Last Month-to-Date</Option>
              <Option value="Last Month">Last Month</Option>
              <Option value="Last Year-to-Date">Last Year-to-Date</Option>
              <Option value="Last Year">Last Year</Option>
              <Option value="Last Year This Month">Last Year This Month</Option>
              <Option value="Last Year Month-to-Date">
                Last Year Month-to-Date
              </Option>
              <Option value="Last 12 Complete Months">
                Last 12 Complete Months
              </Option>
              <Option value="Last 18 Complete Months">
                Last 18 Complete Months
              </Option>
              <Option value="Last 24 Complete Months">
                Last 24 Complete Months
              </Option>
              <Option value="Last Quarter">Last Quarter</Option>
              <Option value="Last Quarter to Date">Last Quarter to Date</Option>
              <Option value="Last Year This Quarter">
                Last Year This Quarter
              </Option>
              <Option value="Last Year Quarter-to-Date">
                Last Year Quarter-to-Date
              </Option>
              <Option value="Last 30 Days">Last 30 Days</Option>
              <Option value="Last 60 Days">Last 60 Days</Option>
              <Option value="Last 90 Days">Last 90 Days</Option>
              <Option value="Last 3 Months">Last 3 Months</Option>
              <Option value="Last 12 Months">Last 12 Months</Option>
              <Option value="Last 18 Months">Last 18 Months</Option>
              <Option value="Next Week">Next Week</Option>
              <Option value="Next Month">Next Month</Option>
            </Select>
          </Form.Group>
          <FilterDashboard
            onFilterChange={handleFilterChnage}
            isDisabled={isDateSelectionDisabled}
          />
        </div>
      </div>
      <Card className="mt-3 p-3 rounded_md shadow-md ">
        {/* Card Container */}

        {/* Filter + Status */}
        <div className="m-2 d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2">
          <div></div>
          {/* Export Button */}
          <div className="w-100 d-flex justify-content-end export-btn-wrapper">
            {rowData.length > 0 && (
              <DownloadTableExcel
                filename="TagPerformanceReport"
                sheet="ReportSheet"
                currentTableRef={tableRef.current}
              >
                <Button className="export-btn-responsive export-btn-mobile-mb">
                  Export <FaFileDownload className="mx-1" />
                </Button>
              </DownloadTableExcel>
            )}
          </div>
        </div>

        <Row>
          <Col>
            <div className="d-flex align-items-center justify-content-between flex-wrap flex-md-nowrap">
              {/* Header Title */}
              <div className="w-100 text-center text-md-start mb-2 mb-md-0">
                <h6 className="text-secondary m-0">
                  Tag Performance - Enterprise
                </h6>
              </div>
            </div>
          </Col>
        </Row>

        {isLoadingtagDetails ? (
          <Skeleton
            count={12}
            style={{ height: "3rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        ) : (
          <div
            style={{
              width: "100%",
              whiteSpace: "nowrap",
              overflow: "hidden",
              overflowX: "scroll",
            }}
            className="table-scroll-wrapperrr"
          >
            <table
              className="table table-bordered mt-md-3 mt-0 p-3 w-20"
              ref={tableRef}
            >
              <thead style={{ backgroundColor: "#0c4e99" }}>
                {renderEnterpriseTableHeader()}
              </thead>
              <tbody>
                {!tagDetailsData || tagDetailsData.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="text-center">
                      No data present here
                    </td>
                  </tr>
                ) : (
                  <>{renderEnterpriseTableRows()}</>
                )}
              </tbody>
            </table>
          </div>
        )}
      </Card>
      <TagPerformancePatientdetails
        newPatientsAddedShow={newPatientsAddedShow}
        setNewPatientsAddedShow={setNewPatientsAddedShow}
        clinicData={selectedClinicData}
        selectedClinicName={selectedClinicName}
      />
    </Container>
  );
};

export default TagPerformence;
