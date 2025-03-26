import React from 'react';
import { Container, Row, Col, Table, Form, Card } from 'react-bootstrap';

const ProviderHours = () => {
  const timeLabels = ['Start of Day', 'Lunch Start', 'Lunch End', 'End of Day'];
  const days = ['MON', 'TUES', 'WEDS', 'THURS', 'FRI', 'SAT', 'SUN'];
  const providers = ['Mike Pham', 'Cynthia Kwon', 'Ginalyn Martin'];

  return (
    <Container>
      {/* Header Section */}
      <Row className='mb-4'>
        <Col>
          <h4 className='mt-4'>Provider Hours</h4>
          <div
            className='p-3 rounded'
            style={{ backgroundColor: '#d9edf7', fontWeight: '520' }}
          >
            <p>
              Set regular work hours for your office and each of your providers.
              This information is used to calculate schedule efficiency. We only
              need to know the typical work hours and large breaks (e.g.,
              lunch). We use your appointment book to figure out days when
              patients are not seen.
            </p>
            <p>
              Set your office hours first. Then click the checkbox next to
              providers with schedules that differ from the office schedule.
            </p>
          </div>
        </Col>
      </Row>

      {/* Office Hours Section */}
      <Card className='mt-3 p-3 rounded-md shadow-md'>
        <Row className='mb-2 border-bottom'>
          <Col>
            <Table className='text-center'>
              <thead className='thead-dark'>
                <tr>
                  <th></th>
                  {days?.map((day) => (
                    <th key={day}>{day}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td colSpan={8} style={{ border: 'none' }}>
                    <p
                      style={{
                        fontWeight: 'bold',
                        width: '7rem',
                        display: 'flex',
                      }}
                    >
                      Office Hours
                    </p>
                  </td>
                </tr>
                {timeLabels?.map((label) => (
                  <tr key={label} style={{ border: 'none' }}>
                    <td
                      style={{
                        width: '6rem',
                        borderBottom: '1px solid transparent',
                      }}
                    >
                      {label}
                    </td>
                    {days?.map((day, index) => (
                      <td
                        key={index}
                        style={{ borderBottom: '1px solid transparent' }}
                      >
                        <Form.Control
                          type='text'
                          placeholder={
                            day === 'SAT' || day === 'SUN' ? '' : '08:00 AM'
                          }
                          style={{ borderRadius: '25px' }}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </Table>
          </Col>
        </Row>

        {/* Provider List Section */}
        <Row>
          <Col>
            {providers?.map((name, index) => (
              <div
                key={index}
                className='d-flex align-items-center border-bottom py-3'
              >
                <Form.Check type='checkbox' className='mr-3' />
                <div>
                  <span className='font-weight-bold'>{name}</span>
                  <br />
                  <small className='text-muted'>Same as office hours</small>
                </div>
              </div>
            ))}
          </Col>
        </Row>
      </Card>
    </Container>
  );
};

export default ProviderHours;
