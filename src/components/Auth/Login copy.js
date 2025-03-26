import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Col, Row } from "react-bootstrap";
import { singIn } from "../../redux/authSlice/AuthSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import RunningLoader from "../../UI/Loader/RunningLoader";
import Cookies from 'js-cookie';
import { getLastLoggegInUser, logout } from "../../services";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formValues, setFormValues] = useState({
    email: "",
    password: "",
    rememberMe: false
  });
  const [validationErrors, setValidationErrors] = useState({});
  const [lastLoggedInUser, setLastLoggedInUser] = useState(null);
  const [lastLocation, setLastLocation] = useState("");
  const { isFetching, isError } = useSelector((state) => state.auth);

  useEffect(() => {
    setLastLocation(localStorage.getItem('lastRoute') || window.location.pathname);
  }, []);

  useEffect(() => {
    const loggedUser = getLastLoggegInUser();
    if (loggedUser) {
      setLastLoggedInUser(loggedUser);
      setFormValues({
        email: loggedUser.email,
        password: loggedUser.password,
        rememberMe: loggedUser.rememberMe
      });
    } else {
      const storedUser = Cookies.get('user');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        setFormValues({
          email: user.email,
          password: user.password,
          rememberMe: user.rememberMe
        });
      }
    }
  }, []);

  const handleLogout = () => {
    logout();
    setLastLoggedInUser(null);
    setFormValues({
      email: "",
      password: "",
      rememberMe: false
    });
  };

  const storeTime = () => {
    let expTime = new Date();
    expTime.setTime(expTime.getTime() + (90 * 60 * 1000));
    localStorage.setItem('expTime', expTime);
  };

  const storeUser = (user) => {
    if (user.rememberMe) {
      Cookies.set('user', JSON.stringify(user), { expires: 7 });
    } else {
      Cookies.remove('user');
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

    dispatch(singIn(values))
      .unwrap()
      .then((res) => {
        if (res?.token) {
          toast.success("Logged In Successfully", {
            position: "top-right",
          });
          storeUser(formValues);
          storeTime();
          navigate("/dashboard/practiceIQ");
        } else {
          toast.error("Invalid username or password.", {
            position: "top-right",
          });
        }
      })
      .catch(() => {
        !isError &&
          toast.error("Invalid username or password.", {
            position: "top-right",
          });
      });
  };

  useEffect(() => {
    if (localStorage.getItem("_t") && lastLocation !== "") {
      navigate(lastLocation !== "" ? lastLocation : "/dashboard/practiceIQ");
    }
  }, [lastLocation, navigate]);

  const handleEmailClick = () => {
    loginSubmit({ preventDefault: () => { } });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormValues((prevValues) => ({
      ...prevValues,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  return (
    <div className="vh-100 w-100 d-flex mx-auto justify-content-center auth_container">
      <div className=" p-4" style={{ maxWidth: "600px" }}>
        <div style={{ marginTop: "8rem" }} className="logo d-flex mx-auto justify-content-center">
          <img src="/assets/img/logo/logo-1.png" width="350px" alt="Logo" />
        </div>
        <div className="mt-1">
          <div className="my-4">
            {lastLoggedInUser ? (
              <div>
                <h1 style={{ cursor: "pointer", color: "black", fontWeight: "bold" }}>
                  Welcome, <span onClick={handleEmailClick} style={{ color: "#29ACE3", fontSize: "0.9em", fontWeight: "normal" }}>{lastLoggedInUser.email}{isFetching && <RunningLoader fontSize={"3rem"} width={"3.35rem"} />}</span>
                </h1>
                <Button className="ne_btn ne_btn_primary w-100" onClick={handleLogout}>Logout</Button>
              </div>
            ) : (
              <Form onSubmit={loginSubmit}>
                <h1 className="my-2 " style={{ fontWeight: "bold" }}>Log in</h1>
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
                      />
                      {validationErrors.password && (
                        <Form.Control.Feedback type="invalid">
                          {validationErrors.password}
                        </Form.Control.Feedback>
                      )}
                    </Form.Group>
                  </Col>
                  <Col sm={12} md={12} lg={12} className="my-1">
                    <Form.Group controlId="formRememberMe">
                      <Form.Check
                        type="checkbox"
                        name="rememberMe"
                        label="Remember me"
                        checked={formValues.rememberMe}
                        onChange={handleChange}
                      />
                    </Form.Group>
                  </Col>
                </Row>
                <Button type="submit" className="ne_btn ne_btn_primary w-100">
                  {isFetching ? (
                    <>
                      Logging<RunningLoader fontSize={"1rem"} width={"1.35rem"} />
                    </>
                  ) : ("Login")}
                </Button>
              </Form>
            )}
          </div>
          <div className="justify-content-center mb-4 d-flex"></div>
        </div>
      </div>
    </div>
  );
};

export default Login;
