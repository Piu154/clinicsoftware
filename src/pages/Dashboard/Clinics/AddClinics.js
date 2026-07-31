import { Formik } from "formik";
import React, { useEffect } from "react";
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
} from "../../../components/models/AddClinicsModel.js";
import { fetchAddClinic } from "../../../redux/clinicsSlice/AddOrEditClinicSlice";
import { fetchClinicsByOrg } from "../../../redux/clinicsSlice/ClinicsSlice";
import RunningLoader from "../../../UI/Loader/RunningLoader";
import { Tabs } from "antd";
import { fetchOrganization } from "../../../redux/OrganizationSlice/OrganizationSlice.js";

const selectOptions = [
  { value: true, title: "Active" },
  { value: false, title: "Inactive" },
];
const AddClinics = ({ addModal, setAddModal, orgId }) => {
  const dispatch = useDispatch();
  const { organizations } = useSelector((state) => state.organizations);
  const { isLoading } = useSelector((state) => state.AddOrEditClinic);
  useEffect(() => {
    if (addModal) {
      dispatch(fetchOrganization());
    }
  }, [addModal, dispatch]);
  const addClinicSubmit = async (values, { resetForm }) => {
    // console.log("values", values);
    const finalValues = {
      ClinicName: values.ClinicName,
      OrganizationId: Number(values.OrganizationName),
      Active: JSON.parse(values.Active),
      City: values.City,
      Address: values.Address,
      GoHighLevelAPIToken: values.GoHighLevelAPIToken,
      NewPatientTag: values.NewPatientTag,
      // ProcedureCodePlanned: values.ProcedureCodePlanned,
      // ProcedureCodeCompleted: values.ProcedureCodeCompleted,
      NPI: values.ProviderNPI,
      TaxID: values.TaxID,
      OPDApikey: values.OPDApikey,
      PhoneNumber: values.PhoneNumber,
      OfficeUserEmail: values.OfficeUserEmail,
      Zip: values.Zip,
      State: values.State,
      NexHealthlocationId: Number(values.NexHealthlocationId),
      Longitude: Number(values.Longitude),
      Latitude: Number(values.Latitude),
    };

    try {
      // Attempt to dispatch the action
      const res = await dispatch(fetchAddClinic(finalValues)).unwrap();
      // console.log('res', res);
      if (res.data === "Clinic Added , Api Key Missing") {
        resetForm();
        setAddModal(false);
        toast.success("Clinic added successfully", {
          position: "top-right",
        });
        dispatch(fetchClinicsByOrg(orgId));
        toast.warning(`${finalValues.ClinicName} does not have Providers`, {
          position: "top-right",
          autoClose: 3000,
        });
      } else {
        resetForm();
        setAddModal(false);
        toast.success("Clinic added successfully", {
          position: "top-right",
        });
        dispatch(fetchClinicsByOrg(orgId));
      }
      // if (res.data === "Add Clinic Successfully")
    } catch (error) {
      // Handle error

      // Display error toast
      toast.error("Failed to add clinic", {
        position: "top-right",
      });
    }
  };

  const handleClose = () => {
    setAddModal(false);
  };

  return (
    <div>
      <>
        {" "}
        <Modal
          size="lg"
          show={addModal}
          onHide={handleClose}
          className=""
          centered
          aria-labelledby="contained-modal-title-vcenter"
        >
          <Modal.Header closeButton>
            <Modal.Title>Add Clinic</Modal.Title>
          </Modal.Header>
          <Modal.Body className="">
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={addClinicSubmit}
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
                    <Tabs defaultActiveKey="1">
                      <Tabs.TabPane tab="Basic Details" key="Tab 1">
                        <Row className="my-2">
                          <Col lg={6}>
                            <TextInput
                              name="ClinicName"
                              type="text"
                              placeholder="Clinic name"
                              display="Clinic Name"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.ClinicName}
                              error={errors.ClinicName}
                              touched={touched.ClinicName}
                              required
                            />
                          </Col>
                          <Col lg={6}>
                            <div className="mt-1 mb-3  w-100">
                              <Form.Label
                                htmlFor="OrganizationName"
                                className=""
                              >
                                Organization Name{" "}
                                <span className="text-danger">*</span>
                              </Form.Label>
                              <div className="position-relative  w-100">
                                <Form.Select
                                  // touched={touched.OrganizationName}
                                  id="OrganizationName"
                                  name="OrganizationName"
                                  onChange={handleChange}
                                  onBlur={handleBlur}
                                  value={values.OrganizationName}
                                  errors={errors.OrganizationName}
                                  isInvalid={
                                    touched.OrganizationName &&
                                    !!errors.OrganizationName
                                  }
                                  isValid={
                                    touched.OrganizationName &&
                                    !errors.OrganizationName
                                  }
                                >
                                  <option value="">
                                    Select Organization Name
                                  </option>
                                  {organizations?.map((items, index) => (
                                    <option
                                      className="selectOptions"
                                      key={index}
                                      value={items.id}
                                    >
                                      {items.organizationName}
                                    </option>
                                  ))}
                                </Form.Select>
                              </div>
                              {touched.OrganizationName &&
                                errors.OrganizationName && (
                                  <small className="text-danger error_field">
                                    {errors.OrganizationName}
                                  </small>
                                )}
                            </div>
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="PhoneNumber"
                              type="text"
                              placeholder="Phone number"
                              display="Phone Number"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.PhoneNumber}
                              error={errors.PhoneNumber}
                              touched={touched.PhoneNumber}
                              required
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="City"
                              type="text"
                              placeholder="City"
                              display="City"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.City}
                              error={errors.City}
                              touched={touched.City}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="Address"
                              type="text"
                              placeholder="Address"
                              display="Address"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.Address}
                              error={errors.Address}
                              touched={touched.Address}
                            />
                          </Col>

                          <Col lg={6}>
                            <TextInput
                              name="Zip"
                              type="text"
                              placeholder="ZIP code"
                              display="ZIP Code"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.Zip}
                              error={errors.Zip}
                              touched={touched.Zip}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="State"
                              type="text"
                              placeholder="State"
                              display="State"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.State}
                              error={errors.State}
                              touched={touched.State}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="Longitude"
                              type="text"
                              placeholder="Longitude"
                              display="Longitude"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.Longitude}
                              error={errors.Longitude}
                              touched={touched.Longitude}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="Latitude"
                              type="text"
                              placeholder="Latitude"
                              display="Latitude"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.Latitude}
                              error={errors.Latitude}
                              touched={touched.Latitude}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="OfficeUserEmail"
                              type="text"
                              placeholder="Office User Email"
                              display="Office User Email"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.OfficeUserEmail}
                              error={errors.OfficeUserEmail}
                              touched={touched.OfficeUserEmail}
                            />
                          </Col>
                          <Col lg={6}>
                            <Form.Group>
                              <Form.Label className="mt-1">
                                Redirection URL
                              </Form.Label>

                              <Form.Control
                                name="RedirectionUrlOnAppointment"
                                type="text"
                                // pattern="https://.*"
                                placeholder="example.com"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.RedirectionUrlOnAppointment}
                                error={errors.RedirectionUrlOnAppointment}
                                touched={touched.RedirectionUrlOnAppointment}
                                isInvalid={
                                  touched.RedirectionUrlOnAppointment &&
                                  !!errors.RedirectionUrlOnAppointment
                                }
                                isValid={
                                  touched.RedirectionUrlOnAppointment &&
                                  !errors.RedirectionUrlOnAppointment
                                }
                              />
                              {touched.RedirectionUrlOnAppointment &&
                                errors.RedirectionUrlOnAppointment && (
                                  <small className="text-danger error_field">
                                    {errors.RedirectionUrlOnAppointment}
                                  </small>
                                )}
                            </Form.Group>
                            {/* <TextInput
                        name="RedirectionUrlOnAppointment"
                        type="url"
                        pattern="https://.*"
                        placeholder="Redirection URL"
                        display="Redirection URL"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.RedirectionUrlOnAppointment}
                        error={errors.RedirectionUrlOnAppointment}
                        touched={touched.RedirectionUrlOnAppointment}
                      /> */}
                          </Col>
                          <Col lg={6}>
                            <SelectTextInput
                              name="Active"
                              type="number"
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
                        </Row>
                      </Tabs.TabPane>

                      {/* API DETAILS */}
                      <Tabs.TabPane
                        tab="API Details"
                        key="Tab 2"
                        className="pb-2"
                      >
                        <Row>
                          {/* <Form.Label className="mt-3">API Details</Form.Label> */}

                          <Col lg={6}>
                            <TextInput
                              name="NexHealthlocationId"
                              type="text"
                              placeholder="NexHealth location Id"
                              display="NexHealth location Id"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.NexHealthlocationId}
                              error={errors.NexHealthlocationId}
                              touched={touched.NexHealthlocationId}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="OPDApikey"
                              type="text"
                              placeholder="Open Dental Api key "
                              display="Open Dental Api key "
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.OPDApikey}
                              error={errors.OPDApikey}
                              touched={touched.OPDApikey}
                              required
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="GoHighLevelAPIToken"
                              type="text"
                              placeholder="Go High Level API Token"
                              display="Go High Level API Token"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.GoHighLevelAPIToken}
                              error={errors.GoHighLevelAPIToken}
                              touched={touched.GoHighLevelAPIToken}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="NewPatientTag"
                              type="text"
                              placeholder="Tag to be used for Go High Level API Token"
                              display="New Patient Tag"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.NewPatientTag}
                              error={errors.NewPatientTag}
                              touched={touched.NewPatientTag}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="ProviderNPI"
                              type="text"
                              placeholder="Provider NPI"
                              display="Provider NPI"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.ProviderNPI}
                              error={errors.ProviderNPI}
                              touched={touched.ProviderNPI}
                            />
                          </Col>
                          <Col lg={6}>
                            <TextInput
                              name="TaxID"
                              type="text"
                              placeholder="Provider TAXID"
                              display="Provider TAXID"
                              onChange={handleChange}
                              onBlur={handleBlur}
                              value={values.TaxID}
                              error={errors.TaxID}
                              touched={touched.TaxID}
                            />
                          </Col>
                        </Row>
                      </Tabs.TabPane>

                      {/* FORMS */}
                      {/* <Tabs.TabPane tab="Forms" key="Tab 3" className="pb-2">
                        <ClinicForms />
                      </Tabs.TabPane> */}
                      {/* FORMS */}
                    </Tabs>
                    <Row className="justify-content-center">
                      <Col lg={6}>
                        <Button
                          onClick={(e) => {
                            if (isLoading) {
                              e.preventDefault();
                            }
                          }}
                          type="submit"
                          className="ne_btn w-100 ne_btn_primary d-flex justify-content-center align-items-center"
                        >
                          {isLoading ? (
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

export default AddClinics;
