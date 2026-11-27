import React, { useContext, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Button, Modal, Tooltip, Form, Select } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";
import moment from "moment-timezone";
import { Container } from "react-bootstrap";

import { Context } from "../../../components/common/AppCentralisedDataStore";
import PatientFormsCriticalDashboard from "./PatientFormsDashboard";
import NoNextAppointmentTab from "./NoNextAppointmentTab";
import CampaignResultsTab from "./CampaignResultsTab";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import {
  CampaignResultData,
  fetchFormsSummary,
  PatientsNoNtAppData,
} from "./PatientFormsSlice";

const { Option } = Select;

const TIMEZONE = "America/Menominee";

const first = (value) => (Array.isArray(value) ? value[0] : value);

// Calculate date ranges without modifying the original moment object.

const PatientFollowUp = () => {
  const {
    startDate,
    inputFields,
    endDate,
    setStartDate,
    setEndDate,
    setDefaultDate,
  } = useContext(Context);

  const { summary, PatientsNoNtApp, CampaignResult } = useSelector(
    (state) => state.patientFormsSlices,
  );

  const [active, setActive] = useState("forms");
  const [helpOpen, setHelpOpen] = useState(false);

  const [selectedValue, setSelectedValue] = useState(() => {
    const today = moment().tz(TIMEZONE);

    const isTodayRange =
      startDate &&
      endDate &&
      moment.tz(startDate, TIMEZONE).isSame(today, "day") &&
      moment.tz(endDate, TIMEZONE).isSame(today, "day");

    return isTodayRange ? "Today" : "Custom";
  });

  const dispatch = useDispatch();
  // const getDateRange = (value) => {
  //   const now = moment().tz(TIMEZONE);

  //   let startDate;
  //   let endDate;

  //   switch (value) {
  //     case "Today":
  //       startDate = now.clone();
  //       endDate = now.clone();
  //       break;

  //     case "Yesterday":
  //       startDate = now.clone().subtract(1, "day");
  //       endDate = startDate.clone();
  //       break;

  //     case "Current Month":
  //       startDate = now.clone().startOf("month");
  //       endDate = now.clone().endOf("month");
  //       break;

  //     case "Month-to-Date":
  //       startDate = now.clone().startOf("month");
  //       endDate = now.clone();
  //       break;

  //     case "Quarter-to-Date":
  //       startDate = now.clone().startOf("quarter");
  //       endDate = now.clone();
  //       break;

  //     case "Rest of the Month":
  //       startDate = now.clone();
  //       endDate = now.clone().endOf("month");
  //       break;

  //     case "Current Week":
  //       startDate = now.clone().startOf("isoWeek");
  //       endDate = now.clone().endOf("isoWeek");
  //       break;

  //     case "Current Year":
  //       startDate = now.clone().startOf("year");
  //       endDate = now.clone().endOf("year");
  //       break;

  //     case "Year-to-Date":
  //       startDate = now.clone().startOf("year");
  //       endDate = now.clone();
  //       break;

  //     case "Last Month-to-Date":
  //       startDate = now.clone().subtract(1, "month").startOf("month");
  //       endDate = now.clone().subtract(1, "month");
  //       break;

  //     case "Last Month":
  //       startDate = now.clone().subtract(1, "month").startOf("month");
  //       endDate = now.clone().subtract(1, "month").endOf("month");
  //       break;

  //     case "Last Year-to-Date":
  //       startDate = now.clone().subtract(1, "year").startOf("year");
  //       endDate = now.clone().subtract(1, "year");
  //       break;

  //     case "Last Year":
  //       startDate = now.clone().subtract(1, "year").startOf("year");
  //       endDate = now.clone().subtract(1, "year").endOf("year");
  //       break;

  //     case "Last Year This Month":
  //       startDate = now.clone().subtract(1, "year").startOf("month");
  //       endDate = now.clone().subtract(1, "year").endOf("month");
  //       break;

  //     case "Last Year Month-to-Date":
  //       startDate = now.clone().subtract(1, "year").startOf("month");
  //       endDate = now.clone().subtract(1, "year");
  //       break;

  //     case "Last 12 Complete Months":
  //       startDate = now.clone().subtract(12, "months").startOf("month");
  //       endDate = now.clone().subtract(1, "month").endOf("month");
  //       break;

  //     case "Last 18 Complete Months":
  //       startDate = now.clone().subtract(18, "months").startOf("month");
  //       endDate = now.clone().subtract(1, "month").endOf("month");
  //       break;

  //     case "Last 24 Complete Months":
  //       startDate = now.clone().subtract(24, "months").startOf("month");
  //       endDate = now.clone().subtract(1, "month").endOf("month");
  //       break;

  //     case "Last Quarter":
  //       startDate = now.clone().subtract(1, "quarter").startOf("quarter");
  //       endDate = now.clone().subtract(1, "quarter").endOf("quarter");
  //       break;

  //     case "Last Quarter to Date": {
  //       const previousQuarter = now.clone().subtract(1, "quarter");

  //       const elapsedDays = now.diff(now.clone().startOf("quarter"), "days");

  //       startDate = previousQuarter.clone().startOf("quarter");

  //       endDate = moment.min(
  //         startDate.clone().add(elapsedDays, "days"),
  //         previousQuarter.clone().endOf("quarter"),
  //       );
  //       break;
  //     }

  //     case "Last Year This Quarter":
  //       startDate = now.clone().subtract(1, "year").startOf("quarter");
  //       endDate = now.clone().subtract(1, "year").endOf("quarter");
  //       break;

  //     case "Last Year Quarter-to-Date":
  //       startDate = now.clone().subtract(1, "year").startOf("quarter");
  //       endDate = now.clone().subtract(1, "year");
  //       break;

  //     case "Last 30 Days":
  //       startDate = now.clone().subtract(30, "days");
  //       endDate = now.clone();
  //       break;

  //     case "Last 60 Days":
  //       startDate = now.clone().subtract(60, "days");
  //       endDate = now.clone();
  //       break;

  //     case "Last 90 Days":
  //       startDate = now.clone().subtract(90, "days");
  //       endDate = now.clone();
  //       break;

  //     case "Last 3 Months":
  //       startDate = now.clone().subtract(3, "months").startOf("month");
  //       endDate = now.clone().endOf("month");
  //       break;

  //     case "Last 12 Months":
  //       startDate = now.clone().subtract(12, "months").startOf("month");
  //       endDate = now.clone().endOf("month");
  //       break;

  //     case "Last 18 Months":
  //       startDate = now.clone().subtract(18, "months").startOf("month");
  //       endDate = now.clone().endOf("month");
  //       break;

  //     case "Next Week":
  //       startDate = now.clone().add(1, "week").startOf("isoWeek");
  //       endDate = now.clone().add(1, "week").endOf("isoWeek");
  //       break;

  //     case "Next Month":
  //       startDate = now.clone().add(1, "month").startOf("month");
  //       endDate = now.clone().add(1, "month").endOf("month");
  //       break;

  //     default:
  //       return { startDate: "", endDate: "" };
  //   }

  //   setDefaultDate(
  //     startDate && endDate
  //       ? [
  //           moment.tz(startDate, "America/Menominee"),
  //           moment.tz(endDate, "America/Menominee"),
  //         ]
  //       : [null, null],
  //   );

  //   setStartDate(startDate);
  //   setEndDate(endDate);
  //   dispatch(CampaignResultData({ startDate, endDate, inputFields }));
  //   (dispatch(fetchFormsSummary({ clinicId: inputFields, startDate, endDate })),
  //     dispatch(PatientsNoNtAppData({ startDate, endDate, inputFields })));
  // };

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
  ];
  const tab = TABS.find((item) => item.key === active) || TABS[0];
  // Preset selection: update context only. No API calls.
  // const handleDateChange = (value) => {
  //   if (!value) return;

  //   const range = getDateRange(value);

  //   if (!range.startDate || !range.endDate) return;

  //   setSelectedValue(value);

  //   setStartDate(range.startDate);
  //   setEndDate(range.endDate);

  //   setDefaultDate([
  //     moment.tz(range.startDate, "YYYY-MM-DD", TIMEZONE),
  //     moment.tz(range.endDate, "YYYY-MM-DD", TIMEZONE),
  //   ]);

  //   return {
  //     startDate: startDate.format("YYYY-MM-DD"),
  //     endDate: endDate.format("YYYY-MM-DD"),
  //   };
  // };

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

    return {
      forms,
      nonext: noNext || 0,
      campaign,
    };
  }, [summary, PatientsNoNtApp, CampaignResult]);

  // Date range length.
  const days =
    startDate && endDate
      ? moment
          .tz(endDate, TIMEZONE)
          .diff(moment.tz(startDate, TIMEZONE), "days") + 1
      : 0;

  const tooLong = Boolean(tab.maxDays && days > tab.maxDays);

  return (
    <div>
      <Container className="dashboard_section mt-md-4 mt-0">
        {/* Filters */}
        <div className="d-flex flex-wrap align-items-start mb-3">
          <div className="m-2 d-flex flex-wrap flex-md-nowrap align-items-start flex-mobile-column">
            {/* <Form.Item
              className="mr-3 mt-md-1 mt-0 date-select-group"
              style={{
                marginLeft: "-7px",
                marginBottom: 0,
              }}
            >
              <Select
                style={{
                  width: 185,
                  marginBottom: "6px",
                }}
                className="date-range-select"
                onChange={handleDateChange}
                value={selectedValue === "Custom" ? undefined : selectedValue}
                placeholder={
                  selectedValue === "Custom" ? "Custom" : "Select Date Range"
                }
              >
                <Option value="Today">Today</Option>
                <Option value="Yesterday">Yesterday</Option>
                <Option value="Month-to-Date">Month-to-Date</Option>
                <Option value="Current Month">Current Month</Option>
                <Option value="Quarter-to-Date">Quarter-to-Date</Option>
                <Option value="Rest of the Month">Rest of the Month</Option>
                <Option value="Current Week">Current Week</Option>
                <Option value="Current Year">Current Year</Option>
                <Option value="Year-to-Date">Year-to-Date</Option>
                <Option value="Last Month-to-Date">Last Month-to-Date</Option>
                <Option value="Last Month">Last Month</Option>
                <Option value="Last Year-to-Date">Last Year-to-Date</Option>
                <Option value="Last Year">Last Year</Option>
                <Option value="Last Year This Month">
                  Last Year This Month
                </Option>
                <Option value="Last Year Month-to-Date">
                  Last Year Month-to-Date
                </Option>
                <Option value="Last 12 Complete Months">
                  Last 12 Complete Months
                </Option>
                <Option value="Last 18 Complete Months">
                  Last 18 Complete Months
                </Option>
                <Option value="Last 24 Complete Months">
                  Last 24 Complete Months
                </Option>
                <Option value="Last Quarter">Last Quarter</Option>
                <Option value="Last Quarter to Date">
                  Last Quarter to Date
                </Option>
                <Option value="Last Year This Quarter">
                  Last Year This Quarter
                </Option>
                <Option value="Last Year Quarter-to-Date">
                  Last Year Quarter-to-Date
                </Option>
                <Option value="Last 30 Days">Last 30 Days</Option>
                <Option value="Last 60 Days">Last 60 Days</Option>
                <Option value="Last 90 Days">Last 90 Days</Option>
                <Option value="Last 3 Months">Last 3 Months</Option>
                <Option value="Last 12 Months">Last 12 Months</Option>
                <Option value="Last 18 Months">Last 18 Months</Option>
                <Option value="Next Week">Next Week</Option>
                <Option value="Next Month">Next Month</Option>
              </Select>
            </Form.Item> */}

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

            <Tooltip title="Help">
              <Button
                icon={<QuestionCircleOutlined />}
                onClick={() => setHelpOpen(true)}
                aria-label="Help"
              />
            </Tooltip>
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

          {/* Help Modal */}
          <Modal
            open={helpOpen}
            onCancel={() => setHelpOpen(false)}
            centered
            zIndex={2200}
            title="Patient Follow-up: Help"
            footer={
              <Button type="primary" onClick={() => setHelpOpen(false)}>
                Got it
              </Button>
            }
          >
            {TABS.map((item) => (
              <p key={item.key}>
                <b>{item.label}</b> (dates = {item.dateMeaning}): {item.tip}
              </p>
            ))}
          </Modal>
        </div>
      </Container>
    </div>
  );
};

export default PatientFollowUp;
