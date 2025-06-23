import React from "react";
import { Modal } from "react-bootstrap";
import { MdClose } from "react-icons/md";

const AppointmentHelpModal = ({ show, onClose }) => {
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
        <Modal.Title>Appointments – Help</Modal.Title>
        <MdClose
          onClick={onClose}
          style={{
            cursor: "pointer",
            fontSize: "1rem",
          }}
          title="Close"
        />
      </Modal.Header>

      <Modal.Body
        style={{
          maxHeight: "600px",
          overflowY: "auto",
          padding: "34px",
          fontSize: "15px",
          lineHeight: "1.6",
        }}
      >
        <p>
          This section displays the full history of a patient’s appointments,
          including completed, upcoming, and cancelled visits.
        </p>

        <h6>Filters:</h6>
        <ul>
          <li>
            <strong>Completed</strong> – Appointments that have been
            successfully completed. These typically have associated procedures
            and billing.
          </li>
          <li>
            <strong>Open</strong> – Scheduled appointments that are upcoming or
            yet to be completed.
          </li>
          <li>
            <strong>Cancelled (Broken)</strong> – Appointments that were missed
            or cancelled. These are marked as "Broken" in the system and may
            have a $0 balance if not charged.
          </li>
        </ul>

        <h6>Details Shown for Each Appointment:</h6>
        <ul>
          <li>Date & Time</li>
          <li>Status (e.g., Completed, Broken)</li>
          <li>
            Services (Procedure codes like <code>D0120</code>,{" "}
            <code>D0274</code>)
          </li>
          <li>Provider (Doctor assigned to the appointment)</li>
          <li>
            Notes (Custom notes related to the appointment, instructions, or
            symptoms)
          </li>
        </ul>

        <p className="mt-2">
          Use filters to quickly view specific types of appointments.
        </p>
      </Modal.Body>
    </Modal>
  );
};

export default AppointmentHelpModal;
