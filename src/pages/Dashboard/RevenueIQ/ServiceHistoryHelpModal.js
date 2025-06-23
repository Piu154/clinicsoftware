import React from "react";
import { Modal } from "react-bootstrap";
import { MdClose } from "react-icons/md";

const ServiceHistoryModal = ({ show, onClose }) => {
  return (
    <Modal
      show={show}
      onHide={onClose}
      centered
      size="lg"
      dialogClassName="custom-help-modal"
    >
      <Modal.Header
        style={{
          backgroundColor: "#dbeeff",
          borderBottom: "1px solid #ccc",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Modal.Title className="mb-0">Service History – Help</Modal.Title>
        <MdClose
          onClick={onClose}
          style={{ cursor: "pointer", fontSize: "1.2rem" }}
          title="Close"
        />
      </Modal.Header>

      <Modal.Body
        style={{
          maxHeight: "600px",
          overflowY: "auto",
          padding: "20px",
          fontSize: "15px",
          lineHeight: "1.6",
        }}
      >
        <p>
          The <strong>Service History</strong> section displays all the key
          activities related to a patient's account. It includes services
          performed, payments collected, and any adjustments applied. This data
          is gathered from the <strong>ProcedureLog</strong>,{" "}
          <strong>Collections</strong>, and <strong>Adjustments</strong>{" "}
          modules.
        </p>

        <h6 className="mt-4 mb-2">Filters:</h6>

        <ul style={{ paddingLeft: "1.2rem" }}>
          <li className="mb-2">
            <strong>Services</strong>: Shows procedures that have been marked as
            completed (from ProcedureLog).
          </li>
          <li className="mb-2">
            <strong>Collections</strong>: Displays payments received by your
            practice. These are completed financial transactions where payment
            has been successfully collected from the patient or insurance.
          </li>
          <li className="mb-2">
            <strong>Adjs (Adjustments)</strong>: Shows adjustments made to the
            patient's account. This may include discounts, write-offs, or any
            manual financial corrections.
          </li>
        </ul>
      </Modal.Body>
    </Modal>
  );
};

export default ServiceHistoryModal;
