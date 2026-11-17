import React, { useContext, useEffect, useMemo } from "react";
import { Formik } from "formik";
import { Button, Form, Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Select } from "antd";
import {
  initialValues,
  validationSchema,
} from "../../../../components/models/AddCampaignModel";
import {
  fetchAddEditCampaign,
  fetchPatientFollowUp,
} from "../../../../redux/RevenueIQSlice/FollowUpCampaignsSlice";
import { fetchAddTag } from "../../../../redux/tagSlice/AddTagSlice";
import { toast } from "react-toastify";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import RunningLoader from "../../../../UI/Loader/RunningLoader";

const selectOptions = [
  { value: "", title: "Select Any" },
  { value: "Patient Follow-ups", title: "Patient Follow-ups" },
  { value: "General", title: "General" },
  { value: "Holiday", title: "Holiday" },
  { value: "Post-op", title: "Post-op" },
];

/* Same visual language as the Campaign Edit page / Follow-up Campaigns list */
const styles = `
.cm-modal{--cm-border:#eaecf0;--cm-text:#101828;--cm-muted:#475467;--cm-soft:#f9fafb;--cm-primary:var(--bs-primary,#0d6efd)}
.cm-modal .modal-content{border:1px solid var(--cm-border);border-radius:14px;box-shadow:0 12px 32px rgba(16,24,40,.14);overflow:hidden}
.cm-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:16px 20px;background:var(--cm-soft);border-bottom:1px solid var(--cm-border)}
.cm-head h5{margin:0;font-size:1.05rem;font-weight:600;color:var(--cm-text)}
.cm-head p{margin:2px 0 0;font-size:.82rem;color:var(--cm-muted)}
.cm-close{border:0;background:transparent;font-size:1.4rem;line-height:1;color:#98a2b3;padding:0 4px;cursor:pointer;border-radius:6px}
.cm-close:hover{color:var(--cm-text);background:#f2f4f7}
.cm-body{padding:20px;display:flex;flex-direction:column;gap:16px}
.cm-field{display:flex;flex-direction:column;gap:6px;min-width:0}
.cm-label{margin:0;font-size:.8rem;font-weight:600;color:var(--cm-muted)}
.cm-label .req{color:#d92d20;margin-left:2px}
.cm-input{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:8px 12px;font-size:.9rem;background:#fff;color:var(--cm-text);outline:none;transition:border-color .15s,box-shadow .15s}
.cm-input:focus{border-color:var(--cm-primary);box-shadow:0 0 0 3px rgba(13,110,253,.12)}
.cm-input.is-error{border-color:#d92d20}
.cm-input.is-error:focus{box-shadow:0 0 0 3px rgba(217,45,32,.12)}
.cm-error{font-size:.8rem;color:#d92d20}
.cm-hint{font-size:.78rem;color:#98a2b3}
.cm-foot{display:flex;justify-content:flex-end;gap:10px;padding:14px 20px;border-top:1px solid var(--cm-border);background:#fff}
.cm-btn-ghost{border:1px solid #d0d5dd !important;background:#fff !important;color:var(--cm-text) !important;border-radius:8px !important;font-weight:500}
.cm-btn-ghost:hover{background:var(--cm-soft) !important}
.cm-btn-primary{border-radius:8px !important;font-weight:500;min-width:7.5rem}
.cm-modal .ant-select-selector{border-radius:8px !important}
@media (max-width:576px){.cm-foot .btn{flex:1}}
`;

const FieldWrap = ({ label, required, error, hint, children }) => (
  <div className="cm-field">
    <label className="cm-label">
      {label}
      {required && <span className="req">*</span>}
    </label>
    {children}
    {error ? <div className="cm-error">{error}</div> : hint ? <div className="cm-hint">{hint}</div> : null}
  </div>
);

const AddFollowUpCampaign = ({
  showFollowUpCampaign,
  setShowFollowUpCampaign,
}) => {
  const dispatch = useDispatch();
  const { inputFields } = useContext(Context);
  const { isLoadingAddEditCampaign } = useSelector(
    (state) => state.FollowUpCampaignsList,
  );
  const { addTagData } = useSelector((state) => state.addTagSlices);

  useEffect(() => {
    if (inputFields) {
      dispatch(fetchAddTag({ clinicId: inputFields, Inactive: false }));
    }
  }, [inputFields]);

  const tagOptions = useMemo(() => {
    if (!Array.isArray(addTagData)) return [];
    const seen = new Set();
    return addTagData
      .filter((tag) => {
        const valid =
          tag.isActive && (tag.clinicId === inputFields || tag.clinicId === 0);
        if (valid && !seen.has(tag.tagName)) {
          seen.add(tag.tagName);
          return true;
        }
        return false;
      })
      .map((tag) => ({ label: tag.tagName, value: tag.tagName, id: tag.id }));
  }, [addTagData, inputFields]);

  const handleSubmit = (values, { resetForm }) => {
    const finalValues = {
      Name: values.campaignName,
      CampaignRemarks: values.selectCampaign,
      clinicid: inputFields,
      Tags: values.tag,
    };

    dispatch(fetchAddEditCampaign(finalValues))
      .unwrap()
      .then(() => {
        resetForm();
        toast.success("Campaign successfully", { position: "top-right" });
        dispatch(fetchPatientFollowUp(inputFields));
        setShowFollowUpCampaign(false);
      })
      .catch(() => {
        toast.error("Some thing is wrong", { position: "top-right" });
      });
  };

  return (
    <Modal
      size="md"
      show={showFollowUpCampaign}
      onHide={() => setShowFollowUpCampaign(false)}
      dialogClassName="cm-modal"
      centered
      aria-labelledby="add-campaign-title"
    >
      <style>{styles}</style>

      <div className="cm-head">
        <div>
          <h5 id="add-campaign-title">Add New Campaign</h5>
          {/* <p>Name it, pick a type and choose the tag to apply.</p> */}
        </div>
        <button
          type="button"
          className="cm-close"
          aria-label="Close"
          onClick={() => setShowFollowUpCampaign(false)}
        >
          ×
        </button>
      </div>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          setFieldValue,
        }) => (
          <Form onSubmit={handleSubmit} noValidate>
            <div className="cm-body">
              <FieldWrap
                label="New Campaign Name"
                required
                error={touched.campaignName && errors.campaignName}
              >
                <input
                  name="campaignName"
                  type="text"
                  className={`cm-input ${
                    touched.campaignName && errors.campaignName ? "is-error" : ""
                  }`}
                  placeholder="e.g. Spring recall"
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.campaignName}
                  autoFocus
                />
              </FieldWrap>

              <FieldWrap
                label="Select a Campaign to create from"
                required
                error={touched.selectCampaign && errors.selectCampaign}
              >
                <select
                  name="selectCampaign"
                  className={`cm-input ${
                    touched.selectCampaign && errors.selectCampaign ? "is-error" : ""
                  }`}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  value={values.selectCampaign}
                >
                  {selectOptions.map((o) => (
                    <option key={o.title} value={o.value}>
                      {o.title}
                    </option>
                  ))}
                </select>
              </FieldWrap>

              <FieldWrap
                label="Tag"
                required
                error={touched.tag && errors.tag}
                // hint="Applied to every contact this campaign sends to GHL."
              >
                <Select
                  mode="tags"
                  allowClear
                  style={{ width: "100%" }}
                  placeholder="Select or type a tag"
                  value={values.tag ? [values.tag] : []}
                  options={tagOptions}
                  status={touched.tag && errors.tag ? "error" : ""}
                  onChange={(vals) => setFieldValue("tag", vals?.[0] || "")}
                  onBlur={handleBlur}
                  maxTagCount={1}
                />
              </FieldWrap>
            </div>

            <div className="cm-foot">
              <Button
                type="button"
                className="cm-btn-ghost"
                onClick={() => setShowFollowUpCampaign(false)}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="cm-btn-primary"
                disabled={isLoadingAddEditCampaign}
              >
                {isLoadingAddEditCampaign ? (
                  <>
                    Submitting
                    <RunningLoader fontSize={"1rem"} width={"1.35rem"} />
                  </>
                ) : (
                  "Submit"
                )}
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </Modal>
  );
};

export default AddFollowUpCampaign;