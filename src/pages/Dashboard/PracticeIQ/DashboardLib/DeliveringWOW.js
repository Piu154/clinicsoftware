import React from 'react';
import { Col, Container, Row, ProgressBar } from 'react-bootstrap';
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

const DeliveringWOW = () => {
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
        <Row className='mt-3'>
          <Col lg={3} md={6} className=''>
            <div className='p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius'>
              <div className='w-100'>
                <div className='d-flex justify-content-between'>
                  <strong className=' text_color'>Collections</strong>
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
                  <strong className=' text_color'>Production</strong>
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
                  <strong className=' text_color'>Insurance AR Over 90</strong>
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
                  <strong className=' text_color'>
                    Patient AR Over 90 Days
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
                  <strong className=' text_color'>Scheduled</strong>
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
      </Container>
    </div>
  );
};

export default DeliveringWOW;
