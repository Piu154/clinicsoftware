import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../../../helper/axiosInstance/axiosInstance";
const EditTags = ({
  showEdit,
  setShowEdit,
  modifyId,
  setModifyId,
  refreshTags,
}) => {
  // console.log("modifyId", modifyId);
  const [tagName, setTagName] = useState("");

  useEffect(() => {
    if (modifyId) {
      setTagName(modifyId?.tagName);
    }
  }, [modifyId]);

  const handleSubmit = async (values) => {
    // console.log("values", values);
    // console.log("first");
    try {
      const finalValues = {
        Id: modifyId?.id || 0,
        TagName: tagName,
        PatientId: 0,
        Clinicid: modifyId?.clinicId || 0,
        IsActive: modifyId?.isActive,
      };
      console.log("finalValues", finalValues);
      const response = await axiosInstance.post(
        `/api/clinic/PostTags`,
        finalValues
      );
      console.log("response", response);
      if (response?.data?.status?.isSuccess) {
        toast.success("Tag Edited Successfully", { position: "top-right" });

        setTagName("");
        setShowEdit(false);
        setTimeout(() => {
          refreshTags();
        }, 500);
      } else {
        toast.error("Failed to Add Tag", { position: "top-right" });
      }
    } catch (error) {
      console.error("error", error);
    }
  };
  return (
    <>
      <Modal
        size="md"
        show={showEdit}
        onHide={() => setShowEdit(false)}
        className="pr"
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit Tag</Modal.Title>
        </Modal.Header>
        <Row className="m-2">
          <Col lg={6} className="d-flex align-items-center gap-2">
            <h5 className="mb-0" style={{ minWidth: "100px" }}>
              Tag Name
            </h5>
            <Form.Control
              type="text"
              value={tagName}
              onChange={(e) => setTagName(e.target.value)}
              name="document"
              style={{ width: "240px" }}
            />
          </Col>
        </Row>

        <Row className="justify-content-center mt-4">
          <Col lg={6}>
            <Button
              type="submit"
              className="ne_btn w-90 ne_btn_primary d-flex justify-content-center align-items-center  "
              style={{ marginBottom: "20px", width: "205px" }}
              onClick={handleSubmit}
            >
              Submit
            </Button>
          </Col>
        </Row>
      </Modal>
    </>
  );
};

export default EditTags;
