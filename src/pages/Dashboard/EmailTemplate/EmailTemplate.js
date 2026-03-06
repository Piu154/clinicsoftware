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
import moment from "moment";
import { FaFileDownload } from "react-icons/fa";
import { Button, Modal, Form } from "react-bootstrap";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import {
  fetchEmail,
  fetchEditEmailTemplate,
} from "../../../redux/emailSlice/emailSlice";
import { fetchAllClinics } from "../../../redux/clinicsSlice/ClinicsSlice";

const { Option } = Select;

// ─────────────────────────────────────────────
// Add / Edit Email Template Modal
// ─────────────────────────────────────────────
const EmailTemplateModal = ({ show, onHide, getAllClinics, editData }) => {
  const dispatch = useDispatch();
  const isEditMode = !!editData;

  const [templateName, setTemplateName] = useState("");
  const [templateBody, setTemplateBody] = useState("");
  const [selectedClinics, setSelectedClinics] = useState([]); // plain number[]
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Pre-fill when editing, reset when adding
  useEffect(() => {
    if (show) {
      if (isEditMode) {
        setTemplateName(editData.templateName || "");
        setTemplateBody(editData.templateBody || "");
        setSelectedClinics(editData.clinicIds || []);
      } else {
        setTemplateName("");
        setTemplateBody("");
        setSelectedClinics([]);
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

  const validate = () => {
    const newErrors = {};
    if (!templateName.trim())
      newErrors.templateName = "Template name is required.";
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
    setErrors({});
    setIsSubmitting(true);

    const payload = {
      id: isEditMode ? editData.id : 0,
      templateName: templateName.trim(),
      templateBody: templateBody.trim(),
      clinicIds: selectedClinics, // number[]
    };

    try {
      await dispatch(fetchEditEmailTemplate(payload)).unwrap();
      setSubmitSuccess(true);
      dispatch(fetchEmail());
      setTimeout(() => {
        setSubmitSuccess(false);
        handleClose();
      }, 1200);
    } catch {
      setErrors({ api: "Failed to save template. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setTemplateName("");
    setTemplateBody("");
    setSelectedClinics([]);
    setErrors({});
    setSubmitSuccess(false);
    onHide();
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
          {isEditMode ? "✏️ Edit Email Template" : "✉️ Add Email Template"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body style={{ padding: "1.5rem" }}>
        {submitSuccess && (
          <div
            className="alert alert-success d-flex align-items-center gap-2 py-2"
            style={{ borderRadius: "8px", fontSize: "0.9rem" }}
          >
            <span>✅</span>{" "}
            {isEditMode
              ? "Template updated successfully!"
              : "Template added successfully!"}
          </div>
        )}
        {errors.api && (
          <div
            className="alert alert-danger d-flex align-items-center gap-2 py-2"
            style={{ borderRadius: "8px", fontSize: "0.9rem" }}
          >
            <span>❌</span> {errors.api}
          </div>
        )}

        <Form noValidate>
          {/* Template Name */}
          <Form.Group className="mb-3">
            <Form.Label
              style={{ fontWeight: 500, fontSize: "0.9rem", color: "#344054" }}
            >
              Template Name <span style={{ color: "#dc3545" }}>*</span>
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g. Appointment Reminder"
              value={templateName}
              onChange={(e) => {
                setTemplateName(e.target.value);
                if (errors.templateName)
                  setErrors((p) => ({ ...p, templateName: "" }));
              }}
              isInvalid={!!errors.templateName}
              style={{ borderRadius: "8px", fontSize: "0.9rem" }}
            />
            <Form.Control.Feedback type="invalid">
              {errors.templateName}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Template Message */}
          <Form.Group className="mb-3">
            <Form.Label
              style={{ fontWeight: 500, fontSize: "0.9rem", color: "#344054" }}
            >
              Template Message <span style={{ color: "#dc3545" }}>*</span>
            </Form.Label>
            <Form.Control
              as="textarea"
              rows={5}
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

          {/* Locations */}
          <Form.Group className="mb-2">
            <Form.Label
              style={{ fontWeight: 500, fontSize: "0.9rem", color: "#344054" }}
            >
              Locations <span style={{ color: "#dc3545" }}>*</span>
            </Form.Label>
            <Select
              mode="multiple"
              allowClear
              style={{
                width: "100%",
                border: errors.clinics ? "1px solid #dc3545" : undefined,
                borderRadius: "8px",
              }}
              placeholder="Select locations..."
              value={selectedClinics}
              onChange={handleClinicChange}
              optionFilterProp="label"
              maxTagCount="responsive"
              getPopupContainer={(trigger) => trigger.parentNode}
            >
              <Option value="all">
                <span style={{ fontWeight: 600 }}>
                  {isAllSelected ? "✅ Deselect All" : "Select All"}
                </span>
              </Option>
              {clinicOptions.map((opt) => (
                <Option key={opt.value} value={opt.value} label={opt.label}>
                  {opt.label}
                </Option>
              ))}
            </Select>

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
          </Form.Group>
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

// ─────────────────────────────────────────────
// Email Template (main component)
// ─────────────────────────────────────────────
const EmailTemplate = () => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const { getAllClinics } = useSelector((state) => state.clinics);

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

  // email = { data: [...], status: {...} }
  const { email, isLoadingemail } = useSelector(
    (state) => state.emailFormatSlices,
  );

  useEffect(() => {
    dispatch(fetchEmail());
    getPaymentDetailsView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Build a lookup map: { 54: "Clinic Name", 61: "Other Clinic", ... }
  const clinicMap = (getAllClinics || []).reduce((acc, clinic) => {
    acc[clinic.id] = clinic.clinicName;
    return acc;
  }, {});

  // Whenever email.data changes, map rows and resolve clinic names
  useEffect(() => {
    const rows = (email?.data || []).map((row) => ({
      ...row,
      // Resolve clinic names from clinicIds array → "Clinic A, Clinic B"
      clinicNames: (row.clinicIds || [])
        .map((id) => clinicMap[id] || `ID:${id}`)
        .join(", "),
    }));
    setRowData(rows);
  }, [email, getAllClinics]);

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
      headerName: "Template Message",
      field: "templateBody",
      minWidth: 400,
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
      field: "clinicNames", // resolved clinic name string
      minWidth: 280,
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
        comment: `EMAIL Templates Excel exported : ${startDate} to ${endDate}`,
      }),
    );
    const params = { fileName: `${inputFieldsValue} EMAIL Templates.csv` };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <div className="d-flex  gap_class">
        <Button onClick={handleAddClick}>Add</Button>
        <h5 className="m-0" style={{ color: "#6C757D" }}>
          EMAIL Templates
        </h5>
      </div>

      <div className="d-flex justify-content-end">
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
      />
    </>
  );
};

export default EmailTemplate;
