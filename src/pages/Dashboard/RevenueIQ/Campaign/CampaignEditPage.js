import React, { useContext, useEffect, useMemo, useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";
import { DatePicker, Select, Switch } from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAddEditCampaign,
  fetchFollowUpCampData,
  fetchFollowUpServices,
  fetchUpdateCampStatus,
} from "../../../../redux/RevenueIQSlice/FollowUpCampaignsSlice";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { toast } from "react-toastify";
import Skeleton from "react-loading-skeleton";
import RunningLoader from "../../../../UI/Loader/RunningLoader";
import moment from "moment";
import PatientPlans from "./CampPatient";
import { fetchAddTag } from "../../../../redux/tagSlice/AddTagSlice";

const CampStatusList = [
  { value: "Active", title: "Active" },
  { value: "Inactive", title: "Inactive" },
];

const AndOr = [
  { value: "", title: "Select" },
  { value: "And", title: "And" },
  { value: "Or", title: "Or" },
];

const AppmtType = [
  { value: "", title: "Select" },
  { value: "Open", title: "Open" },
  { value: "Complete", title: "Complete" },
  { value: "Scheduled", title: "Scheduled" },
  { value: "Broken", title: "Broken" },
];

const SchedulesCloser = [
  { value: 1, title: "Any appointment scheduled" },
  { value: 2, title: "Treatment specific appointment scheduled" },
];

const providers = [
  { id: 155917, firstName: "Hyun Sang", lastName: "Lim", active: true },
  { id: 20280, firstName: "Jamie", lastName: "Chung DDS", active: true },
  { id: 31827, firstName: "Lisa", lastName: "Liou", active: true },
  { id: 224065, firstName: "Michael", lastName: "Soliman", active: true },
  { id: 4878, firstName: "Mike", lastName: "Pham", active: true },
  { id: 4985, firstName: "Tri", lastName: "Pham", active: true },
  { id: 220918, firstName: "Trinh", lastName: "Dinh", active: true },
  { id: 161781, firstName: "Jae Hyuk", lastName: "Yun", active: true },
  { id: 7175, firstName: "Karina", lastName: "Davila", active: true },
  { id: 155919, firstName: "Mi Seong", lastName: "Kim", active: true },
  { id: 155922, firstName: "Yailene", lastName: "Perez", active: true },
];

/* ------------------------------------------------------------------ */
/* Help content (unchanged)                                            */
/* ------------------------------------------------------------------ */
const campaignFeatureHelpText = (
  <>
    <h5>Campaign Feature Details</h5>

    <div style={{ marginTop: "8px" }}>
      <strong>1. Run for Today Only</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      Determines the date range used for the campaign.
    </div>
    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>
          <strong>Checked:</strong> The campaign uses today’s date as both the
          Start Date and End Date.
        </li>
        <li>
          <strong>Unchecked:</strong> The campaign uses the selected Campaign
          Start Date and Campaign End Date.
        </li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>2. Tag to be Used in GHL</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      Select the GoHighLevel (GHL) tag that will be applied to all contacts
      returned by the campaign.
    </div>
    <div style={{ marginTop: "8px" }}>
      This tag is added before sending the contacts to GHL and can be used to
      trigger workflows, automations, or identify campaign members.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>3. Appointment Status</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      Filters contacts based on their appointment status.
    </div>
    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>
          <strong>If an Appointment Status is selected:</strong>
          <ul style={{ marginLeft: "16px" }}>
            <li>
              Contacts are retrieved only based on the selected appointment
              status.
            </li>
            <li>
              The campaign does not evaluate the remaining audience filters such
              as Treatment Planned, Treatment Completed, OR/AND condition, Skip
              option, or Future Appointment.
            </li>
            <li>
              The selected GHL Tag is applied and the contacts are sent directly
              to GoHighLevel.
            </li>
          </ul>
        </li>
        <li>
          <strong>If Appointment Status is left blank:</strong>
          <ul style={{ marginLeft: "16px" }}>
            <li>
              The campaign continues to evaluate all remaining audience filters
              before selecting contacts.
            </li>
          </ul>
        </li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>4. Treatment Planned</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      Select one or more Treatment Planned (TP) procedure codes.
    </div>
    <div style={{ marginTop: "8px" }}>
      Patients having these planned treatment codes are evaluated according to
      the selected OR/AND condition.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>5. Schedule Closure Tag</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      Specify the GoHighLevel tag that should be applied when the campaign is
      automatically closed.
    </div>
    <div style={{ marginTop: "8px" }}>
      Required only when the Scheduled Closure Rule is set to “Treatment
      Specific Appointment Scheduled.”
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>6. Choose Any (OR / AND)</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      Defines how Treatment Planned and Treatment Completed conditions are
      evaluated.
    </div>
    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>
          <strong>OR</strong> - A patient qualifies if either the planned
          treatment matches or the completed treatment matches.
        </li>
        <li>
          <strong>AND</strong> - A patient qualifies only if both the planned
          treatment and completed treatment conditions are satisfied.
        </li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>7. Treatment Completed</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      Select one or more completed procedure codes.
    </div>
    <div style={{ marginTop: "8px" }}>
      Patients who have completed these procedures are included according to the
      selected OR/AND condition.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>8. Future Appointment</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      Determines whether patients must have an upcoming appointment.
    </div>
    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>
          <strong>Enabled:</strong> Includes only patients who have a future
          appointment.
        </li>
        <li>
          <strong>Disabled:</strong> Includes only patients who do not have a
          future appointment.
        </li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>9. Patient Status</strong>
    </div>
    <div style={{ marginTop: "8px" }}>Filters patients by their status.</div>
    <div style={{ marginTop: "8px" }}>
      Currently, only Active patients are included in campaign processing.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>10. Scheduled Closure Rules</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <strong>Any Appointment Scheduled</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>The campaign closes when any future appointment is scheduled.</li>
        <li>Schedule Closure Tag is not required.</li>
      </ul>
    </div>
    <div style={{ marginTop: "8px" }}>
      <strong>Treatment Specific Appointment Scheduled</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>
          The campaign closes only when an appointment containing the specified
          treatment is scheduled.
        </li>
        <li>Schedule Closure Tag is mandatory.</li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>
        11. Skip if One or More Planned Services Are Scheduled but Not Completed
      </strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>
          <strong>Unchecked:</strong> Patients are included even if they already
          have planned treatment services scheduled for a future appointment.
        </li>
        <li>
          <strong>Checked:</strong> Patients who already have one or more
          planned treatment services scheduled but not yet completed are
          excluded from the campaign.
        </li>
      </ul>
    </div>
    <div style={{ marginTop: "8px" }}>
      This prevents sending reminders to patients who have already scheduled the
      required treatment.
    </div>
  </>
);

/* ------------------------------------------------------------------ */
/* Scoped styles – same visual language as the Follow-up Campaigns list */
/* ------------------------------------------------------------------ */
const styles = `
.ce-page{--ce-border:#eaecf0;--ce-text:#101828;--ce-muted:#475467;--ce-soft:#f9fafb;--ce-primary:var(--bs-primary,#0d6efd);
  max-width:1200px;margin:0 auto;padding:16px 12px 32px;color:var(--ce-text)}
.ce-header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:16px}
.ce-title{margin:0;font-size:1.15rem;font-weight:600;color:var(--ce-text)}
.ce-sub{margin:2px 0 0;font-size:.85rem;color:var(--ce-muted)}
.ce-back{border:1px solid var(--ce-border);background:#fff;color:var(--ce-muted);border-radius:8px;padding:7px 14px;font-weight:500;font-size:.875rem;transition:background .15s}
.ce-back:hover{background:var(--ce-soft)}
.ce-card{background:#fff;border:1px solid var(--ce-border);border-radius:12px;box-shadow:0 1px 2px rgba(16,24,40,.05);margin-bottom:16px;overflow:hidden}
.ce-card__head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 20px;border-bottom:1px solid var(--ce-border);background:var(--ce-soft)}
.ce-card__title{margin:0;font-size:.95rem;font-weight:600;color:var(--ce-muted)}
.ce-card__body{padding:20px}
.ce-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px 24px}
.ce-field{display:flex;flex-direction:column;gap:6px;min-width:0}
.ce-label{font-size:.8rem;font-weight:600;color:var(--ce-muted);margin:0}
.ce-label .req{color:#d92d20;margin-left:2px}
.ce-input{width:100%;border:1px solid #d0d5dd;border-radius:8px;padding:7px 12px;font-size:.9rem;background:#fff;outline:none;transition:border-color .15s,box-shadow .15s}
.ce-input:focus{border-color:var(--ce-primary);box-shadow:0 0 0 3px rgba(13,110,253,.12)}
.ce-toggles{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:16px;padding-top:16px;border-top:1px dashed var(--ce-border)}
.ce-pill{display:inline-flex;align-items:center;gap:8px;margin:0;padding:6px 14px;border:1px solid var(--ce-border);border-radius:999px;background:#fff;font-size:.85rem;font-weight:500;color:var(--ce-text);cursor:pointer;transition:all .15s;user-select:none}
.ce-pill input{accent-color:var(--ce-primary)}
.ce-pill.is-on{border-color:var(--ce-primary);background:rgba(13,110,253,.06);color:var(--ce-primary)}
.ce-pill.is-disabled{opacity:.5;cursor:not-allowed}
.ce-spacer{flex:1}
.ce-status{display:flex;align-items:center;gap:8px;font-size:.85rem;font-weight:600;color:var(--ce-muted)}
.ce-help{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;border:1px solid #d0d5dd;background:#fff;color:var(--ce-muted);font-size:12px;font-weight:700;cursor:pointer;flex-shrink:0;transition:all .15s}
.ce-help:hover{background:var(--ce-primary);border-color:var(--ce-primary);color:#fff}
.ce-summary{display:flex;flex-direction:column;gap:6px;padding:12px 14px;margin-bottom:20px;border:1px solid var(--ce-border);border-left:3px solid var(--ce-primary);border-radius:8px;background:var(--ce-soft);font-size:.875rem;color:var(--ce-muted)}
.ce-summary strong{color:var(--ce-text);font-weight:600}
.ce-hint{margin-top:2px;font-size:.78rem;color:#98a2b3}
.ce-error{margin-top:2px;font-size:.8rem;color:#d92d20}
.ce-chip-active{display:inline-block;width:fit-content;padding:3px 12px;border-radius:999px;background:#ecfdf3;color:#067647;font-size:.8rem;font-weight:600}
.ce-section-divider{grid-column:1/-1;height:1px;background:var(--ce-border);margin:4px 0}
.ce-full{grid-column:1/-1}
.ce-actions{position:sticky;bottom:0;display:flex;justify-content:flex-end;flex-wrap:wrap;gap:10px;padding:12px 16px;background:rgba(255,255,255,.92);backdrop-filter:blur(6px);border:1px solid var(--ce-border);border-radius:12px;box-shadow:0 -2px 12px rgba(16,24,40,.06)}
.ce-btn-ghost{border:1px solid #d0d5dd !important;background:#fff !important;color:var(--ce-text) !important;border-radius:8px !important;font-weight:500}
.ce-btn-ghost:hover{background:var(--ce-soft) !important}
.ce-btn-primary{border-radius:8px !important;font-weight:500}
.ce-page .ant-select-selector,.ce-page .ant-picker{border-radius:8px !important}
@media (max-width:576px){.ce-spacer{display:none}.ce-actions{justify-content:stretch}.ce-actions .btn{flex:1}}
`;

const Field = ({ label, required, hint, error, full, children }) => (
  <div className={`ce-field ${full ? "ce-full" : ""}`}>
    <label className="ce-label">
      {label}
      {required && <span className="req">*</span>}
    </label>
    {children}
    {error ? <div className="ce-error">{error}</div> : hint ? <div className="ce-hint">{hint}</div> : null}
  </div>
);

const formatList = (list) =>
  list.length > 1
    ? list.slice(0, -1).join(", ") + " & " + list[list.length - 1]
    : list[0];

const CampaignEdit = () => {
  const [originalStartDate, setOriginalStartDate] = useState(null);
  const [originalEndDate, setOriginalEndDate] = useState(null);
  const dispatch = useDispatch();
  const location = useLocation();
  const navigation = useNavigate();
  const { inputFields } = useContext(Context);

  const { isLoadingFollowUpServices, FollowUpServices } = useSelector(
    (state) => state.FollowUpCampaignsList,
  );
  const { FollowUpCampData, isLoadingFollowUpCampData } = useSelector(
    (state) => state.FollowUpCampaignsList,
  );
  const { addTagData } = useSelector((state) => state.addTagSlices);

  const [planned, setPlanned] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [treatmentPlannedError, setTreatmentPlannedError] = useState(false);
  const [scheduleClosureTagError, setScheduleClosureTagError] = useState(false);

  const [closeCamp, setCloseCamp] = useState();
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedEndDate, setSelectedEndDate] = useState(null);
  const [isCampPatientOpen, setIsCampPatientOpen] = useState(false);
  const [isLoadingSave, setIsLoadingSave] = useState(false);
  const [isLoadingSaveAndView, setIsLoadingSaveAndView] = useState(false);
  const [campData, setCampData] = useState({});
  const [restrict, setRestrict] = useState(null);
  const [showHelp, setShowHelp] = useState(false);
  const [data, setData] = useState({
    tagUsedGHL: "",
    tagId: 0,
    appmtStatus: "",
    campName: "",
    CampStatus: null,
    scheduleClosureTag: "",
    scheduleClosureTagId: 0,
    futureAppmt: false,
    isNeverEnding: false,
    scheduleClosureRules: "",
    optional: "",
    isCheckedSkip: false,
    isToday: true,
  });

  const isScheduleClosureTagDisabled = !!restrict || closeCamp !== 2;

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

  useEffect(() => {
    if (inputFields) {
      dispatch(fetchAddTag({ clinicId: inputFields, Inactive: false }));
    }
  }, [inputFields]);

  useEffect(() => {
    if (FollowUpCampData?.status?.isSuccess === true) {
      setCampData(FollowUpCampData.data);
    } else {
      setCampData({});
    }
  }, [FollowUpCampData]);

  useEffect(() => {
    if (location?.state) {
      dispatch(
        fetchFollowUpServices({ inputFields: inputFields, id: location?.state }),
      );
      dispatch(fetchFollowUpCampData(location?.state));
    } else {
      SettingsView();
    }
  }, [inputFields, location?.state]);

  useEffect(() => {
    if (campData?.id) {
      const startDate = campData.startDate || null;
      const endDate = campData.endDate || null;

      setOriginalStartDate(startDate);
      setOriginalEndDate(endDate);
      setSelectedStartDate(startDate);
      setSelectedEndDate(endDate);
      setCloseCamp(campData.closeCamp);

      setData((prev) => ({
        ...prev,
        campName: campData.name || "",
        tagUsedGHL: campData.tags || "",
        appmtStatus: campData.appointmentStatus || "",
        optional: campData.optional || "",
        isCheckedSkip: !!campData.isSkip,
        futureAppmt: !!campData.isNextApt,
        CampStatus: campData.isActive || "Active",
        scheduleClosureTag: campData.scheduleClosureTags || "",
        isToday: !!campData.isToday,
        isNeverEnding: !!campData.isNeverEnding,
      }));

      setRestrict(
        !!(campData.appointmentStatus && campData.appointmentStatus !== ""),
      );
    }
  }, [campData]);

  useEffect(() => {
    if (!tagOptions.length) return;
    setData((prev) => {
      const selectedTag = tagOptions.find((x) => x.value === prev.tagUsedGHL);
      const selectedScheduleTag = tagOptions.find(
        (x) => x.value === prev.scheduleClosureTag,
      );
      return {
        ...prev,
        tagId: selectedTag?.id ?? prev.tagId ?? 0,
        scheduleClosureTagId:
          selectedScheduleTag?.id ?? prev.scheduleClosureTagId ?? 0,
      };
    });
  }, [tagOptions]);

  useEffect(() => {
    setPlanned(
      Array.isArray(FollowUpServices)
        ? FollowUpServices.filter((o) => o.plannedIsActive === "true").map(
            (o) => o.procCode,
          )
        : [],
    );
    setCompleted(
      Array.isArray(FollowUpServices)
        ? FollowUpServices.filter((o) => o.completeIsActive === "true").map(
            (o) => o.procCode,
          )
        : [],
    );
  }, [FollowUpServices]);

  const handleDateChange = (date, dateString) => {
    setSelectedStartDate(dateString?.[0] || null);
    if (data.isNeverEnding) {
      setSelectedEndDate(null);
    } else {
      setSelectedEndDate(dateString?.[1] || null);
    }
  };

  const handleDataChange = (name, value) => {
    if (name === "appmtStatus") {
      setRestrict(!!value);
    }
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const buildFinalValues = () => ({
    id: campData?.id,
    name: data.campName,
    StartDate: selectedStartDate,
    EndDate: data.isNeverEnding ? null : selectedEndDate,
    isToday: !!data.isToday,
    IsNeverEnding: !!data.isNeverEnding,
    isActive: data.CampStatus,
    Tags: data.tagUsedGHL,
    TagId: data.tagId || 0,
    appointmentStatus: data.appmtStatus,
    ...(restrict
      ? {}
      : {
          IsSkip: data.isCheckedSkip,
          CloseCamp: closeCamp,
          optional: data.optional,
          PlannedServices: planned,
          CompleteServices: completed,
          ScheduleClosureTags: data.scheduleClosureTag,
          ScheduleClosureTagId: data.scheduleClosureTagId || 0,
          IsNextApt: !!data.futureAppmt,
        }),
  });

  const handleSave = async () => {
    if (!data.tagUsedGHL?.trim()) {
      toast.error("Tag to be Used in GHL is required", { position: "top-right" });
      return;
    }
    if (closeCamp === 2 && !data.scheduleClosureTag?.trim()) {
      setScheduleClosureTagError(true);
      return;
    }
    setScheduleClosureTagError(false);
    try {
      if (!restrict && planned.length === 0 && !data.appmtStatus?.trim()) {
        setTreatmentPlannedError(true);
        return;
      }
      setTreatmentPlannedError(false);
      setIsLoadingSave(true);

      const res = await dispatch(fetchAddEditCampaign(buildFinalValues())).unwrap();

      if (res?.status == 200) {
        toast.success("Campaign Edit successfully", { position: "top-right" });
        SettingsView();
      } else {
        toast.error(res?.status?.errorMessage || "Failed to edit campaign.", {
          position: "top-right",
        });
      }
    } catch (error) {
      toast.error(error.message || "Failed to edit campaign.", {
        position: "top-right",
      });
    } finally {
      setIsLoadingSave(false);
    }
  };

  const saveView = async () => {
    if (!data.tagUsedGHL?.trim()) {
      toast.error("Tag to be Used in GHL is required");
      return;
    }
    if (closeCamp === 2 && !data.scheduleClosureTag?.trim()) {
      toast.error(
        "Schedule Closure Tag is required for Treatment specific appointment scheduled",
      );
      return;
    }
    try {
      if (!restrict && planned.length === 0 && !data.appmtStatus?.trim()) {
        setTreatmentPlannedError(true);
        return;
      }
      setTreatmentPlannedError(false);
      setIsLoadingSaveAndView(true);

      const res = await dispatch(fetchAddEditCampaign(buildFinalValues())).unwrap();

      if (res?.status == 200) {
        toast.success("Campaign Edit successfully", { position: "top-right" });
        dispatch(fetchFollowUpCampData(location?.state));
        setIsCampPatientOpen(true);
      } else {
        toast.error(
          res?.status?.errorMessage || "An Error Occurred While Patient View",
          { position: "top-right" },
        );
      }
    } catch (error) {
      toast.error(error.message || "Failed to save campaign.", {
        position: "top-right",
      });
    } finally {
      setIsLoadingSaveAndView(false);
    }
  };

  const SettingsView = () => {
    navigation("/dashboard/campaigns");
  };

  const handleStatusChange = async (value) => {
    handleDataChange("CampStatus", value);
    try {
      await dispatch(
        fetchUpdateCampStatus({ id: campData?.id, status: value === "Active" }),
      ).unwrap();
      toast.success("Campaign Status Changed Successfully", {
        position: "top-right",
      });
    } catch (error) {
      toast.error("Something went wrong", { position: "top-right" });
    }
  };

  useEffect(() => {
    if (closeCamp !== 2 && scheduleClosureTagError) {
      setScheduleClosureTagError(false);
    }
  }, [closeCamp]);

  const tagSelectHandler = (idKey, valueKey) => (values) => {
    const value = values?.[0] || "";
    const selectedTag = tagOptions.find((tag) => tag.value === value);
    setData((prev) => ({
      ...prev,
      [valueKey]: value,
      [idKey]: selectedTag?.id || 0,
    }));
    return value;
  };

  const fullWidthSelect = { width: "100%" };

  return (
    <div className="ce-page">
      <style>{styles}</style>

      {/* ── Page header ── */}
      <div className="ce-header">
        <div>
          <h5 className="ce-title">Edit Campaign</h5>
          <p className="ce-sub">
            {data.campName
              ? `Update the audience, schedule and closure rules for “${data.campName}”.`
              : "Update the audience, schedule and closure rules."}
          </p>
        </div>
        <button type="button" className="ce-back" onClick={SettingsView}>
          ‹ Go Back
        </button>
      </div>

      {/* ── Campaign details ── */}
      <div className="ce-card">
        <div className="ce-card__head">
          <h6 className="ce-card__title">Campaign details</h6>
          <div className="ce-status">
            Status
            {!isLoadingFollowUpCampData && (
              <select
                name="campStatus"
                className={`${
                  data.CampStatus === "Active" ? "status_complete" : "status_broken"
                } selectTime`}
                value={data.CampStatus || "Active"}
                onChange={(e) => handleStatusChange(e.target.value)}
              >
                {CampStatusList.map((x) => (
                  <option key={x.value} value={x.value} style={{ color: "#212529" }}>
                    {x.title}
                  </option>
                ))}
              </select>
            )}
            <span
              role="button"
              tabIndex={0}
              className="ce-help"
              title="Help"
              aria-label="Help"
              onClick={() => setShowHelp(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setShowHelp(true);
                }
              }}
            >
              ?
            </span>
          </div>
        </div>

        <div className="ce-card__body">
          <div className="ce-grid">
            <Field label="Name">
              {!isLoadingFollowUpCampData && (
                <input
                  name="campName"
                  type="text"
                  className="ce-input"
                  placeholder="Campaign Name"
                  value={data.campName}
                  onChange={(e) => handleDataChange("campName", e.target.value)}
                />
              )}
            </Field>

            <Field label="Campaign Date">
              {!isLoadingFollowUpCampData && (
                <DatePicker.RangePicker
                  format="MM-DD-YYYY"
                  style={fullWidthSelect}
                  value={[
                    selectedStartDate ? moment(selectedStartDate, "MM-DD-YYYY") : null,
                    selectedEndDate ? moment(selectedEndDate, "MM-DD-YYYY") : null,
                  ]}
                  onChange={handleDateChange}
                  allowClear={!data.isToday}
                  disabled={[!!data.isToday, !!data.isToday || !!data.isNeverEnding]}
                  disabledDate={(current, info) =>
                    data.isNeverEnding && info?.type === "end"
                  }
                />
              )}
            </Field>
          </div>

          <div className="ce-toggles">
            <label
              className={`ce-pill ${data.isToday ? "is-on" : ""} ${
                data.isNeverEnding ? "is-disabled" : ""
              }`}
            >
              <input
                type="checkbox"
                checked={!!data.isToday}
                name="isToday"
                disabled={!!data.isNeverEnding}
                onChange={() =>
                  setData((prev) => ({
                    ...prev,
                    isToday: !prev.isToday,
                    isNeverEnding: false,
                  }))
                }
              />
              Run for Today only
            </label>

            <label
              className={`ce-pill ${data.isNeverEnding ? "is-on" : ""} ${
                data.isToday ? "is-disabled" : ""
              }`}
            >
              <input
                type="checkbox"
                checked={!!data.isNeverEnding}
                name="isNeverEnding"
                disabled={!!data.isToday}
                onChange={() =>
                  setData((prev) => ({
                    ...prev,
                    isNeverEnding: !prev.isNeverEnding,
                    isToday: false,
                  }))
                }
              />
              Never Ending
            </label>
          </div>
        </div>
      </div>

      {/* ── Audience ── */}
      <div className="ce-card">
        <div className="ce-card__head">
          <h6 className="ce-card__title">Audience</h6>
        </div>
        <div className="ce-card__body">
          {isLoadingFollowUpServices ? (
            <Skeleton
              count={8}
              height={32}
              baseColor="#f7f7f7"
              highlightColor="#D4D4D8"
              width="100%"
            />
          ) : (
            <>
              <div className="ce-summary">
                <div>
                  <strong>Patient is Active</strong>
                </div>
                <div>
                  {planned.length === 0
                    ? "Any planned services by any provider"
                    : `${planned.length > 1 ? "Planned services" : "Planned service"} [${formatList(planned)}] planned by any provider`}
                </div>
                <div>
                  {completed.length === 0
                    ? "Any completed services by any provider"
                    : `${completed.length > 1 ? "Completed services" : "Completed service"} [${formatList(completed)}] completed by any provider`}
                </div>
              </div>

              <div className="ce-grid">
                <Field label="Tag to be Used in GHL" required>
                  <Select
                    mode="tags"
                    allowClear
                    style={fullWidthSelect}
                    placeholder="Select or type a tag"
                    value={data.tagUsedGHL ? [data.tagUsedGHL] : []}
                    options={tagOptions}
                    onChange={tagSelectHandler("tagId", "tagUsedGHL")}
                    maxTagCount={1}
                  />
                </Field>

                <Field
                  label="Appointment Status"
                  hint={
                    restrict
                      ? "Other audience filters are locked while a status is selected."
                      : undefined
                  }
                >
                  <Select
                    className="selectTime"
                    name="appmtStatus"
                    allowClear
                    style={{ fontWeight: 600, width: "100%" }}
                    value={data.appmtStatus}
                    onChange={(e) => handleDataChange("appmtStatus", e || "")}
                  >
                    {AppmtType.map((x, id) => (
                      <Select.Option value={x.value} key={id}>
                        {x.title}
                      </Select.Option>
                    ))}
                  </Select>
                </Field>

                <div className="ce-section-divider" />

                <Field
                  label="Treatment Planned"
                  error={treatmentPlannedError && "Please select at least one service"}
                >
                  <Select
                    mode="multiple"
                    style={fullWidthSelect}
                    placeholder="Any Services"
                    status={treatmentPlannedError ? "error" : ""}
                    disabled={restrict}
                    value={planned}
                    onChange={(v) => setPlanned(v)}
                  >
                    {FollowUpServices?.map((option) => (
                      <Select.Option key={option.id} value={option.procCode}>
                        {option.procCode}
                      </Select.Option>
                    ))}
                  </Select>
                </Field>

                <Field label="Providers">
                  <Select
                    mode="multiple"
                    style={fullWidthSelect}
                    placeholder="Any Providers"
                    disabled
                  >
                    {providers.map((provider) => (
                      <Select.Option key={provider.id} value={provider.id}>
                        {provider.firstName + " " + provider.lastName}
                      </Select.Option>
                    ))}
                  </Select>
                </Field>

                <Field
                  label="Schedule Closure Tag"
                  required={closeCamp === 2}
                  error={
                    scheduleClosureTagError &&
                    "Schedule Closure Tag is required for Treatment specific appointment scheduled"
                  }
                >
                  <Select
                    mode="tags"
                    allowClear
                    style={fullWidthSelect}
                    placeholder="Select or type Schedule Closure Tag"
                    disabled={isScheduleClosureTagDisabled}
                    value={data.scheduleClosureTag ? [data.scheduleClosureTag] : []}
                    options={tagOptions}
                    status={scheduleClosureTagError ? "error" : ""}
                    onChange={(values) => {
                      const value = tagSelectHandler(
                        "scheduleClosureTagId",
                        "scheduleClosureTag",
                      )(values);
                      if (value?.trim()) setScheduleClosureTagError(false);
                    }}
                    maxTagCount={1}
                  />
                </Field>

                <Field label="Choose Any">
                  <Select
                    className="selectTime"
                    name="optional"
                    disabled={restrict}
                    style={{ fontWeight: 600, width: "100%" }}
                    value={data.optional}
                    onChange={(e) => handleDataChange("optional", e || "")}
                  >
                    {AndOr.map((x, id) => (
                      <Select.Option value={x.value} key={id}>
                        {x.title}
                      </Select.Option>
                    ))}
                  </Select>
                </Field>

                <Field label="Treatment Completed">
                  <Select
                    mode="multiple"
                    style={fullWidthSelect}
                    placeholder="Any Services"
                    disabled={restrict}
                    value={completed}
                    onChange={(v) => setCompleted(v)}
                  >
                    {FollowUpServices?.map((option) => (
                      <Select.Option key={option.id} value={option.procCode}>
                        {option.procCode}
                      </Select.Option>
                    ))}
                  </Select>
                </Field>

                <div className="ce-section-divider" />

                <Field label="Future Appointment">
                  <div>
                    <Switch
                      size="small"
                      name="futureAppmt"
                      disabled={restrict}
                      checked={data.futureAppmt}
                      onChange={(e) => handleDataChange("futureAppmt", e)}
                    />
                  </div>
                </Field>

                <Field label="Patient Status">
                  <span className="ce-chip-active">Active</span>
                </Field>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ── Closure & expiration ── */}
      <div className="ce-card">
        <div className="ce-card__head">
          <h6 className="ce-card__title">Owner, Closure and Expiration</h6>
        </div>
        <div className="ce-card__body">
          {isLoadingFollowUpServices ? (
            <Skeleton
              count={3}
              height={32}
              baseColor="#f7f7f7"
              highlightColor="#D4D4D8"
              width="100%"
            />
          ) : (
            <div className="ce-grid">
              <Field label="Scheduled Closure Rules">
                <Select
                  name="scheduleClosureRules"
                  value={closeCamp}
                  disabled={restrict}
                  style={fullWidthSelect}
                  onChange={(value) => setCloseCamp(value)}
                >
                  {SchedulesCloser.map((x) => (
                    <Select.Option key={x.value} value={x.value}>
                      {x.title}
                    </Select.Option>
                  ))}
                </Select>
              </Field>

              <div className="ce-full">
                <label
                  className={`ce-pill ${data.isCheckedSkip ? "is-on" : ""} ${
                    restrict ? "is-disabled" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={data.isCheckedSkip}
                    name="isCheckedSkip"
                    disabled={restrict}
                    onChange={() =>
                      handleDataChange("isCheckedSkip", !data.isCheckedSkip)
                    }
                  />
                  Skip if one or more planned services are scheduled but not completed
                </label>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Sticky action bar ── */}
      <div className="ce-actions">
        <Button
          className="ce-btn-ghost"
          onClick={handleSave}
          disabled={isLoadingSave || isLoadingSaveAndView}
        >
          {isLoadingSave ? (
            <>
              Saving
              <RunningLoader fontSize="1rem" width="1.75rem" />
            </>
          ) : (
            "Save"
          )}
        </Button>
        <Button
          className="ce-btn-primary"
          onClick={saveView}
          disabled={isLoadingSaveAndView || isLoadingSave}
        >
          {isLoadingSaveAndView ? (
            <>
              Saving
              <RunningLoader fontSize="1rem" width="1.75rem" />
            </>
          ) : (
            "Save & View Patients"
          )}
        </Button>
      </div>

      {/* ── Help modal ── */}
      <Modal show={showHelp} onHide={() => setShowHelp(false)} size="lg" scrollable>
        <Modal.Header closeButton>
          <Modal.Title>Help</Modal.Title>
        </Modal.Header>
        <Modal.Body>{campaignFeatureHelpText}</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowHelp(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      <PatientPlans
        isCampPatientOpen={isCampPatientOpen}
        setIsCampPatientOpen={setIsCampPatientOpen}
        data={{ camp: data.campName, id: location?.state }}
      />
    </div>
  );
};

export default CampaignEdit;