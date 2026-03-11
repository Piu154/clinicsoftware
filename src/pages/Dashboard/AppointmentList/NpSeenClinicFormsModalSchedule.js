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
import { fetchNPSeen } from "../../../redux/PracticeIQSlice/DashboardDataSlice";

const NpSeenClinicFormsModalSchedule = ({
  showFormsModal,
  setShowFormsModal,
  paramsData,
  patientOverViewData,
  isopd,
  clinicId,
  gridRef,
}) => {
  const dispatch = useDispatch();
  const [checkedForms, setCheckedForms] = useState([]);
  const [formsError, setFormsError] = useState(null);
  const [sendLoading, setSendLoading] = useState(false);
  const { inputFields, startDate, endDate } = useContext(Context);
  const { clinicForms, isLoadingClinicForms } = useSelector(
    (state) => state.appointments,
  );

  // console.log("paramsData", paramsData);
  useEffect(() => {
    if (showFormsModal && paramsData?.length > 0) {
      dispatch(
        fetchClinicForms({
          inputFields,
          patientId: paramsData[0], // just pick first patient
        }),
      );
    }
  }, [showFormsModal, paramsData, inputFields, dispatch]);

  const handleClose = () => {
    setSendLoading(false);
    setShowFormsModal(false);
    setFormsError("");
    dispatch(fetchNPSeen({ startDate, endDate, inputFields }));
  };

  const onChange = (checkedValues) => {
    setCheckedForms([...checkedValues]);
  };

  const copyToClipboard = (link) => {
    console.log("link", link);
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
  //https://api.dentalbookingonline.com/api/practice/postsendforms/66

  const sendForms = async () => {
    setSendLoading(true);

    if (checkedForms.length === 0) {
      toast.error("Please select at least one form", { position: "top-right" });
      setSendLoading(false);
      return;
    }

    if (!paramsData || paramsData.length === 0) {
      toast.error("No patients selected", { position: "top-right" });
      setSendLoading(false);
      return;
    }
    const payload = {
      formIds: checkedForms,
      patientIds: paramsData,
    };

    try {
      const response = await axiosInstance.post(
        `/api/Notification/postsendforms/${inputFields}`,
        payload,
      );
      // console.log("response", response);
      if (response.data?.status?.isSuccess) {
        toast.success("Forms sent successfully", { position: "top-right" });
        handleClose();
        // setShowFormsModal(false);

        if (gridRef?.current?.api) {
          gridRef.current.api.deselectAll();
        }
      } else {
        toast.error(response.data?.status?.errorMessage, {
          position: "top-right",
        });
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while sending forms", {
        position: "top-right",
      });
    } finally {
      setSendLoading(false);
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
        {/* <Modal.Title>
          Select Forms For Patient: {paramsData && paramsData.name}
        </Modal.Title> */}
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
              clinicForms?.map((x, id) => (
                <Row className="d-flex align-items-center px-3 mb-2" key={id}>
                  <Col lg={8} md={8} sm={8}>
                    <Checkbox className="checkbox-label " value={x?.id}>
                      <h6>{x?.formName} </h6>
                    </Checkbox>
                  </Col>
                  <Col
                    lg={4}
                    md={4}
                    sm={4}
                    className="d-flex  align-items-center"
                  >
                    <Button
                      className=""
                      onClick={() => copyToClipboard(x?.formUrl)}
                    >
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
                    {/* {paramsData.phoneNumber && (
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
                    )} */}
                  </Col>
                </Row>
              ))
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

export default NpSeenClinicFormsModalSchedule;
