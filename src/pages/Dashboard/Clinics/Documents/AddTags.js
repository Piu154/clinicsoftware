import React, { useEffect, useState } from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import RunningLoader from "../../../../UI/Loader/RunningLoader";
import { toast } from "react-toastify";
import axiosInstance from "../../../../helper/axiosInstance/axiosInstance";
import { fetchAddTag } from "../../../../redux/tagSlice/AddTagSlice";
import { useDispatch } from "react-redux";

const AddTags = ({ newTagOpen, setNewTagOpen, clinicId, refreshTags }) => {
  const [tagName, setTagName] = useState("");
  const dispatch = useDispatch();
  // console.log("clinicId", clinicId);
  const postTagData = async (values) => {
    console.log("values", values);
    console.log("first");
    try {
      const finalValues = {
        Id: 0,
        TagName: tagName,
        PatientId: 0,
        Clinicid: clinicId,
      };
      console.log("finalValues", finalValues);
      const response = await axiosInstance.post(
        `/api/clinic/PostTags`,
        finalValues
      );
      console.log("response", response);
      if (response?.data?.status?.isSuccess) {
        toast.success("Tag Added Successfully", { position: "top-right" });

        setTagName("");
        setTimeout(() => {
          refreshTags();
        }, 500);
        setNewTagOpen(false);

        refreshTags();
      } else {
        toast.error("Failed to Add Tag", { position: "top-right" });
      }
    } catch (error) {
      console.error("error", error);
      toast.error("An error occurred. Please try again.", {
        position: "top-right",
      });
    }
  };
  const [loading, setLoading] = useState(false);
  useEffect(() => {}, []);

  return (
    <div>
      <Modal
        size="lg"
        show={newTagOpen}
        onHide={() => {
          setNewTagOpen(false);
        }}
        className=""
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title className="mb-0">Add Tag</Modal.Title>
        </Modal.Header>
        <Row className="p-3">
          <Col className="mb-3" lg={3} md={3}>
            <h5 className="mb-0">Tag Name</h5>
          </Col>
          <Col className="mb-3" lg={9} md={9}>
            <Form.Control
              type="text"
              placeholder="Tag Name"
              name="document"
              value={tagName}
              onChange={(e) => setTagName(e.target.value)}
            />
            {/* <Form.Control.Feedback type="invalid">
              {validationError.document}
            </Form.Control.Feedback> */}
          </Col>
        </Row>
        <Modal.Footer className="d-flex justify-content-between">
          <Button
            style={{ width: "auto" }}
            className="ne_btn ne_btn_primary"
            onClick={() => {
              setNewTagOpen(false);
            }}
          >
            Cancel
          </Button>
          <Button
            style={{ width: "auto" }}
            className="ne_btn ne_btn_primary"
            onClick={postTagData}
          >
            {loading ? (
              <>
                Adding
                <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
              </>
            ) : (
              "Add"
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AddTags;
