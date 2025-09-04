import { Formik, Form } from "formik";
import React from "react";
import { Button, Col, Modal, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  TextInput,
  SelectTextInput,
} from "../../../components/common/inputField";
import {
  initialValues,
  validationSchema,
} from "../../../components/models/AddOrganizations";

import { fetchAddOrg } from "../../../redux/OrganizationSlice/AddOrEditOrgSlice";
import { fetchOrganization } from "../../../redux/OrganizationSlice/OrganizationSlice";

const selectOptions = [
  { value: true, title: "Active" },
  { value: false, title: "Inactive" },
];

const AddOrganizations = ({ show, setShow }) => {
  const handleClose = () => setShow(false);
  const dispatch = useDispatch();

  const { isLoading, isError } = useSelector((state) => state.addOrEditOrg);

  const addOrgSubmit = async (values, { resetForm }) => {
    try {
      // Fix: Don't JSON.parse if Active is already a boolean
      const processedValues = {
        ...values,
        Active:
          typeof values.Active === "string"
            ? JSON.parse(values.Active)
            : values.Active,
        // CreatedBy: nameBy,
      };

      const result = await dispatch(fetchAddOrg(processedValues)).unwrap();

      resetForm();
      setShow(false);
      toast.success("Organization added successfully", {
        position: "top-right",
      });
      dispatch(fetchOrganization());
    } catch (error) {
      toast.error(error?.message || "Failed to add organization", {
        position: "top-right",
      });
    }
  };

  return (
    <div>
      <Modal
        size="lg"
        show={show}
        onHide={handleClose}
        className=""
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Add Organization</Modal.Title>
        </Modal.Header>
        <Modal.Body className="my-2">
          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={addOrgSubmit}
          >
            {({
              values,
              errors,
              touched,
              handleChange,
              handleBlur,
              handleSubmit,
              isSubmitting,
            }) => {
              return (
                <Form>
                  <Row className="my-4">
                    <Col lg={6}>
                      <TextInput
                        name="OrganizationName"
                        type="text"
                        placeholder="Organization Name"
                        display="Organization Name"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.OrganizationName}
                        error={errors.OrganizationName}
                        touched={touched.OrganizationName}
                        required
                      />
                    </Col>
                    <Col lg={6}>
                      <TextInput
                        name="NexHealthSubdomain"
                        type="text"
                        placeholder="NexHealth Subdomain"
                        display="NexHealth Subdomain"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.NexHealthSubdomain}
                        error={errors.NexHealthSubdomain}
                        touched={touched.NexHealthSubdomain}
                        required
                      />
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
              );
            }}
          </Formik>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default AddOrganizations;
