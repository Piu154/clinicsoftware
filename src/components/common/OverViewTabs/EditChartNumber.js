import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import React, { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";

import { useDispatch } from "react-redux";

import RunningLoader from "../../../UI/Loader/RunningLoader";
import { fetchPracticePatientOverview } from "../../../redux/PracticeIQSlice/PracticeIQSlice";
import { Context } from "../AppCentralisedDataStore";
const EditChartNumber = ({
  showEdit,
  setShowEdit,
  chartNumberEdited,
  patientOverViewData,
}) => {
  const [chartNumber, setChartNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(""); // <-- error state

  const { inputFields, patientInputFields } = useContext(Context);
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!/^\d+$/.test(chartNumber)) {
      setError("Only digits are allowed");
      return;
    }
    if (chartNumber.length > 15) {
      setError("Maximum 15 digits are allowed");
      return;
    }

    setLoading(true);
    setIsSubmitting(true);
    try {
      const response = await axiosInstance.post(
        `/api/Patient/post-chartnumber/${patientOverViewData}/${chartNumber}`
      );

      if (response?.data?.status?.isSuccess) {
        toast.success("Chart Number Edited Successfully", {
          position: "top-right",
        });
        dispatch(
          fetchPracticePatientOverview({
            patientOverViewData: patientInputFields,
            isOpd: false,
            clinicid: inputFields,
          })
        );
        setChartNumber("");
        setError("");
        setShowEdit(false);
      } else {
        toast.error("Failed to edit Chart Number", { position: "top-right" });
      }
    } catch (err) {
      console.log("err", err);
      toast.error("Something went wrong", { position: "top-right" });
    } finally {
      setLoading(false);
      setIsSubmitting(false);
    }
  };

  return (
    <Modal
      size="md"
      show={showEdit}
      onHide={() => setShowEdit(false)}
      centered
      aria-labelledby="contained-modal-title-vcenter"
    >
      <Modal.Header closeButton>
        <Modal.Title>Edit Chart Number:</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Row className="mb-4">
            {/* Original Chart Number (Disabled) */}
            <Col md={6}>
              <Form.Group controlId="originalChartNumber">
                <Form.Label>Current Chart Number:</Form.Label>
                <Form.Control type="text" value={chartNumberEdited} disabled />
              </Form.Group>
            </Col>

            {/* New Chart Number (Editable) */}
            <Col md={6}>
              <Form.Group controlId="chartNumber">
                <Form.Label>Enter New Chart Number:</Form.Label>
                <Form.Control
                  type="text"
                  value={chartNumber}
                  onChange={(e) => {
                    const value = e.target.value;

                    if (!/^\d*$/.test(value)) {
                      setError("Only digits are allowed");
                    } else if (value.length > 15) {
                      setError("Maximum 15 digits are allowed");
                    } else {
                      setError("");
                    }

                    setChartNumber(value);
                  }}
                  placeholder="Enter Chart Number"
                />
                {error && (
                  <div
                    style={{
                      color: "red",
                      marginTop: "0.25rem",
                      fontSize: "0.875rem",
                    }}
                  >
                    {error}
                  </div>
                )}
              </Form.Group>
            </Col>
          </Row>

          {/* Submit Button */}
          <div className="text-center mt-3">
            <Button
              type="submit"
              className="ne_btn ne_btn_primary"
              style={{ width: "250px" }}
              onClick={handleSubmit}
              disabled={isSubmitting || loading || !chartNumber || !!error}
            >
              {loading ? (
                <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
              ) : (
                "Submit"
              )}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default EditChartNumber;
