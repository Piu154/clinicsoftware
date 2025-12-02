import React from "react";
import { Modal, Button } from "react-bootstrap";
import { MdClose } from "react-icons/md";

const MarketingHelpTextModal = ({ show, onClose }) => {
  return (
    <Modal
      show={show}
      onHide={onClose}
      centered
      size="lg"
      dialogClassName="custom-help-modal"
    >
      <Modal.Header
        style={{ backgroundColor: "#dbeeff", borderBottom: "1px solid #ccc" }}
      >
        <Modal.Title>Help</Modal.Title>

        <MdClose
          onClick={onClose}
          style={{
            cursor: "pointer",
            fontSize: "1rem",
          }}
          title="Close"
        />

        {/* </Button> */}
      </Modal.Header>
      <Modal.Body
        style={{
          maxHeight: "600px",
          overflowY: "auto",
          padding: "15px",
        }}
      >
        <h5>Get all patients – Help Guide</h5>{" "}
        <span>List of all Active patients.</span>
        <h5 style={{ marginTop: 12 }}>Patients Not on Recall – Help Guide</h5>
        <div style={{ marginTop: 4 }}>
          <strong>Description:</strong>
          <p style={{ marginTop: 8 }}>
            This section tracks the list of active patients who are not
            currently enrolled in any recall program. It helps in identifying
            patients who may not be receiving regular dental care, allowing for
            targeted follow-up to improve patient health outcomes.
          </p>
        </div>
        <h5 style={{ marginTop: 12 }}>
          Patients Not on Scheduled Treatment – Help Guide
        </h5>
        <div style={{ marginTop: 4 }}>
          <strong>Description:</strong>
          <p style={{ marginTop: 8 }}>
            This section tracks the list of active patients who have an
            appointment during the selected date range but have not scheduled
            any treatment (no assigned procedure code). It helps in identifying
            patients who may not be receiving regular dental care.
          </p>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default MarketingHelpTextModal;
