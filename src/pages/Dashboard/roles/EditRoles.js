import { Formik } from "formik";
import React from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  TextInput,
  SelectTextInput,
} from "../../../components/common/inputField";
import {
  validationSchema,
} from "../../../components/models/EditRoleModel";

import { fetchAddRole } from "../../../redux/roleSlices/EditOrDeleteSlice";
import { fetchRoles } from "../../../redux/roleSlices/GetRolesSlice";
import RunningLoader from "../../../UI/Loader/RunningLoader";

const selectOptions = [
  { value: true, title: "Active" },
  { value: false, title: "Inactive" },
];

const EditRoles = ({ editRolesShow, setEditRolesShow, modify }) => {
  // console.log('modify', modify)
  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.rolesAddEditDelete)

  const addRoleSubmit = async (values, { resetForm }) => {

    const newValues = {
      id: modify.id,
      Name: (values.name),
      IsActive: JSON.parse(values.isActive)
    };

    // console.log("newValues", newValues);

    dispatch(fetchAddRole(newValues))
      .unwrap()
      .then(() => {
        resetForm();
        setEditRolesShow(false);
        toast.success("Role updated successfully", {
          position: "top-right",
        });
        setEditRolesShow(false);
        dispatch(fetchRoles());
      })
      .catch(() => {
        toast.error("Something is Wrong", {
          position: "top-right",
        });
      });
  };

  const handleClose = () => {
    setEditRolesShow(false);
  };

  return (
    <div>
      <>
        {" "}
        <Modal
          size="md"
          show={editRolesShow}
          onHide={handleClose}
          className=""
          centered
          aria-labelledby="contained-modal-title-vcenter"
        >
          <Modal.Header closeButton>
            <Modal.Title>Edit Role</Modal.Title>
          </Modal.Header>
          <Modal.Body className="">
            <Formik
              initialValues={modify}
              validationSchema={validationSchema}
              onSubmit={addRoleSubmit}
            >
              {({
                values,
                errors,
                touched,
                handleChange,
                handleBlur,
                handleSubmit,
                isSubmitting,
                setFieldValue,
              }) => (
                <Form onSubmit={handleSubmit}>
                  <Row className="my-4">
                    <Col lg={8}>
                      <TextInput
                        name="name"
                        type="text"
                        placeholder="Role Name"
                        display="Role Name"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.name}
                        error={errors.name}
                        touched={touched.name}
                        required
                      />
                    </Col>
                    <Col lg={6}>
                      <SelectTextInput
                        name="isActive"
                        type="number"
                        placeholder="isActive"
                        display="isActive"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.isActive}
                        error={errors.isActive}
                        touched={touched.isActive}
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
                        {isLoading ? (
                          <>
                            Updating
                            <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
                          </>
                        ) : (
                          <>Submit</>
                        )}
                      </Button>
                    </Col>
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

export default EditRoles;
