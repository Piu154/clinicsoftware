import React, { useContext, useEffect, useRef, useState } from "react";
import { Dropdown, Menu, Select } from "antd";
import { Col, Container, Row, Card, Button } from "react-bootstrap";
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

const Dashboard = () => {
  const tableRef = useRef(null);
  const { Option } = Select;
  const [groupBy, setGroupBy] = useState("Practice");
  // const [groupBy, setGroupBy] = useState('KPI');

  const { inputFields } = useContext(Context);

  const [rowData, setRowData] = useState([]);
  const dispatch = useDispatch();
  const { enterPriseReportData, isLoadingEnterPrise } = useSelector(
    (state) => state.enterPriseReportSlices
  );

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
  const filterDate = [
    { dateName: "Today" },
    { dateName: "Yesterday" },
    { dateName: "Last Work Day" },
    { dateName: "Month-to-date" },
    { dateName: "Current Month" },
    { dateName: "Current Week" },
    { dateName: "Current Year" },
  ];

  const filterCompare = [
    { dateName: "None" },
    { dateName: "Auto" },
    { dateName: "This Day Last Month" },
    { dateName: "This Day Last Week" },
    { dateName: "Last Work Day" },
  ];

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

  const changeGroupByName = (type) => {
    setGroupBy(type);
  };

  return (
    <Container fluid className="mt-2 overflow-x-auto container-fluid">
      <div className="filter_dashboard_left_side d-flex align-items-center mb-2">
        <div className="mx-2">
          <FilterDashboard />
        </div>
      </div>

      {/* Main Content */}
      <Card className="mt-3 p-3 rounded_md shadow-md enterprise_card">
        <Row>
          <Col>
            <div className="d-flex align-items-center justify-content-between ">
              <div className="d-flex">
                <h6 className="text-secondary">Practices</h6>
              </div>

              <div className="d-flex align-items-center gap-3  ">
                {rowData.length > 0 ? (
                  <DownloadTableExcel
                    filename="EnterpriseReport"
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
              <table className="table table-bordered mt-3" ref={tableRef}>
                <thead>{renderTableHeader()}</thead>
                <tbody>
                  {rowData.length === 0 ? (
                    <tr>
                      <td colSpan={months.length + 3} className="text-center">
                        No data present here
                      </td>
                    </tr>
                  ) : (
                    renderTableRows()
                  )}
                </tbody>
              </table>
            ) : (
              <table className="table table-bordered mt-3" ref={tableRef}>
                <thead>{renderTableHeader()}</thead>
                <tbody>
                  {/* Gross Row */}
                  <tr className="header-row">
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: "#0c4e99", color: "white" }}
                    >
                      Production (Gross)
                    </td>
                  </tr>
                  {generateMetricRow("gross")}

                  {/* Collections Row */}
                  <tr className="header-row">
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: "#0c4e99", color: "white" }}
                    >
                      Collections
                    </td>
                  </tr>
                  {generateMetricRow("collections")}

                  {/* Unearned Collections Row */}
                  {/* <tr className='header-row'>
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: '#0c4e99', color: 'white' }}
                    >
                      Collections Excluding Unearned
                    </td>
                  </tr>
                  {generateMetricRow('unearnedCollections')} */}

                  {/* Adjusted Row */}
                  <tr className="header-row">
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: "#0c4e99", color: "white" }}
                    >
                      Production Adjusted
                    </td>
                  </tr>
                  {generateMetricRow("adjusted")}

                  {/* New Patients Row */}
                  <tr className="header-row">
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: "#0c4e99", color: "white" }}
                    >
                      New Patients Seen
                    </td>
                  </tr>
                  {generateMetricRow("newPatientAdded")}

                  {/* Avg Daily Office Row */}
                  <tr className="header-row">
                    <td
                      colSpan={months.length + 3}
                      style={{ backgroundColor: "#0c4e99", color: "white" }}
                    >
                      Avg. Collection/New Patient
                    </td>
                  </tr>
                  {generateMetricRow("avgCollections")}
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
