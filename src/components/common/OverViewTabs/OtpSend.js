import React, { useEffect, useState } from "react";
import { Button, Modal, InputGroup, Form, Row, Col } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { OtpInput } from "reactjs-otp-input";
import {
  fetchResetPassword,
  fetchSendOtp,
  fetchVerifiedOtp,
} from "../../../redux/OtpSendSlice/OtpSendSlice";
import { toast } from "react-toastify";
import { Formik } from "formik";
import { SelectTextInput, TextInput } from "../../common/inputField";
import { initialValues, validationSchema } from "../../models/forgotPassword";

const OtpSend = ({ showOtpModal, setShowOtpModal, formValues }) => {
  // console.log("formValues", formValues);
  const dispatch = useDispatch();
  const { isLoadingOtpSend, isLoadingVerifiedOtp, isLoadingResetPassword } =
    useSelector((state) => state.otpSlices);

  // console.log('isLoadingVerifiedOtp', isLoadingVerifiedOtp);
  const [passwordError, setPasswordError] = useState("");
  const [email, setEmail] = useState("");
  const [showOtpField, setShowOtpField] = useState(false);
  const [otp, setOtp] = useState("");
  const [emailError, setEmailError] = useState("");
  const [otpError, setOtpError] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isVerified, setIsVerified] = useState(false);
  const [resetPassword, setResetPasswoed] = useState("");

  const handleClose = () => {
    setShowOtpModal(false);
    setShowOtpField(false);
    setEmail("");
    setOtp("");
    setEmailError("");
    setOtpError("");
    setNewPassword("");
    setConfirmPassword("");
    setIsVerified(false);
  };

  useEffect(() => {
    if (showOtpModal) {
      setEmail(formValues?.email || "");
    }
  }, [formValues?.email, showOtpModal]);

  const handleChange = (e) => {
    if (otpError) {
      setOtpError("");
    }
    setOtp(e);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (emailError) {
      setEmailError("");
    }
  };

  const handlePasswordChange = (e) => {
    setNewPassword(e.target.value);
  };

  const handleConfirmPasswordChange = (e) => {
    setConfirmPassword(e.target.value);
  };

  const sendOtp = () => {
    const trimmedEmail = email.trim();

    if (trimmedEmail === "") {
      setEmailError("Email is required");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setEmailError("Please enter a valid email address");
      return;
    }

    setEmailError("");

    dispatch(fetchSendOtp(trimmedEmail))
      .unwrap()
      .then((res) => {
        // console.log('Response: ', res);
        if (res?.data?.status?.isSuccess) {
          toast.success(res.data.data, {
            position: "top-right",
          });
          setShowOtpField(true);
        } else {
          toast.error("Failed to send OTP. Please try again.", {
            position: "top-right",
          });
        }
      })
      .catch((err) => {
        // console.log('Error: ', err);
        toast.error(`${err?.data?.status?.errorMessage}`, {
          position: "top-right",
        });
      });
  };

  const verifiedOtp = () => {
    if (!otp || otp.length !== 6) {
      setOtpError("OTP is required");
      return;
    }

    dispatch(fetchVerifiedOtp({ email, otp }))
      .unwrap()
      .then((res) => {
        if (res.data.status.isSuccess) {
          toast.dismiss();
          toast.success("OTP verified successfully!", {
            position: "top-right",
          });
          setIsVerified(true);
        } else {
          toast.dismiss();
          toast.error(`${res?.data?.status?.errorMessage}`, {
            position: "top-right",
          });
        }
      })
      .catch((err) => {
        toast.dismiss();
        toast.error(`${err?.response?.data?.status?.errorMessage}`, {
          position: "top-right",
        });
      });
  };

  const handleConfirmNewPassword = (values) => {
    dispatch(fetchResetPassword({ email: email, password: values?.password }))
      .unwrap()
      .then((res) => {
        // console.log('res :>> ', res);
        if (res.data.status.isSuccess) {
          toast.success(`${res?.data?.data}`, {
            position: "top-right",
          });
          setIsVerified(true);
          handleClose();
        } else {
          toast.error(`${res?.data?.status?.errorMessage}`, {
            position: "top-right",
          });
        }
      })
      .catch((err) => {
        toast.dismiss();
        toast.error(`${err?.response?.data?.status?.errorMessage}`, {
          position: "top-right",
        });
      });
  };

  return (
    <Modal show={showOtpModal} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          {isVerified ? "Set New Password" : "Reset Password"}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {!isVerified ? (
          <>
            <InputGroup className="mb-3">
              <Form.Control
                name="email"
                value={email}
                onChange={handleEmailChange}
                placeholder="Enter your email"
                aria-label="Recipient's email"
                aria-describedby="basic-addon2"
                isInvalid={!!emailError}
                disabled={showOtpField}
              />
              <Form.Control.Feedback type="invalid">
                {emailError}
              </Form.Control.Feedback>
            </InputGroup>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <Button variant="primary" onClick={sendOtp}>
                {isLoadingOtpSend ? "Loading..." : "Send OTP"}
              </Button>
            </div>

            {showOtpField && (
              <div className="mt-3" style={{ textAlign: "center" }}>
                {/* OTP Input */}
                <OtpInput
                  containerStyle={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                  }}
                  inputStyle={{
                    width: "2rem",
                    height: "2rem",
                    margin: "0.5rem",
                    fontSize: "1.5rem",
                    borderRadius: "4px",
                    border: "1px solid rgba(0,0,0,0.3)",
                    display: "flex",
                    justifyContent: "center",
                  }}
                  value={otp}
                  onChange={handleChange}
                  numInputs={6}
                  separator={<span>-</span>}
                />

                {/* Error Message */}
                {otpError && (
                  <div style={{ color: "red", marginTop: "10px" }}>
                    {otpError}
                  </div>
                )}

                {/* Verify Button below OTP */}
                <Button
                  variant="primary"
                  className="mt-3"
                  onClick={verifiedOtp}
                >
                  {isLoadingVerifiedOtp ? "Loading...." : "Verify OTP"}
                </Button>
              </div>
            )}
          </>
        ) : (
          <>
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleConfirmNewPassword}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit,
                isSubmitting,
              }) => (
                <Form onSubmit={handleSubmit}>
                  <Row className="">
                    <Col lg={12}>
                      <TextInput
                        view="password"
                        name="password"
                        type="password"
                        placeholder="Password"
                        display="New Password"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.password}
                        error={errors.password}
                        touched={touched.password}
                        required
                      />
                    </Col>
                    <Col lg={12}>
                      <TextInput
                        name="confirmPassword"
                        type="password"
                        placeholder="Confirm Password"
                        display="Confirm New Password"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.confirmPassword}
                        error={errors.confirmPassword}
                        touched={touched.confirmPassword}
                        required
                      />
                    </Col>
                  </Row>
                  <Row className="justify-content-center mt-2">
                    <Col lg={6}>
                      <Button
                        disabled={isLoadingResetPassword}
                        type="submit"
                        className="ne_btn w-100 ne_btn_primary d-flex justify-content-center align-items-center"
                      >
                        {isLoadingResetPassword ? "Loading...." : "Confirm"}
                      </Button>
                    </Col>
                  </Row>
                </Form>
              )}
            </Formik>
            {/* <Form.Group className='mb-3'>
              <Form.Control
                type='password'
                value={newPassword}
                onChange={handlePasswordChange}
                placeholder='Enter new password'
              />
            </Form.Group>
            <Form.Group className='mb-3'>
              <Form.Control
                type='password'
                value={confirmPassword}
                onChange={handleConfirmPasswordChange}
                placeholder='Confirm new password'
              />
            </Form.Group>
            <Button
              variant='primary'
              className='mt-3'
              onClick={handleConfirmNewPassword}
            >
              Confirm
            </Button> */}
          </>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default OtpSend;
