import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Col, Row } from "react-bootstrap";
import { singIn } from "../../redux/authSlice/AuthSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import RunningLoader from "../../UI/Loader/RunningLoader";
import Cookies from "js-cookie";
import { getLastLoggegInUser, logout } from "../../services";
import { FaArrowRight } from "react-icons/fa";
import { Loader } from "../../UI/Loader/Loader";
import OtpSend from "../common/OverViewTabs/OtpSend";
import { Context } from "../common/AppCentralisedDataStore";
// import ChangePassword from '../common/ChangePassword';
// import logo from '../../assets/img/logo/logo-1.png';

import logo from "../../assets/img/logo/logo-1.png";
const Login = () => {
  const { setLoginEmail, loginPassword, setLoginPassword } =
    useContext(Context);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  // const [showChangePassModal, setShowChangePassModal] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  const [lastLoggedInUser, setLastLoggedInUser] = useState(null);
  const [lastLocation, setLastLocation] = useState("");
  const { isFetching, isError } = useSelector((state) => state.auth);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [disableAutocomplete, setDisableAutocomplete] = useState(false);

  const handleForgotPassword = () => {
    setShowOtpModal(true);
  };
  // const changePassword = () => {
  //   setShowChangePassModal(true);
  // };
  const val = localStorage.getItem("lastRoute");
  // console.log("val", val);
  useEffect(() => {
    setLastLocation(
      localStorage.getItem("lastRoute") || window.location.pathname
    );
  }, []);

  useEffect(() => {
    const loggedUser = getLastLoggegInUser();

    if (loggedUser) {
      setLastLoggedInUser(loggedUser);
      setFormValues({
        email: loggedUser.email,
        password: loggedUser.password,
        rememberMe: loggedUser.rememberMe,
      });
    } else {
      const storedUser = Cookies.get("user");
      if (storedUser) {
        const user = JSON.parse(storedUser);
        setFormValues({
          email: user.email,
          password: user.password,
          rememberMe: user.rememberMe,
        });
      }
    }
  }, []);

  // useEffect(() => {
  //   const loggedUser = getLastLoggegInUser();
  //   console.log("loggedUser",loggedUser);
  //   if (loggedUser) {
  //     setLastLoggedInUser(loggedUser);
  //   } else {
  //     setLastLoggedInUser({ email: 'test@example.com' });
  //   }
  // }, []);

  const handleLogout = () => {
    logout();
    localStorage.removeItem("user");
    setLastLoggedInUser(null);
    setFormValues({
      email: "",
      password: "",
      rememberMe: false,
    });
    setDisableAutocomplete(true);
  };

  const storeTime = () => {
    let expTime = new Date();
    expTime.setTime(expTime.getTime() + 90 * 60 * 1000);
    localStorage.setItem("expTime", expTime);
  };

  const storeUser = (user) => {
    if (user.rememberMe) {
      Cookies.set("user", JSON.stringify(user), { expires: 7 });
    } else {
      Cookies.remove("user");
    }
  };

  const validateForm = () => {
    const errors = {};
    const { email, password } = formValues;

    if (!email) {
      errors.email = "Please enter your email.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        errors.email = "Please enter a valid email address.";
      }
    }

    if (!password) {
      errors.password = "Please enter your password.";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const loginSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const { email, password } = formValues;
    const values = { email, password };
    setLoading(true);
    dispatch(singIn(values))
      .unwrap()
      .then((res) => {
        setLoading(false);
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
          storeUser(formValues);
          setLoginEmail(values.email);
          setLoginPassword(values.password);
          navigate("/VerifyOTP");
        } else {
          toast.error("Invalid username or password.", {
            position: "top-right",
          });
        }
      })
      .catch(() => {
        setLoading(false);
        !isError &&
          toast.error("Invalid username or password.", {
            position: "top-right",
          });
      });
  };
  // console.log("lastLocation", lastLocation);
  useEffect(() => {
    if (localStorage.getItem("_t") && lastLocation !== "") {
      navigate(lastLocation !== "" ? lastLocation : "/dashboard/PracticeIQ");
    }
  }, [lastLocation, navigate]);

  const handleEmailClick = () => {
    loginSubmit({ preventDefault: () => {} });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div className="vh-100 w-100 d-flex mx-auto justify-content-center auth_container">
      <div className="w-50 p-4 w-100 w-sm-100" style={{ maxWidth: "600px" }}>
        <div
          style={{ marginTop: "8rem" }}
          className="logo d-flex mx-auto justify-content-center"
        >
          {/* <img
            src={require("../../assets/img/logo/logo-1.png")}
            width="350px"
            alt="Logo"
          /> */}
          <img src={logo} width="350px" alt="Logo" className="fixed-logo" />
        </div>
        <div className="mt-2">
          <div className="my-4">
            {lastLoggedInUser ? (
              <div className="lastLoggedInUser">
                <h1>
                  Welcome,{" "}
                  <span className="login_mail w-100" onClick={handleEmailClick}>
                    {loading ? (
                      <Loader paramsHeight={3} imgSize={"45px"} />
                    ) : (
                      lastLoggedInUser.email
                    )}
                  </span>
                </h1>
                <Button
                  disabled={loading}
                  className={`ne_btn ${
                    loading ? "ne_btn_primary_disabled" : "ne_btn_primary"
                  } w-100 mt-4`}
                  onClick={handleLogout}
                >
                  Login with another account
                </Button>
              </div>
            ) : (
              <Form onSubmit={loginSubmit}>
                <h1 className="my-2 " style={{ fontWeight: "bold" }}>
                  Log in
                </h1>
                <Row className="my-4">
                  <Col lg={12} sm={12} className="mb-1">
                    <Form.Group controlId="formEmail">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formValues.email}
                        onChange={handleChange}
                        isInvalid={!!validationErrors.email}
                        required
                        autoFocus
                        autoComplete={disableAutocomplete ? "new-email" : "on"}
                      />
                      {validationErrors.email && (
                        <Form.Control.Feedback type="invalid">
                          {validationErrors.email}
                        </Form.Control.Feedback>
                      )}
                    </Form.Group>
                  </Col>
                  <Col lg={12} sm={12} className="mb-1">
                    <Form.Group controlId="formPassword">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        placeholder="********"
                        value={formValues.password}
                        onChange={handleChange}
                        isInvalid={!!validationErrors.password}
                        required
                        autoComplete={
                          disableAutocomplete ? "new-password" : "on"
                        }
                        onCopy={(e) => e.preventDefault()}
                        // onPaste={(e) => e.preventDefault()}
                        onContextMenu={(e) => e.preventDefault()}
                      />
                      {validationErrors.password && (
                        <Form.Control.Feedback type="invalid">
                          {validationErrors.password}
                        </Form.Control.Feedback>
                      )}
                    </Form.Group>
                  </Col>
                  <div
                    // className='logtincss'
                    style={
                      {
                        // display: 'flex',
                        // justifyContent: 'space-between',
                        // alignItems: 'center',
                      }
                    }
                  >
                    <Col sm={12} md={12} lg={12} className="my-1">
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Form.Group
                          controlId="formRememberMe"
                          style={{ marginBottom: 0 }}
                        >
                          <Form.Check
                            type="checkbox"
                            name="rememberMe"
                            label="Remember me"
                            checked={formValues.rememberMe}
                            onChange={handleChange}
                          />
                        </Form.Group>

                        <div
                          onClick={handleForgotPassword}
                          style={{
                            textDecoration: "underline",
                            color: "#007bff",
                            cursor: "pointer",
                            fontSize: "0.9rem",
                          }}
                          className="text-primary"
                        >
                          Forgot Password?
                        </div>
                      </div>
                    </Col>
                  </div>
                </Row>
                <Row gutter={16}>
                  <Col>
                    <Button
                      type="submit"
                      disabled={loading}
                      className={`ne_btn ${
                        loading ? "ne_btn_primary_disabled" : "ne_btn_primary"
                      }`}
                    >
                      {loading ? (
                        <>
                          Logging
                          <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
                        </>
                      ) : (
                        "Login"
                      )}
                    </Button>
                  </Col>
                  {/* <Col>
                    <div
                      onClick={handleForgotPassword}
                      style={{
                        textDecoration: 'underline',
                        marginBottom: '15px',
                      }}
                      className='text-primary cursors'
                    >
                      Forgot Password?
                    </div>
                  </Col> */}
                </Row>
              </Form>
            )}
          </div>
          <div className="justify-content-center mb-4 d-flex"></div>
        </div>
      </div>
      {/* <ChangePassword
        showChangePassModal={showChangePassModal}
        setShowChangePassModal={setShowChangePassModal}
      ></ChangePassword> */}

      <OtpSend
        showOtpModal={showOtpModal}
        setShowOtpModal={setShowOtpModal}
        formValues={formValues}
      />
    </div>
  );
};

export default Login;
