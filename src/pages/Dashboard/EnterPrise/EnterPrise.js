import React, { useContext, useEffect, useRef, useState } from "react";
import { Dropdown, Menu, Select } from "antd";
import { Col, Container, Row, Card, Button, Form } from "react-bootstrap";
import { BsThreeDots } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import Skeleton from "react-loading-skeleton";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { FaFileDownload } from "react-icons/fa";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import {
  fetchClinics,
  fetchClinicsByOrg,
} from "../../../redux/clinicsSlice/ClinicsSlice";
import FilterCheckBox from "../schedule/FilterCheckBox";
import FilterEnterPrise from "./FilterEnterPrise";
import { fetchEnterPriseReport } from "../../../redux/enterPriseslice/EnterPriseSlice";
import moment, { now } from "moment";

const Dashboard = () => {
  const tableRef = useRef(null);
  const { Option } = Select;
  const [groupBy, setGroupBy] = useState("Practice");

  // const [groupBy, setGroupBy] = useState('KPI');

  const {
    inputFields,
    setStartDate,
    setEndDate,
    dateRange,
    setDefaultDate,
    startDate,
    endDate,
  } = useContext(Context);

  const [rowData, setRowData] = useState([]);
  const dispatch = useDispatch();
  const { enterPriseReportData, isLoadingEnterPrise } = useSelector(
    (state) => state.enterPriseReportSlices
  );
  const [selectedValue, setSelectedValue] = useState(() => {
    const today = moment().tz("America/Menominee").startOf("day");
    const isTodayRange =
      moment(startDate).isSame(today, "day") &&
      moment(endDate).isSame(today, "day");

    return isTodayRange ? "Today" : "Custom";
  });
  const { clinics } = useSelector((state) => state.clinics);

  const filterDateChange = (value) => {
    console.log("Filter Date Changed:", value);
  };

  const CompareChange = (value) => {
    console.log("Compare Changed:", value);
  };
  const formatNumber = (amount) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  useEffect(() => {
    if (enterPriseReportData && enterPriseReportData.length > 0) {
      setRowData(enterPriseReportData);
    } else {
      setRowData([]);
    }
  }, [enterPriseReportData]);
  const handleFilteredData = (data) => {
    setRowData(data);
  };

  useEffect(() => {
    dispatch(fetchClinics(true));
  }, []);

  const renderTableHeader = () => {
    const months = rowData.length
      ? rowData[0]?.month?.map((month) => month.month)
      : [];
    return (
      <tr style={{ backgroundColor: "gray" }}>
        <th className="text-center" style={{ padding: "10px 73px" }}>
          KPI
        </th>
        {months?.map((month, index) => (
          <th
            style={{ padding: "10px 73px" }}
            className="text-center"
            key={index}
          >
            {month}
          </th>
        ))}
        <th style={{ padding: "10px 73px" }} className="text-center">
          Total
        </th>
        <th style={{ padding: "10px 73px" }} className="text-center">
          Average
        </th>
      </tr>
    );
  };

  const renderTableRows = () => {
    return rowData?.map((clinic, index) => {
      const total = clinic.month.reduce(
        (acc, m) => acc + m.gross + m.adjusted + m.collections,
        0
      );
      const average = (total / clinic.month.length).toFixed(2);

      return (
        <React.Fragment key={index}>
          <tr className="clinic-row">
            <td
              colSpan={clinic.month.length + 3}
              className="clinic-name"
              style={{
                backgroundColor: "#0c4e99",
                color: "white",
                // height: '56px',

                fontWeight: "bold",
                fontSize: "14px",
                // lineHeight: '36px',
              }}
            >
              {clinic.clinicName}
            </td>
          </tr>

          <tr>
            <td>Production (gross)</td>
            {clinic.month?.map((data, dataIndex) => (
              <>
                <td className="text-right">{formatNumber(data.gross)}</td>
              </>
            ))}
            <td className="text-right">
              {formatNumber(
                clinic.month
                  .reduce((total, item) => total + item.gross, 0)
                  .toFixed(2)
              )}
            </td>
            <td className="text-right">
              {formatNumber(
                (
                  clinic.month.reduce((total, item) => total + item.gross, 0) /
                  clinic.month.length
                ).toFixed(2)
              )}
            </td>
          </tr>
          <tr>
            <td>Collections</td>
            {clinic.month?.map((data, dataIndex) => (
              <>
                <td className="text-right">{formatNumber(data.collections)}</td>
              </>
            ))}
            <td className="text-right">
              {formatNumber(
                clinic.month
                  .reduce((total, item) => total + item.collections, 0)
                  .toFixed(2)
              )}
            </td>
            <td className="text-right">
              {formatNumber(
                (
                  clinic.month.reduce(
                    (total, item) => total + item.collections,
                    0
                  ) / clinic.month.length
                ).toFixed(2)
              )}
            </td>
          </tr>

          <tr>
            <td>Production Adjusted</td>
            {clinic.month?.map((data, dataIndex) => (
              <>
                <td className="text-right">{formatNumber(data.adjusted)}</td>
              </>
            ))}
            <td className="text-right">
              {formatNumber(
                clinic.month
                  .reduce((total, item) => total + item.adjusted, 0)
                  .toFixed(2)
              )}
            </td>
            <td className="text-right">
              {formatNumber(
                (
                  clinic.month.reduce(
                    (total, item) => total + item.adjusted,
                    0
                  ) / clinic.month.length
                ).toFixed(2)
              )}
            </td>
          </tr>
          <tr>
            <td>New Patients Seen</td>
            {clinic.month?.map((data, dataIndex) => (
              <td className="text-right" key={dataIndex}>
                {data.newPatientAdded}
              </td>
            ))}
            <td className="text-right">
              {clinic.month.reduce(
                (total, item) => total + item.newPatientAdded,
                0
              )}
            </td>
            <td className="text-right">
              {(
                clinic.month.reduce(
                  (total, item) => total + item.newPatientAdded,
                  0
                ) / clinic.month.length
              ).toFixed(2)}
            </td>
          </tr>

          <tr>
            <td>Avg. Collection/New Patient</td>
            {clinic.month?.map((data, dataIndex) => (
              <>
                <td className="text-right">
                  {formatNumber(data.avgCollections)}
                </td>
              </>
            ))}
            <td className="text-right">
              {formatNumber(
                clinic.month
                  .reduce((total, item) => total + item.avgCollections, 0)
                  .toFixed(2)
              )}
            </td>
            <td className="text-right">
              {formatNumber(
                (
                  clinic.month.reduce(
                    (total, item) => total + item.avgCollections,
                    0
                  ) / clinic.month.length
                ).toFixed(2)
              )}
            </td>
          </tr>
          <tr>
            <td>Collections / Gross Prod</td>
            {clinic?.month?.map((data) => (
              <>
                <td className="text-right">
                  {formatNumber(data?.collectionsPerGross)}
                </td>
              </>
            ))}
            <td className="text-right">
              {formatNumber(
                clinic?.month
                  .reduce((total, item) => total + item?.collectionsPerGross, 0)
                  .toFixed(2)
              )}
            </td>
            <td className="text-right">
              {formatNumber(
                (
                  clinic.month.reduce(
                    (total, item) => total + item?.collectionsPerGross,
                    0
                  ) / clinic.month.length
                ).toFixed(2)
              )}
            </td>
          </tr>
          <tr>
            <td>Adj Prod / Gross Prod</td>
            {clinic?.month?.map((data) => (
              <>
                <td className="text-right">
                  {formatNumber(data?.adjustedPerGross)}
                </td>
              </>
            ))}
            <td className="text-right">
              {formatNumber(
                clinic?.month
                  .reduce((total, item) => total + item?.adjustedPerGross, 0)
                  .toFixed(2)
              )}
            </td>
            <td className="text-right">
              {formatNumber(
                (
                  clinic.month.reduce(
                    (total, item) => total + item?.adjustedPerGross,
                    0
                  ) / clinic.month.length
                ).toFixed(2)
              )}
            </td>
          </tr>
        </React.Fragment>
      );
    });
  };

  const months = [
    ...new Set(rowData.flatMap((clinic) => clinic.month?.map((m) => m.month))),
  ];

  const generateMetricRow = (metric) => {
    return rowData?.map((clinic, index) => {
      const total = clinic.month.reduce((sum, m) => sum + m[metric], 0);
      const average = (total / clinic.month.length).toFixed(2);

      return (
        <tr key={`${metric}-${index}`}>
          <td>{clinic.clinicName}</td>
          {months?.map((month) => {
            const monthData = clinic.month.find((m) => m.month === month);
            return (
              <td className="text-right" key={month}>
                {monthData && monthData[metric]
                  ? metric === "newPatientAdded"
                    ? monthData[metric]
                    : formatNumber(monthData[metric])
                  : metric === "newPatientAdded"
                  ? "0"
                  : "$0.00"}
              </td>
            );
          })}
          <td className="text-right">
            {metric === "newPatientAdded" ? total : formatNumber(total)}
          </td>
          <td className="text-right">
            {metric === "newPatientAdded" ? average : formatNumber(average)}
          </td>
        </tr>
      );
    });
  };
  const getEnterpriseMonthlyTotals = (metric) => {
    const monthTotals = {};
    let grandTotal = 0;
    let count = 0;

    months.forEach((month) => {
      let sum = 0;
      rowData.forEach((clinic) => {
        const mData = clinic.month.find((m) => m.month === month);
        if (mData && typeof mData[metric] === "number") {
          sum += mData[metric];
          count++;
        }
      });
      monthTotals[month] = sum;
      grandTotal += sum;
    });

    return {
      monthTotals,
      grandTotal,
      average: count > 0 ? grandTotal / count : 0,
    };
  };

  const renderEnterpriseTotalsSection = () => {
    const metrics = [
      { label: "Production (gross) Enterprise Total", key: "gross" },
      { label: "ProProduction Adjusted Enterprise Total", key: "adjusted" },
      { label: "Collections Enterprise Total", key: "collections" },
      { label: "New Patients Seen Enterprise Total", key: "newPatientAdded" },
      {
        label: "Avg. Collection/New Patient  Enterprise Total",
        key: "avgCollections",
      },
      {
        label: "Collections / Gross Prod Enterprise Total",
        key: "collectionsPerGross",
      },
      {
        label: "Adj Prod / Gross Prod Enterprise Total",
        key: "adjustedPerGross",
      },
    ];

    const cellStyle = {
      backgroundColor: "#b3daf4", // Light bluish color
    };

    return (
      <>
        <tr>
          <td
            colSpan={months.length + 3}
            style={{
              backgroundColor: "#0c4e99",
              color: "white",
              fontWeight: "bold",
            }}
          >
            Enterprise Totals
          </td>
        </tr>

        {metrics.map((item, idx) => {
          const { monthTotals, grandTotal, average } =
            getEnterpriseMonthlyTotals(item.key);

          const isRounded = [
            "newPatientAdded",
            "patientsSeen",
            "appointmentsCompleted",
          ].includes(item.key);

          return (
            <tr key={idx}>
              <td style={cellStyle}>{item.label}</td>
              {months.map((m, i) => (
                <td className="text-right" style={cellStyle} key={i}>
                  {isRounded
                    ? Math.round(monthTotals[m] || 0)
                    : formatNumber((monthTotals[m] || 0).toFixed(2))}
                </td>
              ))}
              <td className="text-right" style={cellStyle}>
                {isRounded
                  ? Math.round(grandTotal)
                  : formatNumber(grandTotal.toFixed(2))}
              </td>
              <td className="text-right" style={cellStyle}>
                {isRounded
                  ? Math.round(average)
                  : formatNumber(average.toFixed(2))}
              </td>
            </tr>
          );
        })}
      </>
    );
  };

  const changeGroupByName = (type) => {
    setGroupBy(type);
  };

  const hanleDateChange = (value) => {
    setSelectedValue(value);
    const now = moment().tz("America/Menominee");
    let startDate, endDate;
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
        startDate = now.startOf("month").format("YYYY-MM-DD");
        endDate = now.endOf("month").format("YYYY-MM-DD");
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
        endDate = moment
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

        endDate = moment().add(1, "week").endOf("isoWeek").format("YYYY-MM-DD");
        break;
      case "Next Month":
        startDate = moment()
          .add(1, "month")
          .startOf("month")
          .format("YYYY-MM-DD");

        endDate = moment().add(1, "month").endOf("month").format("YYYY-MM-DD");
        break;

      default:
        startDate = "";
        endDate = "";
    }
    setStartDate(startDate);
    setEndDate(endDate);
    setDefaultDate(
      startDate && endDate ? [moment(startDate), moment(endDate)] : [null, null]
    );
    dispatch(fetchEnterPriseReport({ startDate, endDate }));
  };
  // useEffect(() => {
  //   const today = moment().tz("America/Menominee").startOf("day");

  //   const isTodayRange =
  //     dateRange[0]?.isSame(today, "day") && dateRange[1]?.isSame(today, "day");

  //   // If it's exactly today, show Today in dropdown
  //   if (isTodayRange && selectedValue !== "Today") {
  //     setSelectedValue("Today");
  //   }

  //   // If it's not today and user didn't just use dropdown, force Custom
  //   if (!isTodayRange && selectedValue === "Today") {
  //     setSelectedValue("Custom");
  //   }
  // }, [dateRange]);
  const handleFilterChnage = (custom = true) => {
    if (custom) {
      setSelectedValue("Custom");
    }
  };
  return (
    <Container
      fluid
      className="mt-md-2 mt-0 mt-0_9rem overflow-x-auto container-fluid"
    >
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
              // dropdownStyle={{ maxHeight: 800 }}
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
          <FilterDashboard onFilterChange={handleFilterChnage} />
        </div>
      </div>

      {/* Main Content */}
      <Card className="mt-3 p-3 rounded_md shadow-md enterprise_card">
        <Row>
          <Col>
            <div className="d-flex align-items-center justify-content-between flex-wrap flex-md-nowrap">
              {/* Header Title */}
              <div className="w-100 text-center text-md-start mb-2 mb-md-0">
                <h6 className="text-secondary m-0">Practices</h6>
              </div>

              {/* Export Button */}
              <div className="w-100 d-flex justify-content-end justify-content-md-end">
                {rowData.length > 0 && (
                  <DownloadTableExcel
                    filename="EnterpriseReport"
                    sheet="ReportSheet"
                    currentTableRef={tableRef.current}
                  >
                    <Button className="export-btn-responsive">
                      Export <FaFileDownload className="mx-1" />
                    </Button>
                  </DownloadTableExcel>
                )}
              </div>
            </div>

            <div className="d-flex filter_enterPrice mt-3 ">
              <div className="d-flex enterprise_filter">
                <p className="filter_enterPrice_title">Group by</p>
                <div className="filter_enterPrice_btnContainer  mb-1">
                  <div
                    onClick={() => changeGroupByName("Practice")}
                    className={`filter_enterPrice_btnContainer_left ${
                      groupBy == "Practice" ? "active" : ""
                    } `}
                  >
                    <p className="m-0 p-0">Practices</p>
                  </div>
                  <div
                    onClick={() => changeGroupByName("KPI")}
                    className={`filter_enterPrice_btnContainer_right ${
                      groupBy == "KPI" ? "active" : ""
                    } `}
                    // className='filter_enterPrice_btnContainer_right'
                  >
                    <p className="m-0 p-0">KPI</p>
                  </div>
                </div>
              </div>
              <div
                style={{
                  width: "15rem",
                }}
                className="filter_enterprise"
              >
                <div>
                  <FilterEnterPrise
                    clinics={clinics}
                    enterPriseReportData={enterPriseReportData}
                    onFilter={handleFilteredData}
                  />
                </div>
              </div>
            </div>
          </Col>
        </Row>
        {isLoadingEnterPrise ? (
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
          >
            {groupBy === "Practice" ? (
              <table
                className="table table-bordered mt-md-3 mt-0 p-3 w-20"
                ref={tableRef}
                // style={{ minWidth: "900px" }}
              >
                <thead>{renderTableHeader()}</thead>
                <tbody>
                  {rowData.length === 0 ? (
                    <tr>
                      <td colSpan={months.length + 3} className="text-center">
                        No data present here
                      </td>
                    </tr>
                  ) : (
                    <>
                      {renderTableRows()}

                      {/* Enterprise Totals Section */}
                      <tr>
                        <td
                          colSpan={months.length + 3}
                          style={{
                            backgroundColor: "#0c4e99",
                            color: "white",
                            fontWeight: "bold",
                          }}
                        >
                          Enterprise Totals
                        </td>
                      </tr>

                      {[
                        {
                          label: "Production (gross) Enterprise Total",
                          key: "gross",
                        },
                        {
                          label: "Collections Enterprise Total",
                          key: "collections",
                        },
                        {
                          label: "ProProduction Adjusted Enterprise Total",
                          key: "adjusted",
                        },

                        {
                          label: "New Patients Seen Enterprise Total",
                          key: "newPatientAdded",
                        },
                        {
                          label:
                            "Avg. Collection/New Patient  Enterprise Total",
                          key: "avgCollections",
                        },
                        {
                          label: "Collections / Gross Prod Enterprise Total",
                          key: "collectionsPerGross",
                        },
                        {
                          label: "Adj Prod / Gross Prod Enterprise Total",
                          key: "adjustedPerGross",
                        },
                      ].map((item, idx) => {
                        const { monthTotals, grandTotal, average } =
                          getEnterpriseMonthlyTotals(item.key);

                        const cellStyle = {
                          backgroundColor: "#b3daf4", // Light bluish color
                        };

                        const isRounded = [
                          "newPatientAdded",
                          "patientsSeen",
                          "appointmentsCompleted",
                        ].includes(item.key);
                        return (
                          <tr key={idx}>
                            <td style={cellStyle}>{item.label}</td>
                            {months.map((m, i) => (
                              <td
                                className="text-right"
                                key={i}
                                style={cellStyle}
                              >
                                {[
                                  "newPatientAdded",
                                  "patientsSeen",
                                  "appointmentsCompleted",
                                ].includes(item.key)
                                  ? Math.round(monthTotals[m] || 0)
                                  : formatNumber(
                                      (monthTotals[m] || 0).toFixed(2)
                                    )}
                              </td>
                            ))}
                            <td className="text-right" style={cellStyle}>
                              {[
                                "newPatientAdded",
                                "patientsSeen",
                                "appointmentsCompleted",
                              ].includes(item.key)
                                ? Math.round(grandTotal)
                                : formatNumber(grandTotal.toFixed(2))}
                            </td>
                            <td className="text-right" style={cellStyle}>
                              {[
                                "newPatientAdded",
                                "patientsSeen",
                                "appointmentsCompleted",
                              ].includes(item.key)
                                ? Math.round(average)
                                : formatNumber(average.toFixed(2))}
                            </td>
                          </tr>
                        );
                      })}
                    </>
                  )}
                </tbody>
              </table>
            ) : (
              <table
                className="table table-bordered mt-3 responsive-table"
                ref={tableRef}
              >
                <thead>{renderTableHeader()}</thead>
                <tbody>
                  {/* Production (Gross) */}
                  <tr className="header-row">
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: "#0c4e99", color: "white" }}
                    >
                      Production (Gross)
                    </td>
                  </tr>
                  {generateMetricRow("gross")}

                  {/* Collections */}
                  <tr className="header-row">
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: "#0c4e99", color: "white" }}
                    >
                      Collections
                    </td>
                  </tr>
                  {generateMetricRow("collections")}

                  {/* Production Adjusted */}
                  <tr className="header-row">
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: "#0c4e99", color: "white" }}
                    >
                      Production Adjusted
                    </td>
                  </tr>
                  {generateMetricRow("adjusted")}

                  {/* New Patients Seen */}
                  <tr className="header-row">
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: "#0c4e99", color: "white" }}
                    >
                      New Patients Seen
                    </td>
                  </tr>
                  {generateMetricRow("newPatientAdded")}

                  {/* Avg. Collection/New Patient */}
                  <tr className="header-row">
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: "#0c4e99", color: "white" }}
                    >
                      Avg. Collection/New Patient
                    </td>
                  </tr>
                  {generateMetricRow("avgCollections")}

                  {renderEnterpriseTotalsSection()}
                </tbody>
              </table>
            )}
          </div>
        )}
      </Card>
    </Container>
  );
};

export default Dashboard;
