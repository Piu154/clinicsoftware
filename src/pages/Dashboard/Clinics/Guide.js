import React from 'react';
import { Button, Col, Modal, Row } from 'react-bootstrap';

const guideData = [
  { step: 1, data: 'Add clinic on dentalbookingonline.com.' },
  {
    step: 2,
    data: "In 'Add clinic,' we get a pop-up window with 'Basic Details' tab and 'API Details' tab.",
  },
  {
    step: 3,
    data: "In the 'API Details' tab, add the Open Dental API key from the Open Dental Developer Portal.",
  },
  {
    step: 4,
    data: 'Add the GoHighLevel Api key from GoHighLevel, also add a tag.',
  },
  {
    step: 5,
    data: 'In Order to get GoHighLevel api key -> Open GoHighLevel website --> select location --> Settings (left side bottom) --> Business Profile Settings --> Copy API Key.',
  },
  {
    step: 6,
    data: "Fill in all the fields of 'Basic Details' and 'API details' then submit.",
  },
  {
    step: 7,
    data: "Now go to the clinic page, then click on 'View Operatories' and 'View Providers,' select the default option on an operatory and provider.",
  },
  {
    step: 8,
    data: "If you don't see any providers and operatories, please click on 'Sync Providers/Operatories'.",
  },
  {
    step: 9,
    data: "After clicking on the 'Sync Providers/Operatories' button, you will see providers and operatories according to the clinic's Open Dental API key. If you don't see them, check your Open Dental API key.",
  },
  {
    step: 10,
    data: "After successful submission, make sure the location is active. (If the location is not active, then in 'Edit Clinic,' activate the location for booking in the 'Inactive' field.)",
  },
  {
    step: 11,
    data: "Now go to dentalbookingonline.com, choose a location, and you will see time slots for that particular provider to book an appointment. (Please make sure you have selected the default option in the clinic page, correct operatory, and provider according to the provider's availability.)",
  },
];

const Guide = ({ guide, setGuide }) => {
  return (
    <Modal
      size='lg'
      show={guide}
      onHide={() => {
        setGuide(false);
      }}
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title className='mb-0'>Steps to Add a Clinic</Modal.Title>
      </Modal.Header>
      <Modal.Body className='pr-2'>
        {/* <h4 className='text-center' style={{ color: '#6C757D' }}>Steps to Add a Clinic </h4> */}
        {guideData?.map((data, id) => {
          return (
            <Row>
              <Col lg={1} md={1} sm={1} className='text-center'>
                <p className='text_color lh-lg progress_heading'>{data.step}</p>
              </Col>
              <Col lg={11} md={11} sm={11}>
                <p className='text_color lh-lg progress_heading'>{data.data}</p>
              </Col>
            </Row>
          );
        })}
      </Modal.Body>
      <Modal.Footer className='d-flex justify-content-end'>
        <Button
          style={{ width: 'auto' }}
          className='ne_btn ne_btn_primary'
          onClick={() => setGuide(false)}
        >
          Ok
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default Guide;
