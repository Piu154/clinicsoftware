import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Spin } from "antd";
import { CalendarOutlined } from "@ant-design/icons";
import moment from "moment-timezone";
import { Container } from "react-bootstrap";

import { Context } from "../../../components/common/AppCentralisedDataStore";

import PatientFormsCriticalDashboard from "./PatientFormsDashboard";
import NoNextAppointmentTab from "./NoNextAppointmentTab";
import CampaignResultsTab from "./CampaignResultsTab";
import BusinessInsightsTab from "./BusinessInsightsTab";
import ClinicComparisonTab from "./ClinicComparisonTab";

import {
  fetchFormsSummary,
  PatientsNoNtAppData,
  CampaignResultData,
  BusinessInsightsData,
  ClinicComparisionData,
  AppointmentAnalysisData,
  NoShowRiskData,
  AppointmentConfirmationData,
  SmartRecommendationsData,
} from "./PatientFormsSlice";
import AppointmentConfirmationTab from "./AppointmentConfirmationTab ";
import NoShowRiskTab from "./NoShowRiskTab";
import AppointmentAnalysisTab from "./AppointmentAnalysisTab";
import SmartRecommendationsTab, {
  getSmartData,
} from "./SmartRecommendationsTab";

const TIMEZONE = "America/Menominee";
const DATE_FMT = "YYYY-MM-DD";

const PRESETS = [
  ["last", "Last month"],
  ["this", "This month"],
  ["3", "Last 3 months"],
  ["6", "Last 6 months"],
  ["12", "Last 12 months"],

];

const presetRange = (key) => {
  const now = moment.tz(TIMEZONE);
  const lastEnd = now.clone().subtract(1, "month").endOf("month");

  switch (key) {
    case "this":
      return [now.clone().startOf("month"), now.clone().endOf("month")];
    case "3":
    case "6":
    case "12":
      return [
        lastEnd
          .clone()
          .subtract(Number(key) - 1, "month")
          .startOf("month"),
        lastEnd,
      ];
    default:
      return [lastEnd.clone().startOf("month"), lastEnd];
  }
};

// longest range each report accepts when called from the page filter
const BATCH_MAX_DAYS = {
  campaign: 366,
  insights: 366,
  clinics: 366,
  confirm: 31,
  noshow: 31,
  analysis: 366,
};

const first = (value) => (Array.isArray(value) ? value[0] : value);

const unwrap = (raw) =>
  raw?.data && typeof raw.data === "object" ? raw.data : raw;

const PatientFollowUp = () => {
  const dispatch = useDispatch();

  const {
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    setDefaultDate,
    defaultDate,
    inputFields,
  } = useContext(Context);

  const {
    PatientsNoNtApp,
    CampaignResult,
    BusinessInsights,
    ClinicComparision,
    SmartRecommendations,
  } = useSelector((state) => state.patientFormsSlices);

  const [active, setActive] = useState("recommendations");
  const [ready, setReady] = useState(false);
  const [smartLoading, setSmartLoading] = useState(false);

  // per-tab loading flags
  const [pending, setPending] = useState({});

  // period filter (same as Appointment Analysis)
  const [preset, setPreset] = useState("this");
  const [custom, setCustom] = useState({ start: "", end: "" });

  const [badgeCache, setBadgeCache] = useState({ key: "", vals: {} });

  // range key for which all batch tabs finished loading
  const [doneKey, setDoneKey] = useState("");

  // badges reported by the tabs themselves
  const [formsBadge, setFormsBadge] = useState(null);
  const [confBadge, setConfBadge] = useState(null);
  const [noShowBadge, setNoShowBadge] = useState(null);
  const [analysisBadge, setAnalysisBadge] = useState(null);

  const rangeKey = `${startDate}|${endDate}|${JSON.stringify(inputFields)}`;

  const previous = useRef(null);
  const smartReq = useRef(0);
  const reqs = useRef({});
  const batchReq = useRef(0);

  // These badges belong to one clinic.
  useEffect(() => {
    setFormsBadge(null);
    setConfBadge(null);
    setNoShowBadge(null);
    setAnalysisBadge(null);
  }, [inputFields]);

  // Push a range into the shared context.
  const applyRange = (start, end) => {
    const s = moment.tz(start, DATE_FMT, TIMEZONE);
    const e = moment.tz(end, DATE_FMT, TIMEZONE);

    setDefaultDate([s, e]);
    setStartDate(s.format(DATE_FMT));
    setEndDate(e.format(DATE_FMT));
  };

  // Set default date range to current month.
  useEffect(() => {
    previous.current = { startDate, endDate, defaultDate };

    const start = moment.tz(TIMEZONE).startOf("month");
    const end = moment.tz(TIMEZONE).endOf("month");

    setDefaultDate([start, end]);
    setStartDate(start.format(DATE_FMT));
    setEndDate(end.format(DATE_FMT));
    setReady(true);

    return () => {
      const prev = previous.current;

      if (!prev) return;

      setDefaultDate(prev.defaultDate || []);
      setStartDate(prev.startDate);
      setEndDate(prev.endDate);
    };
  }, []);

  const customErr = useMemo(() => {
    if (preset !== "custom") return null;

    if (!custom.start || !custom.end) return "Pick a start and an end date.";

    const a = moment(custom.start, DATE_FMT);
    const b = moment(custom.end, DATE_FMT);

    if (a.isAfter(b)) return "The start date must not be after the end date.";

    return null;
  }, [preset, custom]);

  const handlePreset = (value) => {
    setPreset(value);

    if (value === "custom") {
      // seed the custom inputs with the range currently applied
      setCustom({ start: startDate || "", end: endDate || "" });
      return;
    }

    const [a, b] = presetRange(value);

    applyRange(a.format(DATE_FMT), b.format(DATE_FMT));
  };

  const handleCustom = (field, value) => {
    const next = { ...custom, [field]: value };

    setCustom(next);

    if (
      next.start &&
      next.end &&
      !moment(next.start, DATE_FMT).isAfter(moment(next.end, DATE_FMT))
    ) {
      applyRange(next.start, next.end);
    }
  };

  const TABS = [
    {
      key: "recommendations",
      label: "Smart Recommendations",
      badge: "red",
      dateMeaning: "today (the API picks the dates for each rule)",
      tip: "A short, ranked to-do list for the clinic, built from the other reports. The badge shows how many High items need action today.",
      render: () => (
        <SmartRecommendationsTab
          data={SmartRecommendations}
          loading={smartLoading}
          onOpenReport={setActive}
        />
      ),
    },
    {
      key: "forms",
      label: "Patient Forms",
      badge: "amber",
      dateMeaning: "appointment date",
      tip: "Shows appointments in the selected dates and whether each patient has been sent and returned their forms.",
      render: () => <PatientFormsCriticalDashboard onBadge={setFormsBadge} />,
    },
    {
      key: "nonext",
      label: "No Next Appointment",
      badge: "red",
      dateMeaning: "last treatment visit date",
      tip: "Patients treated in the selected dates who have nothing booked. Call or text them to rebook.",
      render: () => <NoNextAppointmentTab />,
    },
    {
      key: "campaign",
      label: "Campaign Results",
      badge: "amber",
      dateMeaning: "date the patient was added to a campaign",
      tip: "Did patients book and come in after they were added to a follow-up campaign? Bookings count for 30 days after being added, treatment for 90 days.",
      maxDays: 366,
      render: () => <CampaignResultsTab />,
    },
    {
      key: "insights",
      label: "Business Insights",
      badge: "red",
      dateMeaning: "production, collection and appointment dates",
      tip: "Production, collections, patients and appointments compared with an earlier period. The badge shows how many negative insights need attention.",
      maxDays: 366,
      render: () => <BusinessInsightsTab />,
    },
    {
      key: "clinics",
      label: "Clinic Comparison",
      badge: "red",
      dateMeaning: "production, collection and appointment dates",
      tip: "Compares every clinic with the other clinics for the same period. The badge shows how many clinics need attention.",
      maxDays: 366,
      render: () => <ClinicComparisonTab />,
    },
    {
      key: "confirm",
      label: "Appointment Confirmation",
      badge: "red",
      dateMeaning: "appointment date (own date range, up to 31 days)",
      tip: "Scheduled appointments and whether the patient has confirmed. The badge shows tomorrow's appointments that are not confirmed yet.",
      render: () => <AppointmentConfirmationTab onBadge={setConfBadge} />,
    },
    {
      key: "noshow",
      label: "No-Show Risk",
      badge: "red",
      dateMeaning: "appointment date (own date range, up to 31 days)",
      tip: "Appointments ranked by how likely they are to break, from this clinic's own last 60 days.",
      render: () => <NoShowRiskTab onBadge={setNoShowBadge} />,
    },
    {
      key: "analysis",
      label: "Appointment Analysis",
      badge: "red",
      dateMeaning: "appointment date (own period, up to 366 days)",
      tip: "What happened to the clinic's appointments (completed, failed, cancelled, open) compared with an earlier period, and who needs a call after a failed appointment. The badge shows failed appointments with no follow-up.",
      render: () => <AppointmentAnalysisTab onBadge={setAnalysisBadge} />,
    },
  ];

  const tab = TABS.find((item) => item.key === active) || TABS[0];

  // Date range length.
  const days =
    startDate && endDate
      ? moment
          .tz(endDate, TIMEZONE)
          .diff(moment.tz(startDate, TIMEZONE), "days") + 1
      : 0;

  const tooLong = Boolean(tab.maxDays && days > tab.maxDays);
  const tabLoading = Boolean(pending[active]);

  const counts = useMemo(() => {
    const forms = null;

    // No Next Appointment: not booked.
    const noNextData = first(PatientsNoNtApp);

    const nonext = noNextData?.summary
      ? (noNextData.summary.notBooked ??
        (noNextData.patients || []).filter(
          (patient) =>
            patient.followUpStatus === "NoNextAppointment" ||
            patient.followUpStatus === "BrokeNotRebooked",
        ).length)
      : null;

    // Campaign Results: waiting.
    const campaignData = first(CampaignResult);

    const campaign = campaignData?.summary
      ? (campaignData.summary.waiting ??
        (campaignData.patients || []).filter(
          (patient) => patient.result === "Waiting",
        ).length)
      : null;

    // Business Insights: negative insights.
    const insightsData = unwrap(first(BusinessInsights));

    const insights =
      insightsData && Array.isArray(insightsData.kpis)
        ? Array.isArray(insightsData.insights)
          ? insightsData.insights.filter(
              (item) => item.assessment === "Negative",
            ).length
          : insightsData.kpis.filter((item) => item.assessment === "Negative")
              .length
        : null;

    // Clinic Comparison: clinics with at least one negative insight.
    const clinicData = unwrap(first(ClinicComparision));

    const clinics =
      clinicData && Array.isArray(clinicData.clinics)
        ? new Set(
            (clinicData.insights || [])
              .filter((item) => item.assessment === "Negative")
              .map((item) => item.clinicId),
          ).size
        : null;

    return {
      forms,
      nonext,
      campaign,
      insights,
      clinics,
    };
  }, [PatientsNoNtApp, CampaignResult, BusinessInsights, ClinicComparision]);

  // Run one tab's request and track its loading flag (stale-safe).
  const run = async (key, fn) => {
    const id = (reqs.current[key] = (reqs.current[key] || 0) + 1);

    setPending((p) => ({ ...p, [key]: true }));

    try {
      await fn();
    } catch (error) {
      console.error(`Error loading ${key}:`, error);
    } finally {
      if (reqs.current[key] === id) {
        setPending((p) => ({ ...p, [key]: false }));
      }
    }
  };

  // Smart Recommendations: load on period / clinic change and again on every
  // tab change, so the list and its badge are fresh (the API caches 15 minutes).
  useEffect(() => {
    if (!ready || !inputFields) return;

    const id = ++smartReq.current;

    setSmartLoading(true);

    Promise.resolve(
      dispatch(SmartRecommendationsData({ clinicId: inputFields })),
    )
      .catch((e) => console.error("SmartRecommendations:", e))
      .finally(() => {
        if (id === smartReq.current) setSmartLoading(false);
      });
  }, [inputFields, startDate, endDate, active, ready, dispatch]);

  // Period / clinic change: call all 8 range-based reports at once
  // (Smart Recommendations is the 9th, fired by the effect above).
  useEffect(() => {
    if (!ready || !startDate || !endDate) return;

    const id = ++batchReq.current;
    const key = rangeKey;

    const jobs = {
      forms: () => fetchFormsSummary({ inputFields, startDate, endDate }),
      nonext: () => PatientsNoNtAppData({ inputFields, startDate, endDate }),
      campaign: () => CampaignResultData({ startDate, endDate, inputFields }),
      insights: () =>
        BusinessInsightsData({ clinicId: inputFields, startDate, endDate }),
      clinics: () => ClinicComparisionData({ startDate, endDate }),
      confirm: () =>
        AppointmentConfirmationData({
          clinicId: inputFields,
          startDate,
          endDate,
        }),
      noshow: () =>
        NoShowRiskData({ clinicId: inputFields, startDate, endDate }),
      analysis: () =>
        AppointmentAnalysisData({ clinicId: inputFields, startDate, endDate }),
    };

    Promise.allSettled(
      Object.keys(jobs)
        .filter((k) => !(BATCH_MAX_DAYS[k] && days > BATCH_MAX_DAYS[k]))
        .map((k) => run(k, () => dispatch(jobs[k]()))),
    ).then(() => {
      if (id === batchReq.current) setDoneKey(key);
    });
  }, [startDate, endDate, inputFields, ready, dispatch]);

  // All tabs loaded: refresh every badge together.
  useEffect(() => {
    if (!ready || doneKey !== rangeKey) return;

    const vals = {};

    Object.entries(counts).forEach(([k, v]) => {
      if (v == null) return;
      if (BATCH_MAX_DAYS[k] && days > BATCH_MAX_DAYS[k]) return;
      vals[k] = v;
    });

    setBadgeCache({ key: rangeKey, vals });
  }, [counts, doneKey, rangeKey, ready, days]);

  const badgeValue = (key) => {
    if (key === "forms") {
      return formsBadge ?? undefined;
    }

    if (key === "confirm") {
      return confBadge ?? undefined;
    }

    if (key === "noshow") {
      return noShowBadge ?? undefined;
    }

    if (key === "analysis") {
      return analysisBadge ?? undefined;
    }

    if (key === "recommendations") {
      const d = getSmartData(SmartRecommendations);

      return d?.summary?.high ?? undefined;
    }

    return badgeCache.key === rangeKey ? badgeCache.vals[key] : undefined;
  };

  const rangeText =
    startDate && endDate
      ? `${moment(startDate, DATE_FMT).format("MMM D, YYYY")} – ${moment(
          endDate,
          DATE_FMT,
        ).format("MMM D, YYYY")}`
      : "";

  // Wait until the month range is in the context.
  if (!ready) return null;

  return (
    <div>
      <style>{`
        .pfu-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:10px 14px;margin-bottom:14px;box-shadow:0 1px 2px rgba(15,23,42,.04)}
        .pfu-tb-label{display:flex;align-items:center;gap:6px;font-size:12px;font-weight:700;color:#475569;text-transform:uppercase;letter-spacing:.04em}
        .pfu-tb-label .anticon{color:#2563eb;font-size:14px}
        .pfu-chips{display:flex;flex-wrap:wrap;gap:6px}
        .pfu-chip{border:1px solid #d1d5db;background:#fff;color:#334155;border-radius:999px;padding:5px 14px;font-size:13px;font-weight:500;line-height:1.4;cursor:pointer;transition:all .15s ease}
        .pfu-chip:hover{border-color:#2563eb;color:#2563eb}
        .pfu-chip:focus-visible{outline:2px solid #2563eb;outline-offset:2px}
        .pfu-chip.on{background:#2563eb;border-color:#2563eb;color:#fff;font-weight:600}
        .pfu-dates{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}
        .pfu-f{display:flex;flex-direction:column;gap:2px;font-size:11px;color:#64748b;font-weight:600}
        .pfu-f input{border:1px solid #d1d5db;border-radius:8px;padding:4px 8px;font-size:13px;background:#fff;color:#0f172a;font-weight:400}
        .pfu-f input:focus{outline:2px solid #bfdbfe;border-color:#2563eb}
        .pfu-range{margin-left:auto;font-size:12px;font-weight:600;color:#1d4ed8;background:#eff6ff;border-radius:999px;padding:4px 12px;white-space:nowrap}
        @media (max-width:767px){.pfu-range{margin-left:0}}
      `}</style>

      <Container className="dashboard_section mt-md-4 mt-0">
        {/* Period filter */}
        <div className="pfu-toolbar">
          <span className="pfu-tb-label">
            <CalendarOutlined />
            Period
          </span>

          <div className="pfu-chips" role="group" aria-label="Period">
            {PRESETS.map(([k, l]) => (
              <button
                key={k}
                type="button"
                className={`pfu-chip ${preset === k ? "on" : ""}`}
                aria-pressed={preset === k}
                onClick={() => handlePreset(k)}
              >
                {l}
              </button>
            ))}
          </div>

          {preset === "custom" && (
            <div className="pfu-dates">
              <label className="pfu-f">
                From
                <input
                  type="date"
                  value={custom.start}
                  onClick={(e) => e.currentTarget.showPicker?.()}
                  onChange={(e) => handleCustom("start", e.target.value)}
                />
              </label>
              <label className="pfu-f">
                To
                <input
                  type="date"
                  value={custom.end}
                  onClick={(e) => e.currentTarget.showPicker?.()}
                  onChange={(e) => handleCustom("end", e.target.value)}
                />
              </label>
            </div>
          )}

          {rangeText && <span className="pfu-range">{rangeText}</span>}
        </div>

        {customErr && (
          <Alert type="warning" showIcon message={customErr} className="mb-3" />
        )}

        {/* Critical Action Dashboard */}
        <div className="pfu-card">
          <div className="pfu-head">
            <div>
              <div className="pfu-title">Critical Action Dashboard</div>

              <div className="pfu-sub">
                Forms, rebooking and campaigns in one place
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="pfu-tabs" role="tablist">
            {TABS.map((item) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={active === item.key}
                className={`pfu-tab ${active === item.key ? "active" : ""}`}
                onClick={() => setActive(item.key)}
              >
                {item.label}

                {badgeValue(item.key) != null && (
                  <span className={`pfu-badge ${item.badge}`}>
                    {badgeValue(item.key).toLocaleString()}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="pfu-body">
            {tooLong ? (
              <Alert
                type="warning"
                showIcon
                message={`${tab.label} supports at most ${tab.maxDays} days. Your range is ${days} days. Please shorten it.`}
              />
            ) : (
              <Spin
                spinning={tabLoading}
                size="large"
                tip={`Loading ${tab.label}...`}
              >
                <div
                  style={{
                    minHeight: tabLoading ? 250 : "auto",
                    width: "100%",
                  }}
                >
                  {tab.render()}
                </div>
              </Spin>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default PatientFollowUp;
