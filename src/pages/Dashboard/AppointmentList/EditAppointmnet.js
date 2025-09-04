import React, { useContext } from "react";
import { Formik } from "formik";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { TextInput } from "../../../components/common/inputField";
import { validationSchema } from "../../../components/models/EditAppointmentModule";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { fetchEditAppointment } from "../../../redux/AppointmentSlice/AppointmentEditSlice";
import { fetchAppointment } from "../../../redux/AppointmentSlice/AppointmentSlice";
import moment from "moment";
import RunningLoader from "../../../UI/Loader/RunningLoader";
import { Context } from "../../../components/common/AppCentralisedDataStore";

const EditAppointmnet = ({
  showApptEdit,
  setShowApptEdit,
  modify,
  inputFields,
  patData,
}) => {
  const dispatch = useDispatch();
  const {
    startDate,

    endDate,
  } = useContext(Context);
  const { isLoading } = useSelector((state) => state.editAppointSlice);

  // console.log("isLoading ---", isLoading)

  const EditAppointmentSubmit = (values, { resetForm }) => {
    // console.log('values', values)
    const finalValues = {
      Name: modify.name,
      PatientId: modify.patientId,
      ClinicId: modify.clinicId,
      PhoneNumber: values.phoneNumber,
      Email: values.email,
      // ModifiedBy: nameBy,
    };
    // console.log("finalValues", finalValues);
    // isLoading(true)
    dispatch(fetchEditAppointment(finalValues))
      .unwrap()
      .then(() => {
        resetForm();
        setShowApptEdit(false);
        // isLoading(false)
        toast.success("Appointment updated successfully", {
          position: "top-right",
        });
        dispatch(fetchAppointment(inputFields, startDate, endDate));
      })
      .catch(() => {
        toast.error("Failed to Update Appointment", {
          position: "top-right",
        });
      });
  };

  const closeModal = () => {
    setShowApptEdit(false);
  };

  return (
    <>
      <Modal
        size="lg"
        show={showApptEdit}
        onHide={closeModal}
        className="pr edit-appt-modal"
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title className="modal-title-responsive">
            Edit Appointment : {patData.name}{" "}
            {moment(patData.createdOn).format("MM-DD-YYYY")}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Formik
            initialValues={modify}
            validationSchema={validationSchema}
            onSubmit={EditAppointmentSubmit}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
            }) => (
              <Form onSubmit={handleSubmit} className="px-3">
                <Row className="my-2">
                  <Col lg={6} xs={12}>
                    <TextInput
                      name="phoneNumber"
                      type="text"
                      placeholder="Phone number"
                      display="Phone Number"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.phoneNumber}
                      error={errors.phoneNumber}
                      touched={touched.phoneNumber}
                      className="input-responsive"
                    />
                  </Col>
                  <Col lg={6} xs={12}>
                    <TextInput
                      name="email"
                      type="text"
                      placeholder="User Email"
                      display="User Email"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.email}
                      error={errors.email}
                      touched={touched.email}
                      className="input-responsive"
                    />
                  </Col>
                </Row>
                <Row className="justify-content-center mt-3">
                  <Col lg={6} xs={12}>
                    <Button
                      type="submit"
                      className="ne_btn w-100 ne_btn_primary d-flex justify-content-center align-items-center btn-responsive"
                    >
                      {isLoading ? (
                        <>
                          Submitting{" "}
                          <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
                        </>
                      ) : (
                        "Submit"
                      )}
                    </Button>
                  </Col>
                </Row>
              </Form>
            )}
          </Formik>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default EditAppointmnet;
