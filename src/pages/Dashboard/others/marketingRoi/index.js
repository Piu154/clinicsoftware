import React, { useState, useEffect } from 'react';
import {
  Col,
  Container,
  Row,
  ProgressBar,
  Card,
  Button,
  Form,
} from 'react-bootstrap';
import FilterDashboard from '../../dashboardHome/FilterDashboard';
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

import { FaUserPlus } from 'react-icons/fa';
import { FaUserCheck } from 'react-icons/fa';
import { MdOutlineShowChart } from 'react-icons/md';
import { FaFileWaveform } from 'react-icons/fa6';
import { PiGridFour } from 'react-icons/pi';
import { FiMenu } from 'react-icons/fi';
import { RxCross2 } from 'react-icons/rx';
import { FaArrowUp } from 'react-icons/fa6';
import { FaArrowDown } from 'react-icons/fa6';
import { FaChartPie, FaChartBar, FaChartLine } from 'react-icons/fa';
import Highcharts from 'highcharts';
import AppoinmentCnclChart from '../../../../UI/Chart/appoinmentCnclChart';
import AppoinmentFailedChart from '../../../../UI/Chart/appoinmentFailedChart';
import ProductionChart from '../../../../UI/Chart/productionChart';
import NewPatientProductionChart from '../../../../UI/Chart/newPatientProductionChart';
import AdjProductionChart from '../../../../UI/Chart/adjProductionChart';
import CollectionChart from '../../../../UI/Chart/collectionChart';

const MarketingRoi = () => {
  const [isPieChart, setIsPieChart] = useState(true);
  const [istreatmentChart, setIstreatmentChart] = useState(true);

  const toggleChart = () => {
    setIsPieChart(!isPieChart);
  };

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
          formatter: function () {
            return `<b>${this.key}:</b>  <b>${this.y}</b>`;
          },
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

  const menu = (
    <Menu>
      <Menu.Item key='1'>Average Line</Menu.Item>
      <Menu.Item key='2'>Trend Line</Menu.Item>
      <Menu.Item key='3'>Overlay</Menu.Item>
      <Menu.Item key='4'>None</Menu.Item>
    </Menu>
  );

  const filterDateChange = () => {};
  const filterDate = [
    { dateName: 'Today' },
    { dateName: 'Yesterday' },
    { dateName: 'Last Work Day' },
    { dateName: 'Month-to-date' },
    { dateName: 'Current Month' },
    { dateName: 'Current Week' },
    { dateName: 'Current Year' },
  ];

  const CompareChange = () => {};
  const filterCompare = [
    { dateName: 'None' },
    { dateName: 'Auto' },
    { dateName: 'This Day Last Month' },
    { dateName: 'This Day Last Week' },
    { dateName: 'Last Work Day' },
  ];

  const { Option } = Select;
  const content = (
    <div className='help-popover-content'>
      <Typography.Title level={4} style={{ fontSize: '27px' }}>
        KPI Name:New Patients Entered with Call Tracking Source
      </Typography.Title>
      <Typography.Paragraph>
        <strong>KPI Long Name:</strong>Call Tracking Source Originated New
        Patients Entered
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>KPI Description:</strong>
        <br />
        This KPI measures the number of new patients who contacted the dental
        office through call tracking sources and were subsequently entered or
        added into your practice management system. Call tracking sources could
        be specific phone numbers assigned to different marketing campaigns or
        channels to identify which source the new patient used to get in touch.
        <ul>
          <li>
            {' '}
            <strong>Relevance:</strong> This KPI helps in understanding the
            effectiveness of various marketing campaigns that use call tracking
            numbers, showing which efforts are successfully bringing in new
            patients.
          </li>{' '}
          <li>
            {' '}
            <strong>Actionable Insight:</strong> By analyzing this KPI, the
            dental office can allocate more resources to the marketing sources
            that are proven to attract new patients, optimizing their marketing
            budget and efforts.
          </li>
        </ul>
      </Typography.Paragraph>

      <Typography.Paragraph>
        <strong>Calculation</strong> <br />
        To calculate this KPI, follow these simple steps:
        <br />
        <ul>
          <li>
            Identify all the new patients entered into the practice management
            system within a specified period (e.g., a month).
          </li>
          <li>
            From these new patients, filter out those who used a call tracking
            source to contact the office.
          </li>
          <li>
            Count the number of new patients filtered in the previous step.
          </li>
        </ul>
        <strong>Formula:</strong>New Patients Entered with Call Tracking Source
        = (Total New Patients Using Call Tracking Source)
      </Typography.Paragraph>
      <Typography.Paragraph>
        By tracking this metric, the dental office gains valuable insights into
        which marketing channels are most effective in attracting new patients,
        allowing for better strategic decisions and improved patient acquisition
        strategies.
      </Typography.Paragraph>
    </div>
  );
  const patientsSeenContent = (
    <div className='help-popover-content'>
      <Typography.Title level={4} style={{ fontSize: '27px' }}>
        KPI Name: New Patients Seen with Call Tracking Source
      </Typography.Title>
      <Typography.Paragraph>
        <strong>KPI Long Name</strong> <br />
        Call Tracking Source Originated New Patients Seen
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>KPI Description:</strong>
        <br />
        This KPI measures the number of new patients who contacted the practice
        through a call tracking system and subsequently visited the practice for
        a consultation or treatment. It helps the dental office understand the
        effectiveness of their call tracking sources in attracting new patients.
        <ul>
          <li>
            {' '}
            <strong>Importance:</strong> This KPI is crucial for assessing
            marketing channels and optimizing them to gain more new patients
            through call tracking sources.
          </li>{' '}
          <li>
            {' '}
            <strong>Actionable Insight:</strong>By knowing the number of new
            patients who came from call tracking sources, the practice can
            adjust its marketing strategy to target successful sources more
            effectively.
          </li>
        </ul>
      </Typography.Paragraph>
      <Typography.Title level={5}>Calculation</Typography.Title>
      <Typography.Paragraph>
        To calculate this KPI, follow these simple steps:
        <br />
        <ul>
          <li>
            Identify all new patients who visited the practice within a specific
            time frame (e.g., a month).
          </li>
          <li>
            From this list, filter out those who initially contacted the
            practice through a call tracking source.
          </li>
          <li>Count the number of these patients.</li>
        </ul>
        <strong>Formula:</strong>New Patients Seen from Call Tracking Sources =
        Number of new patients seen in the practice who called from call
        tracking sources.
      </Typography.Paragraph>
      <Typography.Paragraph>
        This KPI helps the dental office to measure and analyze the
        effectiveness of call tracking in bringing new patients to the practice,
        providing valuable insights for improving marketing efforts.
      </Typography.Paragraph>
    </div>
  );

  const contentPatientProduction = (
    <div className='help-popover-content'>
      <Typography.Title level={4} style={{ fontSize: '27px' }}>
        New Patient Production with Call Tracking Source
      </Typography.Title>
      <Typography.Paragraph>
        Production from new patients originating from call tracking sources.
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>Details</strong>
        <br />
        This KPI tracks the revenue generated from new patients who contacted
        the dental office through call tracking sources. It helps in
        understanding the effectiveness of call tracking as a source of new
        patient acquisition.
        <ul>
          <li>
            {' '}
            <strong>New Patients:</strong>
            Number of new patients who have their first appointment within the
            reporting period and whose initial contact was through tracked
            calls.
          </li>
          <li>
            <strong>Call Tracking Sources:</strong>
            Different phone numbers or extensions used to track incoming calls
            for marketing and operational purposes.
          </li>
        </ul>
      </Typography.Paragraph>
      <Typography.Paragraph>
        Calculation
        <br />
        To calculate the New Patient Production with Call Tracking Source KPI,
        follow these steps:
        <br />
        <strong> Step 1: </strong>
        Identify all new patients within the period who first contacted the
        office via a call tracking source. <br />
        <strong>Step 2: </strong>
        Sum the total revenue generated from these new patients.
      </Typography.Paragraph>
      <Typography.Paragraph>
        Example:
        <br />
        If there are 10 new patients who were sourced through call tracking, and
        the total revenue generated from these patients is $5,000, then the KPI
        value would be:
        <br />
        <strong>KPI Value = $5,000 </strong> <br />
        This KPI is essential for measuring the success of marketing campaigns
        that use call tracking and helps in allocating marketing budgets more
        effectively.
      </Typography.Paragraph>
    </div>
  );

  const contentTreatmentPresented = (
    <div className='help-popover-content'>
      <Typography.Title level={4} style={{ fontSize: '27px' }}>
        New Patient Treatment Presented with Call Tracking Source
      </Typography.Title>
      <Typography.Paragraph>
        Treatment presented dollar amount from new patients originating from
        call tracking sources. Description
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>Description</strong>
        <br />
        This KPI measures the total dollar amount of treatments presented to new
        patients who were acquired through call tracking sources. It helps in
        understanding the financial contribution of marketing efforts tracked
        via call sources.
        <ul>
          <li>
            {' '}
            <strong>Purpose:</strong>
            To quantify the financial value presented to new patients that can
            be traced back to specific call tracking sources.
          </li>
          <li>
            <strong>Usage</strong>
            Useful for marketing analysis, budget allocation, and evaluating the
            effectiveness of call tracking in bringing valuable new patients.
          </li>
        </ul>
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>Calculation</strong>
        <br />
        The KPI is calculated by summing up the dollar amounts of all treatments
        presented to new patients who were acquired through call tracking
        sources.
        <br />
        <strong> Simple Math: </strong>
        If you have several new patients, each tied to a call tracking source,
        and the treatments presented to them total certain amounts, the sum of
        these amounts will be your KPI. <br />
        <ul>
          <li>
            {' '}
            If New Patient 1 has a treatment amount of $500, New Patient 2 has
            $700, and New Patient 3 has $300.
          </li>
          <li>Total Treatment Amount: $500 + $700 + $300 = $1500</li>
        </ul>
      </Typography.Paragraph>
      <Typography.Paragraph>
        This KPI provides insight into how effectively call tracking sources are
        bringing in new patients who are presented with treatment plans, helping
        the dental office to fine-tune their marketing strategies.
      </Typography.Paragraph>
    </div>
  );

  return (
    <>
      <Container className='dashboard_section mt-2'>
        <div className='filter_dashboard_left_side d-flex align-items-center mb-2'>
          <div className='mr-2 ' style={{ marginBottom: '9px' }}>
            <Select
              className=''
              onChange={filterDateChange}
              placeholder='Today'
            >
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

        {/* Card Section-------------------------------------------------> */}
        <div className='mt-1'>
          {/* <h6>
            <b style={{ marginLeft: '14px' }}>Call Volume</b>
          </h6> */}
          <div className='row  mt-9 '>
            <div className='col-md-3 col-sm-6'>
              <div className='p-4 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
                <div className='w-100 ' style={{ height: '131px' }}>
                  <FaUserPlus
                    className='incoming_ph_icon dash_icon'
                    style={{ fontSize: '2.3rem' }}
                  />

                  <div className='d-flex justify-content-between my-3'>
                    <strong className='text_color' style={{ fontSize: '1rem' }}>
                      <b>New Patients Entered</b>
                    </strong>

                    <div>
                      <Dropdown
                        cursor='pointer'
                        placement='topRight'
                        arrow
                        trigger={['click']}
                        overlay={
                          <Menu
                            items={[
                              {
                                label: <span>Add to Home Page</span>,
                                key: '0',
                              },
                              {
                                label: <span>Show Detail Panel</span>,
                                key: '1',
                              },
                              {
                                label: (
                                  <div>
                                    <Popover
                                      placement='bottomLeft'
                                      overlayClassName='roi-custom-popover'
                                      content={content}
                                      trigger='click'
                                      overlayStyle={{
                                        width:
                                          '800px' /* Adjust width as needed */,
                                        height:
                                          '525px' /* Adjust height as needed */,
                                        marginTop: '5.5rem',
                                        marginLeft: '20rem',
                                        border:
                                          '1px solid #ccc' /* Border around the div */,
                                        borderRadius:
                                          '5px' /* Rounded corners */,
                                        boxShadow:
                                          '0 4px 8px rgba(0, 0, 0, 0.1)' /* Subtle shadow */,
                                        overflowY:
                                          'auto' /* Enable vertical scrollbar */,
                                        padding:
                                          '16px' /* Space inside the div */,
                                        backgroundColor:
                                          '#fff' /* Background color */,

                                        fontSize: '18px' /* Font size */,
                                        lineHeight:
                                          '1.5' /* Line height for readability */,
                                        top: '0!important',
                                        left: '0!important',
                                      }}
                                    >
                                      <span>Help</span>
                                    </Popover>
                                  </div>
                                ),
                                key: '3',
                              },
                            ]}
                          />
                        }
                      >
                        <BsThreeDots className='text_color' />
                      </Dropdown>
                    </div>
                  </div>

                  <span className='font_bold ' style={{ fontSize: '1.5rem' }}>
                    0
                  </span>
                </div>
              </div>
            </div>
            <div className='col-md-3 col-sm-6'>
              <div className='p-4 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
                <div className='w-100' style={{ height: '131px' }}>
                  <FaUserCheck
                    className='outgoing_ph_icon dash_icon'
                    style={{ fontSize: '2.3rem' }}
                  />
                  <div className='d-flex justify-content-between my-3'>
                    <strong
                      className=' text_color'
                      style={{ fontSize: '1rem' }}
                    >
                      <b>New Patients Seen</b>{' '}
                    </strong>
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
                                  content={patientsSeenContent}
                                  trigger='click'
                                  style={{ zIndex: '9999999' }}
                                  overlayStyle={{
                                    width: '800px' /* Adjust width as needed */,
                                    height:
                                      '525px' /* Adjust height as needed */,
                                    marginTop: '5.5rem',
                                    marginLeft: '17rem',
                                    border:
                                      '1px solid #ccc' /* Border around the div */,
                                    borderRadius: '5px' /* Rounded corners */,
                                    boxShadow:
                                      '0 4px 8px rgba(0, 0, 0, 0.1)' /* Subtle shadow */,
                                    overflowY:
                                      'auto' /* Enable vertical scrollbar */,
                                    padding: '16px' /* Space inside the div */,
                                    backgroundColor:
                                      '#fff' /* Background color */,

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
                      <BsThreeDots className='text_color' />
                    </Dropdown>
                  </div>

                  <span className='font_bold ' style={{ fontSize: '1.5rem' }}>
                    0
                  </span>
                </div>
              </div>
            </div>
            <div className='col-md-3 col-sm-6'>
              <div className='p-4 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
                <div className='w-100' style={{ height: '131px' }}>
                  <MdOutlineShowChart
                    className='timer_icon dash_icon'
                    style={{ fontSize: '2.5rem' }}
                  />
                  <div className='d-flex justify-content-between my-3'>
                    <strong
                      className=' text_color'
                      style={{ fontSize: '1rem' }}
                    >
                      <b>New Patient Production</b>{' '}
                    </strong>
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
                                  content={contentPatientProduction}
                                  trigger='click'
                                  style={{ zIndex: '9999999' }}
                                  overlayStyle={{
                                    width: '800px' /* Adjust width as needed */,
                                    height:
                                      '525px' /* Adjust height as needed */,
                                    marginTop: '5.5rem',
                                    marginLeft: '20rem',
                                    border:
                                      '1px solid #ccc' /* Border around the div */,
                                    borderRadius: '5px' /* Rounded corners */,
                                    boxShadow:
                                      '0 4px 8px rgba(0, 0, 0, 0.1)' /* Subtle shadow */,
                                    overflowY:
                                      'auto' /* Enable vertical scrollbar */,
                                    padding: '16px' /* Space inside the div */,
                                    backgroundColor:
                                      '#fff' /* Background color */,

                                    fontSize: '18px' /* Font size */,
                                    lineHeight:
                                      '1.5' /* Line height for readability */,
                                    top: '5.5rem',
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
                      <BsThreeDots className='text_color' />
                    </Dropdown>
                  </div>
                  <span className='font_bold ' style={{ fontSize: '1.5rem' }}>
                    $
                  </span>
                </div>
              </div>
            </div>

            {/* card section ********************************************************** */}
            <div className='col-md-3 col-sm-6'>
              <div className='p-4 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
                <div className='w-100' style={{ height: '131px' }}>
                  <FaFileWaveform
                    className='timer_icon dash_icon'
                    style={{ fontSize: '2.3rem' }}
                  />
                  <div className='d-flex justify-content-between my-3'>
                    <strong
                      className=' text_color'
                      style={{ fontSize: '1rem' }}
                    >
                      <b>NP Treatment Presented</b>{' '}
                    </strong>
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
                                  content={contentTreatmentPresented}
                                  trigger='click'
                                  style={{ zIndex: '9999999' }}
                                  overlayStyle={{
                                    width: '800px' /* Adjust width as needed */,
                                    height:
                                      '525px' /* Adjust height as needed */,
                                    marginTop: '5.5rem',
                                    marginLeft: '20rem',
                                    border:
                                      '1px solid #ccc' /* Border around the div */,
                                    borderRadius: '5px' /* Rounded corners */,
                                    boxShadow:
                                      '0 4px 8px rgba(0, 0, 0, 0.1)' /* Subtle shadow */,
                                    overflowY:
                                      'auto' /* Enable vertical scrollbar */,
                                    padding: '16px' /* Space inside the div */,
                                    backgroundColor:
                                      '#fff' /* Background color */,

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
                      <BsThreeDots className='text_color' />
                    </Dropdown>
                  </div>
                  <span className='font_bold ' style={{ fontSize: '1.5rem' }}>
                    $
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PieChart Section-------------------------------------------------> */}
        <Row className='my-2'>
          <Col md={6}>
            <ProductionChart />
          </Col>
          <Col md={6}>
            <NewPatientProductionChart />
          </Col>
        </Row>

        <Row className='my-2'>
          <Col md={6}>
            <AdjProductionChart />
          </Col>
          <Col md={6}>
            <CollectionChart />
          </Col>
        </Row>

        <Card className='mt-3 p-3 rounded_md shadow-md'>
          <Row>
            <Col>
              <div className='d-flex align-items-center justify-content-between'>
                <div>
                  <h6 className='font_bold'>
                    Treatment Presented by Referral Source
                  </h6>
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
                                overlayClassName='roi-custom-popover'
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
                    <i
                      className='fas fa-check'
                      style={{ fontSize: '16px' }}
                    ></i>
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
          <Col md={6}>
            <AppoinmentCnclChart />
          </Col>
          <Col md={6}>
            <AppoinmentFailedChart />
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default MarketingRoi;
