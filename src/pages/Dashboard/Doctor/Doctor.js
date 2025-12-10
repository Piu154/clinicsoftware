import React, { useContext, useEffect, useRef, useState } from "react";
import { Card, Col, Container, Row, Button } from "react-bootstrap";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { FaFileDownload } from "react-icons/fa";
import { DownloadTableExcel } from "react-export-table-to-excel";
import Skeleton from "react-loading-skeleton";
import { useDispatch, useSelector } from "react-redux";
import { AlertTitle } from "@mui/material";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const Dashboard = () => {
  const tableRef = useRef(null);
  const [rowData, setRowData] = useState([]);
  const [groupBy, setGroupBy] = useState("Practice");
  const { doctorDashboardData, isLoadingDocotrDashboard } = useSelector(
    (state) => state.doctorDashboardtSlices
  );
  const dispatch = useDispatch();
  const changeGroupByName = (type) => {
    setGroupBy(type);
  };
  const { inputFields, startDate, endDate } = useContext(Context);
  useEffect(() => {
    if (doctorDashboardData && doctorDashboardData.length > 0) {
      setRowData(doctorDashboardData);
    } else {
      setRowData([]);
    }
  }, [doctorDashboardData]);
  const renderTableHeader = () => {
    if (!rowData || rowData.length === 0) {
      return (
        <tr>
          <th className="text-center text-white">KPI</th>
          <th className="text-center text-white">Total</th>
          <th className="text-center text-white">Average</th>
        </tr>
      );
    }

    const clinicWithMaxMonths = rowData.reduce((maxClinic, clinic) => {
      return clinic.months.length > maxClinic.months.length
        ? clinic
        : maxClinic;
    }, rowData[0]);

    const headers = clinicWithMaxMonths.months?.map((month, index) => {
      // console.log('monthName', month.monthName);
      return month.monthName || "";
    });

    return (
      <tr style={{ backgroundColor: "gray" }}>
        <th className="text-center" style={{ color: "white" }}>
          KPI
        </th>
        {headers?.map((month, index) => (
          <th
            style={{ padding: "10px 50px", color: "white" }}
            className="text-center"
            key={index}
          >
            {month || ""}
          </th>
        ))}
        <th className="text-center" style={{ color: "white" }}>
          Total
        </th>
        <th className="text-center" style={{ color: "white" }}>
          Average
        </th>
      </tr>
    );
  };

  const formatNumber = (amount) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  // Practice Table body***********************************************************************************
  const renderTableRows = () => {
    const clinicWithMaxMonths = rowData.reduce((maxClinic, clinic) => {
      return clinic.months.length > maxClinic.months.length
        ? clinic
        : maxClinic;
    }, rowData[0]);

    const maxMonths = clinicWithMaxMonths.months?.map((m) => m.monthName);

    return rowData?.map((clinic, clinicIndex) => {
      return (
        <React.Fragment key={clinicIndex}>
          {/* Clinic Row */}
          {groupBy === "Practice" && (
            <tr className="clinic-row">
              <td
                colSpan={maxMonths.length + 3}
                className="clinic-name"
                style={{
                  backgroundColor: "#002F6C",
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "16px",
                }}
              >
                {clinic.clinicName}
              </td>
            </tr>
          )}

          {clinic.months.length > 0 &&
            clinic.months[0].details?.map((provider, providerIndex) => {
              let totalCollections = 0;
              let totalUnearned = 0;
              let totalAvgCollections = 0;
              let monthCount = maxMonths.length;

              const monthlyValues = maxMonths?.map((month, i) => {
                const matchedMonth = clinic.months.find(
                  (m) => m.monthName === month
                );
                const matchedProvider = matchedMonth
                  ? matchedMonth.details.find(
                      (d) => d.provName === provider.provName
                    )
                  : null;

                const collection = matchedProvider
                  ? matchedProvider.collections
                  : 0;

                const avgCollection = matchedProvider
                  ? matchedProvider.avgCollections
                  : 0;

                totalCollections += collection;
                totalAvgCollections += avgCollection;

                return {
                  collection,
                  avgCollection,
                };
              });

              const avgCollections = (totalCollections / monthCount).toFixed(2);

              return (
                <React.Fragment key={providerIndex}>
                  {/* Provider Row */}
                  <tr>
                    <td
                      colSpan={maxMonths.length + 3}
                      style={{
                        backgroundColor: "#f3f3f3",
                        color: "#4C5C68",
                        fontWeight: "600",
                        fontSize: "14px",
                      }}
                    >
                      {provider.provName}
                    </td>
                  </tr>

                  {/* KPI Details */}
                  <tr>
                    <td>Collections</td>
                    {monthlyValues?.map((data, i) => (
                      <td key={i} className="text-right">
                        {formatNumber(data.collection)}
                      </td>
                    ))}
                    <td className="text-right">
                      {formatNumber(totalCollections)}
                    </td>
                    <td className="text-right">
                      {formatNumber(avgCollections)}
                    </td>
                  </tr>

                  <tr>
                    <td>Avg Collections</td>
                    {monthlyValues?.map((data, i) => (
                      <td key={i} className="text-right">
                        {formatNumber(data.avgCollection)}
                      </td>
                    ))}
                    <td className="text-right">
                      {formatNumber(totalAvgCollections)}
                    </td>
                    <td className="text-right">
                      {formatNumber(
                        (totalAvgCollections / monthCount).toFixed(2)
                      )}
                    </td>
                  </tr>
                </React.Fragment>
              );
            })}
        </React.Fragment>
      );
    });
  };

  // console.log('rowData', rowData);
  const months = [
    ...new Set(
      rowData?.flatMap((clinic) => clinic.months?.map((m) => m.monthName))
    ),
  ];
  const transformData = (rowData) => {
    const mapDetails = (key) => {
      return rowData?.map((clinic) => {
        const childData = clinic.months.flatMap((month) =>
          month.details?.map((detail) => ({
            provName: detail.provName,
            monthName: month.monthName,
            [key]: detail[key],
          }))
        );

        return {
          clinicName: clinic.clinicName,
          childData,
        };
      });
    };

    const demoData = [
      {
        title1: "Collections",
        title: "collections",
        data: mapDetails("collections"),
      },
      // {
      //   title1: 'Unearned Collections',
      //   title: 'unearnedCollections',
      //   data: mapDetails('unearnedCollections'),
      // },
      {
        title1: "Avg Collections",
        title: "avgCollections",
        data: mapDetails("avgCollections"),
      },
    ];

    return demoData;
  };

  // const formattedData = transformData(rowData);
  // console.log('formattedData', formattedData);
  //*********************************************************************************** KPI Table body
  const renderTableKPI = () => {
    const formattedData = transformData(rowData);

    return formattedData?.map((metric, metricIndex) => (
      <React.Fragment key={metricIndex}>
        {/* Metric Title Row */}
        <tr className="header-row">
          <td
            colSpan={months.length + 3}
            style={{ backgroundColor: "#0c4e99", color: "white" }}
          >
            {metric.title1.charAt(0).toUpperCase() + metric.title1.slice(1)}
          </td>
        </tr>

        {metric.data?.map((clinic, clinicIndex) => (
          <React.Fragment key={clinicIndex}>
            {/* Clinic Row */}
            <tr>
              <td
                colSpan={months.length + 3}
                style={{ backgroundColor: "#002F6C", color: "white" }}
              >
                {clinic.clinicName}
              </td>
            </tr>

            {clinic?.childData?.map((provider, providerIndex) => {
              let totalCollections = 0;
              let monthCount = months.length;

              // Calculate total and average for the provider
              months.forEach((month) => {
                const providerMonthData = clinic.childData.find(
                  (d) =>
                    d.provName === provider.provName && d.monthName === month
                );
                if (providerMonthData) {
                  totalCollections += providerMonthData[metric.title] || 0;
                }
              });

              const avgCollections = (totalCollections / monthCount).toFixed(2);

              return (
                <React.Fragment key={providerIndex}>
                  <tr>
                    <td style={{ color: "#4C5C68", fontWeight: "600" }}>
                      {provider.provName}
                    </td>

                    {months?.map((month, i) => {
                      const providerMonthData = clinic.childData.find(
                        (d) =>
                          d.provName === provider.provName &&
                          d.monthName === month
                      );
                      const value = providerMonthData
                        ? providerMonthData[metric.title]
                        : 0;
                      return (
                        <td key={i} className="text-right">
                          {formatNumber(value)}
                        </td>
                      );
                    })}

                    <td className="text-right">
                      {formatNumber(totalCollections)}
                    </td>

                    <td className="text-right">
                      {formatNumber(avgCollections)}
                    </td>
                  </tr>
                </React.Fragment>
              );
            })}
          </React.Fragment>
        ))}
      </React.Fragment>
    ));
  };
  const handleExport = () => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Doctor Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
  };

  return (
    <Container fluid className="mt-2">
      <div className="filter_dashboard_left_side d-flex align-items-center mb-2">
        <div className="mx-2">
          <FilterDashboard />
        </div>
      </div>
      <Card className="mt-3 p-3 rounded_md shadow-md">
        <Row>
          <Col>
            <div className="d-flex align-items-center justify-content-between">
              <div className="d-flex">
                <h6 className="text-secondary">Doctors</h6>
              </div>
              <div className="w-100 d-flex justify-content-end export-btn-wrapper">
                {rowData.length > 0 && (
                  <DownloadTableExcel
                    filename="DoctorReport"
                    sheet="ReportSheet"
                    currentTableRef={tableRef.current}
                  >
                    <Button
                      className="export-btn-responsive"
                      onClick={handleExport}
                    >
                      Export <FaFileDownload className="mx-1" />
                    </Button>
                  </DownloadTableExcel>
                )}
              </div>
            </div>
            <div className="d-flex filter_doctor">
              <p className="filter_doctor_title">Group by</p>
              <div className="filter_doctor_btnContainer">
                <div
                  onClick={() => changeGroupByName("Practice")}
                  className={`filter_doctor_btnContainer_left ${
                    groupBy === "Practice" ? "active" : ""
                  }`}
                >
                  <p className="m-0 p-0">Practice</p>
                </div>
                <div
                  onClick={() => changeGroupByName("KPI")}
                  className={`filter_doctor_btnContainer_middle ${
                    groupBy === "KPI" ? "active" : ""
                  }`}
                >
                  <p className="m-0 p-0">KPI</p>
                </div>
                <div
                  onClick={() => changeGroupByName("Provider")}
                  className={`filter_doctor_btnContainer_right ${
                    groupBy === "Provider" ? "active" : ""
                  }`}
                >
                  <p className="m-0 p-0">Provider</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
        {isLoadingDocotrDashboard ? (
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
              <div className="table-container">
                <table className="table table-bordered mt-3" ref={tableRef}>
                  <thead>{renderTableHeader()}</thead>
                  <tbody>
                    {rowData?.length === 0 ? (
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
              </div>
            ) : // Option 1: Render table for 'Practice'

            groupBy === "KPI" ? (
              <div className="table-container">
                {" "}
                <table className="table table-bordered mt-3" ref={tableRef}>
                  <thead>{renderTableHeader()}</thead>
                  <tbody>
                    {transformData?.length === 0 ? (
                      <tr>
                        <td colSpan={months.length + 3} className="text-center">
                          No data present here
                        </td>
                      </tr>
                    ) : (
                      renderTableKPI()
                    )}
                    {/* <tr className='header-row'>
                  <td
                    colSpan={months.length + 3}
                    style={{ backgroundColor: '#0c4e99', color: 'white' }}
                  >
                    Collections
                  </td>
                </tr>
                {generateMetricRow('collections')}
                */}
                  </tbody>
                </table>{" "}
              </div>
            ) : // Option 2: Render table for 'OtherCondition'

            groupBy === "Provider" ? (
              <div className="table-container">
                <table className="table table-bordered mt-3" ref={tableRef}>
                  <thead>{renderTableHeader()}</thead>
                  <tbody>
                    {rowData?.length === 0 ? (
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
              </div>
            ) : // Option 3: Render table for 'ThirdOption'

            null}
          </div>
        )}
      </Card>
    </Container>
  );
};

export default Dashboard;
