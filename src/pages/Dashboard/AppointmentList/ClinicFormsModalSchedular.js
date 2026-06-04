import React, { useContext } from "react";
import { useState } from "react";
import { Checkbox, Tooltip } from "antd";
import { toast } from "react-toastify";
import { Modal, Row, Col, Button } from "react-bootstrap";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";
import RunningLoader from "../../../UI/Loader/RunningLoader";
import { fetchClinicForms } from "../../../redux/AppointmentSlice/AppointmentSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import Skeleton from "react-loading-skeleton";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { MdOutlineEmail, MdOutlineSms } from "react-icons/md";
import { fetchFormsHistory } from "../../../redux/FormsSlice/FormsSlice";

const ClinicFormsModalSchedule = ({
  showFormsModal,
  setShowFormsModal,
  paramsData,
  patientOverViewData,
  isopd,
  clinicId,
}) => {
  const dispatch = useDispatch();
  const [checkedForms, setCheckedForms] = useState([]);
  const [formsError, setFormsError] = useState(null);
  const [sendLoading, setSendLoading] = useState(false);
  const { inputFields } = useContext(Context);
  const { clinicForms, isLoadingClinicForms } = useSelector(
    (state) => state.appointments,
  );

  // console.log("paramsData", paramsData);
  // console.log("clinicForms", clinicForms);
  useEffect(() => {
    // eslint-disable-next-line no-lone-blocks
    {
      showFormsModal &&
        dispatch(
          fetchClinicForms({
            inputFields: inputFields,
            patientId: paramsData?.patientId || paramsData?.id || paramsData[0],
          }),
        );
    }
  }, [
    showFormsModal,
    paramsData?.patientId,
    inputFields,
    dispatch,
    paramsData?.id,
  ]);

  const handleClose = () => {
    setSendLoading(false);
    setShowFormsModal(false);
    setFormsError("");
  };

  const onChange = (checkedValues) => {
    setCheckedForms([...checkedValues]);
  };

  const sendForms = async (values) => {
    setSendLoading(true);

    if (checkedForms.length === 0) {
      toast.error("Please select at least one form", {
        position: "top-right",
      });
      setSendLoading(false);
      return;
    }

    setFormsError("");

    const finalValues = {
      Id: 0,
      ClinicId: values.clinicId || 0,
      ProviderId: 0,
      PatientId: values.id || 0,
      FormIds: [...checkedForms], // <-- fixed
    };

    try {
      const response = await axiosInstance.post(
        "/api/Notification/send-forms",
        finalValues,
      );

      if (response.data?.status?.isSuccess) {
        toast.success(`Form Sent Successfully`, {
          position: "top-right",
        });
        setShowFormsModal(false);
        dispatch(
          fetchFormsHistory({
            patientOverViewData,
            isopd,
            clinicid: clinicId,
          }),
        );
      } else {
        toast.error(response.data.status.errorMessage, {
          position: "top-right",
        });
      }
    } catch (error) {
      toast.error(`An Error Occurred`, {
        position: "top-right",
      });
    } finally {
      setSendLoading(false);
    }
  };

  const copyToClipboard = (link) => {
    if (!link) {
      // If the link is falsy (e.g., undefined, null, empty string), show an error message
      toast.error("No link available to copy", {
        position: "top-right",
      });
      return; // Exit the function early if there's no link
    }

    navigator.clipboard
      .writeText(link)
      .then(() => {
        toast.success("Link copied to clipboard!", {
          position: "top-right",
        });
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
        toast.error("Failed to copy link to clipboard", {
          position: "top-right",
        });
      });
  };

  const sendFormOn = async (param, formId) => {
    // Check if formId is selected
    if (!checkedForms.includes(formId)) {
      toast.error("Please select the form first", { position: "top-right" });
      return;
    }

    try {
      const response = await axiosInstance.post(
        `/api/Notification/send-formbyep/${formId}/patients/${
          paramsData.patientId || paramsData?.id
        }/${param}?clinicId=${inputFields}`,
      );

      if (response.data?.status?.isSuccess === true) {
        toast.success(`Form Sent on ${param} Successfully`, {
          position: "top-right",
        });
      } else {
        toast.error(response.data.status.errorMessage, {
          position: "top-right",
        });
      }
    } catch (error) {
      toast.error(`An Error Occurred`, {
        position: "top-right",
      });
      console.error("error", error);
    }
  };

  return (
    <Modal
      size="lg"
      show={showFormsModal}
      onHide={handleClose}
      centered
      className="form-select-modal"
      aria-labelledby="contained-modal-title-vcenter"
    >
      <Modal.Header closeButton>
        <Modal.Title>
          Select Forms For Patient: {paramsData && paramsData.name}
        </Modal.Title>
      </Modal.Header>
      {isLoadingClinicForms ? (
        <div className="p-2" style={{ height: "20vh", width: "100%" }}>
          {" "}
          <Skeleton
            count={4}
            style={{ height: "2rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        </div>
      ) : (
        <Modal.Body>
          <Checkbox.Group className="w-100" onChange={onChange}>
            {clinicForms && clinicForms?.length === 0 ? (
              <h5 className="text-center" style={{ color: "#6C757D" }}>
                No Forms Available
              </h5>
            ) : (
              <>
                {/* ── Header Row ── */}
                <Row className="px-3 mb-1">
                  <Col lg={4} md={4} sm={4}>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: "#6b7280",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {/* Form Name */}
                    </span>
                  </Col>
                  <Col lg={2} md={2} sm={2}>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: "#6b7280",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      Last Sent
                    </span>
                  </Col>
                  <Col lg={2} md={2} sm={2}>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: "#6b7280",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      Last Filled
                    </span>
                  </Col>
                  <Col lg={4} md={4} sm={4}>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: "#6b7280",
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                      }}
                    >
                      {/* Actions */}
                    </span>
                  </Col>
                </Row>

                {/* ── Divider ── */}
                <hr style={{ margin: "0 16px 10px", borderColor: "#e5e7eb" }} />

                {/* ── Data Rows ── */}
                {clinicForms?.map((x, id) => (
                  <Row className="d-flex align-items-center px-3 mb-2" key={id}>
                    <Col lg={4} md={4} sm={4}>
                      <Checkbox className="checkbox-label" value={x?.id}>
                        <h6>{x?.formName}</h6>
                      </Checkbox>
                    </Col>
                    <Col lg={2} md={2} sm={2}>
                      <span style={{ fontSize: 12, color: "#374151" }}>
                        {x?.lastSentOn
                          ? new Date(x.lastSentOn).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            })
                          : ""}
                      </span>
                    </Col>
                    <Col lg={2} md={2} sm={2}>
                      <span style={{ fontSize: 12, color: "#374151" }}>
                        {x?.lastFilledOn
                          ? new Date(x.lastFilledOn).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              },
                            )
                          : ""}
                      </span>
                    </Col>
                    <Col
                      lg={4}
                      md={4}
                      sm={4}
                      className="d-flex align-items-center"
                    >
                      <Button onClick={() => copyToClipboard(x?.formUrl)}>
                        Copy Form Link
                      </Button>
                      {paramsData.email && (
                        <Tooltip placement="top" title="Email">
                          <MdOutlineEmail
                            className="mx-2"
                            onClick={() => sendFormOn("email", x?.id)}
                            style={{
                              fontSize: "1.6rem",
                              cursor: "pointer",
                              color: "#00cbe6",
                            }}
                          />
                        </Tooltip>
                      )}
                      {paramsData.phoneNumber && (
                        <Tooltip placement="top" title="SMS">
                          <MdOutlineSms
                            onClick={() => sendFormOn("sms", x?.id)}
                            className="mx-2"
                            style={{
                              fontSize: "1.6rem",
                              color: "#00cbe6",
                              cursor: "pointer",
                            }}
                          />
                        </Tooltip>
                      )}
                    </Col>
                  </Row>
                ))}
              </>
            )}
            <small className="text-danger error_field">
              {formsError && formsError}
            </small>
          </Checkbox.Group>
        </Modal.Body>
      )}
      <Modal.Footer className="justify-content-end">
        <Button
          disabled={clinicForms?.length === 0}
          className="mr-4"
          onClick={() => sendForms(paramsData)}
        >
          {sendLoading ? (
            <>
              Sending
              <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
            </>
          ) : (
            "Send Form"
          )}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ClinicFormsModalSchedule;
