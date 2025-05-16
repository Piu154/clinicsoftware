import React, { useContext, useEffect, useRef, useState } from "react";
import { Form, Button, Col, Row } from "react-bootstrap";
import OtpInput from "react-otp-input";
import { useNavigate, useParams } from "react-router-dom";
import { Context } from "../common/AppCentralisedDataStore";
import { useDispatch } from "react-redux";
import { submitOtp } from "../../redux/OtpSlice/OtpSlice";
import { toast } from "react-toastify";
import { singIn } from "../../redux/authSlice/AuthSlice";
import logo from "../../assets/img/logo/logo-1.png";

const OtpVerification = () => {
  const { setLoginEmail, loginEmail, loginPassword, setLoginPassword } =
    useContext(Context);

  const maskEmail = (email) => {
    const [name, domain] = email.split("@");
    const maskedName = name.slice(0, 2) + "*".repeat(6); // Masking part of the name
    return `${maskedName}@${domain}`;
  };
  const [isMobile, setIsMobile] = useState(false);

  const navigate = useNavigate();

  const dispatch = useDispatch();
  const [errors, setErrors] = useState({});

  const [otp, setOtp] = useState("");

  const [otpLoading, setOtpLoading] = useState(false);
  const [sentOtpLoading, setSentOtpLoading] = useState(false);

  const handleOtpChange = (value) => {
    setOtp(value);
  };

  useEffect(() => {
    // console.log(loginEmail, loginPassword);
    if (loginEmail === "" && loginPassword == "") {
      navigate("/login");
    }
  }, [loginEmail, loginPassword, navigate]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 420);
    };

    handleResize(); // set initially
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const otpContainerRef = useRef(null);

  useEffect(() => {
    if (isMobile && otpContainerRef.current) {
      setTimeout(() => {
        const firstInput = otpContainerRef.current.querySelector("input");
        if (firstInput) {
          firstInput.focus();
        }
      }, 300); // delay ensures inputs are mounted
    }
  }, []);

  const validateForm = () => {
    const errors = {};
    if (!otp) {
      errors.otp = "OTP is required.";
    } else if (!/^\d{6}$/.test(otp)) {
      errors.otp = "OTP must be 6 digits.";
    }

    setErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const submitHandelOtp = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const values = {
        email: loginEmail,
        Otp: otp,
      };
      setOtpLoading(true);
      dispatch(submitOtp(values))
        .unwrap()
        .then((res) => {
          // console.log("res", res);
          setOtpLoading(false);

          if (res?.token) {
            if (res?.pageUrl) {
              localStorage.setItem("pageUrl", JSON.stringify(res.pageUrl));
              localStorage.setItem("isLogin", true);
            }

            toast.success("Logged In Successfully", {
              position: "top-right",
            });
            // storeUser(formValues);
            // storeTime();
            navigate("/dashboard");
          } else {
            toast.error("Please enter a valid OTP", {
              position: "top-right",
            });
          }
        })
        .catch(() => {
          setOtpLoading(false);
          toast.error("Please enter a valid OTP", {
            position: "top-right",
          });
        });

      // console.log("Form Submitted", values);
    } else {
      setOtpLoading(false);
      console.log("Validation failed:", errors);
    }
  };

  useEffect(() => {
    if (otp.length === 6) {
      submitHandelOtp(new Event("submit"));
    }
  }, [otp]);

  const handelSubmitResendOtp = () => {
    // console.log("1");
    setSentOtpLoading(true);

    const values = { email: loginEmail, password: loginPassword };

    dispatch(singIn(values))
      .unwrap()
      .then((res) => {
        setSentOtpLoading(false);
        if (
          res?.message ==
          "Two Factor Authentication required. Enter the OTP sent to your email."
        ) {
          // console.log('res?.token', res?.token);
          toast.success(
            "Please enter the OTP that has been sent to your registered email address to proceed.",
            {
              position: "top-right",
            }
          );
        } else {
          toast.error("Invalid username or password.", {
            position: "top-right",
          });
        }
      })
      .catch(() => {
        setSentOtpLoading(false);
        toast.error("Invalid username or password.", {
          position: "top-right",
        });
      });
  };
  return (
    <div className="vh-100 w-100 d-flex justify-content-center align-items-center auth_container">
      <div className="w-100 p-4" style={{ maxWidth: "600px" }}>
        <div className="logo d-flex mx-auto justify-content-center mb-4">
          <img src={logo} alt="Logo" className="fixed_logo_otp" />
        </div>
        <div className="text-center">
          <h3
            className="my-4 otp_text"
            style={{ fontWeight: "650", color: "#494848" }}
          >
            Verify Your Email Address
          </h3>
          <p className="otp_sent">Sent code to {maskEmail(loginEmail)} email</p>
          <Form
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
              }
            }}
          >
            <Row className="my-4 justify-content-center">
              <Col xs={12} sm={6}>
                <div ref={otpContainerRef}>
                  <OtpInput
                    containerStyle={{
                      display: "flex",
                      justifyContent: "center",
                    }}
                    inputStyle={{
                      width: isMobile ? "2rem" : "3rem",
                      height: isMobile ? "2rem" : "3rem",
                      margin: "0.5rem",
                      fontSize: isMobile ? "1rem" : "1.5rem",
                      borderRadius: "4px",
                      border: "1px solid #ccc",
                      textAlign: "center",
                      outline: "none",
                    }}
                    focusStyle={{
                      border: "2px solid black",
                      outline: "none",
                      boxShadow: "none",
                    }}
                    value={otp}
                    shouldAutoFocus={true}
                    onChange={handleOtpChange}
                    numInputs={6}
                    renderSeparator={<span>-</span>}
                    renderInput={(inputProps) => (
                      <input
                        {...inputProps}
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        autoComplete="one-time-code"
                        autoFocus={inputProps.index === 0}
                        onFocus={(e) => e.target.select()}
                        style={{
                          ...inputProps.style,
                          outline: "none",
                        }}
                      />
                    )}
                  />
                </div>
              </Col>
              {errors && (
                <p style={{ color: "red", textAlign: "center" }}>
                  {errors?.otp}
                </p>
              )}
            </Row>

            <Row className="justify-content-center my-3">
              <Col xs={12} sm={6}>
                {otpLoading ? (
                  <Button
                    type="submit"
                    className="ne_btn_primary w-50"
                    style={{ borderRadius: "50px", fontWeight: "bold" }}
                  >
                    Loading....
                  </Button>
                ) : (
                  <></>
                  // <Button
                  //   onClick={(e) => submitHandelOtp(e)}
                  //   type="submit"
                  //   className="ne_btn_primary w-50"
                  //   style={{ borderRadius: "50px", fontWeight: "bold" }}
                  // >
                  //   Verify Email
                  // </Button>
                )}
              </Col>
            </Row>
          </Form>
          <p
            onClick={() => handelSubmitResendOtp()}
            className="text_center"
            style={{
              color: "#2196F3", // Blue color
              textDecoration: "underline",
              cursor: "pointer",
              textAlign: "center",
              fontSize: "0.9rem",
              fontWeight: "500",
              marginTop: "10px",
            }}
          >
            If you did not receive the code, click here to resend
          </p>
        </div>
      </div>
    </div>
  );
};

export default OtpVerification;
