import React from "react";
import { Modal } from "react-bootstrap";
import { MdClose } from "react-icons/md";

const TreatmentHelpModal = ({ show, onClose }) => {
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
        <Modal.Title>Treatment Plan – Help</Modal.Title>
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
          This section shows all procedures planned for the patient, categorized
          by their status: either Scheduled (TP) or Completed (C).
        </p>

        <h6>Treatment Plan Status:</h6>
        <ul>
          <li>
            <strong>Active</strong> – Ongoing treatment plan with procedures yet
            to be completed.
          </li>
          <li>
            <strong>Saved / Completed</strong> – Treatment plan that has been
            finalized or completed.
          </li>
        </ul>

        <h6>Procedure Status:</h6>
        <ul>
          <li>
            <strong>Scheduled (TP)</strong> – Procedures that are part of the
            treatment plan but have not yet been completed. These are stored
            with <code>ProcStatus = 'TP'</code>.
          </li>
          <li>
            <strong>Completed (C)</strong> – Procedures that have already been
            performed. These are stored with <code>ProcStatus = 'C'</code>.
          </li>
        </ul>

        <p className="mt-2">
          Use the <strong>Scheduled</strong> or <strong>Completed</strong>{" "}
          filters to view specific types of procedures within the treatment
          plan.
        </p>
      </Modal.Body>
    </Modal>
  );
};

export default TreatmentHelpModal;
