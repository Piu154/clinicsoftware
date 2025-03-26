import React, { useState, useEffect } from 'react';
import { Select, Dropdown, Menu, Popover, Progress, Tooltip } from 'antd';
import { Container, Row, Col, Card, ProgressBar } from 'react-bootstrap';
import FilterDashboard from '../../dashboardHome/FilterDashboard';
import { BsThreeDots } from 'react-icons/bs';
import Highcharts from 'highcharts';
import { FaChartPie, FaChartBar, FaChartLine } from 'react-icons/fa';
import { FiMenu } from 'react-icons/fi';
import { PiGridFour } from 'react-icons/pi';
import AnalyticsPieChart from '../../../../UI/Chart/analyticsPieChart';
import { RxCross2 } from 'react-icons/rx';
import { FaArrowUp } from 'react-icons/fa6';
import { FaArrowDown } from 'react-icons/fa6';
const Analytics = () => {
  const { Option } = Select;
  const [isPieChart, setIsPieChart] = useState(true); // State to toggle between pie and bar chart

  const filterDateChange = (value) => {
    console.log('Filter Date Changed:', value);
  };

  const CompareChange = (value) => {
    console.log('Compare Changed:', value);
  };

  const filterDate = [
    { dateName: 'Today' },
    { dateName: 'Yesterday' },
    { dateName: 'Last Work Day' },
    { dateName: 'Month-to-date' },
    { dateName: 'Current Month' },
    { dateName: 'Current Week' },
    { dateName: 'Current Year' },
  ];

  const filterCompare = [
    { dateName: 'None' },
    { dateName: 'Auto' },
    { dateName: 'This Day Last Month' },
    { dateName: 'This Day Last Week' },
    { dateName: 'Last Work Day' },
  ];

  useEffect(() => {
    if (isPieChart) {
      Highcharts.chart('chart-container', {
        chart: {
          type: 'pie',
          events: {
            load: function () {
              const chart = this;
              const centerX = chart.plotWidth / 2 + chart.plotLeft;
              const centerY = chart.plotHeight / 2 + chart.plotTop;

              // Add central text
              chart.centralText = chart.renderer
                .text('7949', centerX, centerY)
                .css({
                  color: '#000',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  textAlign: 'center',
                  cursor: 'pointer',
                })
                .attr({
                  align: 'center',
                  zIndex: 5,
                })
                .add();

              const bbox = chart.centralText.getBBox();
              chart.centralText.attr({
                x: centerX - bbox.width / 8,
                y: centerY + bbox.height / 4,
              });

              const tooltip = document.createElement('div');
              tooltip.style.position = 'absolute';
              tooltip.style.pointerEvents = 'none';
              tooltip.style.backgroundColor = '#fff';
              tooltip.style.border = '1px solid #ccc';
              tooltip.style.borderRadius = '4px';
              tooltip.style.padding = '5px';
              tooltip.style.boxShadow = '0px 0px 6px rgba(0,0,0,0.1)';
              tooltip.style.fontSize = '12px';
              tooltip.style.visibility = 'hidden';
              tooltip.textContent = '7949';
              document.body.appendChild(tooltip);

              chart.centralText.element.addEventListener('mouseover', (e) => {
                tooltip.style.left = `${e.pageX + 10}px`;
                tooltip.style.top = `${e.pageY + 10}px`;
                tooltip.style.visibility = 'visible';
              });

              chart.centralText.element.addEventListener('mouseout', () => {
                tooltip.style.visibility = 'hidden';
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
            borderWidth: 0,
            dataLabels: {
              enabled: true,
              format: '{point.y}',
              distance: -20,
              style: {
                fontSize: '10px',
                fontWeight: 'bold',
                color: '#fff',
                textOutline: 'none',
              },
              connectorWidth: 0,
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
            name: 'Composition',
            colorByPoint: true,
            data: [
              {
                name: 'Segment 2',
                y: 1826,
                color: '#e67e22',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Segment 1',
                y: 816,
                color: '#d35400',
                states: { hover: { color: '#8e22ad' } },
              },
              {
                name: 'Segment 3',
                y: 6406,
                color: '#aed6f1',
                states: { hover: { color: '#8e22ad' } },
              },
            ],
          },
        ],
      });
    } else {
      Highcharts.chart('chart-container', {
        chart: {
          type: 'column',
        },
        title: {
          text: 'Phone Volume',
          align: 'left',
        },
        xAxis: {
          categories: [
            'Nov 03',
            'Tue 05',
            'Thu 07',
            'Sat 09',
            'Mon 11',
            'Wed 13',
            'Fri 15',
            'Tue 19',
            'Thu 21',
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
            const date = new Date(this.x);
            const formattedDate = Highcharts.dateFormat('%b %d, %Y', date);

            return `
              <div style="min-width: 180px; padding: 10px; border-radius: 8px; background-color: rgba(0, 0, 0, 0.85); color: #fff; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.2);">
                <div style="font-size: 14px; font-weight: bold; margin-bottom: 5px; text-align: center;">
                  ${formattedDate} 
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
            fontSize: '12px',
            color: '#fff',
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
            color: '#FF4500',
          },
          {
            name: 'Outgoing',
            data: [220, 150, 140, 660, 150, 360, 110],
            // color: "#e67e22",
            color: '#ADD8E6',
          },
          {
            name: 'Received',
            data: [50, 60, 80, 40, 50, 40, 60],
            color: '#e67e22',
          },
        ],
      });
    }
  }, [isPieChart]);

  const toggleChart = () => {
    setIsPieChart(!isPieChart);
  };
  const menu = (
    <Menu>
      <Menu.Item key='1'>Average Line</Menu.Item>
      <Menu.Item key='2'>Trend Line</Menu.Item>
      <Menu.Item key='3'>Overlay</Menu.Item>
      <Menu.Item key='4'>None</Menu.Item>
    </Menu>
  );
  return (
    <Container className='dashboard_section mt-2'>
      <div className='filter_dashboard_left_side d-flex align-items-center mb-2'>
        <div className='mr-2' style={{ marginBottom: '9px' }}>
          <Select className='' onChange={filterDateChange} placeholder='Today'>
            {filterDate?.map((item, index) => (
              <Option key={index} value={item.dateName}>
                {item.dateName}
              </Option>
            ))}
          </Select>
        </div>
        <div className='mx-2'>
          <FilterDashboard />
        </div>
        <div className='mx-2' style={{ marginBottom: '9px' }}>
          <Select
            className=''
            onChange={CompareChange}
            placeholder='Compare to'
          >
            {filterCompare?.map((item, index) => (
              <Option key={index} value={item.dateName}>
                {item.dateName}
              </Option>
            ))}
          </Select>
        </div>
      </div>
      <Card className='mt-3 p-3 rounded_md shadow-md'>
        <Row>
          <Col>
            <div className='d-flex align-items-center justify-content-between'>
              <div>
                <h6 className='text-secondary'>Phone Volume</h6>
              </div>
              <div className='d-flex align-items-center gap-3'>
                {!isPieChart && (
                  <Dropdown overlay={menu} trigger={['click']}>
                    <FaChartLine
                      style={{
                        fontSize: '17px',
                        cursor: 'pointer',
                      }}
                    />
                  </Dropdown>
                )}

                {/* Chart Toggle Icon */}
                {isPieChart ? (
                  <FaChartPie
                    onClick={toggleChart}
                    style={{ cursor: 'pointer' }}
                  />
                ) : (
                  <FaChartBar
                    onClick={toggleChart}
                    style={{ cursor: 'pointer' }}
                  />
                )}
                <Dropdown
                  placement='topRight'
                  arrow
                  trigger={['click']}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: '0' },
                        { label: <span>Add to Home Page</span>, key: '1' },
                        { label: <span>Show Detail Panel</span>, key: '3' },
                        {
                          label: (
                            <Popover
                              placement='bottomLeft'
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                            >
                              <span>Help</span>
                            </Popover>
                          ),
                          key: '4',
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
            className='d-flex align-items-start justify-content-between'
            style={{ gap: '20px', width: '100%' }}
          >
            {/* Left Chart Container */}
            <div
              id='chart-container'
              style={{ flex: 1, height: '200px', marginRight: '20px' }}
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
                className='d-flex align-items-center '
                style={{ gap: '10px', marginBottom: '15px' }}
              >
                <button
                  className='btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0'
                  style={{
                    width: '25px',
                    height: '25px',
                  }}
                >
                  <RxCross2 size={12} />
                </button>

                <button
                  className='btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0'
                  style={{
                    width: '25px',
                    height: '25px',
                  }}
                >
                  <i className='fas fa-check' style={{ fontSize: '16px' }}></i>
                </button>

                <button
                  className='btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0'
                  style={{
                    width: '25px',
                    height: '25px',
                  }}
                >
                  <FaArrowUp size={12} />
                </button>

                <button
                  className='btn btn-dark d-flex align-items-center justify-content-center rounded-circle p-0'
                  style={{
                    width: '25px',
                    height: '25px',
                  }}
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
                      backgroundColor: '#FF4500',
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

      <Row className='my-2'>
        <Col md={4}>
          <Card className='big_cards_card my-2 rounded_md p-3'>
            {/**card heading */}
            <div className='d-flex px-2 justify-content-between align-items-center'>
              <div>
                <h6 className='font_bold'>
                  Missed Calls During Business Hours
                </h6>
              </div>
              <div>
                <Tooltip placement='bottom' title='open details pannel'>
                  <PiGridFour
                    style={{ marginRight: '9px', fontSize: '1.2rem' }}
                  />
                </Tooltip>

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
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <BsThreeDots className='text_color' />
                </Dropdown>
              </div>
            </div>
            <div className='py-1 mb-2 progress_card'>
              <div className='d-flex mb-2 align-items-center justify-content-between px-2 '>
                <h5 className='progress_heading  text_color text-center'>
                  Missed Call Rate During Business Hours
                </h5>
                <Dropdown
                  className='mt-4'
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
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <BsThreeDots className='text_color hover_dots text-white' />
                </Dropdown>
              </div>
              <div className='py-1 progress_card'>
                <div
                  className='d-flex align-items-center py-2 justify-content-center'
                  style={{ gap: '55px' }}
                >
                  <span
                    className='font_bold'
                    style={{ fontSize: '1.5rem', marginRight: '36px' }}
                  >
                    78%
                  </span>
                  <div className='d-flex justify-content-around align-items-center'>
                    <Progress
                      type='dashboard'
                      percent={85}
                      width={80}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
              </div>

              <div
                className='d-flex justify-content-between align-items-center border-top phone-volume-container'
                style={{ height: '40px' }}
              >
                <strong style={{ fontWeight: 'bold', color: '#959bab' }}>
                  Phone Volume by Type
                </strong>
                <Dropdown
                  placement='topLeft'
                  arrow
                  trigger={['click']}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: '0' },
                        { label: <span>Add to Home Page</span>, key: '1' },
                        { label: <span>Show Detail Panel</span>, key: '2' },
                        {
                          label: (
                            <Popover
                              placement='bottomLeft'
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <FiMenu className='menu-icon' />
                </Dropdown>
              </div>

              <div
                className='d-flex justify-content-center margin-auto py-2'
                style={{ height: '150px' }}
              >
                <AnalyticsPieChart />
              </div>
              <Row className='hoverable-row border-bottom border-top py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Missed Call Return %
                </Col>
                <Col xs={3} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row border-bottom py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Missed Call Handled
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row border-bottom py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Avg Time(m) to Retu
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row  py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Potential NP Missed
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
            </div>
          </Card>
        </Col>
        <Col md={4}>
          <Card className='big_cards_card my-2 rounded_md p-3'>
            {/**card heading */}
            <div className='d-flex px-2 justify-content-between align-items-center'>
              <div>
                <h6 className='font_bold'>
                  Missed Calls During Business Hours
                </h6>
              </div>
              <div>
                <Tooltip placement='bottom' title='open details pannel'>
                  <PiGridFour
                    style={{ marginRight: '9px', fontSize: '1.2rem' }}
                  />
                </Tooltip>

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
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <BsThreeDots className='text_color' />
                </Dropdown>
              </div>
            </div>
            <div className='py-1 mb-2 progress_card'>
              <div className='d-flex mb-2 align-items-center justify-content-between px-2 '>
                <h5 className='progress_heading  text_color text-center'>
                  Missed Call Rate During Business Hours
                </h5>
                <Dropdown
                  className='mt-4'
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
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <BsThreeDots className='text_color hover_dots text-white' />
                </Dropdown>
              </div>
              <div className='py-1 progress_card'>
                <div
                  className='d-flex align-items-center py-2 justify-content-center'
                  style={{ gap: '55px' }}
                >
                  <span
                    className='font_bold'
                    style={{ fontSize: '1.5rem', marginRight: '36px' }}
                  >
                    78%
                  </span>
                  <div className='d-flex justify-content-around align-items-center'>
                    <Progress
                      type='dashboard'
                      percent={85}
                      width={80}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
              </div>

              <div
                className='d-flex justify-content-between align-items-center border-top phone-volume-container'
                style={{ height: '40px' }}
              >
                <strong style={{ fontWeight: 'bold', color: '#959bab' }}>
                  Phone Volume by Type
                </strong>
                <Dropdown
                  placement='topLeft'
                  arrow
                  trigger={['click']}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: '0' },
                        { label: <span>Add to Home Page</span>, key: '1' },
                        { label: <span>Show Detail Panel</span>, key: '2' },
                        {
                          label: (
                            <Popover
                              placement='bottomLeft'
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <FiMenu className='menu-icon' />
                </Dropdown>
              </div>

              <div
                className='d-flex justify-content-center margin-auto py-2'
                style={{ height: '150px' }}
              >
                <AnalyticsPieChart />
              </div>
              <Row className='hoverable-row border-bottom border-top py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Missed Call Return %
                </Col>
                <Col xs={3} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row border-bottom py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Missed Call Handled
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row border-bottom py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Avg Time(m) to Retu
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row  py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Potential NP Missed
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
            </div>
          </Card>
        </Col>
        <Col md={4}>
          <Card className='big_cards_card my-2 rounded_md p-3'>
            {/**card heading */}
            <div className='d-flex px-2 justify-content-between align-items-center'>
              <div>
                <h6 className='font_bold'>
                  Missed Calls During Business Hours
                </h6>
              </div>
              <div>
                <Tooltip placement='bottom' title='open details pannel'>
                  <PiGridFour
                    style={{ marginRight: '9px', fontSize: '1.2rem' }}
                  />
                </Tooltip>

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
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <BsThreeDots className='text_color' />
                </Dropdown>
              </div>
            </div>
            <div className='py-1 mb-2 progress_card'>
              <div className='d-flex mb-2 align-items-center justify-content-between px-2 '>
                <h5 className='progress_heading  text_color text-center'>
                  Missed Call Rate During Business Hours
                </h5>
                <Dropdown
                  className='mt-4'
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
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <BsThreeDots className='text_color hover_dots text-white' />
                </Dropdown>
              </div>
              <div className='py-1 progress_card'>
                <div
                  className='d-flex align-items-center py-2 justify-content-center'
                  style={{ gap: '55px' }}
                >
                  <span
                    className='font_bold'
                    style={{ fontSize: '1.5rem', marginRight: '36px' }}
                  >
                    78%
                  </span>
                  <div className='d-flex justify-content-around align-items-center'>
                    <Progress
                      type='dashboard'
                      percent={85}
                      width={80}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
              </div>

              <div
                className='d-flex justify-content-between align-items-center border-top phone-volume-container'
                style={{ height: '40px' }}
              >
                <strong style={{ fontWeight: 'bold', color: '#959bab' }}>
                  Phone Volume by Type
                </strong>
                <Dropdown
                  placement='topLeft'
                  arrow
                  trigger={['click']}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: '0' },
                        { label: <span>Add to Home Page</span>, key: '1' },
                        { label: <span>Show Detail Panel</span>, key: '2' },
                        {
                          label: (
                            <Popover
                              placement='bottomLeft'
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <FiMenu className='menu-icon' />
                </Dropdown>
              </div>

              <div
                className='d-flex justify-content-center margin-auto py-2'
                style={{ height: '150px' }}
              >
                <AnalyticsPieChart />
              </div>
              <Row className='hoverable-row border-bottom border-top py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Missed Call Return %
                </Col>
                <Col xs={3} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row border-bottom py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Missed Call Handled
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row border-bottom py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Avg Time(m) to Retu
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row  py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Potential NP Missed
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
            </div>
          </Card>
        </Col>
      </Row>
      <Row className='my-2'>
        <Col md={4}>
          <Card className='big_cards_card my-2 rounded_md p-3'>
            {/**card heading */}
            <div className='d-flex px-2 justify-content-between align-items-center'>
              <div>
                <h6 className='font_bold'>
                  Missed Calls During Business Hours
                </h6>
              </div>
              <div>
                <Tooltip placement='bottom' title='open details pannel'>
                  <PiGridFour
                    style={{ marginRight: '9px', fontSize: '1.2rem' }}
                  />
                </Tooltip>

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
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <BsThreeDots className='text_color' />
                </Dropdown>
              </div>
            </div>
            <div className='py-1 mb-2 progress_card'>
              <div className='d-flex mb-2 align-items-center justify-content-between px-2 '>
                <h5 className='progress_heading  text_color text-center'>
                  Missed Call Rate During Business Hours
                </h5>
                <Dropdown
                  className='mt-4'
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
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <BsThreeDots className='text_color hover_dots text-white' />
                </Dropdown>
              </div>
              <div className='py-1 progress_card'>
                <div
                  className='d-flex align-items-center py-2 justify-content-center'
                  style={{ gap: '55px' }}
                >
                  <span
                    className='font_bold'
                    style={{ fontSize: '1.5rem', marginRight: '36px' }}
                  >
                    78%
                  </span>
                  <div className='d-flex justify-content-around align-items-center'>
                    <Progress
                      type='dashboard'
                      percent={85}
                      width={80}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
              </div>

              <div
                className='d-flex justify-content-between align-items-center border-top phone-volume-container'
                style={{ height: '40px' }}
              >
                <strong style={{ fontWeight: 'bold', color: '#959bab' }}>
                  Phone Volume by Type
                </strong>
                <Dropdown
                  placement='topLeft'
                  arrow
                  trigger={['click']}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: '0' },
                        { label: <span>Add to Home Page</span>, key: '1' },
                        { label: <span>Show Detail Panel</span>, key: '2' },
                        {
                          label: (
                            <Popover
                              placement='bottomLeft'
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <FiMenu className='menu-icon' />
                </Dropdown>
              </div>

              <div
                className='d-flex justify-content-center margin-auto py-2'
                style={{ height: '150px' }}
              >
                <AnalyticsPieChart />
              </div>
              <Row className='hoverable-row border-bottom border-top py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Missed Call Return %
                </Col>
                <Col xs={3} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row border-bottom py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Missed Call Handled
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row border-bottom py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Avg Time(m) to Retu
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row  py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Potential NP Missed
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
            </div>
          </Card>
        </Col>
        <Col md={4}>
          <Card className='big_cards_card my-2 rounded_md p-3'>
            {/**card heading */}
            <div className='d-flex px-2 justify-content-between align-items-center'>
              <div>
                <h6 className='font_bold'>
                  Missed Calls During Business Hours
                </h6>
              </div>
              <div>
                <Tooltip placement='bottom' title='open details pannel'>
                  <PiGridFour
                    style={{ marginRight: '9px', fontSize: '1.2rem' }}
                  />
                </Tooltip>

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
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <BsThreeDots className='text_color' />
                </Dropdown>
              </div>
            </div>
            <div className='py-1 mb-2 progress_card'>
              <div className='d-flex mb-2 align-items-center justify-content-between px-2 '>
                <h5 className='progress_heading  text_color text-center'>
                  Missed Call Rate During Business Hours
                </h5>
                <Dropdown
                  className='mt-4'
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
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <BsThreeDots className='text_color hover_dots text-white' />
                </Dropdown>
              </div>
              <div className='py-1 progress_card'>
                <div
                  className='d-flex align-items-center py-2 justify-content-center'
                  style={{ gap: '55px' }}
                >
                  <span
                    className='font_bold'
                    style={{ fontSize: '1.5rem', marginRight: '36px' }}
                  >
                    78%
                  </span>
                  <div className='d-flex justify-content-around align-items-center'>
                    <Progress
                      type='dashboard'
                      percent={85}
                      width={80}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
              </div>

              <div
                className='d-flex justify-content-between align-items-center  phone-volume-container'
                style={{ height: '40px' }}
              >
                <strong
                  className='px-3'
                  style={{ fontWeight: 'bold', color: '#959bab' }}
                >
                  Call...
                </strong>
                <Dropdown
                  placement='topLeft'
                  arrow
                  trigger={['click']}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: '0' },
                        { label: <span>Add to Home Page</span>, key: '1' },
                        { label: <span>Show Detail Panel</span>, key: '2' },
                        {
                          label: (
                            <Popover
                              placement='bottomLeft'
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger='click'
                              style={{ zIndex: '9999999' }}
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
                  <FiMenu className='menu-icon' />
                </Dropdown>
              </div>

              <div className='d-flex   py-2 px-3' style={{ height: '150px' }}>
                <span style={{ fontSize: '40px' }}>93</span>
              </div>
              <Row className='hoverable-row border-bottom border-top py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Missed Call Return %
                </Col>
                <Col xs={3} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row border-bottom py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Missed Call Handled
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row border-bottom py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Avg Time(m) to Retu
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
              <Row className='hoverable-row  py-2 align-items-center'>
                <Col xs={6} className='text-end'>
                  Potential NP Missed
                </Col>
                <Col xs={0} className='text-start'>
                  0
                </Col>
                <Col xs={3} className='text-end'>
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
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger='click'
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='dots-icon' />
                  </Dropdown>
                </Col>
              </Row>
            </div>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Analytics;
