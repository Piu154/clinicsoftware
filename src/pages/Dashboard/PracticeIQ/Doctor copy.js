import { Dropdown, Menu, Progress, Select, Popover } from 'antd';
import React from 'react';
import { Card, Col, Container, Row, Button } from 'react-bootstrap';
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
import FilterDashboard from '../dashboardHome/FilterDashboard';
import { useSelector } from 'react-redux';
import { Loader } from '../../../UI/Loader/Loader';
import Gross from './DoctorBasic/Gross';
import Collectioin from './DoctorBasic/Collection';
import Adjusted from './DoctorBasic/Adjusted';

const Doctor = () => {
  const [isPopoverVisible, setPopoverVisible] = useState(false);

  const handleVisibleChange = (visible) => {
    setPopoverVisible(visible);
  };

  const closePopover = () => {
    setPopoverVisible(false);
  };

  const gridRef = useRef();
  const { Option } = Select;
  const [rowData, setRowData] = useState([]);
  const [grossOpen, setGrossOpen] = useState(false);
  const [collectionOpen, setcollectionOpen] = useState(false);
  const [adjustedOpen, setAdjustedOpen] = useState(false);

  const { colectionData, isLoadingcollectionData } = useSelector(
    (state) => state.collection
  );
  // const { inputFields, inputFieldsValue, isModalOpen, setIsModalOpen, msg, setMsg } = useContext(Context)
  const { grossData, isLoadinggrossData } = useSelector(
    (state) => state.doctorSlice
  );

  const onSearch = (value) => console.log(value);

  function handleChange(value) {
    console.log(`selected ${value}`);
  }

  const children = [];
  for (let i = 10; i < 36; i++) {
    children.push(
      <Option key={i.toString(36) + i}>{i.toString(36) + i}</Option>
    );
  }

  const [columnDefs] = useState([
    {
      headerName: 'Code',
      field: 'code',
      floatingFilter: true,
      width: 250,
      minWidth: 210,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps '>{params.value}</p>;
      },
    },
    {
      headerName: 'Gross Production',
      field: 'grossProduction',
      width: 110,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className='  '>
            {params.value?.toLocaleString('en-US', {
              style: 'currency',
              currency: 'USD',
            })}
          </p>
        );
      },
    },
    {
      headerName: 'Count',
      field: 'count',
      width: 80,
      minWidth: 90,
      cellRenderer: function (params) {
        return <p className=' '>{params.value}</p>;
      },
    },
    {
      headerName: '$Per',
      field: 'per',
      width: 110,
      minWidth: 120,
      // headerRenderer: () => (
      //   <div style={{ display: 'flex', alignItems: 'center' }}>
      //     <span style={{ marginRight: '4px' }}>$</span>
      //     <span>Per</span>
      //   </div>
      // ),
      cellRender: function (params) {
        return (
          <p className=' '>
            $
            {params.value?.toLocaleString('en-US', {
              style: 'currency',
              currency: 'USD',
            })}
          </p>
        );
      },
    },
    {
      headerName: 'Description',
      field: 'description',
      width: 600,
      minWidth: 580,
      cellRenderer: function (params) {
        return <p className='  '>{params.value}</p>;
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
          <FilterDashboard />
        </div>
        <div className='mb-2'>
          <strong>Basics</strong>
          <Row className='justify-content-center mt-3'>
            <Col lg={3} md={6} className=''>
              <div className='p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
                <div className='w-100'>
                  <BsFillCalendar2CheckFill className='clock_icon dash_icon' />
                  <div className='d-flex justify-content-between my-3'>
                    <strong className=' text_color'>Gross </strong>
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
                                <div className='gross_nn'>
                                  <Popover
                                    placement='bottomLeft'
                                    content={
                                      <div
                                        style={{
                                          width: '400px',
                                          display: 'flex',
                                          flexDirection: 'column',
                                          padding: '0px',
                                          width: '400px', // Set a fixed width
                                        }}
                                      >
                                        <span
                                          style={{
                                            fontWeight: 'bold',
                                            marginBottom: '8px',
                                            display: 'flex',
                                            justifyContent: 'space-between', // Aligns text and close icon
                                            alignItems: 'center',
                                          }}
                                        >
                                          Help
                                          <span
                                            onClick={closePopover}
                                            style={{
                                              cursor: 'pointer',
                                              fontSize: '16px',
                                              marginLeft: '8px',
                                            }}
                                          >
                                            &times;{' '}
                                            {/* Close icon (using HTML entity) */}
                                          </span>
                                        </span>
                                        <div>
                                          <p
                                            style={{
                                              margin: '0',
                                            }}
                                          >
                                            Production Gross
                                          </p>
                                          <hr style={{ margin: '8px 0' }} />
                                          <p style={{ margin: '0' }}>
                                            Total gross production for the time
                                            range being viewed
                                          </p>
                                        </div>
                                      </div>
                                    }
                                    trigger='click'
                                    visible={isPopoverVisible}
                                    onVisibleChange={handleVisibleChange}
                                    style={{ zIndex: '9999999' }}
                                  >
                                    <span>Help</span>
                                  </Popover>
                                </div>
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
                    {/* <strong className=" text_color mb-1">$</strong> 290,954 */}
                    {isLoadinggrossData ? (
                      <Loader paramsHeight={7} imgSize={'60px'} />
                    ) : (
                      <h4
                        className=' text-center d-flex mb-1 cursors'
                        onClick={() => setGrossOpen(true)}
                      >
                        {(grossData?.[0]?.totalSum || 0)?.toLocaleString(
                          'en-US',
                          {
                            style: 'currency',
                            currency: 'USD',
                          }
                        )}{' '}
                      </h4>
                    )}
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
                                    <div
                                      style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        width: '400px', // Set a fixed width
                                      }}
                                    >
                                      <span
                                        style={{
                                          fontWeight: 'bold',
                                          marginBottom: '8px',
                                          display: 'flex',
                                          justifyContent: 'space-between', // Aligns text and close icon
                                          alignItems: 'center',
                                        }}
                                      >
                                        Help
                                        <span
                                          onClick={closePopover}
                                          style={{
                                            cursor: 'pointer',
                                            fontSize: '16px',
                                            marginLeft: '8px',
                                          }}
                                        >
                                          &times;{' '}
                                          {/* Close icon (using HTML entity) */}
                                        </span>
                                      </span>
                                      <div>
                                        <p
                                          style={{
                                            margin: '0',
                                          }}
                                        >
                                          Production Adjusted
                                        </p>
                                        <hr style={{ margin: '8px 0' }} />
                                        <p style={{ margin: '0' }}>
                                          Total adjusted (net) production for
                                          the time range being viewed.
                                          Calculation: Gross Production -
                                          Adjustments = Adjusted Production
                                        </p>
                                      </div>
                                    </div>
                                  }
                                  trigger='click'
                                  visible={isPopoverVisible}
                                  onVisibleChange={handleVisibleChange}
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
                    {isLoadinggrossData ? (
                      <Loader paramsHeight={7} imgSize={'60px'} />
                    ) : (
                      <h4
                        className=' text-center d-flex mb-1 cursors'
                        onClick={() => setAdjustedOpen(true)}
                      >
                        {(grossData?.[0]?.adjusted || 0)?.toLocaleString(
                          'en-US',
                          {
                            style: 'currency',
                            currency: 'USD',
                          }
                        )}{' '}
                      </h4>
                    )}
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
                                    <div
                                      style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        width: '400px', // Set a fixed width
                                      }}
                                    >
                                      <span
                                        style={{
                                          fontWeight: 'bold',
                                          marginBottom: '8px',
                                          display: 'flex',
                                          justifyContent: 'space-between', // Aligns text and close icon
                                          alignItems: 'center',
                                        }}
                                      >
                                        Help
                                        <span
                                          onClick={closePopover}
                                          style={{
                                            cursor: 'pointer',
                                            fontSize: '16px',
                                            marginLeft: '8px',
                                          }}
                                        >
                                          &times;{' '}
                                          {/* Close icon (using HTML entity) */}
                                        </span>
                                      </span>
                                      <div>
                                        <p
                                          style={{
                                            margin: '0',
                                          }}
                                        >
                                          Collections
                                        </p>
                                        <hr style={{ margin: '8px 0' }} />
                                        <p style={{ margin: '0' }}>
                                          Total gross production for the time
                                          range being viewed
                                        </p>
                                      </div>
                                    </div>
                                  }
                                  trigger='click'
                                  visible={isPopoverVisible}
                                  onVisibleChange={handleVisibleChange}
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
                    {/* {console.log(' colectionData:>> ', colectionData)} */}
                    {/* <strong className=" text_color mb-1">$</strong> 290,954 */}
                    {isLoadingcollectionData ? (
                      <Loader paramsHeight={7} imgSize={'60px'} />
                    ) : (
                      <h4
                        className=' text-center d-flex mb-1 cursors'
                        onClick={() => setcollectionOpen(true)}
                      >
                        {(colectionData?.[0]?.collections || 0)?.toLocaleString(
                          'en-US',
                          {
                            style: 'currency',
                            currency: 'USD',
                          }
                        )}{' '}
                      </h4>
                    )}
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
                                    <div
                                      style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        width: '400px', // Set a fixed width
                                      }}
                                    >
                                      <span
                                        style={{
                                          fontWeight: 'bold',
                                          marginBottom: '8px',
                                          display: 'flex',
                                          justifyContent: 'space-between', // Aligns text and close icon
                                          alignItems: 'center',
                                        }}
                                      >
                                        Help
                                        <span
                                          onClick={closePopover}
                                          style={{
                                            cursor: 'pointer',
                                            fontSize: '16px',
                                            marginLeft: '8px',
                                          }}
                                        >
                                          &times;{' '}
                                          {/* Close icon (using HTML entity) */}
                                        </span>
                                      </span>
                                      <div>
                                        <p
                                          style={{
                                            margin: '0',
                                          }}
                                        >
                                          Percentage of patients that Accepted
                                          Treatment for All Exam Types
                                        </p>
                                        <hr style={{ margin: '8px 0' }} />
                                        <p style={{ margin: '0' }}>
                                          Percentage of patients where at least
                                          one plan item was accepted (completed
                                          or scheuled) out of all patients
                                          presented a treatment plan. This KPI
                                          is calculated per provider. For us to
                                          allocate a treatment plan to a
                                          provider, there must be an exam
                                          performed on that patient within 30
                                          days of when the treatment plan was
                                          created. You can edit the actual exam
                                          codes on the Settings - Service Code
                                          Sets page.
                                        </p>
                                      </div>
                                    </div>
                                  }
                                  trigger='click'
                                  visible={isPopoverVisible}
                                  onVisibleChange={handleVisibleChange}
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
                    <h4 className=' text-start d-flex mb-1'> XX</h4>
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
                                  <div
                                    style={{
                                      display: 'flex',
                                      flexDirection: 'column',
                                      width: '600px', // Set a fixed width
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontWeight: 'bold',
                                        marginBottom: '8px',
                                        display: 'flex',
                                        justifyContent: 'space-between', // Aligns text and close icon
                                        alignItems: 'center',
                                      }}
                                    >
                                      Help
                                      <span
                                        onClick={
                                          () => {} /* Add your close function here */
                                        }
                                        style={{
                                          cursor: 'pointer',
                                          fontSize: '16px',
                                          marginLeft: '8px',
                                        }}
                                      >
                                        &times;{' '}
                                        {/* Close icon (using HTML entity) */}
                                      </span>
                                    </span>
                                    <div>
                                      <p
                                        style={{
                                          margin: '0',
                                        }}
                                      >
                                        Production (gross)
                                      </p>
                                      <hr style={{ margin: '8px 0' }} />
                                      <p style={{ margin: '0' }}>
                                        Total gross production for the time
                                        range being viewed
                                      </p>
                                      <p
                                        style={{
                                          margin: '16px 0 0 0', // Add margin-top to increase the gap
                                        }}
                                      >
                                        Production by Type
                                      </p>
                                      <hr style={{ margin: '8px 0' }} />
                                      <p style={{ margin: '0' }}>
                                        Production categorized by provider type,
                                        service type, and then service code
                                      </p>
                                      <p
                                        style={{
                                          margin: '16px 0 0 0', // Add margin-top to increase the gap
                                        }}
                                      >
                                        Production Adjusted
                                      </p>
                                      <hr style={{ margin: '8px 0' }} />
                                      <p style={{ margin: '0' }}>
                                        Total adjusted (net) production for the
                                        time range being viewed. Calculation:
                                        Gross Production - Adjustments =
                                        Adjusted Production Collections
                                      </p>
                                      <p
                                        style={{
                                          margin: '16px 0 0 0', // Add margin-top to increase the gap
                                        }}
                                      >
                                        Collections
                                      </p>
                                      <hr style={{ margin: '8px 0' }} />
                                      <p style={{ margin: '0' }}>
                                        Total amount of collections in the time
                                        range.
                                      </p>
                                      <p
                                        style={{
                                          margin: '16px 0 0 0', // Add margin-top to increase the gap
                                        }}
                                      >
                                        Adjustments
                                      </p>
                                      <hr style={{ margin: '8px 0' }} />
                                      <p style={{ margin: '0' }}>
                                        Total adjustments for the time period
                                      </p>
                                      <p
                                        style={{
                                          margin: '16px 0 0 0', // Add margin-top to increase the gap
                                        }}
                                      >
                                        Number of Patients Seen
                                      </p>
                                      <hr style={{ margin: '8px 0' }} />
                                      <p style={{ margin: '0' }}>
                                        Count of unique Patients seen during the
                                        given time range.
                                      </p>
                                    </div>
                                  </div>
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
                {/*end card heading  */}
                <div className='d-flex mt-2 align-items-center'>
                  <div
                    className=' px-4   py-2 shadow mr-2 bg-white'
                    style={{ borderRadius: '16px', cursor: 'pointer' }}
                  >
                    Hyg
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
                    <div className='mt-2'>
                      {/* <strong className=" text_color mb-1">$</strong> 290,954 */}
                      {isLoadinggrossData ? (
                        <Loader paramsHeight={7} imgSize={'60px'} />
                      ) : (
                        <h5>
                          {(grossData?.[0]?.totalSum || 0)?.toLocaleString(
                            'en-US',
                            {
                              style: 'currency',
                              currency: 'USD',
                            }
                          )}{' '}
                        </h5>
                      )}
                    </div>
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
                    Adjusted
                  </Col>
                  <Col xs={6} style={{ textAlign: 'left' }}>
                    <div>
                      {isLoadinggrossData ? (
                        <Loader paramsHeight={7} imgSize={'60px'} />
                      ) : (
                        <h6 xs={6} style={{ textAlign: 'left' }}>
                          {(grossData?.[0]?.adjusted || 0)?.toLocaleString(
                            'en-US',
                            {
                              style: 'currency',
                              currency: 'USD',
                            }
                          )}{' '}
                        </h6>
                      )}
                    </div>
                  </Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Collection
                  </Col>
                  <Col xs={6} style={{ textAlign: 'left' }}>
                    <div>
                      {isLoadingcollectionData ? (
                        <Loader paramsHeight={7} imgSize={'60px'} />
                      ) : (
                        <h6 xs={6} style={{ textAlign: 'left' }}>
                          {(
                            colectionData?.[0]?.collections || 0
                          )?.toLocaleString('en-US', {
                            style: 'currency',
                            currency: 'USD',
                          })}{' '}
                        </h6>
                      )}
                    </div>
                  </Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Adjustments
                  </Col>

                  <Col xs={6} style={{ textAlign: 'left' }}>
                    <div>
                      {isLoadingcollectionData ? (
                        <Loader paramsHeight={7} imgSize={'60px'} />
                      ) : (
                        <h6 xs={6} style={{ textAlign: 'left' }}>
                          {(
                            grossData?.[0]?.totalAdjustment || 0
                          )?.toLocaleString('en-US', {
                            style: 'currency',
                            currency: 'USD',
                          })}{' '}
                        </h6>
                      )}
                    </div>
                  </Col>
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
                    Hyg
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
                      Hyg Pre-appmt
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
                    Hyg Pts Seen
                  </Col>
                  <Col xs={6}>XXX</Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Hyg Not Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Hyg Pts Re-appntd.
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
                    Hyg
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
                      Hyg Pre-appmt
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
                    Hyg Pts Seen
                  </Col>
                  <Col xs={6}>XXX</Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Hyg Not Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Hyg Pts Re-appntd.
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
                    Hyg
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
                      Hyg Pre-appmt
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
                    Hyg Pts Seen
                  </Col>
                  <Col xs={6}>XXX</Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Hyg Not Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
                <Row className='border-bottom py-2'>
                  <Col xs={6} style={{ textAlign: 'right' }}>
                    Hyg Pts Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
              </div>
            </Col>
            <Col lg={8} md={12}>
              <Card className='p-3 mt-3'>
                <strong className='mb-3'>Top Production Codes</strong>
                {/* <div className='d-flex justify-content-between'>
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
                </div> */}
                <div
                  className='ag-theme-alpine mt-2'
                  style={{ height: '40vh', width: '100%', color: '#1b2a55' }}
                >
                  <AgGridReact
                    ref={gridRef}
                    rowData={grossData}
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
      <Gross setGrossOpen={setGrossOpen} grossOpen={grossOpen} />
      <Collectioin
        setcollectionOpen={setcollectionOpen}
        collectionOpen={collectionOpen}
      />
      <Adjusted setAdjustedOpen={setAdjustedOpen} adjustedOpen={adjustedOpen} />
    </>
  );
};

export default Doctor;
