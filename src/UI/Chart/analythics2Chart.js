import React, { useState, useEffect, useRef } from 'react';
import Highcharts from 'highcharts';
import { Dropdown, Menu, Tooltip } from 'antd';
import { BsThreeDots } from 'react-icons/bs';
import { FaChartPie, FaChartBar } from 'react-icons/fa';
import { TiArrowSortedDown, TiArrowSortedUp } from 'react-icons/ti';
import { RxCross2 } from 'react-icons/rx';
import { FaArrowTurnDown, FaArrowUp } from 'react-icons/fa6';
import { FaArrowDown } from 'react-icons/fa6';
import { Card, Row, Col } from 'react-bootstrap';

const Analytics2Chart = () => {
  const [isPieChart, setIsPieChart] = useState(true);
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
                x: centerX - bbox.width / 8,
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
            startAngle: -90,
            endAngle: 270,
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
            name: 'Categories',
            colorByPoint: true,
            data: [
              {
                name: 'Received',
                y: 1720,
                color: '#e67e22',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Missed',
                y: 5936,
                color: '#aed6f1',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Other',
                y: 729,
                color: '#d35400',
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
          categories: [
            'sunday',
            'monday',
            'tuesday',
            'wednesday',
            'thursday',
            'friday',
            'saturday',
          ],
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

            // Get the date and format it correctly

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
                enabled: false,
              },
            },
          },
        },
        series: [
          {
            name: 'Missed',
            data: [100, 90, 85, 100, 110, 120, 115],
            color: '#FF7F50',
          },
          {
            name: 'Outgoing',
            data: [220, 150, 140, 660, 150, 360, 110],
            color: '#ff4500',
          },
          {
            name: 'Received',
            data: [50, 60, 80, 40, 50, 40, 60],
            color: '#87CEEB',
          },
        ],
      });
    }
  }, [isPieChart]);

  const toggleChart = () => setIsPieChart(!isPieChart);

  const menu = (
    <Menu>
      <Menu.Item key='1'>
        <TiArrowSortedDown className='gap-2' style={{ fontSize: '25px' }} />
        Call Type
      </Menu.Item>
      <Menu.Item key='2'>
        <TiArrowSortedUp className='gap-2' style={{ fontSize: '25px' }} />
        Line
      </Menu.Item>
    </Menu>
  );

  return (
    <Card className='mt-3 p-3 rounded_md shadow-md mt-2'>
      <Row>
        <Col>
          <div className='d-flex align-items-center justify-content-between'>
            <div>
              <h6 className='text-secondary'>Volume By DoW</h6>
            </div>
            <div className='d-flex align-items-center gap-3'>
              <Dropdown overlay={menu} trigger={['click']}>
                <Tooltip placement='top' title='Drilldown order'>
                  <FaArrowTurnDown
                    style={{
                      fontSize: '17px',
                      cursor: 'pointer',
                    }}
                  />
                </Tooltip>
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
          className='d-flex align-items-start justify-content-between'
          style={{ gap: '20px', width: '100%' }}
        >
          {/* Left Chart Container */}
          <div
            ref={chartRef}
            style={{
              flex: 1,
              height: '200px',
              marginRight: '20px',
            }}
          />
          {/* Right Input and Legend Section */}
          <div style={{ flex: '0 0 230px' }}>
            {/* Input Box */}
            <input
              className='filter_search border-0 px-2 py-1 rounded_md'
              type='text'
              placeholder='Call type'
              style={{
                width: '230px',
                marginBottom: '15px',
                display: 'block',
              }}
            />

            {/* Buttons Section */}
            <div
              className='d-flex align-items-center'
              style={{ gap: '10px', marginBottom: '15px' }}
            >
              <button
                className='btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0'
                style={{ width: '25px', height: '25px' }}
              >
                <RxCross2 size={12} />
              </button>

              <button
                className='btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0'
                style={{ width: '25px', height: '25px' }}
              >
                <i className='fas fa-check' style={{ fontSize: '16px' }}></i>
              </button>

              <button
                className='btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0'
                style={{ width: '25px', height: '25px' }}
              >
                <FaArrowUp size={12} />
              </button>

              <button
                className='btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0'
                style={{ width: '25px', height: '25px' }}
              >
                <FaArrowDown size={12} />
              </button>
            </div>

            {/* Legend Section */}
            <div>
              <div className='d-flex align-items-center mb-2'>
                <input type='checkbox' className='me-2' readOnly />
                <span>Missed</span>
                <div
                  style={{
                    backgroundColor: '#ADD8E6',
                    width: '20px',
                    height: '20px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center mb-2'>
                <input type='checkbox' className='me-2' readOnly />
                <span>Outgoing</span>
                <div
                  style={{
                    backgroundColor: '#FF7F50',
                    width: '20px',
                    height: '20px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>Received</span>
                <div
                  style={{
                    backgroundColor: '#d35400',
                    width: '20px',
                    height: '20px',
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

export default Analytics2Chart;
