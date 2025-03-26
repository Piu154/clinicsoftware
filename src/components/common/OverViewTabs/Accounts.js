import moment from 'moment';
import React from 'react';
import { Col, Row } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { Loader } from '../../../UI/Loader/Loader';

const Accounts = () => {
  const { practiceIQTxPatientServices, isLoadingPatientServices } = useSelector(
    (state) => state.practiceIQList
  );
  // console.log('practiceIQTxPatientServices', practiceIQTxPatientServices)
  return (
    <>
      {isLoadingPatientServices ? (
        <Loader />
      ) : (
        <div className='d-flex justify-content-between m-2'>
          <div style={{ width: '48%' }}>
            <h4>Service History</h4>
            {practiceIQTxPatientServices?.serviceHistory?.length === 0 ? (
              <h6 className='text_color'>No Service History</h6>
            ) : (
              practiceIQTxPatientServices?.serviceHistory?.map((items, id) => (
                <Row className='' key={id}>
                  <Col lg={12} md={12} sm={12} className='mb-4'>
                    <Row
                      className='p-2 mb-2'
                      style={{
                        borderRadius: '6px',
                        backgroundColor: 'aliceblue',
                      }}
                    >
                      <Col
                        lg={4}
                        md={4}
                        sm={4}
                        className='text_color head_bar mb-0'
                      >
                        {moment(items?.procdate).format('MM-DD-YYYY')}
                      </Col>
                      <Col lg={4} md={4} sm={4} className='text_color mb-0'>
                        {items?.proccode}
                      </Col>
                      <Col
                        lg={4}
                        md={4}
                        sm={4}
                        className='text_color mb-0 d-flex justify-content-end'
                      >
                        ${items?.procfee}
                      </Col>
                    </Row>
                    <Row>
                      <Col lg={4} md={4} sm={4} className='mb-2'>
                        <h6 className='text_color'>Description</h6>
                      </Col>
                      <Col lg={8} md={8} sm={8} className='mb-2'>
                        <h6 className='text_color'>{items?.descript}</h6>
                      </Col>

                      <Col lg={4} md={4} sm={4}>
                        <h6 className='text_color'>Providers</h6>
                      </Col>
                      <Col lg={8} md={8} sm={8} className='mb-2'>
                        <h6 className='text_color'>...</h6>
                      </Col>
                    </Row>
                  </Col>
                </Row>
              ))
            )}
          </div>
          <div style={{ width: '48%' }}>
            <h4>Appointments</h4>
            {practiceIQTxPatientServices?.appointmentsHistory?.length === 0 ? (
              <h6 className='text_color'>No Appointments</h6>
            ) : (
              practiceIQTxPatientServices?.appointmentsHistory?.map(
                (items, id) => (
                  <Row className='' key={id}>
                    <Col lg={12} md={12} sm={12} className='mb-4'>
                      <Row
                        className='p-2 mb-2'
                        style={{
                          borderRadius: '6px',
                          backgroundColor: 'aliceblue',
                        }}
                      >
                        <Col
                          lg={6}
                          md={6}
                          sm={6}
                          className='text_color head_bar mb-0'
                        >
                          {moment(items?.procDate).format('MM-DD-YYYY')}
                        </Col>
                        {/* <Col lg={6} md={6} sm={6} className='text_color mb-0'>{items?.procedureCode}</Col> */}
                        <Col
                          lg={6}
                          md={6}
                          sm={6}
                          className='text_color mb-0 d-flex justify-content-end'
                        >
                          ${items?.totalProcedurefee}
                        </Col>
                      </Row>
                      <Row>
                        <Col lg={4} md={4} sm={4} className='mb-2'>
                          <h6 className='text_color '>Services</h6>
                        </Col>
                        <Col lg={8} md={8} sm={8} className='mb-2'>
                          <h6
                            className='text_color'
                            style={{ wordWrap: 'break-word' }}
                          >
                            {items?.procedureCode}
                          </h6>
                        </Col>
                        <Col lg={4} md={4} sm={4} className='mb-2'>
                          <h6 className='text_color '>Description</h6>
                        </Col>
                        <Col lg={8} md={8} sm={8} className='mb-2'>
                          <h6 className='text_color'>...</h6>
                        </Col>

                        <Col lg={4} md={4} sm={4} className='mb-2'>
                          <h6 className='text_color'>Providers</h6>
                        </Col>
                        <Col lg={8} md={8} sm={8} className='mb-2'>
                          <h6 className='text_color'>...</h6>
                        </Col>
                        <Col lg={4} md={4} sm={4} className='mb-2'>
                          <h6 className='text_color'>Notes</h6>
                        </Col>
                        <Col lg={8} md={8} sm={8} className='mb-2'>
                          <h6 className='text_color'>{items?.notes}</h6>
                        </Col>
                      </Row>
                    </Col>
                  </Row>
                )
              )
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Accounts;
