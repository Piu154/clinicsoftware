import { Select, DatePicker } from 'antd';
import React from 'react';
import { Container, Row } from 'react-bootstrap';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import VerticalBarChart from '../YourDashBoard/Chart';

const OKCTrends = () => {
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
          {/* <div className="mx-2">
            <Select
              mode="multiple"
              // style={{ width: '50%', }}
              placeholder="Hygeinsts"
              // defaultValue={['a10', 'c12']}
              onChange={handleChange}
            >
              {children}
            </Select>
          </div> */}
        </div>
        <div className='p-3 mt-2'>
          <h3>Production</h3>
          <Row className='mb-4'>
            <strong className='text_color mb-2'>
              Production by Provider (gross)
            </strong>
            <VerticalBarChart />
          </Row>
          <Row className='mb-4'>
            <strong className='text_color mb-2'>
              Production by Insurance (gross)
            </strong>
            <VerticalBarChart />
          </Row>
          <h3>Collection Trends</h3>
          <Row className='mb-4'>
            <strong className='text_color mb-2'>Collection by Type</strong>
            <VerticalBarChart />
          </Row>
          <Row className='mb-4'>
            <strong className='text_color mb-2'>Collection by Insurance</strong>
            <VerticalBarChart />
          </Row>
          <h3>New Patients</h3>
          <Row className='mb-4'>
            <strong className='text_color mb-2'>
              New Patients Seen By Insurance
            </strong>
            <VerticalBarChart />
          </Row>
        </div>
      </Container>
    </>
  );
};

export default OKCTrends;
