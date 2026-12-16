import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Spin } from "antd";
import moment from "moment-timezone";
import { Container } from "react-bootstrap";

import { Context } from "../../../components/common/AppCentralisedDataStore";

import PatientFormsCriticalDashboard from "./PatientFormsDashboard";
import NoNextAppointmentTab from "./NoNextAppointmentTab";
import CampaignResultsTab from "./CampaignResultsTab";
import BusinessInsightsTab from "./BusinessInsightsTab";
import ClinicComparisonTab from "./ClinicComparisonTab";

import FilterDashboard from "../dashboardHome/FilterDashboard";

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

  const [active, setActive] = useState("forms");
  const [ready, setReady] = useState(false);
  const [smartLoading, setSmartLoading] = useState(false);
  const [tabLoading, setTabLoading] = useState(false);
  const [, setSelectedValue] = useState("Custom");

  const [badgeCache, setBadgeCache] = useState({ key: "", vals: {} });

  const [loadedKey, setLoadedKey] = useState("");

  // badges reported by the tabs themselves
  const [formsBadge, setFormsBadge] = useState(null);
  const [confBadge, setConfBadge] = useState(null);
  const [noShowBadge, setNoShowBadge] = useState(null);
  const [analysisBadge, setAnalysisBadge] = useState(null);

  const rangeKey = `${startDate}|${endDate}|${JSON.stringify(inputFields)}`;

  const previous = useRef(null);
  const smartReq = useRef(0);

  // These badges belong to one clinic.
  useEffect(() => {
    setFormsBadge(null);
    setConfBadge(null);
    setNoShowBadge(null);
    setAnalysisBadge(null);
  }, [inputFields]);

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

  const TABS = [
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
  ];

  const tab = TABS.find((item) => item.key === active) || TABS[0];

  // Custom RangePicker selection.
  const handleFilterChange = () => {
    setSelectedValue("Custom");
  };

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

  // Smart Recommendations: load on clinic change and again on every tab
  // change, so the list and its badge are fresh (the API caches 15 minutes).
  useEffect(() => {
    if (!inputFields) return;

    const id = ++smartReq.current;

    setSmartLoading(true);

    Promise.resolve(
      dispatch(SmartRecommendationsData({ clinicId: inputFields })),
    )
      .catch((e) => console.error("SmartRecommendations:", e))
      .finally(() => {
        if (id === smartReq.current) setSmartLoading(false);
      });
  }, [inputFields, active, dispatch]);

  useEffect(() => {
    if (!ready || !startDate || !endDate) return;

    const fetchActiveTab = async () => {
      setTabLoading(true);

      try {
        switch (active) {
          case "forms":
            await dispatch(
              fetchFormsSummary({ inputFields, startDate, endDate }),
            );
            break;

          case "nonext":
            await dispatch(
              PatientsNoNtAppData({ inputFields, startDate, endDate }),
            );
            break;

          case "campaign":
            await dispatch(
              CampaignResultData({ startDate, endDate, inputFields }),
            );
            break;

          case "insights":
            await dispatch(
              BusinessInsightsData({
                clinicId: inputFields,
                startDate,
                endDate,
              }),
            );
            break;

          case "clinics":
            await dispatch(ClinicComparisionData({ startDate, endDate }));
            break;

          case "confirm":
            await dispatch(
              AppointmentConfirmationData({
                clinicId: inputFields,
                startDate,
                endDate,
              }),
            );
            break;

          case "noshow":
            await dispatch(
              NoShowRiskData({ clinicId: inputFields, startDate, endDate }),
            );
            break;

          case "analysis":
            await dispatch(
              AppointmentAnalysisData({
                clinicId: inputFields,
                startDate,
                endDate,
              }),
            );
            break;

          default:
            break;
        }
      } catch (error) {
        console.error(`Error loading ${active}:`, error);
      } finally {
        setTabLoading(false);
        setLoadedKey(`${active}|${rangeKey}`);
      }
    };

    fetchActiveTab();
  }, [active, startDate, endDate, inputFields, ready, dispatch]);

  useEffect(() => {
    if (!ready || tabLoading) return;
    if (loadedKey !== `${active}|${rangeKey}`) return;

    const value = counts[active];

    if (value == null) return;

    setBadgeCache((prev) => {
      if (prev.key === rangeKey) {
        return prev.vals[active] === value
          ? prev
          : { key: rangeKey, vals: { ...prev.vals, [active]: value } };
      }

      return { key: rangeKey, vals: { [active]: value } };
    });
  }, [active, counts, loadedKey, rangeKey, ready, tabLoading]);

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

  // Date range length.
  const days =
    startDate && endDate
      ? moment
          .tz(endDate, TIMEZONE)
          .diff(moment.tz(startDate, TIMEZONE), "days") + 1
      : 0;

  const tooLong = Boolean(tab.maxDays && days > tab.maxDays);

  // Wait until the month range is in the context.
  if (!ready) return null;

  return (
    <div>
      <Container className="dashboard_section mt-md-4 mt-0">
        {/* Filters */}
        <div className="d-flex flex-wrap align-items-start mb-3">
          <div className="m-2 d-flex flex-wrap flex-md-nowrap align-items-start flex-mobile-column">
            <FilterDashboard
              onFilterChange={handleFilterChange}
              disableAutoFetch={true}
            />
          </div>
        </div>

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
