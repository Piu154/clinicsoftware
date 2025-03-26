import { Formik } from "formik";
import React from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import {
  SelectTextInput,
  TextInput,
} from "../../../components/common/inputField";
import { validationSchema } from "../../../components/models/editPatientsModel";

const selectOptions = [
  { value: true, title: "Active" },
  { value: false, title: "Not Active" },
];

const EditPatientsModal = ({ show, setShow, modifyData }) => {
  const EditClinicSubmit = (values) => {
    console.log("values", values);
  };


  return (
    <>
      <Modal
        size="lg"
        show={show}
        onHide={() => setShow(false)}
        className=""
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit Patient</Modal.Title>
        </Modal.Header>
        <Modal.Body className="my-2">
          <Formik
            initialValues={modifyData}
            validationSchema={validationSchema}
            onSubmit={EditClinicSubmit}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
            }) => (
              <Form onSubmit={handleSubmit}>
                <Row className="my-4">
                  <Col lg={6}>
                    <TextInput
                      name="name"
                      type="text"
                      placeholder="First Name"
                      display="First Name"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.name}
                      error={errors.name}
                      touched={touched.name}
                      required
                    />
                  </Col>
                  {/* <Col lg={6}>
                    <TextInput
                      name="lastName"
                      type="text"
                      placeholder="Last name"
                      display="Last name"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.lastName}
                      error={errors.lastName}
                      touched={touched.lastName}
                      required
                    />
                  </Col> */}
                  <Col lg={6}>
                    <TextInput
                      name="email"
                      type="email"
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
                  {/* <Col lg={6}> */}
                  {/* <TextInput
                      name="DOB"
                      type="date"
                      placeholder="Date of Birth"
                      display="Date of Birth"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.DOB}
                      error={errors.DOB}
                      touched={touched.DOB}
                      required
                    /> */}
                  {/* </Col> */}
                  {/* <Col lg={6}>
                    <TextInput
                      name="address"
                      type="text"
                      placeholder="Address"
                      display="Address"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.address}
                      error={errors.address}
                      touched={touched.address}
                      required
                    />
                  </Col> */}
                  <Col lg={6}>
                    <TextInput
                      name="city"
                      type="text"
                      placeholder="City"
                      display="City"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.city}
                      error={errors.city}
                      touched={touched.city}
                      required
                    />
                  </Col>
                  <Col lg={6}>
                    <TextInput
                      name="zipCode"
                      type="text"
                      placeholder="ZIP code"
                      display="ZIP code"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.zipCode}
                      error={errors.zipCode}
                      touched={touched.zipCode}
                      required
                    />
                  </Col>
                  <Col lg={6}>
                    <SelectTextInput
                      name="active"
                      placeholder="Status"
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
                </Row>
                <Row className="justify-content-center">
                  <Col lg={6}>
                    <Button
                      type="submit"
                      className="ne_btn w-100 ne_btn_primary d-flex justify-content-center align-items-center"
                    >
                      Submit
                    </Button>
                  </Col>
                </Row>
              </Form>
            )}
          </Formik>
        </Modal.Body>
        <Modal.Footer></Modal.Footer>
      </Modal>
    </>
  );
};

export default EditPatientsModal;
