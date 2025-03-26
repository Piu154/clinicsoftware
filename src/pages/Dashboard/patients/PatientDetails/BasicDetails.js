import React from 'react'
import { Card, Col, Row } from 'react-bootstrap';
import moment from 'moment';

const BasicDetails = ({ state }) => {

  return (
    <>
      <Card className='w-50 shadow p-1 mb-5 bg-white rounded'>
        <Row className='patient_basic_details p-2'>
          <Col lg={4} sm={4} md={4} className='detail'> Name   </Col> <Col lg={8} sm={8} md={8} className='detail'>: &nbsp; &nbsp;  {state?.name}</Col>
          <Col lg={4} sm={4} md={4} className='detail'> Phone Number   </Col> <Col lg={8} sm={8} md={8} className='detail'>: &nbsp; &nbsp;  {state?.phoneNumber}</Col>
          <Col lg={4} sm={4} md={4} className='detail'> Email ID   </Col> <Col lg={8} sm={8} md={8} className='detail'>: &nbsp; &nbsp;  {state?.email}</Col>
          <Col lg={4} sm={4} md={4} className='detail'> Date of Birth   </Col> <Col lg={8} sm={8} md={8} className='detail'>: &nbsp; &nbsp;  {moment(state?.birthdate).format("MM-DD-YYYY")}</Col>
          <Col lg={4} sm={4} md={4} className='detail'> City   </Col> <Col lg={8} sm={8} md={8} className='detail'>: &nbsp; &nbsp;  {state?.city}</Col>
          <Col lg={4} sm={4} md={4} className='detail'> Zip Code   </Col> <Col lg={8} sm={8} md={8} className='detail'>: &nbsp; &nbsp;  {state?.zipCode}</Col>
          <Col lg={4} sm={4} md={4} className='detail'> Created On   </Col> <Col lg={8} sm={8} md={8} className='detail'>: &nbsp; &nbsp; {moment(state?.createdOn).format("MM-DD-YYYY")}</Col>

        </Row>
      </Card>
    </>
  )
}

export default BasicDetails