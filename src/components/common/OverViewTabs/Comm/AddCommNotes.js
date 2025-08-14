import React, { useCallback, useState } from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import RunningLoader from "../../../../UI/Loader/RunningLoader";
import axiosInstance from "../../../../helper/axiosInstance/axiosInstance";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { fetchPracticePatientOverviewCommunication } from "../../../../redux/PracticeIQSlice/PatientCommunicationSlice";

const mode = [
  { value: "", title: "Select Mode " },
  { value: "Email", title: "Email" },
  { value: "Mail", title: "Mail" },
  { value: "Phone", title: "Phone" },
  { value: "Text", title: "Text" },
  { value: "EmailAndText", title: "Email And Text" },
  { value: "PhoneAndText", title: "Phone And Text" },
];

const AddCommNotes = ({
  newCommLogOpen,
  setNewCommLogOpen,
  patientID,
  isopd,
  clinicid,
}) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [validationError, setValidationError] = useState({
    commNotes: "",
    mode: "",
  });
  const [data, setData] = useState({
    commNotes: "",
    mode: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setData((prevState) => ({
      ...prevState,
      [name]: value,
    }));

    if (validationError[name]) {
      setValidationError({ ...validationError, [name]: "" });
    }
  };

  const validateInputs = useCallback(() => {
    const errors = {};
    if (!data.commNotes.trim()) errors.commNotes = "CommNotes is required.";
    if (!data.mode.trim()) errors.mode = "Mode is required.";
    setValidationError(errors);
    return Object.keys(errors).length === 0;
  }, [data]);

  const handleAddForm = async () => {
    // console.log('first')
    if (!validateInputs()) return;
    setLoading(true);
    try {
      const finalValues = {
        MsgText: data.commNotes,
        Mode: data.mode,
      };
      // console.log('finalValues', finalValues)
      const response = await axiosInstance.post(
        `/api/Patient/post-commlog/${patientID}`,
        finalValues
      );
      // console.log("response", response);
      if (response?.data?.status?.isSuccess === true) {
        toast.success(`Note Added Successfully`, { position: "top-right" });
        setData({
          commNotes: "",
          mode: "",
        });
        dispatch(
          fetchPracticePatientOverviewCommunication({
            patientOverViewData: patientID,
            isopd: isopd,
            clinicid: clinicid,
          })
        );
        setNewCommLogOpen(false);
      } else {
        toast.error(response?.data?.status?.errorMessage, {
          position: "top-right",
        });
      }
    } catch (error) {
      console.error("error", error);
      toast.error("An Error Occurred", { position: "top-right" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      size="lg"
      show={newCommLogOpen}
      onHide={() => {
        setNewCommLogOpen(false);
        setData({ formName: "", formUrl: "" });
      }}
      className=""
      centered
      aria-labelledby="contained-modal-title-vcenter"
    >
      <Modal.Header closeButton>
        <Modal.Title className="mb-0">Add Comm Notes</Modal.Title>
      </Modal.Header>
      <Row className="p-3">
        <Col className="mb-2" lg={3} md={3}>
          <h5 className="mb-0">Comm Notes</h5>
        </Col>
        <Col className="mb-2" lg={9} md={9}>
          <Form.Control
            as="textarea" // This changes the element to a textarea
            placeholder="Comm Notes"
            name="commNotes"
            value={data.commNotes}
            onChange={handleInputChange}
            isInvalid={validationError.commNotes}
            rows={3} // You can set the number of rows for the textarea
          />
          <Form.Control.Feedback type="invalid">
            {validationError.commNotes}
          </Form.Control.Feedback>
        </Col>
        <Col className="mb-2" lg={3} md={3}>
          <h5 className="mb-0">Mode</h5>
        </Col>
        <Col lg={9} md={9} sm={9}>
          <Form.Select
            name="mode"
            onChange={handleInputChange}
            isInvalid={validationError.mode}
            defaultValue=""
          >
            {mode?.map((item, index) => (
              <option key={index} value={item.value}>
                {item.title}
              </option>
            ))}
          </Form.Select>
          <Form.Control.Feedback type="invalid">
            {validationError.mode}
          </Form.Control.Feedback>
        </Col>
      </Row>
      <Modal.Footer>
        <Button
          style={{ width: "auto" }}
          className="ne_btn ne_btn_primary"
          onClick={() => handleAddForm()}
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
  );
};

export default AddCommNotes;
