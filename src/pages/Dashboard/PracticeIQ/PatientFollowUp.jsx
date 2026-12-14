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
} from "./PatientFormsSlice";
import AppointmentConfirmationTab from "./AppointmentConfirmationTab ";
import NoShowRiskTab from "./NoShowRiskTab";

const TIMEZONE = "America/Menominee";
const DATE_FMT = "YYYY-MM-DD";

// These tabs have their own date range and load their own data.
const SELF_FETCH = ["confirm", "noshow"];

const first = (value) => (Array.isArray(value) ? value[0] : value);

const unwrap = (raw) =>
  raw?.data && typeof raw.data === "object" ? raw.data : raw;

// Total number of forms items in the "Today" column of the Patient Forms
// matrix. Handles { data, status } / bare / double-wrapped responses.
const formsTodayTotal = (res) => {
  const body =
    res?.data?.rows || res?.status
      ? res
      : res?.rows
        ? { data: res }
        : res?.data?.data?.rows
          ? res.data
          : res || {};

  const data = body.data;

  if (!data) return null;

  const fromTotal = (data.total?.cells || []).find(
    (c) => c.columnKey === "today",
  );

  if (fromTotal) return Number(fromTotal.count || 0);

  if (!Array.isArray(data.rows)) return null;

  return data.rows.reduce(
    (sum, row) =>
      sum +
      Number(
        (row.cells || []).find((c) => c.columnKey === "today")?.count || 0,
      ),
    0,
  );
};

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
  } = useSelector((state) => state.patientFormsSlices);

  const [active, setActive] = useState("forms");
  const [ready, setReady] = useState(false);
  const [tabLoading, setTabLoading] = useState(false);
  const [, setSelectedValue] = useState("Custom");

  // Badge values are cached here so they survive tab switches and store resets.
  const [badgeCache, setBadgeCache] = useState({ key: "", vals: {} });
  // "<tab>|<range>" of the last successful fetch.
  const [loadedKey, setLoadedKey] = useState("");

  // Patient Forms badge: today's total, taken from the forms fetch result.
  const [formsToday, setFormsToday] = useState({ clinic: "", value: null });

  // Appointment Confirmation badge: tomorrow's not-confirmed appointments,
  // reported by the tab itself.
  const [confBadge, setConfBadge] = useState(null);

  // No-Show Risk badge: High-risk not-confirmed appointments,
  // reported by the tab itself.
  const [noShowBadge, setNoShowBadge] = useState(null);

  const rangeKey = `${startDate}|${endDate}|${JSON.stringify(inputFields)}`;

  const previous = useRef(null);

  // These two badges belong to one clinic.
  useEffect(() => {
    setConfBadge(null);
    setNoShowBadge(null);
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

    // Run once on mount / unmount.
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
  ];

  const tab = TABS.find((item) => item.key === active) || TABS[0];

  // Custom RangePicker selection.
  const handleFilterChange = () => {
    setSelectedValue("Custom");
  };

  // Fetch only the selected tab's data.
  useEffect(() => {
    if (!ready || !startDate || !endDate) return;

    // these tabs load their own data
    if (SELF_FETCH.includes(active)) {
      setTabLoading(false);
      return;
    }

    const selectedTab = active;

    let cancelled = false;

    const fetchTabData = async () => {
      setTabLoading(true);

      try {
        let request;

        switch (selectedTab) {
          case "forms":
            request = dispatch(
              fetchFormsSummary({
                clinicId: inputFields,
                startDate,
                endDate,
              }),
            );
            break;

          case "nonext":
            request = dispatch(
              PatientsNoNtAppData({
                inputFields,
                startDate,
                endDate,
              }),
            );
            break;

          case "campaign":
            request = dispatch(
              CampaignResultData({
                startDate,
                endDate,
                inputFields,
              }),
            );
            break;

          case "insights":
            request = dispatch(
              BusinessInsightsData({
                clinicId: inputFields,
                startDate,
                endDate,
              }),
            );
            break;

          case "clinics":
            request = dispatch(
              ClinicComparisionData({
                startDate,
                endDate,
              }),
            );
            break;

          default:
            break;
        }

        const result = request?.unwrap ? await request.unwrap() : await request;

        if (selectedTab === "forms") {
          const value = formsTodayTotal(result);

          if (value != null) {
            setFormsToday({ clinic: JSON.stringify(inputFields), value });
          }
        }

        if (!cancelled) {
          setLoadedKey(`${selectedTab}|${rangeKey}`);
        }
      } catch (error) {
        console.error(`Error loading ${selectedTab} data:`, error);
      } finally {
        if (!cancelled) {
          setTabLoading(false);
        }
      }
    };

    fetchTabData();

    return () => {
      cancelled = true;
    };
  }, [active, ready, startDate, endDate, inputFields, dispatch, rangeKey]);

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

  // Save the active tab's count once its fresh data has loaded.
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
      return formsToday.clinic === JSON.stringify(inputFields)
        ? formsToday.value
        : undefined;
    }

    if (key === "confirm") {
      return confBadge ?? undefined;
    }

    if (key === "noshow") {
      return noShowBadge ?? undefined;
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
