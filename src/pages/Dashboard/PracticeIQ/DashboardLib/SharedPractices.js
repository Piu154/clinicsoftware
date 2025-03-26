import { Dropdown, Menu, Progress, Select, DatePicker, Popover } from 'antd';
import React from 'react';
import { Card, Col, Container, ProgressBar, Row } from 'react-bootstrap';
import { BsThreeDots } from 'react-icons/bs';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';

const SharedPractices = () => {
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

  function handleChange(value) {
    console.log(`selected {value}`);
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

  return (
    <>
      <Container className='dashboard_section mt-2'>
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
              placeholder='Hygeinsts'
              // defaultValue={['a10', 'c12']}
              onChange={handleChange}
            >
              {children}
            </Select>
          </div>
        </div>
        <div className='p-3 mb-3'>
          <strong className=' text_color'>Production</strong>
          <Row>
            <Col lg={4} md={6}>
              <div className='big_cards_card mt-3 p-3 bg-white shadow-sm'>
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
                {/* progress  */}
                <div className='border-bottom py-4 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading text_color text-center'>
                      Total AR Ratio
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
                    <span className='text_color'>XX%</span>
                    <ProgressBar
                      now={35}
                      label={`${35}%`}
                      className='mt-3'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
                {/* end progress  */}
                {/* progresses  */}
                <div className='border-bottom py-4 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading text_color text-center'>
                      AR (Current)
                    </p>
                    <div>X.XM</div>
                    {/* <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                                 overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown> */}
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>Current</span>
                    <Progress
                      percent={134}
                      format={(percent) => `${percent}k`}
                      steps={1}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>30Days</span>
                    <Progress
                      percent={234}
                      format={(percent) => `${percent}k`}
                      steps={2}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>60Days</span>
                    <Progress
                      percent={534}
                      format={(percent) => `${percent}k`}
                      steps={3}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>90Days</span>
                    <Progress
                      percent={42.4}
                      size='small'
                      format={(percent) => `${percent}M`}
                      width={10}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
                {/* end progresses  */}
                {/* progress  */}
                <div className='border-bottom py-4 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading text_color text-center'>
                      Total AR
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
                    <span className='text_color'>$XXM</span>
                    <ProgressBar
                      now={35}
                      label={`${35}%`}
                      className='mt-3'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
                {/* end progress  */}
                {/* <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                AR Ratio
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Total AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Insurance AR
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient Credits
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row> */}
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className='big_cards_card mt-3 p-3 bg-white shadow-sm'>
                {/*card heading  */}
                <div className='d-flex px-2 justify-content-between '>
                  <h6 className='font_bold'>MTD Projection</h6>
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
                      Total AR Ratio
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
                    <span className='text_color'>XX%</span>
                    <ProgressBar
                      now={35}
                      label={`${35}%`}
                      className='mt-3'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
                {/* end progress  */}
                {/* progresses  */}
                <div className='border-bottom py-4 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading text_color text-center'>
                      AR (Current)
                    </p>
                    <div>X.XM</div>
                    {/* <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                                 overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown> */}
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>Current</span>
                    <Progress
                      percent={134}
                      format={(percent) => `${percent}k`}
                      steps={1}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>30Days</span>
                    <Progress
                      percent={234}
                      format={(percent) => `${percent}k`}
                      steps={2}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>60Days</span>
                    <Progress
                      percent={534}
                      format={(percent) => `${percent}k`}
                      steps={3}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>90Days</span>
                    <Progress
                      percent={42.4}
                      size='small'
                      format={(percent) => `${percent}M`}
                      width={10}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
                {/* end progresses  */}
                {/* progress  */}
                <div className='border-bottom py-4 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading text_color text-center'>
                      Total AR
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
                    <span className='text_color'>$XXM</span>
                    <ProgressBar
                      now={35}
                      label={`${35}%`}
                      className='mt-3'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
                {/* end progress  */}
                {/* <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                AR Ratio
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Total AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Insurance AR
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient Credits
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row> */}
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className='big_cards_card mt-3 p-3 bg-white shadow-sm'>
                {/*card heading  */}
                <div className='d-flex px-2 justify-content-between '>
                  <h6 className='font_bold'>Next Month Projection</h6>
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
                      Total AR Ratio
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
                    <span className='text_color'>XX%</span>
                    <ProgressBar
                      now={35}
                      label={`${35}%`}
                      className='mt-3'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
                {/* end progress  */}
                {/* progresses  */}
                <div className='border-bottom py-4 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading text_color text-center'>
                      AR (Current)
                    </p>
                    <div>X.XM</div>
                    {/* <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                                 overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown> */}
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>Current</span>
                    <Progress
                      percent={134}
                      format={(percent) => `${percent}k`}
                      steps={1}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>30Days</span>
                    <Progress
                      percent={234}
                      format={(percent) => `${percent}k`}
                      steps={2}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>60Days</span>
                    <Progress
                      percent={534}
                      format={(percent) => `${percent}k`}
                      steps={3}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>90Days</span>
                    <Progress
                      percent={42.4}
                      size='small'
                      format={(percent) => `${percent}M`}
                      width={10}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
                {/* end progresses  */}
                {/* progress  */}
                <div className='border-bottom py-4 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading text_color text-center'>
                      Total AR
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
                    <span className='text_color'>$XXM</span>
                    <ProgressBar
                      now={35}
                      label={`${35}%`}
                      className='mt-3'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
                {/* end progress  */}
                {/* <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                AR Ratio
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Total AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Insurance AR
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient Credits
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row> */}
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className='big_cards_card mt-3 p-3 bg-white shadow-sm'>
                {/*card heading  */}
                <div className='d-flex px-2 justify-content-between '>
                  <h6 className='font_bold'>Treatment Acceptance Provider</h6>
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
                      Total AR Ratio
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
                    <span className='text_color'>XX%</span>
                    <ProgressBar
                      now={35}
                      label={`${35}%`}
                      className='mt-3'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
                {/* end progress  */}
                {/* progresses  */}
                <div className='border-bottom py-4 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading text_color text-center'>
                      AR (Current)
                    </p>
                    <div>X.XM</div>
                    {/* <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                                 overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown> */}
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>Current</span>
                    <Progress
                      percent={134}
                      format={(percent) => `${percent}k`}
                      steps={1}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>30Days</span>
                    <Progress
                      percent={234}
                      format={(percent) => `${percent}k`}
                      steps={2}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>60Days</span>
                    <Progress
                      percent={534}
                      format={(percent) => `${percent}k`}
                      steps={3}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>90Days</span>
                    <Progress
                      percent={42.4}
                      size='small'
                      format={(percent) => `${percent}M`}
                      width={10}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
                {/* end progresses  */}
                {/* progress  */}
                <div className='border-bottom py-4 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading text_color text-center'>
                      Total AR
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
                    <span className='text_color'>$XXM</span>
                    <ProgressBar
                      now={35}
                      label={`${35}%`}
                      className='mt-3'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
                {/* end progress  */}
                {/* <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                AR Ratio
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Total AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Insurance AR
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient Credits
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row> */}
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className='big_cards_card mt-3 p-3 bg-white shadow-sm'>
                {/*card heading  */}
                <div className='d-flex px-2 justify-content-between '>
                  <h6 className='font_bold'>Avg Production/Hour (adj)</h6>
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
                      Total AR Ratio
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
                    <span className='text_color'>XX%</span>
                    <ProgressBar
                      now={35}
                      label={`${35}%`}
                      className='mt-3'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
                {/* end progress  */}
                {/* progresses  */}
                <div className='border-bottom py-4 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading text_color text-center'>
                      AR (Current)
                    </p>
                    <div>X.XM</div>
                    {/* <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                                 overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown> */}
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>Current</span>
                    <Progress
                      percent={134}
                      format={(percent) => `${percent}k`}
                      steps={1}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>30Days</span>
                    <Progress
                      percent={234}
                      format={(percent) => `${percent}k`}
                      steps={2}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>60Days</span>
                    <Progress
                      percent={534}
                      format={(percent) => `${percent}k`}
                      steps={3}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>90Days</span>
                    <Progress
                      percent={42.4}
                      size='small'
                      format={(percent) => `${percent}M`}
                      width={10}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
                {/* end progresses  */}
                {/* progress  */}
                <div className='border-bottom py-4 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading text_color text-center'>
                      Total AR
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
                    <span className='text_color'>$XXM</span>
                    <ProgressBar
                      now={35}
                      label={`${35}%`}
                      className='mt-3'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
                {/* end progress  */}
                {/* <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                AR Ratio
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Total AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Insurance AR
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient Credits
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row> */}
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className='big_cards_card mt-3 p-3 bg-white shadow-sm'>
                {/*card heading  */}
                <div className='d-flex px-2 justify-content-between '>
                  <h6 className='font_bold'>Total Overhead/Hour</h6>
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
                      Total AR Ratio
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
                    <span className='text_color'>XX%</span>
                    <ProgressBar
                      now={35}
                      label={`${35}%`}
                      className='mt-3'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
                {/* end progress  */}
                {/* progresses  */}
                <div className='border-bottom py-4 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading text_color text-center'>
                      AR (Current)
                    </p>
                    <div>X.XM</div>
                    {/* <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                                 overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown> */}
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>Current</span>
                    <Progress
                      percent={134}
                      format={(percent) => `${percent}k`}
                      steps={1}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>30Days</span>
                    <Progress
                      percent={234}
                      format={(percent) => `${percent}k`}
                      steps={2}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>60Days</span>
                    <Progress
                      percent={534}
                      format={(percent) => `${percent}k`}
                      steps={3}
                      strokeColor='blue'
                    />
                  </div>
                  <div className='d-flex align-items-center'>
                    <span className='mr-2'>90Days</span>
                    <Progress
                      percent={42.4}
                      size='small'
                      format={(percent) => `${percent}M`}
                      width={10}
                      gapDegree={180}
                      strokeColor='rgb(69, 210, 185)'
                    />
                  </div>
                </div>
                {/* end progresses  */}
                {/* progress  */}
                <div className='border-bottom py-4 progress_card'>
                  <div className='d-flex align-items-center justify-content-between px-2 '>
                    <div></div>
                    <p className='progress_heading text_color text-center'>
                      Total AR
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
                    <span className='text_color'>$XXM</span>
                    <ProgressBar
                      now={35}
                      label={`${35}%`}
                      className='mt-3'
                      style={{ height: '0.6rem' }}
                    />
                  </div>
                </div>
                {/* end progress  */}
                {/* <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                AR Ratio
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Total AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Insurance AR
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient Credits
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row> */}
              </div>
            </Col>
          </Row>
        </div>
        <div className='mb-3'>
          <strong className=' text_color'>Production</strong>
          <Card className='p-3'>
            <strong className=' text_color'>Summary</strong>
            <div
              className='d-flex justify-content-between align-items-center my-2 p-2'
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
        </div>
        <Row>
          <Col lg={4} md={6}>
            <div className='big_cards_card mt-3 p-3 bg-white shadow-sm'>
              {/*card heading  */}
              <div className='d-flex px-2 justify-content-between '>
                <h6 className='font_bold'>New Patients</h6>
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
                    Total AR Ratio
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
                  <span className='text_color'>XX%</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className='mt-3'
                    style={{ height: '0.6rem' }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* progresses  */}
              <div className='border-bottom py-4 progress_card'>
                <div className='d-flex align-items-center justify-content-between px-2 '>
                  <div></div>
                  <p className='progress_heading text_color text-center'>
                    AR (Current)
                  </p>
                  <div>X.XM</div>
                  {/* <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                                 overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown> */}
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>Current</span>
                  <Progress
                    percent={134}
                    format={(percent) => `${percent}k`}
                    steps={1}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>30Days</span>
                  <Progress
                    percent={234}
                    format={(percent) => `${percent}k`}
                    steps={2}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>60Days</span>
                  <Progress
                    percent={534}
                    format={(percent) => `${percent}k`}
                    steps={3}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>90Days</span>
                  <Progress
                    percent={42.4}
                    size='small'
                    format={(percent) => `${percent}M`}
                    width={10}
                    gapDegree={180}
                    strokeColor='rgb(69, 210, 185)'
                  />
                </div>
              </div>
              {/* end progresses  */}
              {/* progress  */}
              <div className='border-bottom py-4 progress_card'>
                <div className='d-flex align-items-center justify-content-between px-2 '>
                  <div></div>
                  <p className='progress_heading text_color text-center'>
                    Total AR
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
                  <span className='text_color'>$XXM</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className='mt-3'
                    style={{ height: '0.6rem' }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                AR Ratio
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Total AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Insurance AR
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient Credits
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row> */}
            </div>
          </Col>
          <Col lg={4} md={6}>
            <div className='big_cards_card mt-3 p-3 bg-white shadow-sm'>
              {/*card heading  */}
              <div className='d-flex px-2 justify-content-between '>
                <h6 className='font_bold'> Patients Retention</h6>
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
                    Total AR Ratio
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
                  <span className='text_color'>XX%</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className='mt-3'
                    style={{ height: '0.6rem' }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* progresses  */}
              <div className='border-bottom py-4 progress_card'>
                <div className='d-flex align-items-center justify-content-between px-2 '>
                  <div></div>
                  <p className='progress_heading text_color text-center'>
                    AR (Current)
                  </p>
                  <div>X.XM</div>
                  {/* <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                                 overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown> */}
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>Current</span>
                  <Progress
                    percent={134}
                    format={(percent) => `${percent}k`}
                    steps={1}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>30Days</span>
                  <Progress
                    percent={234}
                    format={(percent) => `${percent}k`}
                    steps={2}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>60Days</span>
                  <Progress
                    percent={534}
                    format={(percent) => `${percent}k`}
                    steps={3}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>90Days</span>
                  <Progress
                    percent={42.4}
                    size='small'
                    format={(percent) => `${percent}M`}
                    width={10}
                    gapDegree={180}
                    strokeColor='rgb(69, 210, 185)'
                  />
                </div>
              </div>
              {/* end progresses  */}
              {/* progress  */}
              <div className='border-bottom py-4 progress_card'>
                <div className='d-flex align-items-center justify-content-between px-2 '>
                  <div></div>
                  <p className='progress_heading text_color text-center'>
                    Total AR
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
                  <span className='text_color'>$XXM</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className='mt-3'
                    style={{ height: '0.6rem' }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                AR Ratio
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Total AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Insurance AR
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient Credits
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row> */}
            </div>
          </Col>
          <Col lg={4} md={6}>
            <div className='big_cards_card mt-3 p-3 bg-white shadow-sm'>
              {/*card heading  */}
              <div className='d-flex px-2 justify-content-between '>
                <h6 className='font_bold'>Recall Current %</h6>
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
                    Total AR Ratio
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
                  <span className='text_color'>XX%</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className='mt-3'
                    style={{ height: '0.6rem' }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* progresses  */}
              <div className='border-bottom py-4 progress_card'>
                <div className='d-flex align-items-center justify-content-between px-2 '>
                  <div></div>
                  <p className='progress_heading text_color text-center'>
                    AR (Current)
                  </p>
                  <div>X.XM</div>
                  {/* <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                                 overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown> */}
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>Current</span>
                  <Progress
                    percent={134}
                    format={(percent) => `${percent}k`}
                    steps={1}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>30Days</span>
                  <Progress
                    percent={234}
                    format={(percent) => `${percent}k`}
                    steps={2}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>60Days</span>
                  <Progress
                    percent={534}
                    format={(percent) => `${percent}k`}
                    steps={3}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>90Days</span>
                  <Progress
                    percent={42.4}
                    size='small'
                    format={(percent) => `${percent}M`}
                    width={10}
                    gapDegree={180}
                    strokeColor='rgb(69, 210, 185)'
                  />
                </div>
              </div>
              {/* end progresses  */}
              {/* progress  */}
              <div className='border-bottom py-4 progress_card'>
                <div className='d-flex align-items-center justify-content-between px-2 '>
                  <div></div>
                  <p className='progress_heading text_color text-center'>
                    Total AR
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
                  <span className='text_color'>$XXM</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className='mt-3'
                    style={{ height: '0.6rem' }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                AR Ratio
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Total AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Insurance AR
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient Credits
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row> */}
            </div>
          </Col>
          <Col lg={4} md={6}>
            <div className='big_cards_card mt-3 p-3 bg-white shadow-sm'>
              {/*card heading  */}
              <div className='d-flex px-2 justify-content-between '>
                <h6 className='font_bold'>New Patient Pre-Appointment %</h6>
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
                    Total AR Ratio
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
                  <span className='text_color'>XX%</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className='mt-3'
                    style={{ height: '0.6rem' }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* progresses  */}
              <div className='border-bottom py-4 progress_card'>
                <div className='d-flex align-items-center justify-content-between px-2 '>
                  <div></div>
                  <p className='progress_heading text_color text-center'>
                    AR (Current)
                  </p>
                  <div>X.XM</div>
                  {/* <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                                 overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown> */}
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>Current</span>
                  <Progress
                    percent={134}
                    format={(percent) => `${percent}k`}
                    steps={1}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>30Days</span>
                  <Progress
                    percent={234}
                    format={(percent) => `${percent}k`}
                    steps={2}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>60Days</span>
                  <Progress
                    percent={534}
                    format={(percent) => `${percent}k`}
                    steps={3}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>90Days</span>
                  <Progress
                    percent={42.4}
                    size='small'
                    format={(percent) => `${percent}M`}
                    width={10}
                    gapDegree={180}
                    strokeColor='rgb(69, 210, 185)'
                  />
                </div>
              </div>
              {/* end progresses  */}
              {/* progress  */}
              <div className='border-bottom py-4 progress_card'>
                <div className='d-flex align-items-center justify-content-between px-2 '>
                  <div></div>
                  <p className='progress_heading text_color text-center'>
                    Total AR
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
                  <span className='text_color'>$XXM</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className='mt-3'
                    style={{ height: '0.6rem' }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                AR Ratio
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Total AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Insurance AR
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient Credits
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row> */}
            </div>
          </Col>
          <Col lg={4} md={6}>
            <div className='big_cards_card mt-3 p-3 bg-white shadow-sm'>
              {/*card heading  */}
              <div className='d-flex px-2 justify-content-between '>
                <h6 className='font_bold'>Appointments</h6>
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
                    Total AR Ratio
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
                  <span className='text_color'>XX%</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className='mt-3'
                    style={{ height: '0.6rem' }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* progresses  */}
              <div className='border-bottom py-4 progress_card'>
                <div className='d-flex align-items-center justify-content-between px-2 '>
                  <div></div>
                  <p className='progress_heading text_color text-center'>
                    AR (Current)
                  </p>
                  <div>X.XM</div>
                  {/* <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                                 overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown> */}
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>Current</span>
                  <Progress
                    percent={134}
                    format={(percent) => `${percent}k`}
                    steps={1}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>30Days</span>
                  <Progress
                    percent={234}
                    format={(percent) => `${percent}k`}
                    steps={2}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>60Days</span>
                  <Progress
                    percent={534}
                    format={(percent) => `${percent}k`}
                    steps={3}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>90Days</span>
                  <Progress
                    percent={42.4}
                    size='small'
                    format={(percent) => `${percent}M`}
                    width={10}
                    gapDegree={180}
                    strokeColor='rgb(69, 210, 185)'
                  />
                </div>
              </div>
              {/* end progresses  */}
              {/* progress  */}
              <div className='border-bottom py-4 progress_card'>
                <div className='d-flex align-items-center justify-content-between px-2 '>
                  <div></div>
                  <p className='progress_heading text_color text-center'>
                    Total AR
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
                  <span className='text_color'>$XXM</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className='mt-3'
                    style={{ height: '0.6rem' }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                AR Ratio
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Total AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Insurance AR
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient Credits
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row> */}
            </div>
          </Col>
          <Col lg={4} md={6}>
            <div className='big_cards_card mt-3 p-3 bg-white shadow-sm'>
              {/*card heading  */}
              <div className='d-flex px-2 justify-content-between '>
                <h6 className='font_bold'>All Pts Pre-Appointment %</h6>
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
                    Total AR Ratio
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
                  <span className='text_color'>XX%</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className='mt-3'
                    style={{ height: '0.6rem' }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* progresses  */}
              <div className='border-bottom py-4 progress_card'>
                <div className='d-flex align-items-center justify-content-between px-2 '>
                  <div></div>
                  <p className='progress_heading text_color text-center'>
                    AR (Current)
                  </p>
                  <div>X.XM</div>
                  {/* <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                                 overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown> */}
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>Current</span>
                  <Progress
                    percent={134}
                    format={(percent) => `${percent}k`}
                    steps={1}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>30Days</span>
                  <Progress
                    percent={234}
                    format={(percent) => `${percent}k`}
                    steps={2}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>60Days</span>
                  <Progress
                    percent={534}
                    format={(percent) => `${percent}k`}
                    steps={3}
                    strokeColor='blue'
                  />
                </div>
                <div className='d-flex align-items-center'>
                  <span className='mr-2'>90Days</span>
                  <Progress
                    percent={42.4}
                    size='small'
                    format={(percent) => `${percent}M`}
                    width={10}
                    gapDegree={180}
                    strokeColor='rgb(69, 210, 185)'
                  />
                </div>
              </div>
              {/* end progresses  */}
              {/* progress  */}
              <div className='border-bottom py-4 progress_card'>
                <div className='d-flex align-items-center justify-content-between px-2 '>
                  <div></div>
                  <p className='progress_heading text_color text-center'>
                    Total AR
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
                  <span className='text_color'>$XXM</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className='mt-3'
                    style={{ height: '0.6rem' }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                AR Ratio
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Total AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Insurance AR
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient Credits
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row> */}
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default SharedPractices;
