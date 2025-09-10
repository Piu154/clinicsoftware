import React, { useEffect, useState } from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import RunningLoader from "../../../../UI/Loader/RunningLoader";
import { toast } from "react-toastify";
import axiosInstance from "../../../../helper/axiosInstance/axiosInstance";
import { fetchAddTag } from "../../../../redux/tagSlice/AddTagSlice";
import { useDispatch } from "react-redux";

const AddTags = ({ newTagOpen, setNewTagOpen, clinicId, refreshTags }) => {
  const [tagName, setTagName] = useState("");
  const [tagStatus, setTagStatus] = useState("active");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  // console.log("clinicId", clinicId);
  const postTagData = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const finalValues = {
        Id: 0,
        TagName: tagName,
        PatientId: 0,
        Clinicid: clinicId,
        IsActive: tagStatus === "active",
      };

      const response = await axiosInstance.post(
        `/api/clinic/PostTags`,
        finalValues
      );
      console.log("response", response);
      if (response?.data?.status?.isSuccess) {
        toast.success("Tag Added Successfully", { position: "top-right" });
        dispatch(fetchAddTag({ clinicId: 0, Inactive: true }));
        setTagName("");
        refreshTags(); // This fetches active tags with current clinicId
        setNewTagOpen(false);
      } else if (response?.status?.isSuccess == false) {
        toast.error(response?.status?.errorMessage, {
          position: "top-right",
        });
      } else {
        toast.error("Failed to Add Tag", { position: "top-right" });
      }
    } catch (error) {
      console.error("error", error);
      // toast.error("An error occurred. Please try again.", {
      //   position: "top-right",
      // });
    } finally {
      setLoading(false);
    }
  };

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
        <Row className="m-2 ">
          <Col lg={6}>
            <h5 className="mb-2">Tag Name</h5>
            <Form.Control
              type="text"
              placeholder="Tag Name"
              name="document"
              value={tagName}
              onChange={(e) => {
                const val = e.target.value;
                const newVal = val.replace(/\s+/g, "");
                setTagName(newVal);
              }}
            />
          </Col>
          <Col lg={6}>
            <h5 className="mb-2">Status</h5>
            <Form.Select
              value={tagStatus}
              onChange={(e) => setTagStatus(e.target.value)}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </Form.Select>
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
                Adding...
                {/* <RunningLoader fontSize={"1rem"} width={"1.35rem"} /> */}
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
