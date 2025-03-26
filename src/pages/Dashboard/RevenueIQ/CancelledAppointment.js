import React from 'react';
import { Container, Card, Row, Col, Button, Form } from 'react-bootstrap';
import { Select, DatePicker } from 'antd';
// import 'antd/dist/antd.css';

const CancelledAppointment = () => {
  const { RangePicker } = DatePicker;
  const { Option } = Select;

  const filterCompare = [
    { dateName: 'None' },
    { dateName: 'Auto' },
    { dateName: 'This Day Last Month' },
    { dateName: 'This Day Last Week' },
    { dateName: 'Last Work Day' },
  ];

  const children = [];
  for (let i = 10; i < 36; i++) {
    children.push(
      <Option key={i.toString(36) + i}>{i.toString(36) + i}</Option>
    );
  }

  function handleChange(value) {
    console.log(`selected ${value}`);
  }
  const DatePikerChange = (date, dateString) => {
    console.log('date', date, dateString);
  };
  const CompareChange = (value) => {
    console.log('value', value);
  };

  return (
    <>
      <Container className='dashboard_section mt-4'>
        <h4>Search</h4>
        <Card className='p-3'>
          <Row className='pb-3'>
            <strong className='mb-2'>Cancelled Appointment</strong>
            <Col lg={6} sm={6} md={6}>
              <Select
                mode='multiple'
                style={{ width: '50%', marginLeft: '1rem' }}
                placeholder='Show Filters'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
            </Col>
            <Col lg={6} sm={6} md={6}>
              <Select
                // mode="multiple"
                style={{ width: '30%', marginLeft: '1rem' }}
                placeholder='Presents'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
            </Col>
          </Row>
          <Row className='py-3'>
            <strong className='mb-2'>Service Details</strong>
            <Col lg={12} className='mb-2'>
              <Form.Label>Unfinished Treatment</Form.Label>
              <Select
                mode='multiple'
                style={{ width: '25%', marginLeft: '1rem' }}
                placeholder='Any Service'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
              <Select
                mode='multiple'
                style={{ width: '25%', marginLeft: '1rem' }}
                placeholder='Provider'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
              <RangePicker
                onChange={DatePikerChange}
                className='rounded'
                style={{ marginLeft: '1.5rem' }}
              />
            </Col>
            <Col lg={12} className='mb-2'>
              <Form.Label>Services Completed</Form.Label>
              <Select
                mode='multiple'
                style={{ width: '25%', marginLeft: '1rem' }}
                placeholder='Any Service'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
              <Select
                mode='multiple'
                style={{ width: '25%', marginLeft: '1rem' }}
                placeholder='Provider'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
              <RangePicker
                onChange={DatePikerChange}
                className='rounded'
                style={{ marginLeft: '1.5rem' }}
              />
            </Col>
            <Col lg={12} className='mb-2'>
              <Form.Label>Services Not Completed</Form.Label>
              <Select
                mode='multiple'
                style={{ width: '25%', marginLeft: '1rem' }}
                placeholder='Any Service'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
              <Select
                mode='multiple'
                style={{ width: '25%', marginLeft: '1rem' }}
                placeholder='Provider'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
              <RangePicker
                onChange={DatePikerChange}
                className='rounded'
                style={{ marginLeft: '1.5rem' }}
              />
            </Col>
            <Col lg={12} className='mb-2'>
              <Form.Label>Services Scheduled</Form.Label>
              <Select
                mode='multiple'
                style={{ width: '25%', marginLeft: '1rem' }}
                placeholder='Any Service'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
              <Select
                mode='multiple'
                style={{ width: '25%', marginLeft: '1rem' }}
                placeholder='Provider'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
              <RangePicker
                onChange={DatePikerChange}
                className='rounded'
                style={{ marginLeft: '1.5rem' }}
              />
            </Col>
            <Col lg={12} className='mb-2'>
              <Form.Label>Services Not Scheduled</Form.Label>
              <Select
                mode='multiple'
                style={{ width: '25%', marginLeft: '1rem' }}
                placeholder='Any Service'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
              <Select
                mode='multiple'
                style={{ width: '25%', marginLeft: '1rem' }}
                placeholder='Provider'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
              <RangePicker
                onChange={DatePikerChange}
                className='rounded'
                style={{ marginLeft: '1.5rem' }}
              />
            </Col>
            <Col lg={12} className='mb-2'>
              <Form.Label>Cancelled Appointment</Form.Label>
              <Select
                mode='multiple'
                style={{ width: '25%', marginLeft: '1rem' }}
                placeholder='Any Service'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
              <Select
                mode='multiple'
                style={{ width: '25%', marginLeft: '1rem' }}
                placeholder='Provider'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
              <RangePicker
                onChange={DatePikerChange}
                className='rounded'
                style={{ marginLeft: '1.5rem' }}
              />
            </Col>

            <Row>
              <Col lg={2}>
                <Form.Label>Recall Status</Form.Label>
              </Col>
              <Col lg={10}>
                <div className='d-flex align-item-center'>
                  <Form.Check type='checkbox' className='mr-2' />
                  <span>Unscheduled patients past due on their recall by</span>
                </div>
                <div className='d-flex align-item-center'>
                  <Form.Check type='checkbox' className='mr-2' />
                  <span>Unscheduled patients with upcoming recall in</span>
                </div>
                <div className='d-flex align-item-center'>
                  <Form.Check type='checkbox' className='mr-2' />
                  <span>Patients not on recall seen in the last</span>
                </div>
              </Col>
            </Row>
          </Row>
          {/* ////////////////////////// */}
          <Row className='py-3'>
            <strong className='mb-2'>Account Details</strong>
            <Row className='mb-2'>
              <Col lg={2}>
                <Form.Label>Last Visit</Form.Label>
              </Col>
              <Col lg={10}>
                <RangePicker onChange={DatePikerChange} className='rounded' />
              </Col>
            </Row>
            <Row>
              <Col lg={2}>
                <Form.Label>Last Contacted</Form.Label>
              </Col>
              <Col lg={2}>
                <Form.Label>Called</Form.Label>
              </Col>
              <Col lg={8}>
                <Select
                  // mode="multiple"
                  style={{
                    width: '30%',
                    marginLeft: '1rem',
                    marginBottom: '1rem',
                  }}
                  placeholder='Provider'
                  // defaultValue={['a10', 'c12']}
                  onChange={handleChange}
                >
                  {children}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>No Appointments Within</Form.Label>
              </Col>
              <Col lg={8}>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col>
                <Form.Label># Completed Appointments</Form.Label>
              </Col>
              <Col className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={10}
                />
              </Col>
              <Col>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col>
                <Form.Label># of Failed Appointments</Form.Label>
              </Col>
              <Col className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={10}
                />
              </Col>
              <Col>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Overall Patient Balance</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={10}
                />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Patient Balance - Current</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={10}
                />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Patient Balance - 30 day</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={10}
                />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Patient Balance - 60 day</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={10}
                />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Patient Balance - 90 day</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={10}
                />
              </Col>
            </Row>
          </Row>
          {/* ////////////////////////////// */}
          {/* //////////////////MARKETING//////////////////// */}
          <Row className='py-3'>
            <strong className='mb-2'>Marketing</strong>
            <Row className='mb-2'>
              <Col lg={2}>
                <Form.Label>Date Entered</Form.Label>
              </Col>
              <Col lg={10}>
                <RangePicker onChange={DatePikerChange} className='rounded' />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={2}>
                <Form.Label>First Date</Form.Label>
              </Col>
              <Col lg={10}>
                <RangePicker onChange={DatePikerChange} className='rounded' />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col>
                <Form.Label># of Referred Patients</Form.Label>
              </Col>
              <Col className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={10}
                />
              </Col>
              <Col>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={2}>
                <Form.Label>Referred By</Form.Label>
              </Col>
              <Col lg={10}>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col>
                <Form.Label>Production</Form.Label>
              </Col>
              <Col className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={10}
                />
              </Col>
              <Col>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col>
                <Form.Label>Collection</Form.Label>
              </Col>
              <Col className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={10}
                />
              </Col>
              <Col>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col>
                <Form.Label>Adjustment</Form.Label>
              </Col>
              <Col className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={10}
                />
              </Col>
              <Col>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
          </Row>
          {/* //////////////////MARKETING//////////////////// */}
          {/* //////////////////DEMOGRAPHIC//////////////////// */}
          <Row className='py-3'>
            <strong className='mb-2'>Demographic</strong>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Employer</Form.Label>
              </Col>
              <Col lg={8}>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>ZipCode</Form.Label>
              </Col>
              <Col lg={8}>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Gender</Form.Label>
              </Col>
              <Col lg={8}>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Age</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={100}
                />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Has Tags</Form.Label>
              </Col>
              <Col lg={8}>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Does Not Have Tags</Form.Label>
              </Col>
              <Col lg={8}>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Birthday</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={100}
                />
              </Col>
            </Row>
          </Row>
          {/* //////////////////DEMOGRAPHIC//////////////////// */}
          {/* //////////////////INSURANCE//////////////////// */}
          <Row className='py-3'>
            <strong className='mb-2'>Insurance</strong>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Has Primary Insurance</Form.Label>
              </Col>
              <Col lg={8} className='d-flex align-items-center'>
                <input
                  type='checkbox'
                  id='insurance'
                  name='insurance'
                  className='mr-1'
                />
                <p>Yes</p>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Does Not Have Tags</Form.Label>
              </Col>
              <Col lg={8}>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Primary Benefits Remaining</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={100}
                />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Primary Deductible Remaining</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={100}
                />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Primary Benefits Max</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={100}
                />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Primary Deductible</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={100}
                />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Primary Benefits Expiring</Form.Label>
              </Col>
              <Col lg={8}>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Has Secondary Insurance</Form.Label>
              </Col>
              <Col lg={8} className='d-flex align-items-center'>
                <input
                  type='checkbox'
                  id='insurance'
                  name='insurance'
                  className='mr-1'
                />
                <p>Yes</p>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Does Not Have Tags</Form.Label>
              </Col>
              <Col lg={8}>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Secondary Benefits Remaining</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={100}
                />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Secondary Deductible Remaining</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={100}
                />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Secondary Benefits Max</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={100}
                />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Secondary Deductible</Form.Label>
              </Col>
              <Col lg={8} className='d-flex'>
                <input
                  type='range'
                  id='volume'
                  name='volume'
                  min={0}
                  max={100}
                />
              </Col>
            </Row>
            <Row className='mb-2'>
              <Col lg={4}>
                <Form.Label>Secondary Benefits Expiring</Form.Label>
              </Col>
              <Col lg={8}>
                <Select
                  className=''
                  onChange={CompareChange}
                  placeholder='Compare to'
                  style={{ width: '40%' }}
                >
                  {filterCompare?.map((item, index) => (
                    <Option key={index} value={item.dateName}>
                      {item.dateName}{' '}
                    </Option>
                  ))}
                </Select>
              </Col>
            </Row>
          </Row>
          <Row className='d-flex justify-content-center'>
            <Button className='w-auto'>Search</Button>
          </Row>
          {/* //////////////////INSURANCE//////////////////// */}
        </Card>
      </Container>
    </>
  );
};

export default CancelledAppointment;
