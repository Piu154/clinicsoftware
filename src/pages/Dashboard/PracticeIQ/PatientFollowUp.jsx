import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Alert } from "antd";
import moment from "moment-timezone";
import { Container } from "react-bootstrap";

import { Context } from "../../../components/common/AppCentralisedDataStore";
import PatientFormsCriticalDashboard from "./PatientFormsDashboard";
import NoNextAppointmentTab from "./NoNextAppointmentTab";
import CampaignResultsTab from "./CampaignResultsTab";
import BusinessInsightsTab from "./BusinessInsightsTab";
import ClinicComparisonTab from "./ClinicComparisonTab";
import FilterDashboard from "../dashboardHome/FilterDashboard";

const TIMEZONE = "America/Menominee";
const DATE_FMT = "YYYY-MM-DD";

const first = (value) => (Array.isArray(value) ? value[0] : value);

const unwrap = (raw) =>
  raw?.data && typeof raw.data === "object" ? raw.data : raw;

const PatientFollowUp = () => {
  const {
    startDate,
    endDate,
    setStartDate,
    setEndDate,
    setDefaultDate,
    defaultDate,
  } = useContext(Context);

  const {
    summary,
    PatientsNoNtApp,
    CampaignResult,
    BusinessInsights,
    ClinicComparision,
  } = useSelector((state) => state.patientFormsSlices);

  const [active, setActive] = useState("forms");
  const [ready, setReady] = useState(false);
  const [, setSelectedValue] = useState("Custom");
  const previous = useRef(null);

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
    // run once on mount / unmount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const TABS = [
    {
      key: "forms",
      label: "Patient Forms",
      badge: "amber",
      dateMeaning: "appointment date",
      tip: "Shows appointments in the selected dates and whether each patient has been sent and returned their forms.",
      render: () => <PatientFormsCriticalDashboard />,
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
  ];
  const tab = TABS.find((item) => item.key === active) || TABS[0];

  // Custom RangePicker selection.
  // FilterDashboard calls this only when dates are changed.
  const handleFilterChange = () => {
    setSelectedValue("Custom");
  };

  // Badge calculations.
  const counts = useMemo(() => {
    const forms = new Set(
      (summary?.patientDetails || [])
        .filter(
          (row) => row.formStatus === "NotSent" && row.appointmentId != null,
        )
        .map((row) => row.patientId),
    ).size;

    const noNextData = first(PatientsNoNtApp);

    const noNext =
      noNextData?.summary?.notBooked ??
      (noNextData?.patients || []).filter(
        (patient) =>
          patient.followUpStatus === "NoNextAppointment" ||
          patient.followUpStatus === "BrokeNotRebooked",
      ).length;

    const campaignData = first(CampaignResult);

    const campaign = new Set(
      (campaignData?.patients || [])
        .filter(
          (patient) =>
            patient.result === "NotBooked" || patient.result === "Waiting",
        )
        .map((patient) => patient.patientId ?? patient.opdPatNum),
    ).size;

    const insightsData = unwrap(first(BusinessInsights));
    const insights = (insightsData?.insights || []).filter(
      (item) => item.assessment === "Negative",
    ).length;

    // clinics with at least one negative insight
    const clinicData = unwrap(first(ClinicComparision));
    const clinics = new Set(
      (clinicData?.insights || [])
        .filter((item) => item.assessment === "Negative")
        .map((item) => item.clinicId),
    ).size;

    return {
      forms,
      nonext: noNext || 0,
      campaign,
      insights,
      clinics,
    };
  }, [
    summary,
    PatientsNoNtApp,
    CampaignResult,
    BusinessInsights,
    ClinicComparision,
  ]);

  // Date range length.
  const days =
    startDate && endDate
      ? moment
          .tz(endDate, TIMEZONE)
          .diff(moment.tz(startDate, TIMEZONE), "days") + 1
      : 0;

  const tooLong = Boolean(tab.maxDays && days > tab.maxDays);

  // wait until the month range is in the context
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

                <span className={`pfu-badge ${item.badge}`}>
                  {(counts[item.key] || 0).toLocaleString()}
                </span>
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
              tab.render()
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default PatientFollowUp;
