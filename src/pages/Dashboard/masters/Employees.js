import React, { useContext, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchchangeEmployeeRole,
  fetchGetEmployee,
  fetchGetEmployeeRole,
} from "../../../redux/getEmployeeSlice/getEmployeeSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { Button, Form, Modal, Row, Col } from "react-bootstrap";

import "react-loading-skeleton/dist/skeleton.css";
import AddEmployees from "./AddEmployess";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Skeleton from "react-loading-skeleton";
import { BiEditAlt } from "react-icons/bi";
import { Tooltip } from "antd";
import { Formik } from "formik";
import * as Yup from "yup";

const Employees = () => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const { getEmployee, getEmployeeRole, isLoadingGetEmployee } = useSelector(
    (state) => state.getEmployeeSlices
  );
  const { inputFields } = useContext(Context);
  const [localRowData, setLocalRowData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [roles, setRoles] = useState({});
  const [editModal, setEditModal] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const isMobile = window.innerWidth <= 768;
  const validationSchema = Yup.object().shape({
    active: Yup.boolean().required("Status is required"),
  });
  const { authData } = useSelector((state) => state.OtpSlices);
  const [editEmployee, setEditEmployee] = useState();
  const [createEmployee, setCreateEmployee] = useState();
  const [assignprovider, setAssignProvider] = useState();
  const getEdit = () => {
    const matchSendFormUrl = authData.includes("/dashboard/Employees/Edit");

    setEditEmployee(matchSendFormUrl);
  };
  const assignProvider = () => {
    const matchSendFormUrl = authData.includes(
      "/dashboard/Employees/Assign Provider-Role"
    );

    setAssignProvider(matchSendFormUrl);
  };
  const createEWmployee = () => {
    const matchSendFormUrl = authData.includes("/dashboard/Employees/Create");

    setCreateEmployee(matchSendFormUrl);
  };
  useEffect(() => {
    getEdit();
    assignProvider();
    createEWmployee();
  }, []);
  useEffect(() => {
    dispatch(fetchGetEmployee(inputFields));
    dispatch(fetchGetEmployeeRole());
  }, [inputFields, dispatch]);

  useEffect(() => {
    setLocalRowData(getEmployee);
  }, [getEmployee]);

  const handleEditStatus = (employee) => {
    setSelectedEmployee(employee);
    setEditModal(true);
  };
  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
  };

  const handleRoleChange = (empId, newRoleId) => {
    const emp = getEmployee.find((e) => e.id === empId);
    if (emp) {
      const values = {
        Id: emp.id,
        EmployeeName: emp.providerName,
        RoleId: newRoleId,
        ClinicId: inputFields,
        Active: emp.status,
      };

      setRoles((prev) => ({
        ...prev,
        [empId]: newRoleId,
      }));

      dispatch(fetchchangeEmployeeRole(values))
        .unwrap()
        .then(() => {
          toast.success("Role changed successfully!", {
            position: "top-right",
          });
          dispatch(fetchGetEmployee(inputFields));
        })
        .catch((error) => {
          console.log(error);
          setRoles((prev) => ({
            ...prev,
            [empId]: emp.roleId,
          }));
        });
    }
  };

  const handleEditStatusSubmit = (values, { setSubmitting }) => {
    // console.log('values', values);
    const dispatchValues = {
      Id: selectedEmployee.id,
      EmployeeName: selectedEmployee.providerName,
      RoleId: selectedEmployee.roleId,
      ClinicId: inputFields,
      Active: values.active,
      default: selectedEmployee.default,
    };

    dispatch(fetchchangeEmployeeRole(dispatchValues))
      .unwrap()
      .then(() => {
        toast.success("Status updated successfully!", {
          position: "top-right",
        });
        dispatch(fetchGetEmployee(inputFields));
        setEditModal(false); // Close modal on success
      })
      .catch((error) => {
        console.error(error);
        toast.error("Failed to update status!", { position: "top-right" });
      })
      .finally(() => {
        setSubmitting(false);
      });
  };

  const columnDefs = [
    {
      field: "providerName",
      headerName: "Provider Name",
      sortable: true,
      width: isMobile ? 200 : 350,
      minWidth: isMobile ? 200 : 350,
    },
    {
      field: "roleId",
      headerName: "Provider Role",
      width: isMobile ? 210 : 350,
      minWidth: isMobile ? 210 : 350,
      filter: false,
      sortable: false,
      cellRenderer: (params) => (
        <div style={{ display: "flex", alignItems: "center" }}>
          {params?.context?.assignprovider && (
            <Form.Select
              value={roles[params.data.id] || params.data.roleId}
              onChange={(e) => {
                const newRoleId = e.target.value;
                handleRoleChange(params.data.id, newRoleId);
              }}
              className="custom-select"
              style={{ width: "230px", backgroundColor: "#fff" }}
            >
              {getEmployeeRole?.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.role}
                </option>
              ))}
            </Form.Select>
          )}
        </div>
      ),
    },
    {
      headerName: "Status",
      field: "status",
      sortable: true,
      // width: 100,
      // minWidth: 150,

      filter: "agTextColumnFilter",
      valueGetter: (params) => (params.data.status ? "Active" : "Inactive"),
      cellRenderer: (params) => (
        <span
          className={`${
            params.data.status ? "is_active" : "in_active"
          } ag_status_toggle_text`}
        >
          {params.data.status ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      headerName: "Edit",
      field: "",
      filter: false,
      sortable: false,
      // width: 150,
      cellRenderer: (params) => (
        <Tooltip placement="top" title="Edit Status">
          {params?.context?.editEmployee && (
            <BiEditAlt
              className="mx-2 edit_btn ag_edit_status_icon"
              onClick={() => handleEditStatus(params.data)}
              style={{ fontSize: "1.6rem", cursor: "pointer" }}
            />
          )}
        </Tooltip>
      ),
    },
  ];

  if (isLoadingGetEmployee) {
    return (
      <div className="employee-container">
        <Skeleton
          count={7}
          height="2rem"
          baseColor="#f7f7f7"
          highlightColor="#D4D4D8"
          style={{ marginBottom: "10px" }}
        />
      </div>
    );
  }

  return (
    <div className="employee-container">
      {createEmployee && (
        <Button className="mb-3" onClick={() => setShowModal(true)}>
          Add Employee
        </Button>
      )}

      <AddEmployees
        showModal={showModal}
        setShowModal={setShowModal}
        getEmployeeRole={getEmployeeRole}
      />
      <div
        className="ag-theme-alpine mt-2"
        style={{ height: "80vh", width: "100%" }}
      >
        <AgGridReact
          defaultColDef={defaultColDef}
          ref={gridRef}
          rowData={localRowData}
          columnDefs={columnDefs}
          animateRows={true}
          pagination={true}
          paginationPageSize={50}
          context={{ editEmployee, assignprovider }}
        />
      </div>
      <Modal show={editModal} onHide={() => setEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Status</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedEmployee && (
            <Formik
              initialValues={{ active: selectedEmployee.status }}
              validationSchema={validationSchema}
              onSubmit={handleEditStatusSubmit}
            >
              {({
                handleChange,
                setFieldValue,
                handleSubmit,
                values,
                errors,
                touched,
              }) => (
                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group controlId="providerName">
                        <Form.Label>Provider Name</Form.Label>
                        <Form.Control
                          type="text"
                          value={selectedEmployee.providerName}
                          readOnly
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group controlId="status">
                        <Form.Label>Status</Form.Label>
                        <Form.Select
                          name="active"
                          onChange={(e) => {
                            const newStatus = e.target.value === "true";
                            setFieldValue("active", newStatus);
                            setSelectedEmployee((prev) => ({
                              ...prev,
                              status: newStatus,
                            }));
                          }}
                          value={values.active}
                          isInvalid={touched.active && !!errors.active}
                          isValid={touched.active && !errors.active}
                        >
                          <option value={true}>Active</option>
                          <option value={false}>Inactive</option>
                        </Form.Select>
                        <Form.Control.Feedback type="invalid">
                          {errors.active}
                        </Form.Control.Feedback>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row className="justify-content-center mt-4">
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
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Employees;
