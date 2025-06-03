import React from "react";
import { Modal, Button } from "react-bootstrap";
import { MdClose } from "react-icons/md";

const PatientFinderHelpModal = ({ show, onClose }) => {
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
        <h5 className="mb-3">Patient Finder – Help Guide</h5>
        <p>
          Use the following filters to efficiently search and manage patient
          records based on specific criteria:
        </p>

        <h6>1. Status</h6>
        <p>
          Filter patients by their current engagement status:
          <br />
          <strong>Active Patients</strong> – Currently receiving care or have
          had recent visits.
          <br />
          <strong>Inactive Patients</strong> – No recent activity or follow-ups.
        </p>

        <h6>2. Insurance</h6>
        <p>
          Filter patients based on their insurance provider:
          <br />
          Select an insurance company to view all patients covered under that
          specific provider.
        </p>

        <h6>3. Last Visit</h6>
        <p>
          Identify patients by their most recent visit:
          <br />
          Displays patients who visited on or after the selected date. Useful
          for tracking follow-ups and managing patient history.
        </p>

        <h6>4. Gender</h6>
        <p>
          Filter patients by gender:
          <br />
          Available options: Female, Male, Other.
        </p>

        <h6>5. Age</h6>
        <p>
          Filter patients by age or age range:
          <br />
          Displays patients whose age is less than or equal to the selected
          value. For example, selecting age 34 will show all patients aged 34
          and younger.
        </p>

        <h6>6. Tags</h6>
        <p>
          Filter patients using assigned tags:
          <br />
          Quickly access categorized groups such as chronic care, high-priority,
          or special programs.
        </p>
      </Modal.Body>
    </Modal>
  );
};

export default PatientFinderHelpModal;
