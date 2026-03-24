import React, { useState, useRef, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import { Select } from "antd";
import { Button, Form, Col } from "react-bootstrap";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  fetchEmail,
  fetchEditEmailTemplate,
} from "../../../redux/emailSlice/emailSlice";
import { fetchAllClinics } from "../../../redux/clinicsSlice/ClinicsSlice";

const { Option } = Select;

const AddEditEmailTemplate = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // editData is passed via router state: navigate('/AddEditEmailTemplate', { state: { editData: row } })
  const editData = location.state?.editData || null;
  const isEditMode = !!editData;

  const { getAllClinics } = useSelector((state) => state.clinics);
  const { email } = useSelector((state) => state.emailFormatSlices);
  const existingTemplates = email?.data || [];

  const [selectedVariables, setSelectedVariables] = useState([]);
  const [variableDropdown, setVariableDropdown] = useState(null);
  const [templateName, setTemplateName] = useState("");
  const [templateSubject, setTemplateSubject] = useState("");
  const [templateBody, setTemplateBody] = useState("");
  const [selectedClinics, setSelectedClinics] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const textareaRef = useRef(null);

  const templateVariables = [
    "PATIENT_FIRST_NAME",
    "CLINIC_LOCATION",
    "FORM_LINK",
    "PATIENT_FULL_NAME",
    "CURRENT_DATE",
  ];

  useEffect(() => {
    dispatch(fetchAllClinics(true));
    dispatch(fetchEmail());
  }, []);

  useEffect(() => {
    if (isEditMode) {
      const matches = editData.templateBody.match(/\[(.*?)\]/g) || [];
      const cleaned = matches.map((m) => m.replace(/\[|\]/g, ""));
      setSelectedVariables(cleaned);
      setTemplateName(editData.templateName || "");
      setTemplateSubject(editData.subject || "");
      setTemplateBody(editData.templateBody || "");
      setSelectedClinics(editData.clinicIds || []);
    }
  }, []);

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

  const normalizeTemplateKeys = (text) =>
    text.replace(/\[(.*?)\]/g, (match, key) => `[${key.toUpperCase()}]`);

  const handleSubmit = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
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
      dispatch(fetchEmail());
      toast.success(
        isEditMode
          ? "Template updated successfully!"
          : "Template added successfully!",
        {
          position: "top-right",
          autoClose: 2500,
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
      setTimeout(() => navigate(-1), 1500);
    } catch {
      toast.error("Failed to save template. Please try again.", {
        position: "top-right",
        autoClose: 4000,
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

  const insertVariable = (variable) => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const newText =
      templateBody.substring(0, start) +
      `[${variable}]` +
      templateBody.substring(end);
    setTemplateBody(newText);
    setSelectedVariables((prev) => [...new Set([...prev, variable])]);
    setVariableDropdown(null);
    setTimeout(() => {
      textarea.focus();
      textarea.selectionStart = textarea.selectionEnd =
        start + variable.length + 2;
    }, 0);
  };

  const labelStyle = { fontWeight: 500, fontSize: "0.9rem", color: "#344054" };

  return (
    <>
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

      {/* ── Page Header ── */}
      <div
        className="d-flex align-items-center justify-content-between mb-4"
        style={{
          background: "linear-gradient(135deg, #0d6efd 0%, #0a58ca 100%)",
          color: "white",
          borderRadius: "12px",
          padding: "1rem 1.5rem",
        }}
      >
        <div className="d-flex align-items-center gap-3">
          <Button
            variant="link"
            onClick={() => navigate(-1)}
            style={{
              color: "white",
              fontSize: "1.3rem",
              padding: 0,
              textDecoration: "none",
              lineHeight: 1,
            }}
            title="Go Back"
          >
            &#8592;
          </Button>
          <h5
            className="m-0"
            style={{ fontWeight: 600, fontSize: "1.1rem", color: "white" }}
          >
            {isEditMode ? "Edit Email Template" : "Add Email Template"}
          </h5>
        </div>
      </div>

      {/* ── Form Card ── */}
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          padding: "2rem",
          boxShadow: "0 2px 12px rgba(0,0,0,0.07)",

          margin: "0 auto",
        }}
      >
        <Form noValidate>
          {/* Template Name */}
          <Form.Group className="mb-3">
            <Form.Label style={labelStyle}>
              Template Name <span style={{ color: "#dc3545" }}>*</span>
            </Form.Label>
            <Form.Control
              type="text"
              placeholder="e.g. Appointment Reminder"
              value={templateName}
              onChange={(e) => {
                if (isEditMode) return;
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

          {/* Subject */}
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

          {/* Template Body */}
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
                      <span style={{ color: "#6c757d", marginLeft: 6 }}>✓</span>
                    )}
                  </Select.Option>
                ))}
              </Select>
            </div>
            <Form.Control
              as="textarea"
              rows={6}
              ref={textareaRef}
              placeholder="Dear [PATIENT_FIRST_NAME], ..."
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
          <Col lg={12} className="mb-4">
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
              dropdownStyle={{ borderRadius: "8px" }}
            >
              <Option value="all">
                <span style={{ fontWeight: 600 }}>
                  {isAllSelected ? "Deselect All" : "Select All"}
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

          {/* Action Buttons */}
          <div className="d-flex justify-content-end gap-2 mt-2">
            <Button
              variant="outline-secondary"
              onClick={() => navigate(-1)}
              disabled={isSubmitting}
              style={{
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontWeight: 500,
              }}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleSubmit}
              disabled={isSubmitting}
              style={{
                borderRadius: "8px",
                fontSize: "0.9rem",
                fontWeight: 500,
                minWidth: "140px",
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
          </div>
        </Form>
      </div>
    </>
  );
};

export default AddEditEmailTemplate;
