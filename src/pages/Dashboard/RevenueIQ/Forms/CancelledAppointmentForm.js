import React from 'react';
import { Modal, Row, Col, Form } from 'react-bootstrap';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { Select } from 'antd';

const CancelledAppointmentForm = () => {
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

  // const selectTask = [
  //    { task: "Treatment" },
  //    { task: "Reactivation" },
  //    { task: "Recall" },
  //    { task: "Cancelled Appointments" },
  //    { task: "Preappointments" },
  // ];

  // const filterCompare = [
  //    { dateName: "None" },
  //    { dateName: "Auto" },
  //    { dateName: "This Day Last Month" },
  //    { dateName: "This Day Last Week" },
  //    { dateName: "Last Work Day" },
  // ];

  const children = [];
  for (let i = 10; i < 36; i++) {
    children.push(
      <Option key={i.toString(36) + i}>{i.toString(36) + i}</Option>
    );
  }

  function handleChange(value) {
    console.log(`selected ${value}`);
  }
  const filterDateChange = (value) => {
    console.log('value', value);
  };

  return (
    <div>
      <Modal.Body className='mb-2'>
        <div className='py-2'>
          <Row className='py-2'>
            <Col lg={4} md={4}>
              <Form.Label>Cancelled Appointments</Form.Label>
            </Col>
            <Col lg={4} md={4}>
              <Select
                // mode="multiple"
                style={{ width: '80%', marginLeft: '1rem' }}
                placeholder='Select Any'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
            </Col>
            {/* <Col lg={4} md={4}>
                     <Select
                        // mode="multiple"
                        style={{ width: "80%", marginLeft: "1rem" }}
                        placeholder="Select Any"
                        // defaultValue={['a10', 'c12']}
                        onChange={handleChange}
                     >
                        {children}
                     </Select>
                  </Col> */}
          </Row>
          <Row className='py-2'>
            <Col lg={4} md={4}>
              <Form.Label>Description</Form.Label>
            </Col>
            <Col lg={8} md={8}>
              <Form.Control
                // mode="multiple"
                style={{ width: '60%', marginLeft: '1rem' }}
                placeholder='Cancelled Appoinmtment'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              />
            </Col>
          </Row>
          <Row>
            <h5 className='text-secondary mb-0 mt-2'>When</h5>
          </Row>
        </div>
        <hr className='my-1' />
        <div className='py-2'>
          <Row className='mb-2'>
            <Col lg={3}>
              <Form.Label>Appointment Date</Form.Label>
            </Col>
            <Col lg={3}>
              <input type='range' id='volume' name='volume' min={0} max={10} />
            </Col>
            <Col lg={2}>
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
            </Col>
          </Row>
          {/* <Row className='mb-2'>
                  <Col lg={3}>
                     <Form.Label>Services Completed</Form.Label>
                  </Col>
                  <Col lg={4}>
                     <Select
                        mode="multiple"
                        style={{ width: "80%", marginLeft: "1rem" }}
                        placeholder="Any Service"
                        // defaultValue={['a10', 'c12']}
                        onChange={handleChange}
                     >
                        {children}
                     </Select>
                  </Col>
                  <Col lg={3}>
                     <input
                        type="range"
                        id="volume"
                        name="volume"
                        min={0}
                        max={10}
                     />
                  </Col>
                  <Col lg={2}>
                     <Select
                        className=""
                        onChange={filterDateChange}
                        defaultValue="Today"
                     >
                        {filterDate?.map((item, index) => (
                           <Option key={index} value={item.dateName}>
                              {item.dateName}{" "}
                           </Option>
                        ))}
                     </Select>
                  </Col>
               </Row>
               <Row className='mb-2'>
                  <Col lg={3}>
                     <Form.Label>Services not completed</Form.Label>
                  </Col>
                  <Col lg={4}>
                     <Select
                        mode="multiple"
                        style={{ width: "80%", marginLeft: "1rem" }}
                        placeholder="Any Service"
                        // defaultValue={['a10', 'c12']}
                        onChange={handleChange}
                     >
                        {children}
                     </Select>
                  </Col>
                  <Col lg={3}>
                     <input
                        type="range"
                        id="volume"
                        name="volume"
                        min={0}
                        max={10}
                     />
                  </Col>
                  <Col lg={2}>
                     <Select
                        className=""
                        onChange={filterDateChange}
                        defaultValue="Today"
                     >
                        {filterDate?.map((item, index) => (
                           <Option key={index} value={item.dateName}>
                              {item.dateName}{" "}
                           </Option>
                        ))}
                     </Select>
                  </Col>
               </Row>
               <Row className='mb-2'>
                  <Col lg={3}>
                     <Form.Label>Services Scheduled</Form.Label>
                  </Col>
                  <Col lg={4}>
                     <Select
                        mode="multiple"
                        style={{ width: "80%", marginLeft: "1rem" }}
                        placeholder="Any Service"
                        // defaultValue={['a10', 'c12']}
                        onChange={handleChange}
                     >
                        {children}
                     </Select>
                  </Col>
                  <Col lg={3}>
                     <input
                        type="range"
                        id="volume"
                        name="volume"
                        min={0}
                        max={10}
                     />
                  </Col>
                  <Col lg={2}>
                     <Select
                        className=""
                        onChange={filterDateChange}
                        defaultValue="Today"
                     >
                        {filterDate?.map((item, index) => (
                           <Option key={index} value={item.dateName}>
                              {item.dateName}{" "}
                           </Option>
                        ))}
                     </Select>
                  </Col>
               </Row>
               <Row className='mb-2'>
                  <Col lg={3}>
                     <Form.Label>Services not Scheduled</Form.Label>
                  </Col>
                  <Col lg={4}>
                     <Select
                        mode="multiple"
                        style={{ width: "80%", marginLeft: "1rem" }}
                        placeholder="Any Service"
                        // defaultValue={['a10', 'c12']}
                        onChange={handleChange}
                     >
                        {children}
                     </Select>
                  </Col>
                  <Col lg={3}>
                     <input
                        type="range"
                        id="volume"
                        name="volume"
                        min={0}
                        max={10}
                     />
                  </Col>
                  <Col lg={2}>
                     <Select
                        className=""
                        onChange={filterDateChange}
                        defaultValue="Today"
                     >
                        {filterDate?.map((item, index) => (
                           <Option key={index} value={item.dateName}>
                              {item.dateName}{" "}
                           </Option>
                        ))}
                     </Select></Col>
               </Row> */}
          <Row>
            <h5 className='text-secondary mb-0 mt-2'>Details</h5>
          </Row>
          <hr className='my-1' />
        </div>
        <div className='py-2'>
          <Row className='mb-2'>
            <Col lg={3}>
              <Form.Label>Last Contacted</Form.Label>
            </Col>
            <Col lg={9}>
              <Select
                className=''
                onChange={filterDateChange}
                defaultValue='Today'
                style={{ width: '60%', marginLeft: '1rem' }}
              >
                {filterDate?.map((item, index) => (
                  <Option key={index} value={item.dateName}>
                    {item.dateName}{' '}
                  </Option>
                ))}
              </Select>
            </Col>
          </Row>
          <Row className='mb-2'>
            <Col lg={3}>
              <Form.Label>No Appointments Within</Form.Label>
            </Col>
            <Col lg={9}>
              <Select
                className=''
                onChange={filterDateChange}
                defaultValue='Today'
                style={{ width: '60%', marginLeft: '1rem' }}
              >
                {filterDate?.map((item, index) => (
                  <Option key={index} value={item.dateName}>
                    {item.dateName}{' '}
                  </Option>
                ))}
              </Select>
            </Col>
          </Row>
          <Row className='mb-2'>
            <Col lg={3}>
              <Form.Label>Insurance</Form.Label>
            </Col>
            <Col lg={9}>
              <Select
                // mode="multiple"
                style={{ width: '60%', marginLeft: '1rem' }}
                placeholder='Select Any'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
            </Col>
          </Row>
          <Row className='mb-2'>
            <Col lg={3}>
              <Form.Label>Employer</Form.Label>
            </Col>
            <Col lg={9}>
              <Select
                // mode="multiple"
                style={{ width: '60%', marginLeft: '1rem' }}
                placeholder='Select Any'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
            </Col>
          </Row>
          <Row className='mb-2'>
            <Col lg={4}>
              <Form.Label>Benefits Remaining</Form.Label>
            </Col>
            <Col lg={8} className='d-flex'>
              <input type='range' id='volume' name='volume' min={0} max={10} />
            </Col>
          </Row>
          <Row className='mb-2'>
            <Col lg={4}>
              <Form.Label>Overall Patient Balance</Form.Label>
            </Col>
            <Col lg={8} className='d-flex'>
              <input type='range' id='volume' name='volume' min={0} max={10} />
            </Col>
          </Row>
          <Row className='mb-2'>
            <Col lg={4}>
              <Form.Label>Patient Balance - Current</Form.Label>
            </Col>
            <Col lg={8} className='d-flex'>
              <input type='range' id='volume' name='volume' min={0} max={10} />
            </Col>
          </Row>
          <Row className='mb-2'>
            <Col lg={4}>
              <Form.Label>Patient Balance - 30 day</Form.Label>
            </Col>
            <Col lg={8} className='d-flex'>
              <input type='range' id='volume' name='volume' min={0} max={10} />
            </Col>
          </Row>
          <Row className='mb-2'>
            <Col lg={4}>
              <Form.Label>Patient Balance - 60 day</Form.Label>
            </Col>
            <Col lg={8} className='d-flex'>
              <input type='range' id='volume' name='volume' min={0} max={10} />
            </Col>
          </Row>
          <Row className='mb-2'>
            <Col lg={4}>
              <Form.Label>Patient Balance - 90 day</Form.Label>
            </Col>
            <Col lg={8} className='d-flex'>
              <input type='range' id='volume' name='volume' min={0} max={10} />
            </Col>
          </Row>
          <Row className='mb-2'>
            <Col lg={4}>
              <Form.Label>Age</Form.Label>
            </Col>
            <Col lg={8} className='d-flex'>
              <input type='range' id='volume' name='volume' min={0} max={10} />
            </Col>
          </Row>
          <Row>
            <h5 className='text-secondary mb-0 mt-2'>Who</h5>
          </Row>
          <hr className='my-1' />
        </div>
        <div className='py-2'>
          <Row className='mb-2'>
            <Col lg={3}>
              <Form.Label>Default To</Form.Label>
            </Col>
            <Col lg={9}>
              <Select
                //   mode="multiple"
                style={{ width: '60%', marginLeft: '1rem' }}
                placeholder='Select Any'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
            </Col>
          </Row>
          <Row>
            <h5 className='text-secondary mb-0 mt-2'>Follows Up</h5>
          </Row>
          <hr className='my-1' />
        </div>
        <div className='py-2'>
          <Row className='mb-2'>
            <Col lg={3}>
              <Form.Label>Due Date</Form.Label>
            </Col>
            <Col lg={4}>
              <input type='range' id='volume' name='volume' min={0} max={10} />
            </Col>
            <Col lg={5}>
              <Select
                className=''
                onChange={filterDateChange}
                defaultValue='Today'
                style={{ width: '50%' }}
              >
                {filterDate?.map((item, index) => (
                  <Option key={index} value={item.dateName}>
                    {item.dateName}{' '}
                  </Option>
                ))}
              </Select>
            </Col>
          </Row>
          <Row>
            <Col lg={3}>
              <Form.Label>Follow Up 1</Form.Label>
            </Col>
            <Col lg={4}>
              <input type='range' id='volume' name='volume' min={0} max={10} />
            </Col>
            <Col lg={5}>
              <Select
                className=''
                onChange={filterDateChange}
                defaultValue='Today'
                style={{ width: '50%' }}
              >
                {filterDate?.map((item, index) => (
                  <Option key={index} value={item.dateName}>
                    {item.dateName}{' '}
                  </Option>
                ))}
              </Select>
            </Col>
          </Row>
          <Row>
            <h5 className='text-secondary mb-0 mt-2'>Closure</h5>
          </Row>
          <hr className='my-1' />
        </div>
        <div>
          <Row className='mb-2'>
            <Col lg={3}>
              <Form.Label>Expiration Date</Form.Label>
            </Col>
            <Col lg={4}>
              <input type='range' id='volume' name='volume' min={0} max={10} />
            </Col>
            <Col lg={5}>
              <Select
                className=''
                onChange={filterDateChange}
                defaultValue='Today'
                style={{ width: '50%' }}
              >
                {filterDate?.map((item, index) => (
                  <Option key={index} value={item.dateName}>
                    {item.dateName}{' '}
                  </Option>
                ))}
              </Select>
            </Col>
          </Row>
          <Row>
            <Col lg={4}>
              <Form.Label>Scheduled Closure Rules</Form.Label>
            </Col>

            <Col lg={8}>
              <Select
                // mode="multiple"
                style={{ width: '50%', marginLeft: '1rem' }}
                placeholder='Select Any'
                // defaultValue={['a10', 'c12']}
                onChange={handleChange}
              >
                {children}
              </Select>
            </Col>
          </Row>
        </div>
      </Modal.Body>
    </div>
  );
};

export default CancelledAppointmentForm;
