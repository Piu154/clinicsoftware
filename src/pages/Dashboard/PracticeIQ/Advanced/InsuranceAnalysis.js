import { Dropdown, Menu, Select, DatePicker, Popover } from 'antd';
import React from 'react';
import { Card, Col, Container, Row } from 'react-bootstrap';
import { BsThreeDots } from 'react-icons/bs';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import VerticalBarChart from '../YourDashBoard/Chart';

const InsuranceAnalysis = () => {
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
  // const [rowData, setRowData] = useState([]);

  const CompareChange = (value) => {
    console.log('value', value);
  };
  const filterDateChange = (value) => {
    console.log('value', value);
  };
  const DatePikerChange = (date, dateString) => {
    console.log('date', date, dateString);
  };
  // const onClick = ({ key }) => {
  //   console.log("key", key);
  // };

  const children = [];
  for (let i = 10; i < 36; i++) {
    children.push(
      <Option key={i.toString(36) + i}>{i.toString(36) + i}</Option>
    );
  }
  // function handleChange(value) {
  //   console.log(`selected {value}`);
  // }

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
          {/* <div className="mx-2">
                  <Select
                    //  mode="multiple"
                     // style={{ width: '50%', }}
                     placeholder="All Providers"
                     // defaultValue={['a10', 'c12']}
                     onChange={handleChange}
                  >
                     {children}
                  </Select>
               </div> */}
        </div>
        <Card className='p-3 my-3'>
          <strong className=' text_color'>Insurance</strong>
          <Row className='justify-content-center py-3'>
            <Col lg={3} md={3}>
              <div className='d-flex justify-content-between px-2'>
                <div className='details mt-2'>
                  <p className=' text_color '>Appmts Added</p>
                  <div className=''>
                    <small className='text_color'>$</small>
                    <span className='font_bold'>xxx</span>
                  </div>
                </div>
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
            </Col>
            <Col lg={3} md={3}>
              <div className='d-flex justify-content-between px-2'>
                <div className='details mt-2'>
                  <p className=' text_color '>Adj Production</p>
                  <div className=''>
                    <small className='text_color'>$</small>
                    <span className='font_bold'>xxx</span>
                  </div>
                </div>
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
            </Col>
            <Col lg={3} md={3}>
              <div className='d-flex justify-content-between px-2'>
                <div className='details mt-2'>
                  <p className=' text_color '>Adj Production % of UCR</p>
                  <div className=''>
                    <small className='text_color'>$</small>
                    <span className='font_bold'>xxx</span>
                  </div>
                </div>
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
            </Col>
            <Col lg={3} md={3}>
              <div className='d-flex justify-content-between px-2'>
                <div className='details mt-2'>
                  <p className=' text_color '>Collections % of UCR</p>
                  <div className=''>
                    <small className='text_color'>$</small>
                    <span className='font_bold'>xxx</span>
                  </div>
                </div>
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
            </Col>
          </Row>
        </Card>
        <VerticalBarChart />
      </Container>
    </>
  );
};

export default InsuranceAnalysis;
