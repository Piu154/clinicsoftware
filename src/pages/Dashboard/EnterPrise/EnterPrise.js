import React, {
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useCallback,
} from "react";
import { Dropdown, Menu, Select } from "antd";
import { Col, Container, Row, Card, Button, Form } from "react-bootstrap";
import { BsThreeDots } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import Skeleton from "react-loading-skeleton";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { FaFileDownload } from "react-icons/fa";
import debounce from "lodash.debounce";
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
  const [isDateSelectionDisabled, setIsDateSelectionDisabled] = useState(false);

  // Initialize selectedValue more carefully to avoid infinite loops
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

  const { clinics } = useSelector((state) => state.clinics);

  const debouncedFetchReport = useMemo(
    () =>
      debounce((startDate, endDate) => {
        if (startDate && endDate) {
          dispatch(fetchEnterPriseReport({ startDate, endDate })).finally(
            () => {
              setIsDateSelectionDisabled(false); // Re-enable dropdowns
            }
          );
        }
      }, 500),
    [dispatch]
  );

  // Cleanup debounced function on unmount
  useEffect(() => {
    return () => {
      debouncedFetchReport.cancel();
    };
  }, [debouncedFetchReport]);

  const filterDateChange = useCallback((value) => {
    console.log("Filter Date Changed:", value);
  }, []);

  const CompareChange = useCallback((value) => {
    console.log("Compare Changed:", value);
  }, []);

  const formatNumber = useCallback((amount) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      style: "currency",
      currency: "USD",
    }).format(amount);
  }, []);

  // Optimize rowData updates to prevent unnecessary re-renders
  useEffect(() => {
    if (enterPriseReportData && Array.isArray(enterPriseReportData)) {
      setRowData(enterPriseReportData.length > 0 ? enterPriseReportData : []);
    }
  }, [enterPriseReportData]);

  const handleFilteredData = useCallback((data) => {
    setRowData(data || []);
  }, []);

  // Only fetch clinics once on mount
  useEffect(() => {
    dispatch(fetchClinics(true));
  }, [dispatch]);

  const renderTableHeader = useCallback(() => {
    const months = rowData.length
      ? rowData[0]?.month?.map((month) => month.month) || []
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
  }, [rowData]);

  const renderTableRows = useCallback(() => {
    return rowData
      ?.map((clinic, index) => {
        if (!clinic?.month || !Array.isArray(clinic.month)) {
          return null;
        }

        const total = clinic.month.reduce(
          (acc, m) =>
            acc + (m?.gross || 0) + (m?.adjusted || 0) + (m?.collections || 0),
          0
        );
        const average =
          clinic.month.length > 0
            ? (total / clinic.month.length).toFixed(2)
            : 0;

        return (
          <React.Fragment key={index}>
            <tr className="clinic-row">
              <td
                colSpan={clinic.month.length + 3}
                className="clinic-name"
                style={{
                  backgroundColor: "#0c4e99",
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "14px",
                }}
              >
                {clinic.clinicName}
              </td>
            </tr>

            <tr>
              <td>Production (gross)</td>
              {clinic.month?.map((data, dataIndex) => (
                <td key={dataIndex} className="text-right">
                  {formatNumber(data?.gross || 0)}
                </td>
              ))}
              <td className="text-right">
                {formatNumber(
                  clinic.month
                    .reduce((total, item) => total + (item?.gross || 0), 0)
                    .toFixed(2)
                )}
              </td>
              <td className="text-right">
                {formatNumber(
                  (
                    clinic.month.reduce(
                      (total, item) => total + (item?.gross || 0),
                      0
                    ) / clinic.month.length
                  ).toFixed(2)
                )}
              </td>
            </tr>

            <tr>
              <td>Collections</td>
              {clinic.month?.map((data, dataIndex) => (
                <td key={dataIndex} className="text-right">
                  {formatNumber(data?.collections || 0)}
                </td>
              ))}
              <td className="text-right">
                {formatNumber(
                  clinic.month
                    .reduce(
                      (total, item) => total + (item?.collections || 0),
                      0
                    )
                    .toFixed(2)
                )}
              </td>
              <td className="text-right">
                {formatNumber(
                  (
                    clinic.month.reduce(
                      (total, item) => total + (item?.collections || 0),
                      0
                    ) / clinic.month.length
                  ).toFixed(2)
                )}
              </td>
            </tr>

            <tr>
              <td>Production Adjusted</td>
              {clinic.month?.map((data, dataIndex) => (
                <td key={dataIndex} className="text-right">
                  {formatNumber(data?.adjusted || 0)}
                </td>
              ))}
              <td className="text-right">
                {formatNumber(
                  clinic.month
                    .reduce((total, item) => total + (item?.adjusted || 0), 0)
                    .toFixed(2)
                )}
              </td>
              <td className="text-right">
                {formatNumber(
                  (
                    clinic.month.reduce(
                      (total, item) => total + (item?.adjusted || 0),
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
                  {data?.newPatientAdded || 0}
                </td>
              ))}
              <td className="text-right">
                {clinic.month.reduce(
                  (total, item) => total + (item?.newPatientAdded || 0),
                  0
                )}
              </td>
              <td className="text-right">
                {(
                  clinic.month.reduce(
                    (total, item) => total + (item?.newPatientAdded || 0),
                    0
                  ) / clinic.month.length
                ).toFixed(2)}
              </td>
            </tr>

            <tr>
              <td>Avg. Collection/New Patient</td>
              {clinic.month?.map((data, dataIndex) => (
                <td key={dataIndex} className="text-right">
                  {formatNumber(data?.avgCollections || 0)}
                </td>
              ))}
              <td className="text-right">
                {formatNumber(
                  clinic.month
                    .reduce(
                      (total, item) => total + (item?.avgCollections || 0),
                      0
                    )
                    .toFixed(2)
                )}
              </td>
              <td className="text-right">
                {formatNumber(
                  (
                    clinic.month.reduce(
                      (total, item) => total + (item?.avgCollections || 0),
                      0
                    ) / clinic.month.length
                  ).toFixed(2)
                )}
              </td>
            </tr>

            <tr>
              <td>Collections / Gross Prod</td>
              {clinic.month?.map((data, dataIndex) => (
                <td key={dataIndex} className="text-right">
                  {formatNumber(data?.collectionsPerGross || 0)}
                </td>
              ))}
              <td className="text-right">
                {formatNumber(
                  clinic.month
                    .reduce(
                      (total, item) => total + (item?.collectionsPerGross || 0),
                      0
                    )
                    .toFixed(2)
                )}
              </td>
              <td className="text-right">
                {formatNumber(
                  (
                    clinic.month.reduce(
                      (total, item) => total + (item?.collectionsPerGross || 0),
                      0
                    ) / clinic.month.length
                  ).toFixed(2)
                )}
              </td>
            </tr>

            <tr>
              <td>Adj Prod / Gross Prod</td>
              {clinic.month?.map((data, dataIndex) => (
                <td key={dataIndex} className="text-right">
                  {formatNumber(data?.adjustedPerGross || 0)}
                </td>
              ))}
              <td className="text-right">
                {formatNumber(
                  clinic.month
                    .reduce(
                      (total, item) => total + (item?.adjustedPerGross || 0),
                      0
                    )
                    .toFixed(2)
                )}
              </td>
              <td className="text-right">
                {formatNumber(
                  (
                    clinic.month.reduce(
                      (total, item) => total + (item?.adjustedPerGross || 0),
                      0
                    ) / clinic.month.length
                  ).toFixed(2)
                )}
              </td>
            </tr>
          </React.Fragment>
        );
      })
      .filter(Boolean);
  }, [rowData, formatNumber]);

  // Memoize months calculation
  const months = useMemo(() => {
    return [
      ...new Set(
        rowData.flatMap((clinic) => clinic.month?.map((m) => m.month) || [])
      ),
    ];
  }, [rowData]);

  const generateMetricRow = useCallback(
    (metric) => {
      return rowData
        ?.map((clinic, index) => {
          if (!clinic?.month || !Array.isArray(clinic.month)) {
            return null;
          }

          const total = clinic.month.reduce(
            (sum, m) => sum + (m?.[metric] || 0),
            0
          );
          const average =
            clinic.month.length > 0
              ? (total / clinic.month.length).toFixed(2)
              : 0;

          return (
            <tr key={`${metric}-${index}`}>
              <td>{clinic.clinicName}</td>
              {months?.map((month) => {
                const monthData = clinic.month.find((m) => m.month === month);
                const value = monthData?.[metric] || 0;
                return (
                  <td className="text-right" key={month}>
                    {metric === "newPatientAdded" ? value : formatNumber(value)}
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
        })
        .filter(Boolean);
    },
    [rowData, months, formatNumber]
  );

  const getEnterpriseMonthlyTotals = useCallback(
    (metric) => {
      const monthTotals = {};
      let grandTotal = 0;
      let count = 0;

      months.forEach((month) => {
        let sum = 0;
        rowData.forEach((clinic) => {
          const mData = clinic.month?.find((m) => m.month === month);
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
    },
    [months, rowData]
  );

  const renderEnterpriseTotalsSection = useCallback(() => {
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
      backgroundColor: "#b3daf4",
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
  }, [months, getEnterpriseMonthlyTotals, formatNumber]);

  const changeGroupByName = useCallback((type) => {
    setGroupBy(type);
  }, []);

  // Optimize the date change handler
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
              disabled={isLoadingEnterPrise}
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

      {/* Main Content */}
      <Card className="mt-3 p-3 rounded_md shadow-md enterprise_card">
        <Row>
          <Col>
            <div className="d-flex align-items-center justify-content-between flex-wrap flex-md-nowrap">
              <div className="w-100 text-center text-md-start mb-2 mb-md-0">
                <h6 className="text-secondary m-0">Practices</h6>
              </div>

              <div className="w-100 d-flex justify-content-end export-btn-wrapper">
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
                      groupBy === "Practice" ? "active" : ""
                    } `}
                  >
                    <p className="m-0 p-0">Practices</p>
                  </div>
                  <div
                    onClick={() => changeGroupByName("KPI")}
                    className={`filter_enterPrice_btnContainer_right ${
                      groupBy === "KPI" ? "active" : ""
                    } `}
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
                      {renderEnterpriseTotalsSection()}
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
                  <tr className="header-row">
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: "#0c4e99", color: "white" }}
                    >
                      Production (Gross)
                    </td>
                  </tr>
                  {generateMetricRow("gross")}

                  <tr className="header-row">
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: "#0c4e99", color: "white" }}
                    >
                      Collections
                    </td>
                  </tr>
                  {generateMetricRow("collections")}

                  <tr className="header-row">
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: "#0c4e99", color: "white" }}
                    >
                      Production Adjusted
                    </td>
                  </tr>
                  {generateMetricRow("adjusted")}

                  <tr className="header-row">
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: "#0c4e99", color: "white" }}
                    >
                      New Patients Seen
                    </td>
                  </tr>
                  {generateMetricRow("newPatientAdded")}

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
