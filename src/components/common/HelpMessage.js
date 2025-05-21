import React, { useContext } from "react";
import { Button, Modal } from "react-bootstrap";
import { Context } from "./AppCentralisedDataStore";
import { MdClose } from "react-icons/md";

const Help = () => {
  const { setMsg, msg, isModalOpen, setIsModalOpen } = useContext(Context);

  const handleClose = () => {
    setIsModalOpen(false);
    setMsg("");
  };

  const onOK = () => {
    setIsModalOpen(false);
    setMsg("");
  };

  return (
    <Modal
      show={isModalOpen}
      onHide={handleClose}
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
        <Modal.Title>Help</Modal.Title>
        <MdClose
          onClick={handleClose}
          style={{
            cursor: "pointer",
            fontSize: "1rem",
          }}
          title="Close"
        />
      </Modal.Header>

      <Modal.Body
        style={{
          maxHeight: "550px",
          overflowY: "auto",
          padding: "15px",
        }}
      >
        <h6 className="mb-0">{msg}</h6>
      </Modal.Body>

      {/* <Modal.Footer style={{ padding: "0.375rem 1rem" }}>
        <Button style={{ padding: "0.25rem 0.75rem" }} onClick={onOK}>
          OK
        </Button>
      </Modal.Footer> */}
    </Modal>
  );
};

export default React.memo(Help);
