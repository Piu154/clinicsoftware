import React, { useState } from "react";
import { Formik } from "formik";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { singUp } from "../../redux/authSlice/AuthSlice";
import { fetchUsers } from "../../redux/getUsers/getUsersSlice";
import { initialValues, validationSchema } from "../models/registerModal";
import { SelectTextInput, TextInput } from "./inputField";
import { fetchAllClinics } from "../../redux/clinicsSlice/ClinicsSlice";
import { Select } from "antd";
import "../../styles/dashboard/_dashboard-home.scss";
// import 'antd/dist/antd.css';
import { useEffect } from "react";

const { Option } = Select;
// const roleList = [
//   { id: 1, roleName: "Admin" },
//   { id: 2, roleName: "Super Admin" },
//   { id: 3, roleName: "User" },
// ];
const selectOptions = [
  { value: true, title: "Active" },
  { value: false, title: "Inactive" },
];
const UsersModel = ({ show, setShow, modelData }) => {
  const dispatch = useDispatch();
  // autocomplete
  // const [fromOptions, setFromOptions] = useState([]);
  // const [inputFields, setInputFields] = useState("");
  // const [value, setValue] = useState();
  // const [rolesError, setRolesError] = useState("");
  const [selectedClinic, setSelectedClinic] = useState([]);
  const { roleList } = useSelector((state) => state.rolesList);

  const { isFetching } = useSelector((state) => state.auth);

  const { getAllClinics } = useSelector((state) => state.clinics);
  const { users } = useSelector((state) => state.usersList);
  // console.log('users', users);

  useEffect(() => {
    if (show) {
      dispatch(fetchAllClinics(true));
      // dispatch(fetchRoles());
    }
    // { show && dispatch(fetchAllClinics(true)) }
  }, [dispatch, show]);

  // const keyHandel = (newValue) => {
  //   setValue(newValue);
  //   if (newValue === undefined) {
  //     setRolesError("role is  required");
  //   } else {
  //     setRolesError("");
  //   }
  // };
  //  END autocomplete

  const formatPhoneNumber = (phoneNumber) => {
    // Remove non-numeric characters from the phone number
    const numericPhoneNumber = phoneNumber.replace(/\D/g, "");

    // Check if the phone number is not empty
    if (numericPhoneNumber.length > 0) {
      // Format the phone number as (XXX) XXX-XXXX
      let formattedPhoneNumber = `(${numericPhoneNumber.slice(0, 3)}`;

      if (numericPhoneNumber.length > 3) {
        formattedPhoneNumber += `) ${numericPhoneNumber.slice(3, 6)}`;
      }

      if (numericPhoneNumber.length > 6) {
        formattedPhoneNumber += `-${numericPhoneNumber.slice(6, 10)}`;
      }

      return formattedPhoneNumber;
    } else {
      // Return an empty string if the phone number is empty
      return "";
    }
  };

  const loginSubmit = (values, { resetForm }) => {
    const { firstName, lastName, password, phoneNumber, email, Role } = values;
    // if (value === undefined) {
    //   setRolesError("Role is  required");
    //   toast.error(`Role is required `, {
    //     position: "top-right",
    //   });
    // } else {
    // setRolesError("");
    dispatch(
      singUp({
        Role: Role,
        FirstName: firstName,
        LastName: lastName,
        Password: password,
        PhoneNumber: phoneNumber,
        ClnincId: selectedClinic,
        Active:
          (values.Active === true && true) ||
          (values.Active === false && false) ||
          (values.Active === "false" && false) ||
          (values.Active === "true" && true),
        email,
      })
    )
      .unwrap()
      .then(() => {
        resetForm();
        toast.success("Successfully Registered", {
          position: "top-right",
        });
        dispatch(fetchUsers());
        // setValue(undefined);
        // dispatch(updateUser(values));
        setShow(false);
      })
      .catch(() => {
        toast.error(`IdentityUser exist with Email: ${email}`, {
          position: "top-right",
        });
      });
    // }
  };
  const handleClose = () => {
    // setValue(undefined);
    setShow(false);
  };

  // console.log('selectedClinic', selectedClinic)

  const onChange = (selectedValues) => {
    // Map selected clinic names to their corresponding IDs
    const selectedClinicIds = selectedValues?.map((selectedValue) => {
      const matchedClinic = getAllClinics.find(
        (clinic) => clinic.clinicName === selectedValue
      );
      return matchedClinic ? matchedClinic.id : null;
    });

    setSelectedClinic(selectedClinicIds.filter((id) => id !== null)); // Update the selected clinic IDs in the state
  };

  return (
    <>
      <Modal
        size="lg"
        show={show}
        onHide={handleClose}
        className=""
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Add User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={loginSubmit}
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
              <Form onSubmit={handleSubmit} autoComplete="off">
                <Row className="my-4">
                  <Col lg={6}>
                    <TextInput
                      name="firstName"
                      type="firstName"
                      placeholder="First Name"
                      display="First Name"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.firstName}
                      error={errors.firstName}
                      touched={touched.firstName}
                      required
                    />
                  </Col>
                  <Col lg={6}>
                    <TextInput
                      name="lastName"
                      type="text"
                      placeholder="Last Name"
                      display="Last Name"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.lastName}
                      error={errors.lastName}
                      touched={touched.lastName}
                      required
                    />
                  </Col>
                  <Col lg={6}>
                    <TextInput
                      name="phoneNumber"
                      type="phoneNumber"
                      placeholder="Phone Number"
                      display="Phone Number"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={formatPhoneNumber(values.phoneNumber)}
                      error={errors.phoneNumber}
                      touched={touched.phoneNumber}
                      required
                    />
                  </Col>
                  <Col lg={6}>
                    <TextInput
                      name="email"
                      type="email"
                      autoComplete="new-email"
                      placeholder="Email"
                      display="Email"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.email}
                      error={errors.email}
                      touched={touched.email}
                      required
                    />
                  </Col>
                  <Col lg={6}>
                    <TextInput
                      view="password"
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      placeholder="Password"
                      display="Password"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.password}
                      error={errors.password}
                      touched={touched.password}
                      required
                    />
                  </Col>
                  <Col lg={6}>
                    <TextInput
                      name="confirmPassword"
                      type="password"
                      placeholder="Confirm Password"
                      display="Confirm Password"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.confirmPassword}
                      error={errors.confirmPassword}
                      touched={touched.confirmPassword}
                      required
                    />
                  </Col>
                  <Col lg={6}>
                    <Form.Label>
                      Role <span className="text-danger">*</span>
                    </Form.Label>
                    <Form.Select
                      id="Role"
                      name="Role"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      touched={touched.Role}
                      value={values.Role}
                      errors={errors.Role}
                      isInvalid={touched.Role && !!errors.Role}
                      isValid={touched.Role && !errors.Role}
                    >
                      <option value="">Select Role</option>
                      {roleList?.map((items, index) => (
                        <option
                          className="selectOptions"
                          key={index}
                          value={items.id}
                        >
                          {items.name}
                        </option>
                      ))}
                    </Form.Select>
                  </Col>
                  <Col lg={6}>
                    <SelectTextInput
                      name="Active"
                      // type="number"
                      placeholder="Active"
                      display="Active"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.Active}
                      error={errors.Active}
                      touched={touched.Active}
                      list={selectOptions}
                      required
                    />
                  </Col>
                  <Col lg={12} id="userLocation">
                    <Form.Label>
                      Location <span className="text-danger">*</span>
                    </Form.Label>
                    <Select
                      mode="multiple"
                      style={{
                        width: "100%",
                        borderRadius: 0,
                      }}
                      placeholder="select Location"
                      // defaultValue={['china']}
                      onChange={onChange}
                      optionLabelProp="label"
                    >
                      {getAllClinics?.map((item, id) => (
                        <Option
                          className="selectOptions"
                          value={item.clinicName}
                          key={id}
                          label={item.clinicName}
                        >
                          {/* <span aria-label={item.clinicName}>

                            </span> */}
                          {item.clinicName}
                        </Option>
                      ))}
                    </Select>
                  </Col>
                </Row>
                <Row className="justify-content-center mt-2">
                  <Col lg={6}>
                    <Button
                      onClick={(e) => {
                        if (isFetching) {
                          e.preventDefault();
                        }
                      }}
                      type="submit"
                      className="ne_btn w-100 ne_btn_primary d-flex justify-content-center align-items-center"
                    >
                      {isFetching ? "Register..." : "Register"}
                    </Button>
                  </Col>
                </Row>
              </Form>
            )}
          </Formik>
        </Modal.Body>
        {/* <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Close
          </Button>
        </Modal.Footer> */}
      </Modal>
    </>
  );
};

export default UsersModel;
