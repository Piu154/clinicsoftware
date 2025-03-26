import React, { useState } from 'react';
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
import { BsThreeDots } from 'react-icons/bs';
import { Menu, Popover, Progress, Dropdown, Select, Typography } from 'antd';
import { BsFillTelephoneInboundFill } from 'react-icons/bs';
import { BsFillTelephoneOutboundFill } from 'react-icons/bs';
import { ImClock } from 'react-icons/im';
import { AgGridReact } from 'ag-grid-react';
import { FaUserAlt, FaFilter } from 'react-icons/fa';
import { BiEditAlt } from 'react-icons/bi';
import Grid from '../../../../components/common/ModalGrid';
const CallLogs = () => {
  const [columnDefs] = useState([
    {
      width: 80,
      minWidth: 80,
      headerComponentFramework: () => (
        <div className='header-checkbox'>
          <input type='checkbox' />
        </div>
      ),
      checkboxSelection: true,
    },
    {
      headerName: 'Name',
      field: '',
      floatingFilter: true,
      filter: true,
      width: 180,
      minWidth: 180,
      cellRenderer: function (params) {
        return (
          <p className='ag_grid_caps cursors head_td '>
            {/* <div>{params.value}</div> */}
          </p>
        );
      },
    },
    {
      headerName: 'Call Type',
      field: '',
      floatingFilter: true,
      filter: true,
      width: 180,
      minWidth: 180,
      cellRenderer: function (params) {
        return (
          <p className='ag_grid_caps cursors head_td '>
            {/* <div>{params.value}</div> */}
          </p>
        );
      },
    },
    {
      headerName: 'Caller',
      field: '',
      floatingFilter: true,
      filter: true,
      width: 180,
      minWidth: 180,
      cellRenderer: function (params) {
        return (
          <p className='ag_grid_caps cursors head_td '>
            {/* <div>{params.value}</div> */}
          </p>
        );
      },
    },
    {
      headerName: 'Phone',
      field: '',
      floatingFilter: true,
      filter: true,
      width: 180,
      minWidth: 180,
      cellRenderer: function (params) {
        return (
          <p className='ag_grid_caps cursors head_td '>
            {/* <div>{params.value}</div> */}
          </p>
        );
      },
    },

    {
      headerName: 'Time',
      field: '',
      floatingFilter: true,
      filter: true,
      width: 180,
      minWidth: 180,
      cellRenderer: function (params) {
        return (
          <p className='ag_grid_caps cursors head_td '>
            {/* <div>{params.value}</div> */}
          </p>
        );
      },
    },
    {
      headerName: 'Duration',
      field: '',
      floatingFilter: true,
      filter: true,
      width: 180,
      minWidth: 180,
      cellRenderer: function (params) {
        return (
          <p className='ag_grid_caps cursors head_td '>
            {/* <div>{params.value}</div> */}
          </p>
        );
      },
    },
  ]);
  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 50,
    enableAutoSizeColumns: true,
    suppressSizeToFit: true,
  };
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
      <Typography.Title level={5}>
        KPI Name: All Calls IN (mins)
      </Typography.Title>
      <Typography.Paragraph>
        <strong>KPI Long Name:</strong> All Calls Incoming (mins)
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>KPI Description:</strong>
        <br />
        The "All Calls IN (mins)" KPI measures the total number of minutes spent
        on all incoming calls for the given time period. This helps in
        understanding the volume of time that the dental office team spends on
        managing inbound communications with patients and other stakeholders.
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>Purpose:</strong> To track and analyze the efficiency and
        workload associated with handling incoming calls.
        <br />
        <strong>Importance:</strong> Monitoring this KPI can help in resource
        allocation, improving patient experience, and optimizing call management
        processes.
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>KPI Calculation:</strong>
        <br />
        To calculate the total number of minutes spent on all incoming calls,
        simply add up the duration of each individual incoming call within the
        given time period. For example, if on a particular day, there are three
        incoming calls with durations of 5 minutes, 10 minutes, and 15 minutes
        respectively, the calculation would be:
        <br />
        <strong>Total Minutes = 5 + 10 + 15 = 30 minutes</strong>
      </Typography.Paragraph>
      <Typography.Paragraph>
        By tracking this KPI, dental office managers can gain insights into the
        demand for phone support, identify peak call times, and make informed
        decisions to improve staff scheduling and overall service quality.
      </Typography.Paragraph>
    </div>
  );
  const contentMinutes = (
    <div className='help-popover-content'>
      <Typography.Title level={5}>
        KPI Name: All Calls IN (mins)
      </Typography.Title>
      <Typography.Paragraph>
        <strong>KPI Long Name:</strong> All Calls Incoming (mins)
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>KPI Description:</strong>
        <br />
        The "All Calls IN (mins)" KPI measures the total number of minutes spent
        on all incoming calls for the given time period. This helps in
        understanding the volume of time that the dental office team spends on
        managing inbound communications with patients and other stakeholders.
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>Purpose:</strong> To track and analyze the efficiency and
        workload associated with handling incoming calls.
        <br />
        <strong>Importance:</strong> Monitoring this KPI can help in resource
        allocation, improving patient experience, and optimizing call management
        processes.
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>KPI Calculation:</strong>
        <br />
        To calculate the total number of minutes spent on all incoming calls,
        simply add up the duration of each individual incoming call within the
        given time period. For example, if on a particular day, there are three
        incoming calls with durations of 5 minutes, 10 minutes, and 15 minutes
        respectively, the calculation would be:
        <br />
        <strong>Total Minutes = 5 + 10 + 15 = 30 minutes</strong>
      </Typography.Paragraph>
      <Typography.Paragraph>
        By tracking this KPI, dental office managers can gain insights into the
        demand for phone support, identify peak call times, and make informed
        decisions to improve staff scheduling and overall service quality.
      </Typography.Paragraph>
    </div>
  );
  const contentAnswered = (
    <div className='help-popover-content'>
      <Typography.Title level={5}>
        KPI Name: All Calls IN (mins)
      </Typography.Title>
      <Typography.Paragraph>
        <strong>KPI Long Name:</strong> All Calls Incoming (mins)
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>KPI Description:</strong>
        <br />
        The "All Calls IN (mins)" KPI measures the total number of minutes spent
        on all incoming calls for the given time period. This helps in
        understanding the volume of time that the dental office team spends on
        managing inbound communications with patients and other stakeholders.
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>Purpose:</strong> To track and analyze the efficiency and
        workload associated with handling incoming calls.
        <br />
        <strong>Importance:</strong> Monitoring this KPI can help in resource
        allocation, improving patient experience, and optimizing call management
        processes.
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>KPI Calculation:</strong>
        <br />
        To calculate the total number of minutes spent on all incoming calls,
        simply add up the duration of each individual incoming call within the
        given time period. For example, if on a particular day, there are three
        incoming calls with durations of 5 minutes, 10 minutes, and 15 minutes
        respectively, the calculation would be:
        <br />
        <strong>Total Minutes = 5 + 10 + 15 = 30 minutes</strong>
      </Typography.Paragraph>
      <Typography.Paragraph>
        By tracking this KPI, dental office managers can gain insights into the
        demand for phone support, identify peak call times, and make informed
        decisions to improve staff scheduling and overall service quality.
      </Typography.Paragraph>
    </div>
  );
  const contentOutGoing = (
    <div className='help-popover-content'>
      <Typography.Title level={5}>
        KPI Name: All Calls IN (mins)
      </Typography.Title>
      <Typography.Paragraph>
        <strong>KPI Long Name:</strong> All Calls Incoming (mins)
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>KPI Description:</strong>
        <br />
        The "All Calls IN (mins)" KPI measures the total number of minutes spent
        on all incoming calls for the given time period. This helps in
        understanding the volume of time that the dental office team spends on
        managing inbound communications with patients and other stakeholders.
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>Purpose:</strong> To track and analyze the efficiency and
        workload associated with handling incoming calls.
        <br />
        <strong>Importance:</strong> Monitoring this KPI can help in resource
        allocation, improving patient experience, and optimizing call management
        processes.
      </Typography.Paragraph>
      <Typography.Paragraph>
        <strong>KPI Calculation:</strong>
        <br />
        To calculate the total number of minutes spent on all incoming calls,
        simply add up the duration of each individual incoming call within the
        given time period. For example, if on a particular day, there are three
        incoming calls with durations of 5 minutes, 10 minutes, and 15 minutes
        respectively, the calculation would be:
        <br />
        <strong>Total Minutes = 5 + 10 + 15 = 30 minutes</strong>
      </Typography.Paragraph>
      <Typography.Paragraph>
        By tracking this KPI, dental office managers can gain insights into the
        demand for phone support, identify peak call times, and make informed
        decisions to improve staff scheduling and overall service quality.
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

        <div className='mt-1'>
          <h6>
            <b style={{ marginLeft: '14px' }}>Call Volume</b>
          </h6>
          <div className='row  mt-9 '>
            <div className='col-md-3 col-sm-6'>
              <div className='p-4 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
                <div className='w-100 ' style={{ height: '131px' }}>
                  <BsFillTelephoneInboundFill className='incoming_ph_icon dash_icon' />

                  <div className='d-flex justify-content-between my-3'>
                    <strong className='text_color' style={{ fontSize: '1rem' }}>
                      <b>Incoming</b>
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
                                  <Popover
                                    placement='bottomRight'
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
                                      borderRadius: '5px' /* Rounded corners */,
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
                                      top: '0',
                                    }}
                                  >
                                    <span>Help</span>
                                  </Popover>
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
                    xxx
                  </span>
                </div>
              </div>
            </div>
            <div className='col-md-3 col-sm-6'>
              <div className='p-4 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
                <div className='w-100' style={{ height: '131px' }}>
                  <BsFillTelephoneOutboundFill className='outgoing_ph_icon dash_icon' />
                  <div className='d-flex justify-content-between my-3'>
                    <strong
                      className=' text_color'
                      style={{ fontSize: '1rem' }}
                    >
                      <b>Outgoing</b>{' '}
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
                                  placement='bottomRight'
                                  content={contentAnswered}
                                  trigger='click'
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
                                    top: '0',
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
                    xxx
                  </span>
                </div>
              </div>
            </div>
            <div className='col-md-3 col-sm-6'>
              <div className='p-4 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
                <div className='w-100' style={{ height: '131px' }}>
                  <ImClock className='timer_icon dash_icon' />
                  <div className='d-flex justify-content-between my-3'>
                    <strong
                      className=' text_color'
                      style={{ fontSize: '1rem' }}
                    >
                      <b>Total Minutes</b>{' '}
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
                                  placement='bottomRight'
                                  content={contentOutGoing}
                                  trigger='click'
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
                                    top: '0',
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
                  <span
                    className='font_bold '
                    style={{ fontSize: '1.5rem', marginRight: '188px' }}
                  >
                    xxx
                  </span>
                  {/**progressbar start------------- */}
                  <div className=' py-2 progress_card'>
                    <div className=''>
                      <ProgressBar
                        now={50}
                        className=''
                        style={{ height: '0.7rem', fontSize: '0.7rem' }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-md-3 col-sm-6'>
              <div className='p-4 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
                <div className='w-100' style={{ height: '131px' }}>
                  {/* <MdPhoneCallback  className='incoming_ph_icon dash_icon' /> */}
                  <div className='d-flex justify-content-between my-3'>
                    <strong
                      className=' text_color'
                      style={{ fontSize: '1rem' }}
                    >
                      <b>Answered %</b>{' '}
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
                                  class='ant-popover-content'
                                  placement='bottomRight'
                                  content={contentMinutes}
                                  trigger='click'
                                  overlayStyle={{
                                    width: '800px' /* Adjust width as needed */,
                                    height:
                                      '525px' /* Adjust height as needed */,
                                    marginTop: '5.5rem',
                                    marginLeft: '20rem',
                                    left: '0',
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
                                    top: '0',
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
                  {/* rounded progress  */}
                  <div className='py-1 progress_card'>
                    <div className='d-flex align-items-center py-2'>
                      <span
                        className='font_bold'
                        style={{ fontSize: '1.5rem', marginRight: '36px' }}
                      >
                        xxx
                      </span>
                      <div className='d-flex justify-content-around align-items-center'>
                        <Progress
                          type='dashboard'
                          percent={75}
                          width={80}
                          gapDegree={180}
                          strokeColor='rgb(69, 210, 185)'
                        />
                      </div>
                    </div>
                  </div>

                  {/* end rounded progress  */}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2nd section ********************************************************** */}
        <div>
          <Card className='mt-3 p-3 rounded_md shadow-md'>
            <Row>
              <Col className=''>
                <div className='d-flex align-items-center  justify-content-between'>
                  <h6 className='text-secondary'>Call Log (Max 10,000)</h6>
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
              </Col>
            </Row>

            {/* ag grid  */}
            <div>
              <div
                className='d-flex justify-content-between align-items-center '
                style={{ marginTop: '20px' }}
              >
                <div className='d-flex justify-content-between align-items-center gap-4'>
                  <Button className='  border-0 px-3 py-1 rounded_md'>
                    <span className='font_bold' style={{ fontSize: '16px' }}>
                      create
                    </span>
                    <span style={{ marginLeft: '5px' }}>
                      <BiEditAlt size={18} />
                    </span>
                  </Button>
                  <div
                    // onClick={() => setFilterShow(!filterShow)}
                    className='border rounded_md  cursors font-wight-bold px-3 py-1'
                  >
                    <FaFilter /> Filter
                  </div>
                </div>

                <div>
                  <input
                    className='filter_search border-0 px-2 py-1 rounded_md'
                    type='text'
                    placeholder='Search '
                  />
                </div>
              </div>

              <div
                className='ag-theme-alpine mt-4'
                style={{ height: '40vh', width: '100%', color: '#1b2a55' }}
              >
                <Grid columnDefs={columnDefs} defaultColDef={defaultColDef} />
              </div>
              <div className='filter-item mb-3 d-flex align-items-center'>
                <Form.Group className='d-flex align-items-center'>
                  <Form.Label style={{ marginRight: '9px', marginTop: '5px' }}>
                    Show
                  </Form.Label>
                  <Form.Select
                    defaultValue={10}
                    style={{
                      width: '90px',
                      marginTop: '5px',
                      borderRadius: '48px',
                    }}
                    className='user-select'
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                  </Form.Select>
                  <span style={{ color: '#636363', marginLeft: '4px' }}>
                    <b>entries</b>
                  </span>
                </Form.Group>
              </div>
              <div>
                <span style={{ color: '#636363' }}>
                  <b> Showing 0 to 0 of 0 entries</b>
                </span>
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </>
  );
};
export default CallLogs;
