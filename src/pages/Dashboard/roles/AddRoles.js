import { Formik } from "formik";
import React from "react";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  TextInput,
} from "../../../components/common/inputField";
import {
  initialValues,
  validationSchema,
} from "../../../components/models/AddRoleModel";

import { fetchAddRole } from "../../../redux/roleSlices/EditOrDeleteSlice";
import { fetchRoles } from "../../../redux/roleSlices/GetRolesSlice";
import RunningLoader from "../../../UI/Loader/RunningLoader";

const AddRoles = ({ addRolesShow, setAddRolesShow }) => {
  const dispatch = useDispatch();
  const { roleList } = useSelector((state) => state.rolesList);
  const { isLoading } = useSelector((state) => state.rolesAddEditDelete)
  const addRoleSubmit = async (values, { resetForm }) => {
    const matchRoles = roleList.filter(
      (r) => r.name.toLocaleLowerCase() === values.Name.toLocaleLowerCase()
    );
    // console.log("matchRoles", matchRoles);
    if (matchRoles.length > 0) {
      toast.warning("Role name is already present", {
        position: "top-right",
      });
    } else {
      // if()
      dispatch(fetchAddRole(values))
        .unwrap()
        .then(() => {
          resetForm();
          setAddRolesShow(false);
          toast.success("Role added successfully", {
            position: "top-right",
          });
          dispatch(fetchRoles());
        })
        .catch(() => {
          toast.error("Something is Wrong", {
            position: "top-right",
          });
        });
    }
  };
  const handleClose = () => {
    setAddRolesShow(false);
  };

  return (
    <div>
      <>
        {" "}
        <Modal
          size="md"
          show={addRolesShow}
          onHide={handleClose}
          className=""
          centered
          aria-labelledby="contained-modal-title-vcenter"
        >
          <Modal.Header closeButton>
            <Modal.Title>Add Role</Modal.Title>
          </Modal.Header>
          <Modal.Body className="">
            <Formik
              initialValues={initialValues}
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
                  <Row className="mb-4">
                    <Col lg={8}>
                      <TextInput
                        name="Name"
                        type="text"
                        placeholder="Role name"
                        display="Role Name"
                        onChange={handleChange}
                        onBlur={handleBlur}
                        value={values.Name}
                        error={errors.Name}
                        touched={touched.Name}
                        autoFocus
                        required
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
                            Submitting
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
        </Modal>
      </>
    </div>
  );
};

export default AddRoles;
