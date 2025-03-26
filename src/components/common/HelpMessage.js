import React, { useContext } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { Context } from './AppCentralisedDataStore';

const Help = () => {
  const { setMsg, msg, isModalOpen, setIsModalOpen, } = useContext(Context)

  const handleClose = () => {
    setIsModalOpen(false);
    setMsg("")
  };


  const onOK = (e) => {
    setIsModalOpen(false);
    setMsg("")
  };
  // console.log('msg', msg)

  return (
    <>
      <Modal
        size="md"
        show={isModalOpen}
        onHide={handleClose}
        className=""
        centered
        aria-labelledby="contained-modal-title-vcenter"
        style={{ zIndex: "2001" }}
      >
        <Modal.Body style={{ padding: "1rem 1rem" }}>
          <h6 className="mb-0" >{msg}</h6>
        </Modal.Body>
        <Modal.Footer style={{ padding: "0.375rem 1rem" }}>
          <Button style={{ padding: "0.25rem 0.75rem" }} onClick={onOK}> OK</Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default React.memo(Help);
