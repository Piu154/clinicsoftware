import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../../../helper/axiosInstance/axiosInstance";
import { fetchAddTag } from "../../../../redux/tagSlice/AddTagSlice";
import axios from "axios";
import { useDispatch } from "react-redux";
import RunningLoader from "../../../../UI/Loader/RunningLoader";
const EditTags = ({
  showEdit,
  setShowEdit,
  modifyId,
  setModifyId,
  refreshTags,
}) => {
  // console.log("modifyId", modifyId);
  const [tagName, setTagName] = useState("");
  const [tagStatus, setTagStatus] = useState("active");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    if (modifyId) {
      setTagName(modifyId?.tagName);
      setTagStatus(modifyId?.isActive ? "active" : "inactive");
    }
  }, [modifyId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // setIsSubmitting(true);
    try {
      const finalValues = {
        Id: modifyId?.id || 0,
        TagName: tagName,
        PatientId: 0,
        Clinicid: modifyId?.clinicId || 0,
        IsActive: tagStatus == "active" ? true : false,
      };

      const response = await axiosInstance.post(
        `/api/clinic/PostTags`,
        finalValues
      );
      // console.log("response", response?.data?.status?.isSuccess);
      if (response?.data?.status?.isSuccess) {
        toast.success("Tag Edited Successfully", { position: "top-right" });
        setTagName("");
        setShowEdit(false);
        dispatch(
          fetchAddTag({
            clinicId: 0,
            Inactive: true,
          })
        );
        setLoading(false);
      } else {
        toast.error("Failed to Add Tag", { position: "top-right" });
      }
    } catch (err) {
      console.log("err", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <Modal
        size="lg"
        show={showEdit}
        onHide={() => setShowEdit(false)}
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit Tag</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {/* Inputs */}
          <Form>
            <Row className="mb-4">
              <Col md={6}>
                <Form.Group controlId="tagName">
                  <Form.Label>Tag Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={tagName}
                    onChange={(e) => setTagName(e.target.value)}
                    placeholder="Enter tag name"
                    readOnly
                  />
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group controlId="tagStatus">
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    value={tagStatus}
                    onChange={(e) => setTagStatus(e.target.value)}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            {/* Submit Button */}
            <div className="text-center mt-3">
              <Button
                type="submit"
                className="ne_btn ne_btn_primary"
                style={{ width: "300px" }}
                onClick={handleSubmit}
              >
                {loading ? (
                  <>
                    Submitting...
                    {/* <RunningLoader fontSize={"1rem"} width={"1.35rem"} /> */}
                  </>
                ) : (
                  "Submit"
                )}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default EditTags;
