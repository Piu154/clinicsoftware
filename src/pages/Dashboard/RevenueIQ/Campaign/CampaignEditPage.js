import React, { useEffect, useMemo, useState } from "react";
import {
  Button,
  Card,
  Col,
  Container,
  Form,
  Modal,
  Row,
} from "react-bootstrap";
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
import { useContext } from "react";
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
  // NOTE: value changed from `null` -> "" so it matches data.optional's
  // default empty-string state and Ant's Select actually renders "Select"
  // instead of a blank box.
  { value: "", title: "Select" },
  { value: "And", title: "And" },
  { value: "Or", title: "Or" },
];

const AppmtType = [
  // Same fix as AndOr above, matching data.appmtStatus's default "".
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

// Small reusable circular "?" icon that opens the help modal on click.
const HelpIcon = ({ onClick, title = "Help" }) => (
  <span
    role="button"
    tabIndex={0}
    onClick={onClick}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick();
      }
    }}
    title={title}
    aria-label={title}
    style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: "18px",
      height: "18px",
      borderRadius: "50%",
      border: "1px solid #6c757d",
      color: "#6c757d",
      fontSize: "12px",
      lineHeight: 1,
      fontWeight: 700,
      cursor: "pointer",
      marginLeft: "6px",
      marginRight: "8px",
      userSelect: "none",
      flexShrink: 0,
    }}
  >
    ?
  </span>
);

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
  // Controls visibility of the "Campaign Feature Details" help modal.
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
    isToday: false,
  });

  // Treatment-specific: Schedule Closure Tag is only relevant/enabled
  // when Scheduled Closure Rules === "Treatment specific appointment scheduled" (closeCamp === 2).
  // It should also be disabled whenever Appointment Status has locked the rest of the form (restrict).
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
      .map((tag) => ({
        label: tag.tagName,
        value: tag.tagName,
        id: tag.id,
      }));
  }, [addTagData, inputFields]);

  // Fetch tags when clinic changes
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
        fetchFollowUpServices({
          inputFields: inputFields,
          id: location?.state,
        }),
      );
      dispatch(fetchFollowUpCampData(location?.state));
    } else {
      SettingsView();
    }
  }, [inputFields, location?.state]);

  // Single source of truth for hydrating the form from the saved campaign.
  // Everything the API returns for this campaign gets pushed into `data`
  // here — previously only scheduleClosureTag/isToday/isNeverEnding were
  // populated, which is why Name, Tag, Appointment Status, Choose Any,
  // Skip, and Future Appointment never auto-filled on edit.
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

      // If the saved campaign already has an Appointment Status, the rest
      // of the audience filters were locked when it was saved — restore
      // that same locked state on load instead of defaulting to unlocked.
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
      // Only lock the rest of the form when an actual status is selected.
      // Re-selecting/clearing back to empty (falsy) re-enables everything.
      setRestrict(!!value);
    } else {
      setData((prev) => ({ ...prev, [name]: value }));
      return;
    }
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const buildFinalValues = () => ({
    id: campData?.id,
    name: data.campName,

    StartDate: selectedStartDate,

    // Never Ending means EndDate must be null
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

          // Future Appointment
          IsNextApt: !!data.futureAppmt,
        }),
  });

  const handleSave = async () => {
    if (!data.tagUsedGHL?.trim()) {
      toast.error("Tag to be Used in GHL is required", {
        position: "top-right",
      });
      return;
    }
    if (closeCamp === 2 && !data.scheduleClosureTag?.trim()) {
      setScheduleClosureTagError(true);

      return;
    }
    setScheduleClosureTagError(false);
    try {
      // Treatment Planned is only required when Appointment Status is blank
      // (per the help text: an Appointment Status selection skips the rest
      // of the audience filters entirely). Both `planned` and `data.appmtStatus`
      // are now fully controlled state, so this reads exactly what's on screen.
      if (!restrict && planned.length === 0 && !data.appmtStatus?.trim()) {
        setTreatmentPlannedError(true);
        return;
      }
      setTreatmentPlannedError(false);
      setIsLoadingSave(true);

      const res = await dispatch(
        fetchAddEditCampaign(buildFinalValues()),
      ).unwrap();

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

      const res = await dispatch(
        fetchAddEditCampaign(buildFinalValues()),
      ).unwrap();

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
        fetchUpdateCampStatus({
          id: campData?.id,
          status: value === "Active",
        }),
      ).unwrap();

      toast.success("Campaign Status Changed Successfully", {
        position: "top-right",
      });
    } catch (error) {
      toast.error("Something went wrong", {
        position: "top-right",
      });
    }
  };

  // When Scheduled Closure Rules switches away from "Treatment specific
  // appointment scheduled" (closeCamp === 2), Schedule Closure Tag becomes
  // disabled — clear any leftover validation error so it doesn't stick around.
  useEffect(() => {
    if (closeCamp !== 2 && scheduleClosureTagError) {
      setScheduleClosureTagError(false);
    }
  }, [closeCamp]);

  return (
    <>
      <div className="d-flex justify-content-end mt-4 mb-2">
        <Button onClick={SettingsView}>Go Back</Button>
      </div>

      <Container>
        {/* ── Top header row: Name / Date / Today / Status ── */}
        <Row className="patient_basic_details mb-3">
          <Col
            xs={12}
            md={6}
            lg={4}
            className="d-flex align-items-center mb-3"
            style={{ height: "minContent" }}
          >
            <h6 className="mb-0">Name</h6>&nbsp;&nbsp;
            {!isLoadingFollowUpCampData && (
              <div className="campName_input_wrapper">
                <Form.Control
                  name="campName"
                  type="text"
                  placeholder="Campaign Name"
                  className="fit"
                  value={data.campName}
                  onChange={(e) => handleDataChange("campName", e.target.value)}
                />
              </div>
            )}
          </Col>

          <Col xs={12} md={6} lg={4} className="d-flex align-items-center mb-3">
            <h6 className="mb-0">Campaign Date</h6>&nbsp;&nbsp;
            {!isLoadingFollowUpCampData && (
              <div className="campName_Date_wrapper">
                <DatePicker.RangePicker
                  format="MM-DD-YYYY"
                  value={[
                    selectedStartDate
                      ? moment(selectedStartDate, "MM-DD-YYYY")
                      : null,
                    // Always reflect the saved end date, even when the field
                    // is disabled by "Run for Today only" / "Never Ending" —
                    // previously this blanked out to null whenever
                    // isNeverEnding was checked, which hid the actual saved
                    // date instead of just disabling it.
                    selectedEndDate
                      ? moment(selectedEndDate, "MM-DD-YYYY")
                      : null,
                  ]}
                  onChange={handleDateChange}
                  allowClear={!data.isToday}
                  // antd's RangePicker accepts either a single boolean
                  // (applies to both fields) or a [startDisabled, endDisabled]
                  // tuple. "Run for Today only" locks the whole picker.
                  // "Never Ending" only needs to lock the End Date, so it's
                  // now visibly disabled instead of just being blocked by
                  // disabledDate below.
                  disabled={[
                    !!data.isToday,
                    !!data.isToday || !!data.isNeverEnding,
                  ]}
                  disabledDate={(current, info) => {
                    // Never Ending: don't allow selecting End Date
                    if (data.isNeverEnding && info?.type === "end") {
                      return true;
                    }

                    return false;
                  }}
                />
              </div>
            )}
          </Col>

          {/* ── Run for Today only / Never Ending / Status — single line ── */}
        </Row>
        <Row className="patient_basic_details mb-3">
          <Col
            xs={12}
            lg={4}
            className="d-flex align-items-center justify-content-between flex-nowrap header_toggles_row "
            style={{
              gap: "428px",
            }}
          >
            <label
              className="d-flex align-items-center mb-0"
              style={{
                cursor: data.isNeverEnding ? "not-allowed" : "pointer",
                gap: "0.4rem",
                whiteSpace: "nowrap",
              }}
            >
              <input
                type="checkbox"
                checked={!!data.isToday}
                name="isToday"
                disabled={!!data.isNeverEnding}
                onChange={() => {
                  // Only toggle the flag + disable the picker. The saved
                  // start/end date stay exactly as loaded from campData so
                  // the picker shows "disabled with the selected date"
                  // instead of clearing to blank.
                  setData((prev) => ({
                    ...prev,
                    isToday: !prev.isToday,
                    isNeverEnding: false,
                  }));
                }}
              />

              <h6 className="mb-0">Run for Today only</h6>
            </label>

            <label
              className="d-flex align-items-center mb-0"
              style={{
                cursor: data.isToday ? "not-allowed" : "pointer",
                gap: "0.4rem",
                whiteSpace: "nowrap",
              }}
            >
              <input
                type="checkbox"
                checked={!!data.isNeverEnding}
                name="isNeverEnding"
                disabled={!!data.isToday}
                onChange={() => {
                  // Same as above — don't clear the saved end date, just
                  // toggle the flag. The RangePicker's `disabled` tuple
                  // (above) now actually disables the End Date field when
                  // this is checked, in addition to disabledDate blocking
                  // its selection.
                  setData((prev) => ({
                    ...prev,
                    isNeverEnding: !prev.isNeverEnding,
                    isToday: false,
                  }));
                }}
              />

              <h6 className="mb-0">Never Ending</h6>
            </label>

            <div
              className="d-flex align-items-center status_mobile_wrap"
              style={{ whiteSpace: "nowrap" }}
            >
              <h6 className="mb-0">Status</h6>&nbsp;&nbsp;
              {/* Help icon: opens the Campaign Feature Details modal */}
              {!isLoadingFollowUpCampData && (
                <select
                  name="campStatus"
                  className={`${
                    data.CampStatus === "Active"
                      ? "status_complete"
                      : "status_broken"
                  } selectTime`}
                  value={data.CampStatus}
                  onChange={(e) => handleStatusChange(e.target.value)}
                >
                  {CampStatusList.map((x, id) => (
                    <option
                      key={id}
                      value={x.value}
                      style={{ color: "#212529" }}
                    >
                      {x.title}
                    </option>
                  ))}
                </select>
              )}
              <HelpIcon onClick={() => setShowHelp(true)} />
            </div>
          </Col>
        </Row>
        {/* ── Audience section ── */}
        <div className="bg-primary rounded-top p-2">
          <h5 className="text-white bg-primary mb-0 ml-2">Audience</h5>
        </div>
        <Card className="rounded-0 p-3">
          <div>
            <Row>
              <Col lg={9} md={9} sm={9} className="mb-2">
                <h6>Patient is Active</h6>
                {isLoadingFollowUpServices ? (
                  <RunningLoader fontSize="1.25rem" width="1.75rem" />
                ) : (
                  <>
                    {planned.length === 0 ? (
                      <h6>Any planned Services by any provider</h6>
                    ) : (
                      <h6>
                        {planned.length > 1
                          ? "Planned Services"
                          : "Planned Service"}
                        &nbsp;[
                        {planned.length > 1
                          ? planned.slice(0, -1).join(", ") +
                            " & " +
                            planned[planned.length - 1]
                          : planned[0]}
                        ] planned by any provider
                      </h6>
                    )}
                    {completed.length === 0 ? (
                      <h6>Any Completed Services by any provider</h6>
                    ) : (
                      <h6>
                        {completed.length > 1
                          ? "Completed Services"
                          : "Completed Service"}
                        &nbsp;[
                        {completed.length > 1
                          ? completed.slice(0, -1).join(", ") +
                            " & " +
                            completed[completed.length - 1]
                          : completed[0]}
                        ] planned by any provider
                      </h6>
                    )}
                  </>
                )}
              </Col>
            </Row>

            {isLoadingFollowUpServices ? (
              <div
                className="mt-0"
                style={{ height: "30vh !important", width: "100%" }}
              >
                <Skeleton
                  count={13}
                  height={30}
                  baseColor="#f7f7f7"
                  highlightColor="#D4D4D8"
                  width="100%"
                />
              </div>
            ) : (
              <Row className="mb-3">
                {/* ── Tag to be Used in GHL ── */}
                <Col
                  lg={2}
                  md={2}
                  sm={2}
                  className="d-flex align-items-center mb-3"
                >
                  <Form.Label className="mb-0">
                    <h6>Tag to be Used in GHL</h6>
                  </Form.Label>
                </Col>
                <Col lg={6} md={6} sm={6} className="mb-3">
                  <Select
                    mode="tags"
                    allowClear
                    style={{ width: "100%" }}
                    placeholder="Select or Type Tag to be Used in GHL"
                    value={data.tagUsedGHL ? [data.tagUsedGHL] : []}
                    options={tagOptions}
                    onChange={(values) => {
                      const value = values?.[0] || "";
                      const selectedTag = tagOptions.find(
                        (tag) => tag.value === value,
                      );

                      setData((prev) => ({
                        ...prev,
                        tagUsedGHL: value,
                        tagId: selectedTag?.id || 0,
                      }));
                    }}
                    maxTagCount={1}
                  />
                </Col>
                <Col lg={4} md={4} sm={4}></Col>

                {/* ── Appointment Status ── */}
                <Col
                  lg={2}
                  md={2}
                  sm={2}
                  className="d-flex align-items-center mb-3"
                >
                  <Form.Label className="d-flex align-items-center">
                    <h6 className="mb-0">Appointment Status</h6>
                  </Form.Label>
                </Col>
                <Col lg={10} md={10} sm={10} className="mb-3">
                  <Select
                    className="selectTime"
                    name="appmtStatus"
                    allowClear
                    style={{
                      fontSize: "medium",
                      fontWeight: "600",
                      width: "200px",
                    }}
                    value={data.appmtStatus}
                    onChange={(e) => handleDataChange("appmtStatus", e || "")}
                  >
                    {AppmtType.map((x, id) => (
                      <Select.Option value={x.value} key={id}>
                        {x.title}
                      </Select.Option>
                    ))}
                  </Select>
                </Col>

                {/* ── Treatment Planned ── */}
                <Col
                  lg={2}
                  md={2}
                  sm={2}
                  className="d-flex align-items-center mb-3"
                >
                  <Form.Label className="mb-0">
                    <h6>Treatment Planned</h6>
                  </Form.Label>
                </Col>
                <Col lg={6} md={6} sm={6} className="mb-3">
                  <Select
                    mode="multiple"
                    style={{ width: "99%" }}
                    placeholder="Any Services"
                    disabled={restrict}
                    value={planned}
                    onChange={(selectedOptions) => setPlanned(selectedOptions)}
                    validatestatus={treatmentPlannedError ? "error" : ""}
                    help={
                      treatmentPlannedError &&
                      "Please select at least one service"
                    }
                  >
                    {FollowUpServices?.map((option) => (
                      <Select.Option key={option.id} value={option.procCode}>
                        {option.procCode}
                      </Select.Option>
                    ))}
                  </Select>
                  {treatmentPlannedError && (
                    <div className="text-danger">
                      Please select at least one service
                    </div>
                  )}
                </Col>
                <Col lg={4} md={4} sm={4} className="mb-3">
                  <Select
                    mode="multiple"
                    style={{ width: "99%" }}
                    placeholder="Any Providers"
                    disabled={true}
                  >
                    {providers.map((provider) => (
                      <Select.Option key={provider.id} value={provider.id}>
                        {provider.firstName + " " + provider.lastName}
                      </Select.Option>
                    ))}
                  </Select>
                </Col>

                {/* ── Schedule Closure Tag ── */}
                <Col
                  lg={2}
                  md={2}
                  sm={2}
                  className="d-flex align-items-center mb-3"
                >
                  <Form.Label className="mb-0">
                    <h6>
                      Schedule Closure Tag
                      {closeCamp === 2 && (
                        <span className="text-danger"> *</span>
                      )}
                    </h6>
                  </Form.Label>
                </Col>
                <Col lg={6} md={6} sm={6} className="mb-3">
                  <Select
                    mode="tags"
                    allowClear
                    style={{ width: "100%" }}
                    placeholder="Select or Type Schedule Closure Tag"
                    disabled={isScheduleClosureTagDisabled}
                    value={
                      data.scheduleClosureTag ? [data.scheduleClosureTag] : []
                    }
                    options={tagOptions}
                    status={scheduleClosureTagError ? "error" : ""}
                    onChange={(values) => {
                      const value = values?.[0] || "";
                      const selectedTag = tagOptions.find(
                        (tag) => tag.value === value,
                      );

                      setData((prev) => ({
                        ...prev,
                        scheduleClosureTag: value,
                        scheduleClosureTagId: selectedTag?.id || 0,
                      }));

                      if (value?.trim()) {
                        setScheduleClosureTagError(false);
                      }
                    }}
                    maxTagCount={1}
                  />
                  {scheduleClosureTagError && (
                    <div className="text-danger">
                      Schedule Closure Tag is required for Treatment specific
                      appointment scheduled
                    </div>
                  )}
                </Col>
                <Col lg={4} md={4} sm={4}></Col>
                {/* ── Choose Any ── */}
                <Col
                  lg={2}
                  md={2}
                  sm={2}
                  className="d-flex align-items-center mb-3"
                >
                  <Form.Label className="mb-0">
                    <h6>Choose Any</h6>
                  </Form.Label>
                </Col>
                <Col lg={10} md={10} sm={10} className="mb-3">
                  <Select
                    className="selectTime"
                    name="optional"
                    disabled={restrict}
                    style={{
                      fontSize: "medium",
                      fontWeight: "600",
                      width: "200px",
                    }}
                    value={data.optional}
                    onChange={(e) => handleDataChange("optional", e || "")}
                  >
                    {AndOr.map((x, id) => (
                      <Select.Option value={x.value} key={id}>
                        {x.title}
                      </Select.Option>
                    ))}
                  </Select>
                </Col>

                {/* ── Treatment Completed ── */}
                <Col
                  lg={2}
                  md={2}
                  sm={2}
                  className="d-flex align-items-center mb-3"
                >
                  <Form.Label className="mb-0">
                    <h6>Treatment Completed</h6>
                  </Form.Label>
                </Col>
                <Col lg={10} md={10} sm={10} className="mb-3">
                  <Select
                    mode="multiple"
                    style={{ width: "58.5%" }}
                    placeholder="Any Services"
                    disabled={restrict}
                    value={completed}
                    onChange={(selectedOptions) =>
                      setCompleted(selectedOptions)
                    }
                  >
                    {FollowUpServices?.map((option) => (
                      <Select.Option key={option.id} value={option.procCode}>
                        {option.procCode}
                      </Select.Option>
                    ))}
                  </Select>
                </Col>

                {/* ── Future Appointment ── */}
                <Col
                  lg={2}
                  md={2}
                  sm={2}
                  className="d-flex align-items-center mb-3"
                >
                  <Form.Label className="mb-0">
                    <h6>Future Appointment</h6>
                  </Form.Label>
                </Col>
                <Col lg={10} md={10} sm={10} className="mb-3">
                  <Switch
                    size="small"
                    name="futureAppmt"
                    disabled={restrict}
                    checked={data.futureAppmt}
                    onChange={(e) => handleDataChange("futureAppmt", e)}
                  />
                </Col>

                {/* ── Patient Status ── */}
                <Col lg={2} md={2} sm={2} className="d-flex align-items-center">
                  <Form.Label className="mb-0">
                    <h6>Patient Status</h6>
                  </Form.Label>
                </Col>
                <Col lg={10} md={10} sm={10}>
                  <span className="status_complete">Active</span>
                </Col>
              </Row>
            )}
          </div>
        </Card>

        {/* ── Owner, Closure and Expiration section ── */}
        <div className="bg-primary rounded-top p-2 mt-4">
          <h5 className="text-white bg-primary mb-0 ml-2">
            Owner, Closure and Expiration
          </h5>
        </div>
        <Card className="rounded-0 p-3">
          {isLoadingFollowUpServices ? (
            <div
              className="mt-0"
              style={{ height: "30vh !important", width: "100%" }}
            >
              <Skeleton
                count={5}
                style={{ height: "2rem" }}
                baseColor="#f7f7f7"
                highlightColor="#D4D4D8"
                width="100%"
              />
            </div>
          ) : (
            <Row>
              <Col
                lg={2}
                md={4}
                sm={6}
                className="d-flex align-items-center mb-2"
              >
                <Form.Label className="d-flex align-items-center mb-3">
                  <h6 className="mb-0">Scheduled Closure Rules</h6>
                </Form.Label>
              </Col>
              <Col lg={10} md={8} sm={6} className="mb-3">
                <Select
                  name="scheduleClosureRules"
                  value={closeCamp}
                  disabled={restrict}
                  style={{ width: "50%" }}
                  onChange={(value) => setCloseCamp(value)}
                >
                  {SchedulesCloser.map((x) => (
                    <Select.Option key={x.value} value={x.value}>
                      {x.title}
                    </Select.Option>
                  ))}
                </Select>
              </Col>

              <Col lg={2} md={2} sm={2} className="mb-3"></Col>
              <Col lg={10} md={10} sm={10}>
                <label
                  style={{
                    cursor: restrict ? "not-allowed" : "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                  }}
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
                  &nbsp;&nbsp;
                  <span style={{ fontWeight: "600" }}>
                    Skip if one or more planned services are scheduled but not
                    completed
                  </span>
                </label>
              </Col>
            </Row>
          )}
        </Card>

        {/* ── Save buttons ── */}
        <Row className="my-3">
          <Col
            lg={12}
            md={12}
            sm={12}
            className="d-flex justify-content-center"
          >
            <Button
              className="btn btn-primary"
              style={{ height: "max-content" }}
              onClick={handleSave}
              disabled={isLoadingSave}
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
              className="btn btn-primary"
              style={{ height: "max-content", marginLeft: "1rem" }}
              onClick={saveView}
              disabled={isLoadingSaveAndView}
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
          </Col>
        </Row>
      </Container>

      {/* ── Help modal: shows the Campaign Feature Details content ── */}
      <Modal
        show={showHelp}
        onHide={() => setShowHelp(false)}
        size="lg"
        scrollable
      >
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
    </>
  );
};

export default CampaignEdit;
