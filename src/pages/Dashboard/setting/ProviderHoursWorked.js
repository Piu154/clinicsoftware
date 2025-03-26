import React from 'react';
import FilterDashboard from '../dashboardHome/FilterDashboard';
import { Card, Col, Row, Table } from 'react-bootstrap';
import { MdOutlineReplay } from 'react-icons/md';

const ProviderHoursWorked = () => {
  const providers = [
    { name: 'Jamie Chung DDS', totalHours: 36, totalDays: 7 },
    { name: 'Michael Soliman', totalHours: 0, totalDays: 0 },
    { name: 'Tri Pham', totalHours: 0, totalDays: 0 },
    { name: 'Alexis Cabrera Garcia', totalHours: 0, totalDays: 0 },
    { name: 'Elvis Le', totalHours: 0, totalDays: 0 },
  ];

  const hours = ['Hours Available'];

  const days = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];

  return (
    <>
      <div className='provider-hours-worked'>
        <div className='header-container'>
          <div className='header-title'>
            <h5>Practice by Numbers Provider Hours Worked</h5>
          </div>
          <div className='header-controls'>
            <FilterDashboard />
            <button
              className='save-changes-btn'
              style={{ fontWeight: '509', marginBottom: '7px' }}
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
      <div className='info-box'>
        <p className='mt-2'>
          Use this page to update provider hours worked and available.
        </p>
      </div>

      <Card
        className='mt-3 p-3 rounded-md shadow-md'
        style={{ margin: '10px 15px' }}
      >
        <Row>
          <Col>
            <Table className='text-center '>
              <thead style={{ backgroundColor: 'gray' }}>
                <tr>
                  <th>Provider</th>
                  <th></th>
                  {days?.map((day, index) => (
                    <th key={index}>{day}</th>
                  ))}
                  <th>Total Hours</th>
                  <th>Total Days</th>
                </tr>
              </thead>
              <tbody>
                {providers?.map((provider, index) => (
                  <tr key={index}>
                    <td
                      style={{
                        width: '10rem',
                        borderBottom: '1px solid transparent',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '0.5rem',
                      }}
                    >
                      <span style={{ marginBottom: '10px' }}>
                        {provider.name}
                      </span>
                      <MdOutlineReplay />
                    </td>
                    {hours?.map((label) => (
                      <td
                        style={{
                          minWidth: '8rem',
                          borderBottom: '1px solid transparent',
                        }}
                      >
                        <p style={{ marginBottom: '35px' }}>{label}</p>
                        <span>Hours Worked</span>
                      </td>
                    ))}

                    {days?.map((day, dayIndex) => (
                      <td key={dayIndex}>
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '1rem',
                          }}
                        >
                          {provider.name === 'Jamie Chung DDS' ? (
                            <>
                              <input
                                type='number'
                                className='form-control'
                                style={{
                                  textAlign: 'center',
                                  borderRadius: '15px',
                                }}
                                value={9}
                                placeholder='9'
                              />
                              <input
                                type='number'
                                className='form-control'
                                style={{
                                  textAlign: 'center',
                                  borderRadius: '15px',
                                }}
                              />
                            </>
                          ) : (
                            <>
                              <input
                                type='number'
                                className='form-control'
                                style={{
                                  textAlign: 'center',
                                  borderRadius: '15px',
                                }}
                                placeholder='0'
                              />
                              <input
                                type='number'
                                className='form-control'
                                style={{
                                  textAlign: 'center',
                                  borderRadius: '15px',
                                }}
                                placeholder='0'
                              />
                            </>
                          )}
                        </div>
                      </td>
                    ))}

                    <td>{provider.totalHours}</td>

                    <td>{provider.totalDays}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Col>
        </Row>
      </Card>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <button className='save-changes-btn-down' style={{ fontWeight: '509' }}>
          Save Changes
        </button>
      </div>
    </>
  );
};

export default ProviderHoursWorked;
