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

const AnalyticsChart5 = () => {
  const [isPieChart, setIsPieChart] = useState(true);
  const chartRef = useRef(null);
  const legendData = [
    { label: '11102', color: '#3182bd', value: 1720 },
    { label: '11104', color: '#6baed6', value: 5936 },
    { label: '11115', color: '#c6dbef', value: 729 },
    { label: '11106', color: '#e6550d', value: 1200 },
    { label: '11108', color: '#fdae6b', value: 800 },
    { label: '11109', color: '#fdd0a2', value: 400 },
    { label: '11110', color: '#31a354', value: 300 },
    { label: '11112', color: '#9e9ac8', value: 900 },
    { label: '11114', color: '#9e9ac8', value: 600 },
    { label: '11115', color: '#74c476', value: 500 },
    { label: '11116', color: '#a1d99b', value: 400 },
    { label: '11117', color: '#636363', value: 700 },
    { label: '11118', color: '#c6dbef', value: 350 },
    { label: '11119', color: '#e67e22', value: 450 },
    { label: '11120', color: '#a1d99b', value: 600 },
    { label: '11121', color: '#31a354', value: 800 },
  ];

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
          pointFormat: '{point.name}: <b>{point.y}</b>',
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
            name: 'Values',
            colorByPoint: true,
            data: legendData?.map((item) => ({
              name: item.label,
              y: item.value,
              color: item.color,
            })),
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
              <div style="min-width: 180px; padding: 10px; background-color: rgba(0, 0, 0, 0.85); color: #fff; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);">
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
            name: '11102',
            data: [100, 90, 85, 100, 110, 120, 115],
            color: '#FF7F50',
          },
          {
            name: '11103',
            data: [220, 150, 140, 660, 150, 360, 110],
            color: '#ff4500',
          },
          {
            name: '11104',
            data: [50, 60, 80, 40, 50, 40, 60],
            color: '#87CEEB',
          },
          {
            name: '11105',
            data: [220, 150, 140, 660, 150, 360, 110],
            color: '#87CEEB',
          },
          {
            name: '11106',
            data: [50, 60, 80, 40, 50, 40, 60],
            color: '#87CEEB',
          },
          {
            name: '11107',
            data: [220, 150, 140, 660, 150, 360, 110],
            color: '#fdd0a2',
          },
          {
            name: '11108',
            data: [50, 60, 80, 40, 50, 40, 60],
            color: '#9e9ac8',
          },
          {
            name: '11109',
            data: [220, 150, 140, 660, 150, 360, 110],
            color: '#74c476',
          },
          {
            name: '11104',
            data: [50, 60, 80, 40, 50, 40, 60],
            color: '#636363',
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
            <div style={{ height: '140px', overflow: 'auto' }}>
              {legendData?.map((item, index) => (
                <div key={index} className='d-flex align-items-center'>
                  <input type='checkbox' className='me-2' readOnly />
                  <span>{item.label}</span>
                  <div
                    style={{
                      backgroundColor: item.color,
                      width: '15px',
                      height: '15px',
                      marginLeft: '130px',
                    }}
                  ></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Row>
    </Card>
  );
};

export default AnalyticsChart5;
