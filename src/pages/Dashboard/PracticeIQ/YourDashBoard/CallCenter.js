import React from 'react';
import { Col, Container, Row, ProgressBar, Card } from 'react-bootstrap';
import { Dropdown, Menu, DatePicker, Select, Popover } from 'antd';
import { BsThreeDots, BsThreeDotsVertical } from 'react-icons/bs';
const { RangePicker } = DatePicker;

const { Option } = Select;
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

const CallCenter = () => {
  const CompareChange = (value) => {
    console.log('value', value);
  };
  const filterDateChange = (value) => {
    console.log('value', value);
  };
  const DatePikerChange = (date, dateString) => {
    console.log('date', date, dateString);
  };
  const onClick = ({ key }) => {
    console.log('key', key);
  };

  const children = [];
  for (let i = 10; i < 36; i++) {
    children.push(
      <Option key={i.toString(36) + i}>{i.toString(36) + i}</Option>
    );
  }
  function handleChange(value) {
    console.log(`selected ${value}`);
  }

  return (
    <div>
      <Container className='dashboard_section mt-2'>
        <div className='d-flex justify-content-between align-items-center'>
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
                placeholder='All Providers'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
            </div>
          </div>
          <Dropdown
            trigger={['click']}
            overlay={() => (
              <Menu
                onClick={onClick}
                items={[
                  { label: <span>Set As Home Dashboard</span>, key: '0' },
                  { label: <span>Duplicate</span>, key: '1' },
                ]}
              />
            )}
            placement='bottomLeft'
          >
            <BsThreeDotsVertical style={{ cursor: 'pointer' }} />
          </Dropdown>
        </div>
        <Row className='justify-content-center mt-3'>
          <Col lg={3} md={6} className=''>
            <div className='p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
              <div className='w-100'>
                <div className='d-flex justify-content-between'>
                  <strong className=' text_color'>NP Entered</strong>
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
                <div className='d-flex justify-content-between'>
                  <strong className=' text_color'>New Patients Seen</strong>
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
                <div className='d-flex justify-content-between'>
                  <strong className=' text_color'>
                    Appointments Scheduled
                  </strong>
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
                <div className='d-flex justify-content-between'>
                  <strong className=' text_color'>Recall Exams</strong>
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
          <Col lg={3} md={6} className=''>
            <div className='p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
              <div className='w-100'>
                <div className='d-flex justify-content-between'>
                  <strong className=' text_color'>Prev Pts %</strong>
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
          <Col lg={3} md={6} className=''>
            <div className='p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
              <div className='w-100'>
                <div className='d-flex justify-content-between'>
                  <strong className=' text_color'>
                    Resto Basic Pts Acpt %
                  </strong>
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
          <Col lg={3} md={6} className=''>
            <div className='p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
              <div className='w-100'>
                <div className='d-flex justify-content-between'>
                  <strong className=' text_color'>
                    Resto Major Pts Acpt %
                  </strong>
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
          <Col lg={3} md={6} className=''>
            <div className='p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
              <div className='w-100'>
                <div className='d-flex justify-content-between'>
                  <strong className=' text_color'>Failed Appointments</strong>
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
        <Card className='p-3 mt-3'>
          <div className='d-flex justify-content-between align-items-center mb-2'>
            <strong className='text_color'>Test</strong>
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
                            <p>Total data for the time range being viewed</p>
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
          <div
            className='d-flex justify-content-between align-items-center mb-2 p-2'
            style={{ backgroundColor: '#E0E1E5' }}
          >
            <strong className='text_color'>PRACTICE</strong>
            <strong className='text_color'>NEW PATIENTS SEEN</strong>
          </div>
          <div className='d-flex justify-content-between align-items-center mb-2 p-2'>
            <span className='text_color'>
              Affordable Dentist Near Me - Meadowbrook
            </span>
            <span className='text_color'>168</span>
          </div>
        </Card>
        <Row className='mt-3'>
          <Col lg={4} md={6}>
            <div className='big_cards_card m-1 p-3 bg-white shadow-sm'>
              {/*card heading  */}
              <div className='d-flex px-2 justify-content-between '>
                <h6 className='font_bold'>Patient Retention</h6>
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
              {/* progress  */}
              <div className='border-bottom py-4 progress_card'>
                <div className='d-flex align-items-center justify-content-between px-2 '>
                  <div></div>
                  <p className='progress_heading text_color text-center'>
                    NP Seen
                  </p>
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
                    <BsThreeDots className='text_color hover_dots text-white' />
                  </Dropdown>
                </div>
                <div>
                  <span className='text_color'>$</span>
                  <ProgressBar
                    now={50}
                    label={`${50}%`}
                    className='mt-3'
                    style={{ height: '0.6rem' }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* progress  */}
              <div className='border-bottom py-4 progress_card'>
                <div className='d-flex align-items-center justify-content-between px-2 '>
                  <div></div>
                  <p className='progress_heading text_color text-center'>
                    Active Pts
                  </p>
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
                    <BsThreeDots className='text_color hover_dots text-white' />
                  </Dropdown>
                </div>
                <div>
                  <span className='text_color'>$xxxx</span>
                  <ProgressBar
                    now={75}
                    label={`${75}%`}
                    className='mt-3'
                    style={{ height: '0.6rem' }}
                  />
                </div>
              </div>
              {/* end progress  */}

              <Row className='border-bottom py-2'>
                <Col xs={6} style={{ textAlign: 'right' }}>
                  NP Pre-Appmnt
                </Col>
                <Col xs={6}>XX%</Col>
              </Row>
              <Row className='border-bottom py-2'>
                <Col xs={6} style={{ textAlign: 'right' }}>
                  GRetention %
                </Col>
                <Col xs={6}>XX %</Col>
              </Row>

              <Row className='border-bottom py-2'>
                <Col xs={6} style={{ textAlign: 'right' }}>
                  Going Inactive
                </Col>
                <Col xs={6}>XXX</Col>
              </Row>
              <Row className='border-bottom py-2'>
                <Col xs={6} style={{ textAlign: 'right' }}>
                  Active Scheduled %
                </Col>
                <Col xs={6}>XXX%</Col>
              </Row>
              <Row className='border-bottom py-2'>
                <Col xs={6} style={{ textAlign: 'right' }}>
                  Reactivated
                </Col>
                <Col xs={6}>XXX</Col>
              </Row>
              <Row className='border-bottom py-2'>
                <Col xs={6} style={{ textAlign: 'right' }}>
                  Pt Growth 12M
                </Col>
                <Col xs={6}>XXX</Col>
              </Row>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default CallCenter;
