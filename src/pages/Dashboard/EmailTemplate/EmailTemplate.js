import { AgGridReact } from "ag-grid-react";
import React, {
  useCallback,
  useContext,
  useState,
  useRef,
  useEffect,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { BiEditAlt } from "react-icons/bi";
import { Tooltip, Select } from "antd";
import { FaFileDownload } from "react-icons/fa";
import { Button, Modal, Form, Col } from "react-bootstrap";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import {
  fetchEmail,
  fetchEditEmailTemplate,
} from "../../../redux/emailSlice/emailSlice";
import { fetchAllClinics } from "../../../redux/clinicsSlice/ClinicsSlice";

const { Option } = Select;

const EmailTemplateModal = ({
  show,
  onHide,
  getAllClinics,
  editData,
  existingTemplates = [],
}) => {
  const dispatch = useDispatch();
  const isEditMode = !!editData;
  const [selectedVariables, setSelectedVariables] = useState([]);
  const [variableDropdown, setVariableDropdown] = useState(null);
  const [templateName, setTemplateName] = useState("");
  const [templateSubject, setTemplateSubject] = useState("");
  const [templateBody, setTemplateBody] = useState("");
  const [selectedClinics, setSelectedClinics] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    if (show) {
      if (isEditMode) {
        const matches = editData.templateBody.match(/\[(.*?)\]/g) || [];
        const cleaned = matches.map((m) => m.replace(/\[|\]/g, ""));
        setSelectedVariables(cleaned);

        setTemplateName(editData.templateName || "");
        setTemplateSubject(editData.subject || "");
        setTemplateBody(editData.templateBody || "");
        setSelectedClinics(editData.clinicIds || []);
      } else {
        setTemplateName("");
        setTemplateSubject("");
        setTemplateBody("");
        setSelectedClinics([]);
        setSelectedVariables([]);
        setVariableDropdown(null);
      }

      setErrors({});
      setSubmitSuccess(false);
    }
  }, [show, editData]);

  const clinicOptions = (getAllClinics || []).map((clinic) => ({
    value: clinic.id,
    label: clinic.clinicName,
  }));

  const allIds = clinicOptions.map((o) => o.value);
  const isAllSelected =
    clinicOptions.length > 0 && selectedClinics.length === clinicOptions.length;

  const handleClinicChange = (values) => {
    if (values.includes("all")) {
      setSelectedClinics(isAllSelected ? [] : allIds);
    } else {
      setSelectedClinics(values);
    }
    if (errors.clinics) setErrors((p) => ({ ...p, clinics: "" }));
  };

  // ── Check for duplicate template name ──
  // Ignores the current record's own name when editing
  const isDuplicateName = (name) => {
    const trimmed = name.trim().toLowerCase();
    return existingTemplates.some((t) => {
      if (isEditMode && t.id === editData.id) return false;
      return t.templateName.trim().toLowerCase() === trimmed;
    });
  };

  const validate = () => {
    const newErrors = {};
    if (!templateName.trim())
      newErrors.templateName = "Template name is required.";
    if (!templateSubject.trim())
      newErrors.templateSubject = "Subject is required.";
    if (!templateBody.trim())
      newErrors.templateBody = "Template message is required.";
    if (selectedClinics.length === 0)
      newErrors.clinics = "Please select at least one location.";
    return newErrors;
  };

  const handleSubmit = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // ── Duplicate name check (Add mode only) — show toast top-right ──
    if (!isEditMode && isDuplicateName(templateName)) {
      toast.error(
        `"${templateName.trim()}" already exists. Please use a different template name.`,
        {
          position: "top-right",
          autoClose: 4000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          style: {
            borderRadius: "10px",
            fontSize: "0.875rem",
            border: "1px solid #f5c2c7",
          },
        },
      );
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const payload = {
      id: isEditMode ? editData.id : 0,
      templateName: templateName.trim(),
      subject: templateSubject.trim(),
      templateBody: normalizeTemplateKeys(templateBody.trim()),
      clinicIds: selectedClinics,
      isActive: true,
    };
    try {
      await dispatch(fetchEditEmailTemplate(payload)).unwrap();
      setSubmitSuccess(true);
      dispatch(fetchEmail());

      // ── Success toast ──
      toast.success(
        isEditMode
          ? "Template updated successfully!"
          : "Template added successfully!",
        {
          position: "top-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          style: {
            borderRadius: "10px",
            fontSize: "0.875rem",
            border: "1px solid #badbcc",
          },
        },
      );

      setTimeout(() => {
        setSubmitSuccess(false);
        handleClose();
      }, 1200);
    } catch {
      toast.error("Failed to save template. Please try again.", {
        position: "top-right",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        style: {
          borderRadius: "10px",
          fontSize: "0.875rem",
          border: "1px solid #f5c2c7",
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setTemplateName("");
    setTemplateSubject("");
    setTemplateBody("");
    setSelectedClinics([]);
    setErrors({});
    setSubmitSuccess(false);
    onHide();
  };
  const textareaRef = useRef(null);
  const templateVariables = [
    "PATIENT_FIRST_NAME",
    "CLINIC_LOCATION",
    "FORM_LINK",
    "PATIENT_FULL_NAME",
    "CURRENT_DATE",
  ];
  const labelStyle = { fontWeight: 500, fontSize: "0.9rem", color: "#344054" };
  const normalizeTemplateKeys = (text) => {
    return text.replace(/\[(.*?)\]/g, (match, key) => `[${key.toUpperCase()}]`);
  };
  const insertVariable = (variable) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const text = templateBody;

    const newText =
      text.substring(0, start) + `[${variable}]` + text.substring(end);

    setTemplateBody(newText);

    // mark variable as selected
    setSelectedVariables((prev) => [...new Set([...prev, variable])]);

    // clear dropdown value
    setVariableDropdown(null);

    setTimeout(() => {
      textarea.focus();
      textarea.selectionStart = textarea.selectionEnd =
        start + variable.length + 2;
    }, 0);
  };
  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      size="lg"
      backdrop="static"
    >
      <Modal.Header
        closeButton
        style={{
          background: "linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%)",
          color: "white",
          borderBottom: "none",
          padding: "1rem 1.5rem",
        }}
      >
        <Modal.Title style={{ fontWeight: 600, fontSize: "1.1rem" }}>
          {isEditMode ? " Edit Email Template" : " Add Email Template"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body style={{ padding: "1.5rem" }}>
        <Form noValidate>
          {/* ── Template Name ── */}
          <Form.Group className="mb-3">
            <Form.Label style={labelStyle}>
              Template Name <span style={{ color: "#dc3545" }}>*</span>
              {isEditMode && (
                <span
                  style={{
                    marginLeft: "8px",
                    fontSize: "0.75rem",
                    color: "#6c757d",
                    fontWeight: 400,
                  }}
                ></span>
              )}
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g. Appointment Reminder"
              value={templateName}
              onChange={(e) => {
                if (isEditMode) return; // prevent any change in edit mode
                setTemplateName(e.target.value);
                if (errors.templateName)
                  setErrors((p) => ({ ...p, templateName: "" }));
              }}
              isInvalid={!!errors.templateName}
              readOnly={isEditMode}
              style={{
                borderRadius: "8px",
                fontSize: "0.9rem",
                ...(isEditMode && {
                  backgroundColor: "#f8f9fa",
                  cursor: "not-allowed",
                  color: "#6c757d",
                  border: "1px solid #dee2e6",
                }),
              }}
            />
            {isEditMode && (
              <Form.Text className="text-muted" style={{ fontSize: "0.78rem" }}>
                Template name cannot be changed after creation.
              </Form.Text>
            )}
            <Form.Control.Feedback type="invalid">
              {errors.templateName}
            </Form.Control.Feedback>
          </Form.Group>

          {/* ── Subject ── */}
          <Form.Group className="mb-3">
            <Form.Label style={labelStyle}>
              Subject <span style={{ color: "#dc3545" }}>*</span>
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g. Your Appointment Confirmation"
              value={templateSubject}
              onChange={(e) => {
                setTemplateSubject(e.target.value);
                if (errors.templateSubject)
                  setErrors((p) => ({ ...p, templateSubject: "" }));
              }}
              isInvalid={!!errors.templateSubject}
              style={{ borderRadius: "8px", fontSize: "0.9rem" }}
            />
            <Form.Control.Feedback type="invalid">
              {errors.templateSubject}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <Form.Label style={labelStyle}>
                Template Message <span style={{ color: "#dc3545" }}>*</span>
              </Form.Label>

              <Select
                placeholder="Insert Variable"
                style={{ width: 220 }}
                value={variableDropdown}
                onChange={(value) => insertVariable(value)}
              >
                {templateVariables.map((v) => (
                  <Select.Option
                    key={v}
                    value={v}
                    disabled={selectedVariables.includes(v)}
                  >
                    {v}
                    {selectedVariables.includes(v) && (
                      <span style={{ color: "#6c757d", marginLeft: 6 }}></span>
                    )}
                  </Select.Option>
                ))}
              </Select>
            </div>

            <Form.Control
              as="textarea"
              rows={5}
              ref={textareaRef}
              placeholder="Dear Patient, ..."
              value={templateBody}
              onChange={(e) => {
                setTemplateBody(e.target.value);
                if (errors.templateBody)
                  setErrors((p) => ({ ...p, templateBody: "" }));
              }}
              isInvalid={!!errors.templateBody}
              style={{
                borderRadius: "8px",
                fontSize: "0.9rem",
                resize: "vertical",
              }}
            />

            <Form.Control.Feedback type="invalid">
              {errors.templateBody}
            </Form.Control.Feedback>

            <Form.Text className="text-muted" style={{ fontSize: "0.78rem" }}>
              {templateBody.length} characters
            </Form.Text>
          </Form.Group>
          <Col lg={12} id="userLocation">
            <Form.Label style={labelStyle}>
              Locations <span style={{ color: "#dc3545" }}>*</span>
            </Form.Label>

            <Select
              mode="multiple"
              allowClear
              style={{ width: "100%" }}
              className={
                errors.clinics
                  ? "is-invalid-select scrollable-select"
                  : "scrollable-select"
              }
              placeholder="Select locations..."
              value={selectedClinics}
              onChange={handleClinicChange}
              optionFilterProp="label"
              getPopupContainer={(trigger) => trigger.parentNode}
              dropdownStyle={{ borderRadius: "8px" }}
            >
              <Option value="all">
                <span style={{ fontWeight: 600 }}>
                  {isAllSelected ? " Deselect All" : "Select All"}
                </span>
              </Option>
              {clinicOptions.map((opt) => (
                <Option key={opt.value} value={opt.value} label={opt.label}>
                  {opt.label}
                </Option>
              ))}
            </Select>
            <style>{`
.scrollable-select .ant-select-selector {
  max-height: 80px;
  overflow-y: auto;
  align-items: flex-start !important;
}

.scrollable-select .ant-select-selection-overflow {
  flex-wrap: wrap !important;
}

.scrollable-select .ant-select-selection-item {
  margin-bottom: 2px;
}
`}</style>

            {errors.clinics && (
              <div
                style={{
                  color: "#dc3545",
                  fontSize: "0.875rem",
                  marginTop: "4px",
                }}
              >
                {errors.clinics}
              </div>
            )}
            {selectedClinics.length > 0 && (
              <Form.Text className="text-muted" style={{ fontSize: "0.78rem" }}>
                {isAllSelected
                  ? `All ${clinicOptions.length} locations selected`
                  : `${selectedClinics.length} location(s) selected`}
              </Form.Text>
            )}
          </Col>
        </Form>
      </Modal.Body>

      <Modal.Footer
        style={{
          borderTop: "1px solid #e9ecef",
          padding: "0.75rem 1.5rem",
          gap: "0.5rem",
        }}
      >
        <Button
          variant="outline-secondary"
          onClick={handleClose}
          disabled={isSubmitting}
          style={{ borderRadius: "8px", fontSize: "0.9rem", fontWeight: 500 }}
        >
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSubmit}
          disabled={isSubmitting || submitSuccess}
          style={{
            borderRadius: "8px",
            fontSize: "0.9rem",
            fontWeight: 500,
            minWidth: "120px",
            background: "linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%)",
            border: "none",
          }}
        >
          {isSubmitting ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              />
              Saving...
            </>
          ) : isEditMode ? (
            "Update Template"
          ) : (
            "Add Template"
          )}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

const EmailTemplate = () => {
  const [selectedClinic, setSelectedClinic] = useState(0);
  const dispatch = useDispatch();
  const gridRef = useRef();
  const { getAllClinics } = useSelector((state) => state.clinics);
  // console.log("getAllClinics", getAllClinics);
  const [rowData, setRowData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [accessSmsEdit, setAccessSmsEdit] = useState(false);

  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);
  const { authData } = useSelector((state) => state.OtpSlices);

  const getPaymentDetailsView = () => {
    const matchSmsEditUrl = authData.includes("/dashboard/SMSTemplate/Edit");
    setAccessSmsEdit(matchSmsEditUrl);
  };

  useEffect(() => {
    dispatch(fetchAllClinics(true));
  }, []);

  const { email, isLoadingemail } = useSelector(
    (state) => state.emailFormatSlices,
  );
  // console.log("email", email);
  useEffect(() => {
    dispatch(fetchEmail());
    getPaymentDetailsView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const clinicOptions = [
    { value: 0, label: "All Clinics" },
    ...(getAllClinics || []).map((clinic) => ({
      value: clinic.id,
      label: clinic.clinicName,
    })),
  ];
  const clinicMap = (getAllClinics || []).reduce((acc, clinic) => {
    acc[clinic.id] = clinic.clinicName;
    return acc;
  }, {});

  useEffect(() => {
    const allTemplates = email?.data || [];

    let filtered = allTemplates;

    if (selectedClinic !== 0) {
      filtered = allTemplates.filter((row) =>
        row.clinicIds?.includes(selectedClinic),
      );
    }

    const rows = filtered.map((row) => ({
      ...row,
      clinicNames: (row.clinicIds || [])
        .map((id) => clinicMap[id] || `ID:${id}`)
        .join(", "),
    }));

    setRowData(rows);
  }, [email, getAllClinics, selectedClinic]);

  const handleAddClick = () => {
    setEditData(null);
    setShowModal(true);
  };

  const handleEditClick = (params) => {
    setEditData(params.data);
    setShowModal(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
    setEditData(null);
  };
  const handleClinicFilter = (value) => {
    setSelectedClinic(value);

    const allTemplates = email?.data || [];

    if (value === 0) {
      setRowData(
        allTemplates.map((row) => ({
          ...row,
          clinicNames: (row.clinicIds || [])
            .map((id) => clinicMap[id] || `ID:${id}`)
            .join(", "),
        })),
      );
    } else {
      const filtered = allTemplates.filter((row) =>
        row.clinicIds?.includes(value),
      );

      setRowData(
        filtered.map((row) => ({
          ...row,
          clinicNames: (row.clinicIds || [])
            .map((id) => clinicMap[id] || `ID:${id}`)
            .join(", "),
        })),
      );
    }
  };
  const [columnDefs] = useState([
    {
      headerName: "Template Name",
      field: "templateName",
      minWidth: 220,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors head_td">{params.value}</p>;
      },
    },
    {
      headerName: "Subject",
      field: "subject",
      width: 250,
      minWidth: 250,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors head_td">{params.value}</p>;
      },
    },
    {
      headerName: "Template Message",
      field: "templateBody",
      width: 500,
      minWidth: 550,
      cellRenderer: function (params) {
        return (
          <p
            className="cursors"
            style={{
              whiteSpace: "pre-wrap",
              lineHeight: "1.5",
            }}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Locations",
      field: "clinicNames",
      width: 380,
      minWidth: 380,
      cellRenderer: function (params) {
        return (
          <p
            className="cursors"
            style={{ whiteSpace: "normal", lineHeight: "1.4" }}
          >
            {params.value || "—"}
          </p>
        );
      },
    },
    {
      headerName: "Actions",
      field: "",
      width: 100,
      minWidth: 100,
      sortable: false,
      filter: false,
      floatingFilter: false,
      cellRenderer: function (params) {
        if (!params.context?.accessSmsEdit) return null;
        return (
          <div className="d-flex align-items-center mt-2 actions_ag_grid">
            <Tooltip placement="right" title="Edit Template">
              <BiEditAlt
                className="mx-2 edit_btn"
                onClick={() => params.context.handleEditClick(params)}
                style={{ fontSize: "1.4rem", cursor: "pointer" }}
              />
            </Tooltip>
          </div>
        );
      },
    },
  ]);

  const gridOptions = {
    defaultColDef: {
      filter: true,
      flex: 1,
      minWidth: 150,
      resizable: true,
      sortable: true,
      floatingFilter: true,
      autoHeight: true,
      wrapText: true,
    },
    context: { handleEditClick, accessSmsEdit },
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Email Templates Excel exported : ${startDate} to ${endDate}`,
      }),
    );
    const params = { fileName: `${inputFieldsValue} Email Templates.csv` };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      {/* ── Global ToastContainer — renders all toasts at top-right corner ── */}
      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        limit={3}
      />

      <div className="d-flex gap_class">
        <Button onClick={handleAddClick}>Add</Button>
        <h5 className="m-0" style={{ color: "#6C757D" }}>
          Email Templates
        </h5>
      </div>
      <div className="d-flex justify-content-end align-items-center gap-3 mb-2">
        <span className="form_select">Select Clinic</span>

        <Select
          value={selectedClinic}
          style={{ width: 260 }}
          onChange={handleClinicFilter}
          options={clinicOptions}
          className="custom_dropdown"
        />

        {rowData && rowData.length > 0 && (
          <Button
            onClick={onBtnExport}
            className="d-flex exportBtn align-items-center"
          >
            Export
            <FaFileDownload className="mx-1" />
          </Button>
        )}
      </div>

      {isLoadingemail ? (
        <div className="mt-2" style={{ height: "80vh", width: "100%" }}>
          <Skeleton
            count={15}
            style={{ height: "2rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        </div>
      ) : (
        <div
          className="ag-theme-alpine mt-3"
          style={{ height: "100vh", width: "100%" }}
        >
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            animateRows={true}
            rowSelection="multiple"
            enableBrowserTooltips={true}
            pagination={true}
            paginationPageSize={50}
            debounceVerticalScrollbar={true}
            gridOptions={gridOptions}
          />
        </div>
      )}

      <EmailTemplateModal
        show={showModal}
        onHide={handleModalClose}
        getAllClinics={getAllClinics}
        editData={editData}
        existingTemplates={email?.data || []}
      />
    </>
  );
};

export default EmailTemplate;
