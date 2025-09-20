import React from "react";
import { Modal, Button } from "react-bootstrap";
import { MdClose } from "react-icons/md";

const MasterTagHelp = ({ show, onClose }) => {
  return (
    <Modal
      show={show}
      onHide={onClose}
      centered
      size="md"
      dialogClassName="custom-help-modal"
    >
      <Modal.Header
        style={{ backgroundColor: "#dbeeff", borderBottom: "1px solid #ccc" }}
      >
        <Modal.Title>Merge Tags – Help</Modal.Title>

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
          maxHeight: "400px",
          overflowY: "auto",
          padding: "10px",
        }}
      >
        {/* <h5 className="mb-3">Merge Tag – Help Guide</h5> */}
        <p>
          Those tags appear five or more times in different locations. Once
          merged, they will be converted into a global tag.
        </p>
      </Modal.Body>
    </Modal>
  );
};

export default MasterTagHelp;
