import { Menu, Popover, Select, Dropdown, Progress, Tooltip } from 'antd';
import { Card, Col, Container, Form, ProgressBar, Row } from 'react-bootstrap';
import FilterDashboard from '../../dashboardHome/FilterDashboard';
import { BsThreeDots } from 'react-icons/bs';
import { FiMenu } from 'react-icons/fi';
import { PiGridFour } from 'react-icons/pi';
import React from 'react';
const Opportunities = () => {
  const [stepsCount, setStepsCount] = React.useState(5);
  const [stepsGap, setStepsGap] = React.useState(7);
  const filterDateChange = () => {};
  const CompareChange = () => {};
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
        <Row className='my-2'>
          <Col md={4}>
            <Card className='big_cards_card my-2 rounded_md p-3'>
              {/**card heading */}
              <div className='d-flex px-2 justify-content-between align-items-center'>
                <div>
                  <h6 className='font_bold'>Recalls Scheduled</h6>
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
                    Incoming Recall Opportunities Taken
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
                <div style={{ marginLeft: '2rem', marginRight: '2rem' }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                    1.2%
                  </span>

                  <ProgressBar
                    now={2}
                    label={`${12}%`}
                    className='mt-3'
                    style={{ height: '0.6rem', marginRight: '1rem' }}
                  />
                </div>
                <hr />

                <div className='d-flex justify-content-between align-items-center'>
                  <Col
                    lg={6}
                    sm={6}
                    md={6}
                    className='d-flex align-items-center col-hover-effect'
                  >
                    <div className='d-flex flex-column align-items-start'>
                      <strong
                        style={{
                          fontWeight: 'bold',
                          marginBottom: '29px',
                          color: '#8f95a6',
                        }}
                      >
                        Outcomes
                      </strong>

                      <Progress
                        type='circle'
                        percent={100}
                        strokeColor='#2AADF3'
                        strokeWidth={25}
                        format={() => (
                          <Tooltip placement='top' title='105'>
                            {' '}
                            <div
                              style={{
                                fontWeight: 'bold',
                                fontSize: '15px',
                                color: '#4e4e7e',
                                cursor: 'pointer',
                              }}
                            >{`${105}`}</div>{' '}
                          </Tooltip>
                        )}
                      />
                    </div>
                    <div
                      className='menu-icon-container'
                      style={{
                        marginLeft: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '55px',
                      }}
                    >
                      <Dropdown
                        placement='topLeft'
                        arrow
                        trigger={['click']}
                        overlay={() => (
                          <Menu
                            items={[
                              { label: <span>Set Goal</span>, key: '0' },
                              {
                                label: <span>Add to Home Page</span>,
                                key: '1',
                              },
                              {
                                label: <span>Show Detail Panel</span>,
                                key: '3',
                              },
                              { label: <div>Help </div>, key: '4' },
                            ]}
                          />
                        )}
                      >
                        <FiMenu className='menu-icon   ' />
                      </Dropdown>
                    </div>
                  </Col>

                  <Col
                    lg={6}
                    sm={6}
                    md={6}
                    className='d-flex align-items-center col-hover-effect'
                  >
                    <div className='d-flex flex-column align-items-center'>
                      <strong style={{ color: '#8f95a6' }}>Reasons</strong>
                      <div className='d-flex justify-content-center py-5'>
                        <Tooltip placement='top' title='0'>
                          <strong
                            style={{
                              position: 'relative',
                              padding: '10px 20px',
                              fontSize: '20px',
                              display: 'inline-block',
                              cursor: 'pointer',
                            }}
                          >
                            0
                            <div
                              style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',

                                border: '2px solid #aaaebc',
                              }}
                              className='circle-hover'
                            />
                          </strong>
                        </Tooltip>
                      </div>
                    </div>
                    <div
                      className='menu-icon-container'
                      style={{
                        marginLeft: '81px',
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '55px',
                      }}
                    >
                      <Dropdown
                        placement='topLeft'
                        arrow
                        trigger={['click']}
                        overlay={() => (
                          <Menu
                            items={[
                              { label: <span>Set Goal</span>, key: '0' },
                              {
                                label: <span>Add to Home Page</span>,
                                key: '1',
                              },
                              {
                                label: <span>Show Detail Panel</span>,
                                key: '3',
                              },
                              { label: <div>Help </div>, key: '4' },
                            ]}
                          />
                        )}
                      >
                        <FiMenu className='menu-icon ' />
                      </Dropdown>
                    </div>
                  </Col>
                </div>

                <hr />
                <Row className='hoverable-row border-bottom py-2 align-items-center'>
                  <Col xs={6} className='text-end'>
                    Unsched. Before Call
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
                <Row className='hoverable-row border-bottom py-2'>
                  <Col xs={6} className='text-end'>
                    Marked Completed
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
                <Row className='hoverable-row border-bottm py-2 align-items-center'>
                  <Col xs={6} className='text-end'>
                    Scheduled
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
                  <h6 className='font_bold'>Treatment Scheduled</h6>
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
                    Incoming Treatment Opportunities Taken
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
                <div style={{ marginLeft: '2rem', marginRight: '2rem' }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                    40%
                  </span>

                  <ProgressBar
                    now={85}
                    className='mt-3'
                    style={{ height: '0.6rem', marginRight: '1rem' }}
                  />
                </div>
                <hr />

                <div className='d-flex justify-content-between align-items-center'>
                  <Col
                    lg={6}
                    sm={6}
                    md={6}
                    className='d-flex align-items-center col-hover-effect'
                  >
                    <div className='d-flex flex-column align-items-start'>
                      <strong
                        style={{
                          fontWeight: 'bold',
                          marginBottom: '29px',
                          color: '#8f95a6',
                        }}
                      >
                        Outcomes
                      </strong>

                      <Progress
                        type='circle'
                        percent={100}
                        strokeColor='#2AADF3'
                        strokeWidth={25}
                        format={() => (
                          <Tooltip placement='top' title='105'>
                            {' '}
                            <div
                              style={{
                                fontWeight: 'bold',
                                fontSize: '15px',
                                color: '#4e4e7e',
                                cursor: 'pointer',
                              }}
                            >{`${117}`}</div>{' '}
                          </Tooltip>
                        )}
                      />
                    </div>
                    <div
                      className='menu-icon-container'
                      style={{
                        marginLeft: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '55px',
                      }}
                    >
                      <Dropdown
                        placement='topLeft'
                        arrow
                        trigger={['click']}
                        overlay={() => (
                          <Menu
                            items={[
                              { label: <span>Set Goal</span>, key: '0' },
                              {
                                label: <span>Add to Home Page</span>,
                                key: '1',
                              },
                              {
                                label: <span>Show Detail Panel</span>,
                                key: '3',
                              },
                              { label: <div>Help </div>, key: '4' },
                            ]}
                          />
                        )}
                      >
                        <FiMenu className='menu-icon   ' />
                      </Dropdown>
                    </div>
                  </Col>

                  <Col
                    lg={6}
                    sm={6}
                    md={6}
                    className='d-flex align-items-center col-hover-effect'
                  >
                    <div className='d-flex flex-column align-items-center'>
                      <strong style={{ color: '#8f95a6' }}>Reasons</strong>
                      <div className='d-flex justify-content-center py-5'>
                        <Tooltip placement='top' title='0'>
                          <strong
                            style={{
                              position: 'relative',
                              padding: '10px 20px',
                              fontSize: '20px',
                              display: 'inline-block',
                              cursor: 'pointer',
                            }}
                          >
                            0
                            <div
                              style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',

                                border: '2px solid #aaaebc',
                              }}
                              className='circle-hover'
                            />
                          </strong>
                        </Tooltip>
                      </div>
                    </div>
                    <div
                      className='menu-icon-container'
                      style={{
                        marginLeft: '81px',
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '55px',
                      }}
                    >
                      <Dropdown
                        placement='topLeft'
                        arrow
                        trigger={['click']}
                        overlay={() => (
                          <Menu
                            items={[
                              { label: <span>Set Goal</span>, key: '0' },
                              {
                                label: <span>Add to Home Page</span>,
                                key: '1',
                              },
                              {
                                label: <span>Show Detail Panel</span>,
                                key: '3',
                              },
                              { label: <div>Help </div>, key: '4' },
                            ]}
                          />
                        )}
                      >
                        <FiMenu className='menu-icon ' />
                      </Dropdown>
                    </div>
                  </Col>
                </div>

                <hr />
                <Row className='hoverable-row border-bottom py-2 align-items-center'>
                  <Col xs={6} className='text-end'>
                    Unsched. Before Call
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
                <Row className='hoverable-row border-bottom py-2'>
                  <Col xs={6} className='text-end'>
                    Marked Completed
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
                <Row className='hoverable-row border-bottm py-2 align-items-center'>
                  <Col xs={6} className='text-end'>
                    Scheduled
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
                  <h6 className='font_bold'>Emails Missing</h6>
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
                    Incoming Email Opportunities Taken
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
                <div style={{ marginLeft: '2rem', marginRight: '2rem' }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                    0%
                  </span>

                  <ProgressBar
                    now={0}
                    className='mt-3'
                    style={{ height: '0.6rem', marginRight: '1rem' }}
                  />
                </div>
                <hr />

                <div className='d-flex justify-content-between align-items-center'>
                  <Col
                    lg={6}
                    sm={6}
                    md={6}
                    className='d-flex align-items-center col-hover-effect'
                  >
                    <div className='d-flex flex-column align-items-start'>
                      <strong
                        style={{
                          fontWeight: 'bold',
                          marginBottom: '29px',
                          color: '#8f95a6',
                        }}
                      >
                        Outcomes
                      </strong>

                      <Progress
                        type='circle'
                        percent={100}
                        strokeColor='#2AADF3'
                        strokeWidth={25}
                        format={() => (
                          <Tooltip placement='top' title='105'>
                            {' '}
                            <div
                              style={{
                                fontWeight: 'bold',
                                fontSize: '15px',
                                color: '#4e4e7e',
                                cursor: 'pointer',
                              }}
                            >{`${110}`}</div>{' '}
                          </Tooltip>
                        )}
                      />
                    </div>
                    <div
                      className='menu-icon-container'
                      style={{
                        marginLeft: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '55px',
                      }}
                    >
                      <Dropdown
                        placement='topLeft'
                        arrow
                        trigger={['click']}
                        overlay={() => (
                          <Menu
                            items={[
                              { label: <span>Set Goal</span>, key: '0' },
                              {
                                label: <span>Add to Home Page</span>,
                                key: '1',
                              },
                              {
                                label: <span>Show Detail Panel</span>,
                                key: '3',
                              },
                              { label: <div>Help </div>, key: '4' },
                            ]}
                          />
                        )}
                      >
                        <FiMenu className='menu-icon   ' />
                      </Dropdown>
                    </div>
                  </Col>

                  <Col
                    lg={6}
                    sm={6}
                    md={6}
                    className='d-flex align-items-center col-hover-effect'
                  >
                    <div className='d-flex flex-column align-items-center'>
                      <strong style={{ color: '#8f95a6' }}>Reasons</strong>
                      <div className='d-flex justify-content-center py-5'>
                        <Tooltip placement='top' title='0'>
                          <strong
                            style={{
                              position: 'relative',
                              padding: '10px 20px',
                              fontSize: '20px',
                              display: 'inline-block',
                              cursor: 'pointer',
                            }}
                          >
                            0
                            <div
                              style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',

                                border: '2px solid #aaaebc',
                              }}
                              className='circle-hover'
                            />
                          </strong>
                        </Tooltip>
                      </div>
                    </div>
                    <div
                      className='menu-icon-container'
                      style={{
                        marginLeft: '81px',
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '55px',
                      }}
                    >
                      <Dropdown
                        placement='topLeft'
                        arrow
                        trigger={['click']}
                        overlay={() => (
                          <Menu
                            items={[
                              { label: <span>Set Goal</span>, key: '0' },
                              {
                                label: <span>Add to Home Page</span>,
                                key: '1',
                              },
                              {
                                label: <span>Show Detail Panel</span>,
                                key: '3',
                              },
                              { label: <div>Help </div>, key: '4' },
                            ]}
                          />
                        )}
                      >
                        <FiMenu className='menu-icon ' />
                      </Dropdown>
                    </div>
                  </Col>
                </div>

                <hr />
                <Row className='hoverable-row border-bottom py-2 align-items-center'>
                  <Col xs={6} className='text-end'>
                    Potential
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
                <Row className='hoverable-row  py-2'>
                  <Col xs={6} className='text-end'>
                    Marked Completed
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
                  <h6 className='font_bold'>Cell Phone Numbers Missing</h6>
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
                    % Callers Who Provided Cell Phone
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
                <div style={{ marginLeft: '2rem', marginRight: '2rem' }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                    0%
                  </span>

                  <ProgressBar
                    now={0}
                    className='mt-3'
                    style={{ height: '0.6rem', marginRight: '1rem' }}
                  />
                </div>
                <hr />

                <div className='d-flex justify-content-between align-items-center'>
                  <Col
                    lg={6}
                    sm={6}
                    md={6}
                    className='d-flex align-items-center col-hover-effect'
                  >
                    <div className='d-flex flex-column align-items-start'>
                      <strong
                        style={{
                          fontWeight: 'bold',
                          marginBottom: '29px',
                          color: '#8f95a6',
                        }}
                      >
                        Outcomes
                      </strong>

                      <Progress
                        type='circle'
                        percent={100}
                        strokeColor='#2AADF3'
                        strokeWidth={25}
                        format={() => (
                          <Tooltip placement='top' title='105'>
                            {' '}
                            <div
                              style={{
                                fontWeight: 'bold',
                                fontSize: '15px',
                                color: '#4e4e7e',
                                cursor: 'pointer',
                              }}
                            >{`${110}`}</div>{' '}
                          </Tooltip>
                        )}
                      />
                    </div>
                    <div
                      className='menu-icon-container'
                      style={{
                        marginLeft: '10px',
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '55px',
                      }}
                    >
                      <Dropdown
                        placement='topLeft'
                        arrow
                        trigger={['click']}
                        overlay={() => (
                          <Menu
                            items={[
                              { label: <span>Set Goal</span>, key: '0' },
                              {
                                label: <span>Add to Home Page</span>,
                                key: '1',
                              },
                              {
                                label: <span>Show Detail Panel</span>,
                                key: '3',
                              },
                              { label: <div>Help </div>, key: '4' },
                            ]}
                          />
                        )}
                      >
                        <FiMenu className='menu-icon   ' />
                      </Dropdown>
                    </div>
                  </Col>

                  <Col
                    lg={6}
                    sm={6}
                    md={6}
                    className='d-flex align-items-center col-hover-effect'
                  >
                    <div className='d-flex flex-column align-items-center'>
                      <strong style={{ color: '#8f95a6' }}>Reasons</strong>
                      <div className='d-flex justify-content-center py-5'>
                        <Tooltip placement='top' title='0'>
                          <strong
                            style={{
                              position: 'relative',
                              padding: '10px 20px',
                              fontSize: '20px',
                              display: 'inline-block',
                              cursor: 'pointer',
                            }}
                          >
                            0
                            <div
                              style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: 'translate(-50%, -50%)',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',

                                border: '2px solid #aaaebc',
                              }}
                              className='circle-hover'
                            />
                          </strong>
                        </Tooltip>
                      </div>
                    </div>
                    <div
                      className='menu-icon-container'
                      style={{
                        marginLeft: '81px',
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '55px',
                      }}
                    >
                      <Dropdown
                        placement='topLeft'
                        arrow
                        trigger={['click']}
                        overlay={() => (
                          <Menu
                            items={[
                              { label: <span>Set Goal</span>, key: '0' },
                              {
                                label: <span>Add to Home Page</span>,
                                key: '1',
                              },
                              {
                                label: <span>Show Detail Panel</span>,
                                key: '3',
                              },
                              { label: <div>Help </div>, key: '4' },
                            ]}
                          />
                        )}
                      >
                        <FiMenu className='menu-icon ' />
                      </Dropdown>
                    </div>
                  </Col>
                </div>

                <hr />
                <Row className='hoverable-row border-bottom py-2 align-items-center'>
                  <Col xs={6} className='text-end'>
                    Potential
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
                <Row className='hoverable-row  py-2'>
                  <Col xs={6} className='text-end'>
                    Marked Completed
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
                <h6 className='font_bold'>Appointment Reminders</h6>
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
              <div className='py-1 mb-2 progress_card'>
                <div className='d-flex mb-2 align-items-center justify-content-between px-2 '>
                  <h5 className='progress_heading  text_color text-center'>
                    Incoming Appointment Reminder Oppo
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
                <div style={{ marginLeft: '2rem', marginRight: '2rem' }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                    0%
                  </span>

                  <ProgressBar
                    now={0}
                    label={`${12}%`}
                    className='mt-3'
                    style={{ height: '0.6rem', marginRight: '1rem' }}
                  />
                </div>
                <hr />

                <div className='d-flex justify-content-between align-items-center'>
                  <Col lg={6} sm={6} md={6}>
                    <strong style={{ fontWeight: 'bold' }}>Outcomes</strong>

                    <div className='d-flex justify-content-between align-items-center'>
                      <Col lg={6} sm={6} md={6}>
                        {/* <div
                          className="d-flex justify-content-center align-items-center py-5"
                          style={{ marginLeft: "160px" }}
                        >
                          <strong>0</strong>
                        </div> */}
                        <div
                          className='d-flex justify-content-center align-items-center py-5'
                          style={{ marginLeft: '160px' }}
                        >
                          <Tooltip placement='top' title='0'>
                            <strong
                              style={{
                                position: 'relative',
                                padding: '10px 20px',
                                fontSize: '15px',
                                display: 'inline-block',
                                cursor: 'pointer',
                              }}
                            >
                              0
                              <div
                                style={{
                                  position: 'absolute',
                                  top: '50%',
                                  left: '50%',
                                  transform: 'translate(-50%, -50%)',
                                  width: '40px',
                                  height: '40px',
                                  borderRadius: '50%',

                                  border: '2px solid #aaaebc',
                                }}
                                className='circle-hover'
                              />
                            </strong>
                          </Tooltip>
                        </div>
                      </Col>
                    </div>
                  </Col>
                </div>
                <hr />
                <Row className='hoverable-row border-bottom py-2 align-items-center'>
                  <Col xs={6} className='text-end'>
                    Potential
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
                <Row className='hoverable-row  py-2'>
                  <Col xs={6} className='text-end'>
                    Marked Completed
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
                <h6 className='font_bold'>Birthdays</h6>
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
              <div className='py-1 mb-2 progress_card'>
                <div className='d-flex mb-2 align-items-center justify-content-between px-2 '>
                  <h5 className='progress_heading  text_color text-center'>
                    % of Callers wished Birthday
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
                <div style={{ marginLeft: '2rem', marginRight: '2rem' }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                    0
                  </span>

                  <ProgressBar
                    now={0}
                    label={`${12}%`}
                    className='mt-3'
                    style={{ height: '0.6rem', marginRight: '1rem' }}
                  />
                </div>
                <hr />

                <div className='d-flex justify-content-between align-items-center'>
                  <Col lg={6} sm={6} md={6}>
                    <strong style={{ fontWeight: 'bold' }}>Outcomes</strong>

                    <div className='d-flex justify-content-between align-items-center'>
                      <Col lg={6} sm={6} md={6}>
                        {/* <div
                          className="d-flex justify-content-center align-items-center py-5"
                          style={{ marginLeft: "160px" }}
                        >
                          <strong>0</strong>
                        </div> */}
                        <div
                          className='d-flex justify-content-center align-items-center py-5'
                          style={{ marginLeft: '160px' }}
                        >
                          <Tooltip placement='top' title='0'>
                            <strong
                              style={{
                                position: 'relative',
                                padding: '10px 20px',
                                fontSize: '15px',
                                display: 'inline-block',
                                cursor: 'pointer',
                              }}
                            >
                              0
                              <div
                                style={{
                                  position: 'absolute',
                                  top: '50%',
                                  left: '50%',
                                  transform: 'translate(-50%, -50%)',
                                  width: '40px',
                                  height: '40px',
                                  borderRadius: '50%',

                                  border: '2px solid #aaaebc',
                                }}
                                className='circle-hover'
                              />
                            </strong>
                          </Tooltip>
                        </div>
                      </Col>
                    </div>
                  </Col>
                </div>
                <hr />
                <Row className='hoverable-row border-bottom py-2 align-items-center'>
                  <Col xs={6} className='text-end'>
                    Potential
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
                <Row className='hoverable-row  py-2'>
                  <Col xs={6} className='text-end'>
                    Marked Completed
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
                <h6 className='font_bold'>Referral Source Missing</h6>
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
              <div className='py-1 mb-2 progress_card'>
                <div className='d-flex mb-2 align-items-center justify-content-between px-2 '>
                  <h5 className='progress_heading  text_color text-center'>
                    Incoming Referral Source Opportunitie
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
                <div style={{ marginLeft: '2rem', marginRight: '2rem' }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                    0%
                  </span>

                  <ProgressBar
                    now={0}
                    label={`${12}%`}
                    className='mt-3'
                    style={{ height: '0.6rem', marginRight: '1rem' }}
                  />
                </div>
                <hr />

                <div className='d-flex justify-content-between align-items-center'>
                  <Col lg={6} sm={6} md={6}>
                    <strong style={{ fontWeight: 'bold' }}>Outcomes</strong>

                    <div className='d-flex justify-content-between align-items-center'>
                      <Col lg={6} sm={6} md={6}>
                        <div
                          className='d-flex justify-content-center align-items-center py-5'
                          style={{ marginLeft: '160px' }}
                        >
                          <Tooltip placement='top' title='0'>
                            <strong
                              style={{
                                position: 'relative',
                                padding: '10px 20px',
                                fontSize: '15px',
                                display: 'inline-block',
                                cursor: 'pointer',
                              }}
                            >
                              0
                              <div
                                style={{
                                  position: 'absolute',
                                  top: '50%',
                                  left: '50%',
                                  transform: 'translate(-50%, -50%)',
                                  width: '40px',
                                  height: '40px',
                                  borderRadius: '50%',

                                  border: '2px solid #aaaebc',
                                }}
                                className='circle-hover'
                              />
                            </strong>
                          </Tooltip>
                        </div>
                      </Col>
                    </div>
                  </Col>
                </div>
                <hr />
                <Row className='hoverable-row border-bottom py-2 align-items-center'>
                  <Col xs={6} className='text-end'>
                    Potential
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
                <Row className='hoverable-row  py-2'>
                  <Col xs={6} className='text-end'>
                    Marked Completed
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
    </>
  );
};
export default Opportunities;
