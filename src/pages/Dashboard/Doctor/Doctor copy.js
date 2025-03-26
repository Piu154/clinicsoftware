import React, { useEffect, useRef, useState } from 'react';
import { Card, Col, Container, Row, Button } from 'react-bootstrap';
import FilterDashboard from '../dashboardHome/FilterDashboard';
import { FaFileDownload } from 'react-icons/fa';
import { DownloadTableExcel } from 'react-export-table-to-excel';
import Skeleton from 'react-loading-skeleton';
import { useSelector } from 'react-redux';
import { AlertTitle } from '@mui/material';

const Dashboard = () => {
  const tableRef = useRef(null);
  const [rowData, setRowData] = useState([]);
  const [groupBy, setGroupBy] = useState('Practice');
  const { doctorDashboardData, isLoadingDocotrDashboard } = useSelector(
    (state) => state.doctorDashboardtSlices
  );
  const changeGroupByName = (type) => {
    setGroupBy(type);
  };

  useEffect(() => {
    if (doctorDashboardData && doctorDashboardData.length > 0) {
      setRowData(doctorDashboardData);
    } else {
      setRowData([]);
    }
  }, [doctorDashboardData]);

  const renderTableHeader = () => {
    const months = rowData?.length
      ? rowData[0]?.months?.map((month) => month.monthName)
      : [];

    return (
      <tr style={{ backgroundColor: 'gray' }}>
        <th className='text-center'>KPI</th>
        {months?.map((month, index) => (
          <th
            style={{ padding: '10px 50px' }}
            className='text-center'
            key={index}
          >
            {month}
          </th>
        ))}
        <th className='text-center'>Total</th>
        <th className='text-center'>Average</th>
      </tr>
    );
  };

  const formatNumber = (amount) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  // Practice Table body***********************************************************************************
  const renderTableRows = () => {
    return rowData?.map((clinic, clinicIndex) => {
      // console.log('clinic.months.length', clinic.months.length);
      return (
        <React.Fragment key={clinicIndex}>
          {/* Clinic Row */}
          <tr className='clinic-row'>
            <td
              colSpan={clinic.months.length + 3}
              className='clinic-name'
              style={{
                backgroundColor: '#002F6C',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '16px',
              }}
            >
              {clinic.clinicName}
            </td>
          </tr>

          {clinic.months?.map((month, monthIndex) => (
            <React.Fragment key={monthIndex}>
              {month.details?.map((provider, providerIndex) => {
                // Calculate total and average for this provider across months
                let totalCollections = 0;
                let totalUnearned = 0;
                let totalAvgCollections = 0;
                let monthCount = clinic.months.length;

                clinic.months.forEach((m) => {
                  m.details.forEach((d) => {
                    if (d.provName === provider.provName) {
                      totalCollections += d.collections;
                      totalUnearned += d.unearnedCollections;
                      totalAvgCollections += d.avgCollections;
                    }
                  });
                });

                const avgCollections = (totalCollections / monthCount).toFixed(
                  2
                );

                return (
                  <React.Fragment key={providerIndex}>
                    {/* Provider Row */}
                    <tr>
                      <td
                        colSpan={clinic.months.length + 3}
                        style={{
                          color: '#4C5C68',
                          fontWeight: '600',
                          fontSize: '14px',
                        }}
                      >
                        {provider.provName}
                      </td>
                    </tr>

                    {/* KPI Details */}
                    <tr>
                      <td>Collections</td>
                      {clinic.months?.map((m, i) => (
                        <td key={i} className='text-right'>
                          {formatNumber(
                            m.details[providerIndex]?.collections || 0
                          )}
                        </td>
                      ))}
                      <td className='text-right'>
                        {formatNumber(totalCollections)}
                      </td>
                      <td className='text-right'>
                        {formatNumber(avgCollections)}
                      </td>
                    </tr>

                    <tr>
                      <td>Unearned Collections</td>
                      {clinic.months?.map((m, i) => (
                        <td key={i} className='text-right'>
                          {formatNumber(
                            m.details[providerIndex]?.unearnedCollections || 0
                          )}
                        </td>
                      ))}
                      <td className='text-right'>
                        {formatNumber(totalUnearned)}
                      </td>
                      <td className='text-right'>
                        {formatNumber((totalUnearned / monthCount).toFixed(2))}
                      </td>
                    </tr>

                    <tr>
                      <td>Avg Collections</td>
                      {clinic.months?.map((m, i) => (
                        <td key={i} className='text-right'>
                          {formatNumber(
                            m.details[providerIndex]?.avgCollections || 0
                          )}
                        </td>
                      ))}
                      <td className='text-right'>
                        {formatNumber(totalAvgCollections)}
                      </td>
                      <td className='text-right'>
                        {formatNumber(
                          (totalAvgCollections / monthCount).toFixed(2)
                        )}
                      </td>
                    </tr>
                  </React.Fragment>
                );
              })}
            </React.Fragment>
          ))}
        </React.Fragment>
      );
    });
  };

  console.log('rowData', rowData);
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
        title: 'collections',
        data: mapDetails('collections'),
      },
      {
        title: 'unearnedCollections',
        data: mapDetails('unearnedCollections'),
      },
      {
        title: 'avgCollections',
        data: mapDetails('avgCollections'),
      },
    ];

    console.log('demoData', demoData);
    return demoData;
  };

  // const formattedData = transformData(rowData);
  // console.log('formattedData', formattedData);
  //*********************************************************************************** KPI Table body
  const renderTableKPI = () => {
    const formattedData = transformData(rowData);
    console.log('formattedData', formattedData);

    return formattedData?.map((metric, metricIndex) => (
      <React.Fragment key={metricIndex}>
        {/* Metric Title Row */}
        <tr className='header-row'>
          <td
            colSpan={months.length + 3}
            style={{ backgroundColor: '#0c4e99', color: 'white' }}
          >
            {metric.title.charAt(0).toUpperCase() + metric.title.slice(1)}
          </td>
        </tr>

        {metric.data?.map((clinic, clinicIndex) => (
          <React.Fragment key={clinicIndex}>
            {/* Clinic Row */}
            <tr>
              <td
                colSpan={months.length + 3}
                style={{ backgroundColor: '#002F6C', color: 'white' }}
              >
                {clinic.clinicName}
              </td>
            </tr>

            {clinic.childData?.map((provider, providerIndex) => {
              let totalCollections = 0;
              let totalUnearned = 0;
              let totalAvgCollections = 0;
              let monthCount = months.length;

              // Loop through each month and sum up the relevant collections data
              months.forEach((month) => {
                const providerMonthData = clinic.childData.find(
                  (d) =>
                    d.provName === provider.provName && d.monthName === month
                );

                if (providerMonthData) {
                  totalCollections += providerMonthData.collections || 0;
                  totalUnearned += providerMonthData.unearnedCollections || 0;
                  totalAvgCollections += providerMonthData.avgCollections || 0;
                }
              });

              const avgCollections = (totalCollections / monthCount).toFixed(2);
              const avgUnearned = (totalUnearned / monthCount).toFixed(2);
              const avgAvgCollections = (
                totalAvgCollections / monthCount
              ).toFixed(2);

              return (
                <React.Fragment key={providerIndex}>
                  <tr>
                    <td style={{ color: '#4C5C68', fontWeight: '600' }}>
                      {provider.provName}
                    </td>

                    {months?.map((month, i) => {
                      // Find the matching month data
                      const providerMonthData = clinic.childData.find(
                        (d) =>
                          d.provName === provider.provName &&
                          d.monthName === month
                      );
                      const value = providerMonthData
                        ? providerMonthData[metric.title]
                        : 0;
                      return (
                        <td key={i} className='text-right'>
                          {formatNumber(value)}
                        </td>
                      );
                    })}

                    <td className='text-right'>
                      {formatNumber(totalCollections)}
                    </td>
                    <td className='text-right'>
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

  return (
    <Container fluid className='mt-2'>
      <div className='filter_dashboard_left_side d-flex align-items-center mb-2'>
        <div className='mx-2'>
          <FilterDashboard />
        </div>
      </div>
      <Card className='mt-3 p-3 rounded_md shadow-md'>
        <Row>
          <Col>
            <div className='d-flex align-items-center justify-content-between'>
              <div className='d-flex'>
                <h6 className='text-secondary'>Doctors</h6>
              </div>
              <div className='d-flex align-items-center gap-3'>
                {rowData.length > 0 ? (
                  <DownloadTableExcel
                    filename='EnterpriseReport'
                    sheet='ReportSheet'
                    currentTableRef={tableRef.current}
                  >
                    <Button>
                      Export
                      <FaFileDownload className='mx-1' />
                    </Button>
                  </DownloadTableExcel>
                ) : null}
              </div>
            </div>
            <div className='d-flex filter_doctor'>
              <p className='filter_doctor_title'>Group by</p>
              <div className='filter_doctor_btnContainer'>
                <div
                  onClick={() => changeGroupByName('Practice')}
                  className={`filter_doctor_btnContainer_left ${
                    groupBy === 'Practice' ? 'active' : ''
                  }`}
                >
                  <p className='m-0 p-0'>Practice</p>
                </div>
                <div
                  onClick={() => changeGroupByName('KPI')}
                  className={`filter_doctor_btnContainer_middle ${
                    groupBy === 'KPI' ? 'active' : ''
                  }`}
                >
                  <p className='m-0 p-0'>KPI</p>
                </div>
                <div
                  onClick={() => changeGroupByName('Provider')}
                  className={`filter_doctor_btnContainer_right ${
                    groupBy === 'Provider' ? 'active' : ''
                  }`}
                >
                  <p className='m-0 p-0'>Provider</p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
        {isLoadingDocotrDashboard ? (
          <Skeleton
            count={12}
            style={{ height: '3rem' }}
            baseColor='#f7f7f7'
            highlightColor='#D4D4D8'
            width='100%'
          />
        ) : (
          <div
            style={{
              width: '100%',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              overflowX: 'scroll',
            }}
          >
            {groupBy === 'Practice' ? (
              // Option 1: Render table for 'Practice'
              <table className='table table-bordered mt-3' ref={tableRef}>
                <thead>{renderTableHeader()}</thead>
                <tbody>
                  {rowData?.length === 0 ? (
                    <tr>
                      <td colSpan={months.length + 3} className='text-center'>
                        No data present here
                      </td>
                    </tr>
                  ) : (
                    renderTableRows()
                  )}
                </tbody>
              </table>
            ) : groupBy === 'KPI' ? (
              // Option 2: Render table for 'OtherCondition'
              <table className='table table-bordered mt-3' ref={tableRef}>
                <thead>{renderTableHeader()}</thead>
                <tbody>
                  {transformData?.length === 0 ? (
                    <tr>
                      <td colSpan={months.length + 3} className='text-center'>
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
              </table>
            ) : groupBy === 'Provider' ? (
              // Option 3: Render table for 'ThirdOption'
              <table className='table table-bordered mt-3' ref={tableRef}>
                <thead>{renderTableHeader()}</thead>
                <tbody>
                  <tr>
                    <td colSpan='3'></td>
                  </tr>
                </tbody>
              </table>
            ) : null}
          </div>
        )}
      </Card>
    </Container>
  );
};

export default Dashboard;
