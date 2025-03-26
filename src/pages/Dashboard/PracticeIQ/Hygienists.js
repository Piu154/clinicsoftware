import { Dropdown, Menu, Progress, Select, DatePicker, Popover } from 'antd';
import React from 'react';
import {
  Card,
  Col,
  Container,
  ProgressBar,
  Row,
  Button,
} from 'react-bootstrap';
import { BsFillCalendar2CheckFill, BsThreeDots } from 'react-icons/bs';
import { FaHandshake } from 'react-icons/fa';
import { MdOutlineAttachMoney } from 'react-icons/md';
import { RiMoneyDollarBoxFill } from 'react-icons/ri';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { useRef } from 'react';
import { useState } from 'react';
import Search from 'antd/lib/input/Search';

const Hygienists = () => {
  const gridRef = useRef();
  const { RangePicker } = DatePicker;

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

  const { Option } = Select;
  const [rowData, setRowData] = useState([]);

  const onSearch = (value) => console.log(value);

  function handleChange(value) {
    console.log(`selected ${value}`);
  }

  const CompareChange = (value) => {
    console.log('value', value);
  };
  const filterDateChange = (value) => {
    console.log('value', value);
  };
  const DatePikerChange = (date, dateString) => {
    console.log('date', date, dateString);
  };

  const children = [];
  for (let i = 10; i < 36; i++) {
    children.push(
      <Option key={i.toString(36) + i}>{i.toString(36) + i}</Option>
    );
  }

  const [columnDefs] = useState([
    {
      headerName: 'Patient',
      field: 'firstName',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors head_td '>{params.value}</p>;
      },
    },
    {
      headerName: 'Current',
      field: 'email',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='  cursors '>{params.value}</p>;
      },
    },
    {
      headerName: '30 Days',
      field: 'address',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='  '>{params.value}</p>;
      },
    },
    {
      headerName: '60 Days',
      field: 'city',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors '>{params.value}</p>;
      },
    },
    {
      headerName: '90 Days',
      field: 'zipCode',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors '>{params.value}</p>;
      },
    },
    {
      headerName: 'Due Now',
      field: 'zipCode',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors '>{params.value}</p>;
      },
    },
    {
      headerName: 'Last Seen',
      field: 'zipCode',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors '>{params.value}</p>;
      },
    },
    {
      headerName: 'Last Payment',
      field: 'zipCode',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors '>{params.value}</p>;
      },
    },
  ]);

  const defaultColDef = {
    //  filter: true,
    //  sortable: true,
    //  floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
  };

  const onGridReady = (params) => {
    // gridApi = params.api;
    setRowData([]);
  };
  return (
    <>
      <Container className='dashboard_section mt-4'>
        <div className='filter_dashboard_left_side d-flex align-items-center mb-2'>
          <div className='mr-2 '>
            <Select
              className=''
              onChange={filterDateChange}
              defaultValue='Today'
            >
              {filterDate?.map((item, index) => (
                <Option key={index} value={item.dateName}>
                  {item.dateName}{' '}
                </Option>
              ))}
            </Select>
          </div>
          <div className='mx-2'>
            <RangePicker onChange={DatePikerChange} className='rounded' />
          </div>
          <div className='mx-2'>
            <Select
              className=''
              onChange={CompareChange}
              placeholder='Compare to'
            >
              {filterCompare?.map((item, index) => (
                <Option key={index} value={item.dateName}>
                  {item.dateName}{' '}
                </Option>
              ))}
            </Select>
          </div>
          <div className='mx-2'>
            <Select
              mode='multiple'
              // style={{ width: '50%', }}
              placeholder='Hygienists'
              // defaultValue={['a10', 'c12']}
              onChange={handleChange}
            >
              {children}
            </Select>
          </div>
        </div>
        <div className='mb-2'>
          <strong>Basics</strong>
          <Row className='justify-content-center mt-3'>
            <Col lg={3} md={6} className=''>
              <div className='p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
                <div className='w-100'>
                  <BsFillCalendar2CheckFill className='clock_icon dash_icon' />
                  <div className='d-flex justify-content-between my-3'>
                    <strong className=' text_color'>Gross</strong>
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
                                  style={{ zIndex: '9999999' }}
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
                      <BsThreeDots className='text_color cursors' />
                    </Dropdown>
                  </div>
                  <div className='mt-2'>
                    <h4 className=' text-start d-flex mb-1'>
                      {' '}
                      <strong className=' text_color mb-1'>$</strong> 290,954
                    </h4>
                    <ProgressBar
                      now={75}
                      label={`${75}%`}
                      className='my-2'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
              </div>
            </Col>
            <Col lg={3} md={6} className=''>
              <div className='p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
                <div className='w-100'>
                  <RiMoneyDollarBoxFill className='clock_icon dash_icon' />
                  <div className='d-flex justify-content-between my-3'>
                    <strong className=' text_color'>Adjusted</strong>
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
                                  style={{ zIndex: '9999999' }}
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
                      <BsThreeDots className='text_color cursors' />
                    </Dropdown>
                  </div>
                  <div className='mt-2'>
                    <h4 className=' text-start d-flex mb-1'>
                      {' '}
                      <strong className=' text_color mb-1'>$</strong> 290,013
                    </h4>
                    <ProgressBar
                      now={75}
                      label={`${75}%`}
                      className='my-2'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
              </div>
            </Col>
            <Col lg={3} md={6} className=''>
              <div className='p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
                <div className='w-100'>
                  <MdOutlineAttachMoney className='clock_icon dash_icon' />
                  <div className='d-flex justify-content-between my-3'>
                    <strong className=' text_color'>Collection</strong>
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
                                  style={{ zIndex: '9999999' }}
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
                      <BsThreeDots className='text_color cursors' />
                    </Dropdown>
                  </div>
                  <div className='mt-2'>
                    <h4 className=' text-start d-flex mb-1'>
                      {' '}
                      <strong className=' text_color mb-1'>$</strong> 356,948
                    </h4>
                    <ProgressBar
                      now={75}
                      label={`${75}%`}
                      className='my-2'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
              </div>
            </Col>
            <Col lg={3} md={6} className=''>
              <div className='p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
                <div className='w-100'>
                  <FaHandshake className='clock_icon dash_icon' />
                  <div className='d-flex justify-content-between my-3'>
                    <strong className=' text_color'>Patient Acceptance</strong>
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
                                  style={{ zIndex: '9999999' }}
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
                      <BsThreeDots className='text_color cursors' />
                    </Dropdown>
                  </div>
                  <div className='mt-2'>
                    <h4 className=' text-start d-flex mb-1'> 75%</h4>
                    <ProgressBar
                      now={75}
                      label={`${75}%`}
                      className='my-2'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
              </div>
            </Col>
          </Row>
          <Row>
            <Col lg={4} md={6}>
              <div className='big_cards_card  mt-3  p-3 bg-white shadow-sm'>
                {/*card heading  */}
                <div className='d-flex px-2 justify-content-between '>
                  <h6 className='font_bold'>Production</h6>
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
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='text_color' />
                  </Dropdown>
                </div>
                {/*end card heading  */}
                <div className='d-flex mt-2 align-items-center'>
                  <div
                    className=' px-4   py-2 shadow mr-2 bg-white'
                    style={{ borderRadius: '16px', cursor: 'pointer' }}
                  >
                    Overall
                  </div>
                  <div
                    className='  px-4   py-2  mr-2 bg-white'
                    style={{ borderRadius: '16px', cursor: 'pointer' }}
                  >
                    Detail
                  </div>
                </div>
                {/* rounded progress  */}
                <div className='border-bottom py-1 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading  text_color text-center'>
                      Overall Pre-appmt
                    </p>
                    <Dropdown
                      className='mt-4'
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
                                  style={{ zIndex: '9999999' }}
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
                      <BsThreeDots className='text_color hover_dots text-white' />
                    </Dropdown>
                  </div>
                  <div className='d-flex justify-content-around align-items-center'>
                    <span className='text_color'>XX.x%</span>
                    <Progress
                      type='dashboard'
                      percent={75}
                      width={80}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
                {/* end rounded progress  */}

                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Overall Pts Seen
                  </Col>
                  <Col xs={6}>XXX</Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Overall Not Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Overall Pts Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className='big_cards_card  mt-3  p-3 bg-white shadow-sm'>
                {/*card heading  */}
                <div className='d-flex px-2 justify-content-between '>
                  <h6 className='font_bold'>Avg Production/Hour(Adj)</h6>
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
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='text_color' />
                  </Dropdown>
                </div>
                {/*end card heading  */}
                <div className='d-flex mt-2 align-items-center'>
                  <div
                    className=' px-4   py-2 shadow mr-2 bg-white'
                    style={{ borderRadius: '16px', cursor: 'pointer' }}
                  >
                    Overall
                  </div>
                  <div
                    className='  px-4   py-2  mr-2 bg-white'
                    style={{ borderRadius: '16px', cursor: 'pointer' }}
                  >
                    Detail
                  </div>
                </div>
                {/* rounded progress  */}
                <div className='border-bottom py-1 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading  text_color text-center'>
                      Overall Pre-appmt
                    </p>
                    <Dropdown
                      className='mt-4'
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
                                  style={{ zIndex: '9999999' }}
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
                      <BsThreeDots className='text_color hover_dots text-white' />
                    </Dropdown>
                  </div>
                  <div className='d-flex justify-content-around align-items-center'>
                    <span className='text_color'>XX.x%</span>
                    <Progress
                      type='dashboard'
                      percent={75}
                      width={80}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
                {/* end rounded progress  */}

                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Overall Pts Seen
                  </Col>
                  <Col xs={6}>XXX</Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Overall Not Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Overall Pts Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className='big_cards_card  mt-3  p-3 bg-white shadow-sm'>
                {/*card heading  */}
                <div className='d-flex px-2 justify-content-between '>
                  <h6 className='font_bold'>Restoration/Crown Ratio</h6>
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
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='text_color' />
                  </Dropdown>
                </div>
                {/*end card heading  */}
                <div className='d-flex mt-2 align-items-center'>
                  <div
                    className=' px-4   py-2 shadow mr-2 bg-white'
                    style={{ borderRadius: '16px', cursor: 'pointer' }}
                  >
                    Overall
                  </div>
                  <div
                    className='  px-4   py-2  mr-2 bg-white'
                    style={{ borderRadius: '16px', cursor: 'pointer' }}
                  >
                    Detail
                  </div>
                </div>
                {/* rounded progress  */}
                <div className='border-bottom py-1 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading  text_color text-center'>
                      Overall Pre-appmt
                    </p>
                    <Dropdown
                      className='mt-4'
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
                                  style={{ zIndex: '9999999' }}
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
                      <BsThreeDots className='text_color hover_dots text-white' />
                    </Dropdown>
                  </div>
                  <div className='d-flex justify-content-around align-items-center'>
                    <span className='text_color'>XX.x%</span>
                    <Progress
                      type='dashboard'
                      percent={75}
                      width={80}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
                {/* end rounded progress  */}

                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Overall Pts Seen
                  </Col>
                  <Col xs={6}>XXX</Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Overall Not Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Overall Pts Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className='big_cards_card  mt-3  p-3 bg-white shadow-sm'>
                {/*card heading  */}
                <div className='d-flex px-2 justify-content-between '>
                  <h6 className='font_bold'>Treatment Acceptance</h6>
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
                                style={{ zIndex: '9999999' }}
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
                    <BsThreeDots className='text_color' />
                  </Dropdown>
                </div>
                {/*end card heading  */}
                <div className='d-flex mt-2 align-items-center'>
                  <div
                    className=' px-4   py-2 shadow mr-2 bg-white'
                    style={{ borderRadius: '16px', cursor: 'pointer' }}
                  >
                    Overall
                  </div>
                  <div
                    className='  px-4   py-2  mr-2 bg-white'
                    style={{ borderRadius: '16px', cursor: 'pointer' }}
                  >
                    Detail
                  </div>
                </div>
                {/* rounded progress  */}
                <div className='border-bottom py-1 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading  text_color text-center'>
                      Overall Pre-appmt
                    </p>
                    <Dropdown
                      className='mt-4'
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
                                  style={{ zIndex: '9999999' }}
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
                      <BsThreeDots className='text_color hover_dots text-white' />
                    </Dropdown>
                  </div>
                  <div className='d-flex justify-content-around align-items-center'>
                    <span className='text_color'>XX.x%</span>
                    <Progress
                      type='dashboard'
                      percent={75}
                      width={80}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
                {/* end rounded progress  */}

                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Overall Pts Seen
                  </Col>
                  <Col xs={6}>XXX</Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Overall Not Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Overall Pts Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
              </div>
            </Col>
            <Col lg={8} md={12}>
              <Card className='p-3 mt-3'>
                <strong className='mb-3'>Top Production Codes</strong>
                <div className='d-flex justify-content-between'>
                  <Select
                    // mode="multiple"
                    style={{ width: '30%' }}
                    placeholder='Select Any'
                    // defaultValue={['a10', 'c12']}
                    onChange={handleChange}
                  >
                    {children}
                  </Select>
                  <Search
                    placeholder='input search text'
                    onSearch={onSearch}
                    style={{ width: 200 }}
                  />
                </div>
                <div
                  className='ag-theme-alpine mt-2'
                  style={{ height: '40vh', width: '100%', color: '#1b2a55' }}
                >
                  <AgGridReact
                    ref={gridRef}
                    rowData={rowData}
                    columnDefs={columnDefs}
                    defaultColDef={defaultColDef}
                    animateRows={true}
                    rowSelection='multiple'
                    onGridReady={onGridReady}
                    enableBrowserTooltips={true}
                    pagination={true}
                    paginationPageSize={50}
                    debounceVerticalScrollbar={true}
                    // paginationAutoPageSize={true}
                  />
                </div>
              </Card>
            </Col>
          </Row>
          <Card className='p-3 mt-3'>
            <strong className=''>Patients Seen</strong>
            <div className='d-flex justify-content-between mt-4'>
              <Dropdown
                placement='rightTop'
                arrow
                trigger={['click']}
                overlay={() => (
                  <Menu
                    items={[
                      { label: <span>Campaigns</span>, key: '0' },
                      { label: <span>Tasks</span>, key: '1' },
                    ]}
                  />
                )}
              >
                <Button
                  className='addOne mb-2'
                  style={{ width: 'max-content' }}
                >
                  <strong>Create +</strong>
                </Button>
              </Dropdown>
              <Search
                placeholder='input search text'
                onSearch={onSearch}
                style={{ width: 200 }}
              />
            </div>
            <div
              className='ag-theme-alpine mt-1'
              style={{ height: '40vh', width: '100%', color: '#1b2a55' }}
            >
              <AgGridReact
                ref={gridRef}
                rowData={rowData}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                animateRows={true}
                rowSelection='multiple'
                onGridReady={onGridReady}
                enableBrowserTooltips={true}
                pagination={true}
                paginationPageSize={50}
                debounceVerticalScrollbar={true}
                // paginationAutoPageSize={true}
              />
            </div>
          </Card>
        </div>
      </Container>
    </>
  );
};

export default Hygienists;
