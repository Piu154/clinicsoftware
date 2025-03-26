import React from "react";
import { Formik } from "formik";
import { Form, Button, Col, Modal, Row } from "react-bootstrap";
import {
  SelectTextInput,
  TextInput,
} from "../../../components/common/inputField";
import {
  validationSchema,
} from "../../../components/models/EditOrganizations.js";

import { useDispatch, useSelector } from "react-redux";
import { fetchEditOrg } from "../../../redux/OrganizationSlice/AddOrEditOrgSlice";
import { toast } from "react-toastify";
import { fetchOrganization } from "../../../redux/OrganizationSlice/OrganizationSlice";

const selectOptions = [
  { value: true, title: "Active" },
  { value: false, title: "Inactive" },
];

const EditOrganization = ({ showEdit, setShowEdit, modifyId }) => {
  const dispatch = useDispatch();

  const { isLoading } = useSelector((state) => state.addOrEditOrg);

  const EditOrgSubmit = (values, { resetForm }) => {
    const finalValues = {
      id: values.id,
      OrganizationName: values.organizationName,
      NexHealthSubdomain: values.nexHealthSubdomain,
      Active: JSON.parse(values.active),
      // (values.active === true && true) ||
      // (values.active === false && false) ||
      // (values.active === "false" && false) ||
      // (values.active === "true" && true),
      CreatedOn: values.createdOnForUpdate,
      CreatedBy: values.createdBy
      // ModifiedBy: nameBy,
    };

    dispatch(fetchEditOrg(finalValues))
      .unwrap()
      .then(() => {
        resetForm();
        setShowEdit(false);
        toast.success("Organization updated successfully", {
          position: "top-right",
        });
        dispatch(fetchOrganization());
      })
      .catch(() => {
        toast.error("Some thing is wrong", {
          position: "top-right",
        });
      });
  };

  const handleClose = () => setShowEdit(false);
  return (
    <div>
      <Modal
        size="lg"
        show={showEdit}
        onHide={handleClose}
        className=""
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit Organization</Modal.Title>
        </Modal.Header>
        <Modal.Body className="my-2">
          <Formik
            initialValues={modifyId}
            validationSchema={validationSchema}
            onSubmit={EditOrgSubmit}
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
                      name="organizationName"
                      type="organizationName"
                      placeholder="Organization Name"
                      display="Organization Name"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.organizationName}
                      error={errors.organizationName}
                      touched={touched.organizationName}
                      required
                    />
                  </Col>
                  <Col lg={6}>
                    <TextInput
                      name="nexHealthSubdomain"
                      type="text"
                      placeholder="NexHealth Subdomain"
                      display="NexHealth Subdomain"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.nexHealthSubdomain}
                      error={errors.nexHealthSubdomain}
                      touched={touched.nexHealthSubdomain}
                      required
                    />
                  </Col>
                  <Col lg={6}>
                    <SelectTextInput
                      name="active"
                      type="text"
                      placeholder="Active"
                      display="Active"
                      onChange={handleChange}
                      onBlur={handleBlur}
                      value={values.active}
                      error={errors.active}
                      touched={touched.active}
                      required
                      list={selectOptions}
                    />
                  </Col>
                </Row>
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
    </div>
  );
};

export default EditOrganization;
