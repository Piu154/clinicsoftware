import React, { useState, useEffect, useRef } from 'react';
import Highcharts from 'highcharts';
import { Dropdown, Menu, Tooltip } from 'antd';
import { BsThreeDots } from 'react-icons/bs';
import { FaChartPie, FaChartBar, FaChartLine } from 'react-icons/fa';
import { TiArrowSortedDown, TiArrowSortedUp } from 'react-icons/ti';
import { RxCross2 } from 'react-icons/rx';
import { FaArrowTurnDown, FaArrowUp } from 'react-icons/fa6';
import { FaArrowDown } from 'react-icons/fa6';
import { Card, Row, Col } from 'react-bootstrap';
import { FaRegClock } from 'react-icons/fa';
const AnalyticsChart4 = () => {
  const [isPieChart, setIsPieChart] = useState(true); // Toggle between pie and bar chart
  const chartRef = useRef(null);

  useEffect(() => {
    if (isPieChart) {
      Highcharts.chart(chartRef.current, {
        chart: {
          type: 'pie',
          events: {
            load: function () {
              const chart = this;
              const centerX = chart.plotWidth / 2 + chart.plotLeft;
              const centerY = chart.plotHeight / 2 + chart.plotTop;

              // Add central text
              chart.centralText = chart.renderer
                .text('8385', centerX, centerY)
                .css({
                  color: '#000',
                  fontSize: '8px',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  cursor: 'pointer',
                })
                .attr({
                  align: 'center',
                  zIndex: 5,
                })
                .add();

              // Adjust position of central text
              const bbox = chart.centralText.getBBox();
              chart.centralText.attr({
                x: centerX - bbox.width / 6,
                y: centerY + bbox.height / 4,
              });
            },
          },
        },
        title: {
          text: null,
        },
        tooltip: {
          formatter: function () {
            return `<b>${this.key}:</b>  <b>${this.y}</b>`;
          },
        },

        plotOptions: {
          pie: {
            innerSize: '45%',
            dataLabels: {
              enabled: true,
              format: '{point.y}',
              distance: -20,
              style: {
                fontSize: '8px',
                fontWeight: 'bold',
                color: '#fff',
                textOutline: 'none',
              },
            },
          },
        },
        series: [
          {
            name: 'Categories',
            colorByPoint: true,
            data: [
              {
                name: 'Aetna',
                y: 1720,
                color: '#3182bd',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Aetna Medicare',
                y: 3936,
                color: '#6baed6',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Ameritas',
                y: 729,
                color: '#c6dbef',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'BCBS Anthem',
                y: 1720,
                color: '#e6550d',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'BCBS Ten',
                y: 3936,
                color: '#fdae6b',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Blue Cross Blue Schield',
                y: 729,
                color: '#fdd0a2',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'BlueDental',
                y: 1720,
                color: '#31a354',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Cigna',
                y: 3936,
                color: '#9e9ac8',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Compbenefits',
                y: 729,
                color: '#9e9ac8',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Delta Dental of California',
                y: 1520,
                color: '#74c476',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Delta Dental of California',
                y: 1520,
                color: '#a1d99b',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Delta Dental of California',
                y: 1120,
                color: '#636363',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Delta Dental of California',
                y: 1120,
                color: '#d9d9d9',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Delta Dental of California',
                y: 920,
                color: '#3182bd',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Envolve-Dental-Ambetter',
                y: 920,
                color: '#c6dbef',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'UMR',
                y: 1720,
                color: '#e67e22',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'United Health Care Chip',
                y: 920,
                color: '#a1d99b',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'United HealthCare',
                y: 920,
                color: '#31a354',
                states: { hover: { color: '#8e22ad' } },
              },
            ],
          },
        ],
      });
    } else {
      Highcharts.chart(chartRef.current, {
        chart: {
          type: 'column',
        },
        title: {
          text: 'Phone Volume',
          align: 'left',
        },
        xAxis: {
          categories: ['Nov 24', 'Mon 25', 'Tue 26', 'Wed 27', 'Thu 28'],
          gridLineWidth: 0,
          lineWidth: 1,
          lineColor: '#000',
        },
        yAxis: {
          min: 0,
          title: {
            text: null,
          },
          gridLineWidth: 0,
          lineWidth: 1,
          lineColor: '#000',
          tickInterval: 50,
          stackLabels: {
            enabled: false,
          },
        },
        legend: {
          enabled: true,
        },
        tooltip: {
          useHTML: true,
          shared: true,
          backgroundColor: 'rgba(0, 0, 0, 0.95)',
          borderColor: 'transparent',
          borderRadius: 8,
          formatter: function () {
            let total = this.points.reduce((sum, point) => sum + point.y, 0);

            return `
              <div style="min-width: 180px; padding: 10px; border-radius: 8px; background-color: rgba(0, 0, 0, 0.85); color: #fff; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);">
                <div style="font-size: 14px; font-weight: bold; margin-bottom: 5px; text-align: center;">
               
                </div>
                <div style="font-size: 13px; margin-bottom: 5px; font-weight: 600; display: flex; justify-content: space-between;">
                  <span>Total:</span>
                  <span>${total}</span>
                </div>
                ${this.points
                  ?.map(
                    (point) => `
                    <div style="display: flex; justify-content: space-between; margin-bottom: 4px; font-size: 13px;">
                      <span style="color: ${
                        point.series.color
                      }; font-weight: bold;">${point.series.name}</span>
                      <span>${point.y} (${((point.y / total) * 100).toFixed(
                      0
                    )}%)</span>
                    </div>
                  `
                  )
                  .join('')}
              </div>
            `;
          },
          style: {
            fontSize: '8px',
          },
        },
        plotOptions: {
          column: {
            stacking: 'normal',
            dataLabels: {
              enabled: true,
              style: {
                fontSize: '11px',
              },
            },
            states: {
              hover: {
                enabled: true,
                brightness: 0.1,
                halo: {
                  size: 10,
                },
              },
            },
          },
        },
        series: [
          {
            name: 'Missed',
            data: '0,0',
            color: '#FF7F50',
          },
          {
            name: 'Outgoing',
            data: '',
            color: '#ff4500',
          },
          {
            name: 'Received',
            data: '',
            color: '#87CEEB',
          },
        ],
      });
    }
  }, [isPieChart]);

  const toggleChart = () => setIsPieChart(!isPieChart);

  const menu = (
    <Menu>
      <Menu.Item key='1'>Year-Over-Year-Change</Menu.Item>
      <Menu.Item key='2'>Trend Line</Menu.Item>
      <Menu.Item key='3'>Average</Menu.Item>
      <Menu.Item key='4'>None</Menu.Item>
      <Menu.Item key='5'>3-Month Moving Average</Menu.Item>
      <Menu.Item key='6'>None</Menu.Item>
    </Menu>
  );
  const menuu = (
    <Menu>
      <Menu.Item key='1'>6 months</Menu.Item>
      <Menu.Item key='2'>12 months</Menu.Item>
      <Menu.Item key='3'>18 months</Menu.Item>
      <Menu.Item key='4'>24 months</Menu.Item>
      <Menu.Item key='4'>none</Menu.Item>
    </Menu>
  );

  return (
    <Card
      className='mt-3 p-3 rounded_md shadow-md mt-2 overflow'
      style={{ height: '300px' }}
    >
      <Row>
        <Col>
          <div className='d-flex align-items-center justify-content-between'>
            <div>
              <h6 className='text-secondary'>Number of Rings Before Answer</h6>
            </div>
            <div className='d-flex align-items-center gap-3'>
              <Dropdown overlay={menuu} trigger={['click']}>
                <FaRegClock
                  style={{
                    fontSize: '17px',
                    cursor: 'pointer',
                  }}
                />
              </Dropdown>

              <Dropdown overlay={menu} trigger={['click']}>
                <FaChartLine
                  style={{
                    fontSize: '17px',
                    cursor: 'pointer',
                  }}
                />
              </Dropdown>

              {/* Chart Toggle Icon */}
              {isPieChart ? (
                <Tooltip placement='top' title='Show as pie chart'>
                  <FaChartPie
                    onClick={toggleChart}
                    style={{ cursor: 'pointer' }}
                  />
                </Tooltip>
              ) : (
                <Tooltip placement='top' title='Show as bar chart'>
                  <FaChartBar
                    onClick={toggleChart}
                    style={{ cursor: 'pointer' }}
                  />
                </Tooltip>
              )}

              <Dropdown
                placement='topRight'
                arrow
                trigger={['click']}
                overlay={() => (
                  <Menu
                    items={[
                      { label: <span>Add to Home Page</span>, key: '0' },
                      { label: <span>Show data</span>, key: '1' },
                    ]}
                  />
                )}
              >
                <BsThreeDots className='text_color cursors ms-auto' />
              </Dropdown>
            </div>
          </div>
        </Col>
      </Row>
      <Row className='my-3'>
        <div
          className='d-flex align-items-start '
          style={{ gap: '30px', width: '100%' }}
        >
          {/* Left Chart Container */}
          <div
            ref={chartRef}
            style={{
              height: '200px',
            }}
          ></div>
          {/* Right Input and Legend Section */}
          <div style={{ width: '152px' }}>
            <input
              className='filter_search border-0 px-2 py-1 rounded_md'
              type='text'
              placeholder='Call type'
              style={{
                width: '153px',
                marginBottom: '15px',
                display: 'block',
              }}
            />

            <div
              className='d-flex align-items-center'
              style={{ gap: '10px', marginBottom: '15px' }}
            >
              <button
                className='btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0'
                style={{ width: '20px', height: '20px' }}
              >
                <RxCross2 size={12} />
              </button>

              <button
                className='btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0'
                style={{ width: '20px', height: '20px' }}
              >
                <i className='fas fa-check' style={{ fontSize: '16px' }}></i>
              </button>

              <button
                className='btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0'
                style={{ width: '20px', height: '20px' }}
              >
                <FaArrowUp size={12} />
              </button>

              <button
                className='btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0'
                style={{ width: '20px', height: '20px' }}
              >
                <FaArrowDown size={12} />
              </button>
            </div>

            {/* Legend Section */}
            <div style={{ height: '140px', overflow: 'auto' }}>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>Aetna</span>
                <div
                  style={{
                    backgroundColor: '#3182bd',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center '>
                <input type='checkbox' className='me-2' readOnly />
                <span>Aetna</span>
                <div
                  style={{
                    backgroundColor: '#6baed6',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>Ameritas</span>
                <div
                  style={{
                    backgroundColor: '#c6dbef',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>BCBS</span>
                <div
                  style={{
                    backgroundColor: '#e6550d',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>BCBS</span>
                <div
                  style={{
                    backgroundColor: '#fdae6b',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>Blue Cross</span>
                <div
                  style={{
                    backgroundColor: '#fdd0a2',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>BlueDental</span>
                <div
                  style={{
                    backgroundColor: '#31a354',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>Cigna</span>
                <div
                  style={{
                    backgroundColor: '#9e9ac8',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>Compbenefits</span>
                <div
                  style={{
                    backgroundColor: '#9e9ac8',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>Delta</span>
                <div
                  style={{
                    backgroundColor: '#74c476',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>Delta Dental</span>
                <div
                  style={{
                    backgroundColor: '#a1d99b',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>Deltal</span>
                <div
                  style={{
                    backgroundColor: '#636363',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>Envolve</span>
                <div
                  style={{
                    backgroundColor: '#c6dbef',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>UMR</span>
                <div
                  style={{
                    backgroundColor: '#e67e22',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>United</span>
                <div
                  style={{
                    backgroundColor: '#a1d99b',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>United</span>
                <div
                  style={{
                    backgroundColor: '#31a354',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </Row>
    </Card>
  );
};

export default AnalyticsChart4;
