import React, { useState, useEffect, useRef } from 'react';
import Highcharts from 'highcharts';
import {
  Menu,
  Popover,
  Progress,
  Dropdown,
  Select,
  Typography,
  Tooltip,
} from 'antd';
import { BsThreeDots } from 'react-icons/bs';
import { FaChartPie, FaChartBar, FaChartLine } from 'react-icons/fa';
import { TiArrowSortedDown, TiArrowSortedUp } from 'react-icons/ti';
import { RxCross2 } from 'react-icons/rx';
import { FaArrowTurnDown, FaArrowUp } from 'react-icons/fa6';
import { FaArrowDown } from 'react-icons/fa6';
import { Card, Row, Col } from 'react-bootstrap';

const ProductionChart = () => {
  const [isPieChart, setIsPieChart] = useState(true);
  const chartRef = useRef(null);

  const contentReferenceSource = (
    <div className='help-popover-content'>
      <Typography.Title level={4} style={{ fontSize: '27px' }}>
        Breakdown of Dental Production by Referral Source
      </Typography.Title>
      <Typography.Paragraph>
        A detailed breakdown of dental practice production figures categorized
        by referral sources over time.
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>Production by Referral Source</strong>
        <br />
        This chart provides a detailed breakdown of production figures
        categorized by referral source within the dental practice. It utilizes
        data related to service types and service codes, which are crucial in
        understanding the contribution of different referral sources to the
        overall production.
        <ul>
          <li>
            {' '}
            <strong>Service Type: </strong>
            Each type of service provided, identified by the service_type field
            with values such as 'fee'.
          </li>
          <li>
            <strong>Service Code:</strong>
            Codes associated with each service type, identified by the
            service_code field.
          </li>
        </ul>
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>Parameters</strong>
        <br />
        The chart can be filtered by the following parameter:
        <br />
        <ul>
          <li>
            {' '}
            <strong>Time Range: </strong>
            Users can specify a time range to request data for a specific
            period, enhancing the relevance and accuracy of the analysis. <br />
          </li>
        </ul>
      </Typography.Paragraph>
      <Typography.Paragraph>
        This chart is a vital tool for dental practices using the Practice by
        Numbers software, providing insights into which referral sources are
        contributing most to the practiceâ€™s production. This can inform
        strategic decisions regarding marketing and partnership efforts.
      </Typography.Paragraph>
    </div>
  );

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
        legend: {
          enabled: false,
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
                name: '0',
                y: 1720,
                color: '#3182bd',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: '1',
                y: 5936,
                color: '#6baed6',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: '2',
                y: 929,
                color: '#9ecae1',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: '3',
                y: 429,
                color: '#c6dbef',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: '4',
                y: 429,
                color: '#e6550d',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: '5',
                y: 429,
                color: '#fd8d3c',
                states: { hover: { color: '#8e22ad' } },
              },
            ],
          },
        ],
      });
    } else {
      const pieData = [
        { name: '0', y: 1720, color: '#3182bd' },
        { name: '1', y: 5936, color: '#6baed6' },
        { name: '2', y: 929, color: '#9ecae1' },
        { name: '3', y: 429, color: '#c6dbef' },
        { name: '4', y: 429, color: '#e6550d' },
        { name: '5', y: 429, color: '#fd8d3c' },
      ];

      Highcharts.chart(chartRef.current, {
        chart: {
          type: 'column',
        },
        title: {
          text: 'Phone Volume',
          align: 'left',
        },
        xAxis: {
          categories: pieData?.map((data) => data.name), // Categories from pie chart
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
          tickInterval: 1000,
        },
        legend: {
          enabled: false,
        },
        tooltip: {
          useHTML: true,
          shared: true,
          backgroundColor: 'rgba(0, 0, 0, 0.95)',
          borderColor: 'transparent',
          borderRadius: 8,
          formatter: function () {
            return `
              <div style="padding: 10px; color: #fff;">
                <b>${this.x}</b>: ${this.y}
              </div>
            `;
          },
        },
        plotOptions: {
          column: {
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
            name: 'Phone Volume',
            data: pieData?.map((data) => ({
              y: data.y,
              color: data.color,
            })), // Data from pie chart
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
    <Card className='mt-3 p-3 rounded_md shadow-md mt-2 overflow-y-hidden'>
      <Row>
        <Col>
          <div className='d-flex align-items-center justify-content-between'>
            <div>
              <h6 className='font_bold'>Production by Reference Source</h6>
            </div>
            <div className='d-flex align-items-center gap-3'>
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
                      { label: <span>Show Detail Panel</span>, key: '1' },
                      {
                        label: (
                          <Popover
                            placement='bottomLeft'
                            overlayClassName='roi-custom-popover'
                            content={contentReferenceSource}
                            trigger='click'
                            overlayStyle={{
                              width: '800px' /* Adjust width as needed */,
                              height: '525px' /* Adjust height as needed */,
                              marginTop: '5.5rem',
                              marginLeft: '20rem',
                              border:
                                '1px solid #ccc' /* Border around the div */,
                              borderRadius: '5px' /* Rounded corners */,
                              boxShadow:
                                '0 4px 8px rgba(0, 0, 0, 0.1)' /* Subtle shadow */,
                              overflowY: 'auto' /* Enable vertical scrollbar */,
                              padding: '16px' /* Space inside the div */,
                              backgroundColor: '#fff' /* Background color */,

                              fontSize: '18px' /* Font size */,
                              lineHeight:
                                '1.5' /* Line height for readability */,
                            }}
                          >
                            <span>Help</span>
                          </Popover>
                        ),
                        key: '3',
                      },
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
          <div style={{ width: '125px' }}>
            <input
              className='filter_search border-0 px-2 py-1 rounded_md'
              type='text'
              placeholder='Call type'
              style={{
                width: '130px',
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
            <div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>0</span>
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
                <span>1</span>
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
                <span>2</span>
                <div
                  style={{
                    backgroundColor: '#9ecae1',
                    width: '15px',
                    height: '15px',
                    marginLeft: 'auto',
                  }}
                ></div>
              </div>
              <div className='d-flex align-items-center'>
                <input type='checkbox' className='me-2' readOnly />
                <span>3</span>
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
                <span>4</span>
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
                <span>5+</span>
                <div
                  style={{
                    backgroundColor: '#fd8d3c',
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

export default ProductionChart;
