import { Formik } from "formik";
import React, { useContext } from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  TextInput,
  SelectTextInput,
} from "../../../components/common/inputField";
import {
  initialValues,
  validationSchema,
} from "../../../components/models/AddEmployeesModel.js";
import { fetchAddClinic } from "../../../redux/clinicsSlice/AddOrEditClinicSlice";
import { fetchClinicsByOrg } from "../../../redux/clinicsSlice/ClinicsSlice";
import RunningLoader from "../../../UI/Loader/RunningLoader";
import { Tabs } from "antd";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import {
  fetchchangeEmployeeRole,
  fetchGetEmployee,
} from "../../../redux/getEmployeeSlice/getEmployeeSlice.js";

const selectOptions = [
  { value: true, title: "Active" },
  { value: false, title: "Inactive" },
];
const AddEmployees = ({ showModal, setShowModal }) => {
  const {
    getEmployee,
    getEmployeeRole,
    isLoadingchangeEmployeeRole,
    isLoadingGetEmployee,
  } = useSelector((state) => state.getEmployeeSlices);
  const dispatch = useDispatch();
  const { inputFields } = useContext(Context);
  const addEmployeesSubmit = async (values, { resetForm }) => {
    // Prepare the data
    // console.log('values', values);
    const finalValues = {
      EmployeeName: values.EmployeeName,
      RoleId: values.RoleId,
      ClinicId: inputFields,
      // Active: values.status,
      Active: true,
    };
    try {
      dispatch(fetchchangeEmployeeRole(finalValues))
        .unwrap()
        .then((res) => {
          if (res?.data?.status?.isSuccess) {
            resetForm();
            setShowModal(false);
            dispatch(fetchGetEmployee(inputFields));
            toast.success("Employee added successfully!", {
              position: "top-right",
            });
            dispatch(fetchGetEmployee(inputFields));
          } else {
            toast.error("Failed to add employee.", {
              position: "top-right",
            });
          }
        })
        .catch((error) => {
          toast.error("Failed to add employee.", {
            position: "top-right",
          });
        });
    } catch (error) {
      toast.error("Failed to add employee.", {
        position: "top-right",
      });
    }
  };

  const handleClose = () => {
    setShowModal(false);
  };

  return (
    <div>
      <>
        <Modal
          size="lg"
          show={showModal}
          onHide={handleClose}
          className=""
          centered
          aria-labelledby="contained-modal-title-vcenter"
        >
          <Modal.Header closeButton>
            <Modal.Title>Add new employee</Modal.Title>
          </Modal.Header>
          <Modal.Body className="">
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={addEmployeesSubmit}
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
                  <Row>
                    {/* <Form.Label>Basic Details</Form.Label> */}
                    <Row className="my-2">
                      <Col lg={6}>
                        <TextInput
                          name="EmployeeName"
                          type="text"
                          placeholder="Employee Name"
                          display="Employee Name"
                          onChange={handleChange}
                          onBlur={handleBlur}
                          value={values.EmployeeName}
                          error={errors.EmployeeName}
                          touched={touched.EmployeeName}
                          required
                        />
                      </Col>
                      <Col lg={6}>
                        <div className="mt-1 mb-3  w-100">
                          <Form.Label htmlFor="RoleId" className="">
                            Role <span className="text-danger">*</span>
                          </Form.Label>
                          <div className="position-relative  w-100">
                            <Form.Select
                              // touched={touched.OrganizationName}
                              id="RoleId"
                              name="RoleId"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.RoleId}
                              errors={errors.RoleId}
                              isInvalid={touched.RoleId && !!errors.RoleId}
                              isValid={touched.RoleId && !errors.RoleId}
                            >
                              <option value="">Select a role</option>
                              {getEmployeeRole?.map((items, index) => (
                                <option
                                  className="selectOptions"
                                  key={index}
                                  value={items.id}
                                >
                                  {items.role}
                                </option>
                              ))}
                            </Form.Select>
                          </div>
                          {touched.RoleId && errors.RoleId && (
                            <small className="text-danger error_field">
                              {errors.RoleId}
                            </small>
                          )}
                        </div>
                      </Col>
                    </Row>
                    <Row className="justify-content-center">
                      <Col lg={6}>
                        <Button
                          onClick={(e) => {
                            if (isLoadingchangeEmployeeRole) {
                              e.preventDefault();
                            }
                          }}
                          type="submit"
                          className="ne_btn w-100 ne_btn_primary d-flex justify-content-center align-items-center"
                        >
                          {isLoadingchangeEmployeeRole ? (
                            <>
                              Creating{" "}
                              <RunningLoader
                                fontSize={"1rem"}
                                width={"1.35rem"}
                              />
                            </>
                          ) : (
                            <>Submit</>
                          )}
                        </Button>
                      </Col>
                    </Row>
                  </Row>
                </Form>
              )}
            </Formik>
          </Modal.Body>
          {/* <Modal.Footer>

    </Modal.Footer> */}
        </Modal>
      </>
    </div>
  );
};

export default AddEmployees;
