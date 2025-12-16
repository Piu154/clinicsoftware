import { Formik } from "formik";
import React, { useEffect, useState } from "react";
import { Button, Form, Modal, Row, Col } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Select } from "antd";
import {
  TextInput,
  SelectTextInput,
} from "../../../components/common/inputField";
import { validationSchema } from "../../../components/models/EditUsersModel.js";
import { fetchEditUser } from "../../../redux/getUsers/EditUsersSlice";
import { fetchUsers } from "../../../redux/getUsers/getUsersSlice";
import ChangePassword from "../../../components/common/ChangePassword";
import { fetchAllClinics } from "../../../redux/clinicsSlice/ClinicsSlice";
import OtpSend from "../../../components/common/OverViewTabs/OtpSend.js";

const EditUser = ({ modifyId, showEdit, setShowEdit, title, user }) => {
  const dispatch = useDispatch();
  const [showChangePassModal, setShowChangePassModal] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [selectedClinic, setSelectedClinic] = useState([]);
  const [currentFormValues, setCurrentFormValues] = useState(modifyId);
  const { roleList } = useSelector((state) => state.rolesList);
  const { getAllClinics } = useSelector((state) => state.clinics);
  const [isLocationUpdating, setIsLocationUpdating] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(false); // Add this state
  // console.log("roleList", roleList);
  const handleForgotPassword = () => {
    setShowOtpModal(true);
  };

  const selectOptions = [
    { value: "Active", title: "Active" },
    { value: "Inactive", title: "Inactive" },
  ];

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

  // Load clinics when modal opens
  useEffect(() => {
    if (showEdit === true) {
      setIsInitialLoad(true); // Set initial load flag
      dispatch(fetchAllClinics(true));
    }
  }, [showEdit]);

  // Initialize selectedClinic when modifyId or getAllClinics change
  useEffect(() => {
    if (modifyId?.location && getAllClinics?.length > 0 && showEdit) {
      setSelectedClinic(modifyId.location);
      setIsInitialLoad(false); // Reset initial load flag after setting data
    }
  }, [modifyId, getAllClinics, showEdit]);

  // Reset states when modal closes
  useEffect(() => {
    if (!showEdit) {
      setSelectedClinic([]);
      setIsLocationUpdating(false);
      setIsInitialLoad(false);
    }
  }, [showEdit]);

  const EditUserSubmit = async (values, { resetForm }) => {
    const valueless = {
      Id: values.id,
      FirstName: values.firstName,
      LastName: values.lastName,
      PhoneNumber: values.phoneNumber,
      email: values.email,
      Role: values.roleId,
      Active: values.active,
      ClinicIds:
        selectedClinic.length === 0 ? modifyId.location : selectedClinic,
    };

    dispatch(fetchEditUser(valueless))
      .unwrap()
      .then(() => {
        resetForm();
        dispatch(fetchUsers());
        setShowEdit(false);
        toast.success("User updated successfully", {
          position: "top-right",
        });
      })
      .catch((error) => {
        toast.error("Something is Wrong", {
          position: "top-right",
        });
      });
  };

  const onChange = async (selectedValues) => {
    setIsLocationUpdating(true);

    try {
      const selectedClinicIds = selectedValues?.map((selectedValue) => {
        const matchedClinic = getAllClinics.find(
          (clinic) => clinic.clinicName === selectedValue
        );
        return matchedClinic ? matchedClinic.id : null;
      });

      setSelectedClinic(selectedClinicIds.filter((id) => id !== null));

      // artificial delay so loading spinner is visible
      await new Promise((resolve) => setTimeout(resolve, 800));
    } catch (err) {
      console.error("Failed to update location:", err);
      toast.error("Failed to update location", { position: "top-right" });
    } finally {
      setIsLocationUpdating(false);
    }
  };

  const changePassword = () => {
    setShowChangePassModal(true);
    setShowEdit(false);
  };

  // Helper function to get selected clinic names for display
  const getSelectedClinicNames = () => {
    if (!selectedClinic?.length || !getAllClinics?.length) {
      return [];
    }

    return selectedClinic
      .map((id) => {
        const matchedClinic = getAllClinics.find((clinic) => clinic.id === id);
        return matchedClinic ? matchedClinic.clinicName : null;
      })
      .filter((name) => name !== null);
  };

  // Check if we should show loading state
  const shouldShowLoading =
    isLocationUpdating || (isInitialLoad && getAllClinics?.length === 0);

  // Get the value to display in the select
  const getSelectValue = () => {
    if (shouldShowLoading) {
      return [];
    }
    return getSelectedClinicNames();
  };

  return (
    <div>
      <Modal
        size="lg"
        show={showEdit}
        onHide={() => setShowEdit(false)}
        className=""
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>{title}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="my-1">
          <Formik
            initialValues={modifyId}
            validationSchema={validationSchema}
            onSubmit={EditUserSubmit}
            enableReinitialize={true} // Important: allows form to reinitialize when modifyId changes
          >
            {(formikProps) => {
              const {
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit,
                setFieldValue,
              } = formikProps;

              useEffect(() => {
                setCurrentFormValues(values);
              }, [values]);

              return (
                <Form onSubmit={handleSubmit}>
                  <Row className="my-2">
                    <Col lg={6}>
                      <TextInput
                        name="firstName"
                        type="text"
                        placeholder="First name"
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
                        name="email"
                        type="text"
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
                        name="phoneNumber"
                        type="text"
                        placeholder="Phone number"
                        display="Phone Number"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={formatPhoneNumber(values.phoneNumber)}
                        error={errors.phoneNumber}
                        touched={touched.phoneNumber}
                        required
                      />
                    </Col>

                    {title === "My Profile" ? (
                      ""
                    ) : (
                      <Col lg={6}>
                        <Form.Label>
                          Role <span className="text-danger">*</span>{" "}
                        </Form.Label>
                        <Form.Select
                          className="form-control"
                          aria-label="Default select example"
                          name="roleId"
                          type="text"
                          placeholder="Role Name"
                          display="Role Name"
                          onChange={handleChange}
                          onBlur={handleBlur}
                          value={values.roleId}
                          error={errors.roleId}
                          touched={touched.roleId}
                          isInvalid={touched.roleId && !!errors.roleId}
                          isValid={touched.roleId && !errors.roleId}
                        >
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

                        {touched.roleId && errors.roleId && (
                          <small className="text-danger error_field">
                            {errors.roleId}
                          </small>
                        )}
                      </Col>
                    )}

                    {title === "My Profile" ? (
                      ""
                    ) : (
                      <Col lg={6}>
                        <SelectTextInput
                          name="active"
                          placeholder="Active"
                          display="Status"
                          onChange={handleChange}
                          onBlur={handleBlur}
                          value={values.active}
                          error={errors.active}
                          touched={touched.active}
                          list={selectOptions}
                          required
                        />
                      </Col>
                    )}

                    {title === "My Profile" ? (
                      ""
                    ) : (
                      <Col lg={12} id="userLocation">
                        <Form.Label>
                          Location <span className="text-danger">*</span>
                        </Form.Label>
                        <Select
                          mode="multiple"
                          style={{ width: "100%", borderRadius: "0px" }}
                          placeholder={
                            shouldShowLoading ? "Loading..." : "Select Location"
                          }
                          value={getSelectValue()}
                          onChange={onChange}
                          optionLabelProp="label"
                          loading={shouldShowLoading} // spinner shows during load
                          disabled={shouldShowLoading} // disable selection until ready
                        >
                          {!shouldShowLoading &&
                            getAllClinics?.map((item, id) => (
                              <Select.Option
                                value={item.clinicName}
                                key={id}
                                label={item.clinicName}
                              >
                                {item.clinicName}
                              </Select.Option>
                            ))}
                        </Select>
                      </Col>
                    )}
                  </Row>
                  {title === "My Profile" && (
                    <>
                      <div
                        onClick={changePassword}
                        style={{
                          textDecoration: "underline",
                          marginBottom: "15px",
                        }}
                        className="text-primary cursors"
                      >
                        Change Password
                      </div>
                    </>
                  )}
                  <Row className="justify-content-center mt-4">
                    <Col lg={6}>
                      <Button
                        type="submit"
                        className="ne_btn w-100 ne_btn_primary d-flex justify-content-center align-items-center"
                      >
                        Submit
                      </Button>
                      {modifyId?.roleName?.trim() === "Super Admin" && (
                        <div
                          onClick={handleForgotPassword}
                          style={{
                            textDecoration: "underline",
                            color: "#007bff",
                            cursor: "pointer",
                            fontSize: "0.9rem",
                            display: "flex",
                            justifyContent: "center",
                            marginTop: "3px",
                          }}
                          className="text-primary"
                        >
                          Forgot Password?
                        </div>
                      )}
                    </Col>
                  </Row>
                </Form>
              );
            }}
          </Formik>
        </Modal.Body>
      </Modal>
      <ChangePassword
        setShowEdit={setShowEdit}
        modifyId={modifyId}
        showChangePassModal={showChangePassModal}
        setShowChangePassModal={setShowChangePassModal}
      />

      <OtpSend
        showOtpModal={showOtpModal}
        setShowOtpModal={setShowOtpModal}
        formValues={modifyId}
      />
    </div>
  );
};
export default EditUser;
