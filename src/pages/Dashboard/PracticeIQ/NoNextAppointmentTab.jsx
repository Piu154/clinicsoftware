import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Button, Pagination, Skeleton, Tooltip, Modal } from "antd";
import { InfoCircleOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import moment from "moment-timezone";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { Context } from "../../../components/common/AppCentralisedDataStore";

const PAGE_SIZE = 25;
const PRACTICE = "Affordable Dentist Near Me PLLC.";

const HELP = {
  page: 'This list shows every patient who had treatment in the selected period and whether they have a next appointment booked. A missed-appointment fee alone does not count as a visit. Call or text the patients marked "No next appt" to book their next visit. Data comes from Open Dental and refreshes every few minutes.',
  provider:
    "Share of each provider's patients who left with their next appointment booked, based on the provider of the last visit. Click a bar to see that provider's patients.",
  visitType:
    "Hygiene = the last visit included a cleaning or perio maintenance. Treatment / other = all other visits.",
  list: "Red = nothing booked, call or text them. Amber = booked but missed the appointment and did not rebook. Planned treatment = work the dentist planned that has not been done yet.",
};

const PROC = {
  D0150: "New-patient exam",
  D0120: "Check-up exam",
  D0140: "Emergency exam",
  D0210: "X-rays",
  D0330: "X-rays",
  D0274: "X-rays",
  D0272: "X-rays",
  D0220: "X-rays",
  D0230: "X-rays",
  D1110: "Cleaning",
  D4910: "Perio maintenance",
  D4341: "Deep cleaning",
  D4342: "Deep cleaning",
  D2391: "Filling",
  D2392: "Filling",
  D2740: "Crown",
  D2750: "Crown",
  D7140: "Extraction",
  D7210: "Extraction",
};

const STATUS = {
  NoNextAppointment: {
    text: "No next appt",
    cls: "red",
    tip: "Nothing is booked. Call or text the patient.",
  },
  BrokeNotRebooked: {
    text: "Broke, not rebooked",
    cls: "amber",
    tip: "Booked after the visit, then missed or cancelled, and did not book again.",
  },
  CameBack: {
    text: "Came back",
    cls: "gray",
    tip: "Came back for treatment later without a booking. No action needed.",
  },
  Booked: {
    text: "Booked",
    cls: "green",
    tip: "The next appointment is already on the schedule.",
  },
};

const isNotBooked = (p) =>
  p.followUpStatus === "NoNextAppointment" ||
  p.followUpStatus === "BrokeNotRebooked";
const provName = (n) => (n === PRACTICE ? "Practice (no dentist)" : n || "—");
const money = (v) => `$${Math.round(v || 0).toLocaleString()}`;
const fmtD = (v) => (v ? moment(v).format("MM/DD/YYYY") : "—");
const fmtDT = (v) => (v ? moment(v).format("MM/DD/YYYY hh:mm A") : "—");
const barColor = (p) => (p >= 85 ? "#10b981" : p >= 70 ? "#f59e0b" : "#ef4444");

const procs = (codes) => {
  if (!codes) return "—";
  const names = [
    ...new Set(
      codes
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean)
        .map((c) => PROC[c] || c),
    ),
  ];
  return names.length > 3
    ? `${names.slice(0, 3).join(", ")} +${names.length - 3}`
    : names.join(", ");
};

const FILTERS = [
  ["notBooked", "Not booked"],
  ["all", "All"],
  ["booked", "Booked"],
  ["planned", "Not booked, planned treatment"],
  ["newExam", "Not booked, new-patient exam"],
];
const SectionLoader = ({ rows = 3, height = 16 }) => (
  <div className="nn-section-loader">
    {Array.from({ length: rows }).map((_, i) => (
      <Skeleton.Input
        key={i}
        active
        block
        size="small"
        style={{ height, marginBottom: 10 }}
      />
    ))}
  </div>
);

const HELP_ROWS = [
  {
    key: "patient",
    label: "Patient",
    help: "The patient's name. Click the name to open the patient's details.",
  },
  {
    key: "phone",
    label: "Phone",
    help: "Click the phone number to call the patient.",
  },
  {
    key: "lastVisit",
    label: "Last visit",
    help: "Date of the patient's last treatment visit.",
  },
  {
    key: "procedures",
    label: "Done at last visit",
    help: "Shows friendly procedure names instead of procedure codes where available.",
  },
  {
    key: "provider",
    label: "Provider",
    help: "The provider who performed the patient's last visit.",
  },
  {
    key: "planned",
    label: "Planned treatment",
    help: "Value of open planned procedures, followed by the number of planned procedures.",
  },
  {
    key: "status",
    label: "Status",
    help: "Shows whether the patient has a future appointment booked or needs follow-up.",
  },
];

const HelpModal = ({ open, onClose }) => (
  <Modal
    open={open}
    onCancel={onClose}
    centered
    width={720}
    className="pf-modal"
    zIndex={2200}
    title="Patients Without a Next Appointment: Help"
    footer={
      <Button type="primary" onClick={onClose}>
        Got it
      </Button>
    }
  >
    <div className="pf-help">
      <p>
        This page shows patients who had treatment during the selected period
        and whether they have another appointment booked. Use this list to
        identify patients who need a call or text to rebook.
      </p>

      <h6>Dates and filters</h6>
      <p>
        Choose the date range of the patients' treatment visits. Patients
        treated during this period are checked for a next appointment from today
        onward.
      </p>
      <ul>
        <li>
          <strong>Visits:</strong> Select the treatment date range. Changing the
          dates triggers a new API request.
        </li>
        <li>
          <strong>Provider:</strong> Filters patients by the provider of their
          last visit. This does not trigger a new API request.
        </li>
        <li>
          <strong>Visit type:</strong> Filters by Hygiene or Treatment / other.
        </li>
        <li>
          <strong>Status:</strong> Filters patients by their follow-up status.
          Not booked includes patients with no next appointment and patients who
          missed or cancelled their next appointment without rebooking.
        </li>
        <li>
          <strong>Search:</strong> Search by patient name or phone number.
        </li>
        <li>
          <strong>Export:</strong> Downloads the currently filtered patient list
          as a CSV file.
        </li>
      </ul>

      <h6>Summary cards</h6>
      <p>
        Summary cards display key appointment and treatment figures for the
        selected period. Click a card to filter the patient list.
      </p>
      <ul>
        <li>
          <strong>Patients seen:</strong> Patients who had real treatment visits
          during the selected period.
        </li>
        <li>
          <strong>Rebooked:</strong> Percentage of patients seen who already
          have a future appointment booked.
        </li>
        <li>
          <strong>Not booked:</strong> Patients without a future appointment.
          These patients may need a call or text.
        </li>
        <li>
          <strong>Planned treatment not booked:</strong> Total value of open
          planned treatment for patients who have not booked again, along with
          the number of patients.
        </li>
        <li>
          <strong>New-patient exams not booked:</strong> New patients who
          attended their first exam but have not booked their next visit.
        </li>
      </ul>

      <h6>Rebooked % by provider</h6>
      <p>
        Shows the percentage of each provider's patients who left with their
        next appointment booked. It is based on the provider of the patient's
        last visit. Click a provider's bar to filter the patient list.
      </p>
      <p>
        <strong>Practice (no dentist)</strong> represents the practice entry in
        Open Dental, not an individual dentist.
      </p>

      <h6>Rebooked % by visit type</h6>
      <p>Shows the rebooking percentage for each visit type:</p>
      <ul>
        <li>
          <strong>Hygiene:</strong> The last visit included a cleaning or perio
          maintenance.
        </li>
        <li>
          <strong>Treatment / other:</strong> All other visits, including exams,
          fillings, crowns, and extractions.
        </li>
      </ul>

      <h6>Patients to follow up</h6>
      <p>
        This table shows patients treated during the selected period. Red means
        nothing is booked and the patient may need a call or text. Amber means
        the patient booked after the visit but subsequently missed or cancelled
        the appointment without rebooking. Planned treatment represents work the
        dentist planned that has not yet been completed.
      </p>
      <ul>
        {HELP_ROWS.map((r) => (
          <li key={r.key}>
            <strong>{r.label}:</strong> {r.help}
          </li>
        ))}
      </ul>

      <h6>Status badges</h6>
      <ul className="pf-help-badges">
        <li>
          <span className="pf-badge red">No next appt</span>
          Nothing is booked. Call or text the patient.
        </li>
        <li>
          <span className="pf-badge amber">Broke, not rebooked</span>
          The patient booked after the visit but missed or cancelled and did not
          book again.
        </li>
        <li>
          <span className="pf-badge gray">Came back</span>
          The patient returned for treatment later without a booking. No action
          is needed.
        </li>
        <li>
          <span className="pf-badge green">Booked</span>
          The next appointment is already scheduled. The appointment date is
          displayed in the badge.
        </li>
      </ul>

      <h6>Procedure names</h6>
      <p>Common procedure codes are displayed using friendly names:</p>
      <ul>
        <li>
          <strong>D0150:</strong> New-patient exam
        </li>
        <li>
          <strong>D0120:</strong> Check-up exam
        </li>
        <li>
          <strong>D0140:</strong> Emergency exam
        </li>
        <li>
          <strong>D0210, D0330, D0274, D0272, D0220, D0230:</strong> X-rays
        </li>
        <li>
          <strong>D1110:</strong> Cleaning
        </li>
        <li>
          <strong>D4910:</strong> Perio maintenance
        </li>
        <li>
          <strong>D4341, D4342:</strong> Deep cleaning
        </li>
        <li>
          <strong>D2391, D2392:</strong> Filling
        </li>
        <li>
          <strong>D2740, D2750:</strong> Crown
        </li>
        <li>
          <strong>D7140, D7210:</strong> Extraction
        </li>
      </ul>
      <p>Any other procedure code is displayed as it is received.</p>

      <h6>Row details</h6>
      <p>Click a patient row to expand additional information:</p>
      <ul>
        <li>
          <strong>Recall due:</strong> When the patient's next check-up is due.
        </li>
        <li>
          <strong>Visits in period:</strong> Number of treatment days in the
          selected period.
        </li>
        <li>
          <strong>Treatment done in period:</strong> Value of treatment
          completed during the selected period.
        </li>
        <li>
          <strong>Missed appointments since visit:</strong> Appointments missed
          or cancelled after the last visit.
        </li>
        <li>
          <strong>Next appointment:</strong> Date and time, shown for patients
          with Booked status.
        </li>
        <li>
          <strong>Came back on:</strong> Date the patient returned, shown for
          Came back status.
        </li>
        <li>
          <strong>New-patient exam:</strong> Indicates whether the last visit
          was the patient's first exam.
        </li>
      </ul>

      <h6>Good to know</h6>
      <ul>
        <li>
          A patient is counted once per period, using their last treatment visit
          in that period.
        </li>
        <li>
          A missed-appointment fee alone does not count as a treatment visit.
        </li>
        <li>
          Only appointments with Scheduled status count as booked. The visit's
          own appointment does not count as a future appointment.
        </li>
        <li>
          Planned treatment includes every open planned procedure, regardless of
          its date. Some plans may be old.
        </li>
        <li>
          An appointment deleted in Open Dental can still count as booked
          because of a known synchronisation limitation.
        </li>
        <li>
          Affordable Dentist Near Me PLLC. is the practice entry in Open Dental,
          not an individual dentist.
        </li>
      </ul>
    </div>
  </Modal>
);

const NoNextAppointmentTab = () => {
  const { PatientsNoNtApp, isLoadingPatientsNoNtApp } = useSelector(
    (s) => s.patientFormsSlices,
  );
  const { setPatientInputFields } = useContext(Context);
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const [helpOpen, setHelpOpen] = useState(false);

  const data = Array.isArray(PatientsNoNtApp)
    ? PatientsNoNtApp[0]
    : PatientsNoNtApp;
  const patients = useMemo(() => data?.patients || [], [data]);
  const byProvider = data?.byProvider || [];
  const byVisitType = data?.byVisitType || [];
  const sm = data?.summary || {};
  const loading = !!isLoadingPatientsNoNtApp;

  const [provider, setProvider] = useState("All");
  const [visitType, setVisitType] = useState("All");
  const [status, setStatus] = useState("notBooked");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState({ key: "fee", dir: "desc" });
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState({});

  const showPatient = (p) => {
    setPatientInputFields(p?.patientId || p?.id);
    setSearchPatientOverviewModal(true);
  };

  // scroll target: the "Patients to follow up" list under the charts
  const tableRef = useRef(null);
  const scrollToTable = () => {
    requestAnimationFrame(() => {
      tableRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  // new data (date or clinic change): reset filters
  useEffect(() => {
    setProvider("All");
    setVisitType("All");
    setStatus("notBooked");
    setSearch("");
    setPage(1);
    setOpen({});
  }, [data]);

  const k = useMemo(() => {
    const seen = sm.patientsSeen ?? patients.length;
    const booked =
      sm.booked ?? patients.filter((p) => p.followUpStatus === "Booked").length;
    const planned = patients.filter(
      (p) => isNotBooked(p) && p.treatmentPlannedCount > 0,
    );
    return {
      seen,
      booked,
      notBooked: sm.notBooked ?? patients.filter(isNotBooked).length,
      rebooked:
        sm.rebookedPercentage ??
        (seen ? Math.round((booked / seen) * 1000) / 10 : 0),
      fee:
        sm.notBookedTreatmentPlannedFee ??
        planned.reduce((a, p) => a + (p.treatmentPlannedFee || 0), 0),
      plannedCount: sm.notBookedWithTreatmentPlanned ?? planned.length,
      newExams:
        sm.notBookedNewPatientExams ??
        patients.filter((p) => isNotBooked(p) && p.isNewPatientExam).length,
    };
  }, [sm, patients]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = patients.filter((p) => {
      if (visitType !== "All" && p.visitType !== visitType) return false;
      if (status === "notBooked" && !isNotBooked(p)) return false;
      if (status === "booked" && p.followUpStatus !== "Booked") return false;
      if (
        status === "planned" &&
        !(isNotBooked(p) && p.treatmentPlannedCount > 0)
      )
        return false;
      if (status === "newExam" && !(isNotBooked(p) && p.isNewPatientExam))
        return false;
      if (
        q &&
        !`${p.patientName || ""} ${p.phone || ""}`.toLowerCase().includes(q)
      )
        return false;
      return true;
    });
    const val = {
      name: (p) => (p.patientName || "").toLowerCase(),
      visit: (p) => p.lastVisit || "",
      fee: (p) => p.treatmentPlannedFee || 0,
    }[sort.key];
    const d = sort.dir === "asc" ? 1 : -1;
    return [...list].sort((a, b) =>
      val(a) > val(b) ? d : val(a) < val(b) ? -d : 0,
    );
  }, [patients, status, search, sort]);

  useEffect(() => {
    const max = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (page > max) setPage(max);
  }, [filtered.length, page]);

  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const rowKey = (p) => p.patientId ?? p.opdPatNum;
  const toggleSort = (key) => {
    setSort((s) =>
      s.key === key
        ? { key, dir: s.dir === "asc" ? "desc" : "asc" }
        : { key, dir: key === "name" ? "asc" : "desc" },
    );
    setPage(1);
  };
  const arrow = (key) =>
    sort.key === key ? (sort.dir === "asc" ? " ▲" : " ▼") : "";
  const pick = (v) => {
    setStatus(v);
    setPage(1);
  };

  const exportCsv = () => {
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const head = [
      "Patient",
      "Phone",
      "Last visit",
      "Done at last visit",
      "Provider",
      "Planned treatment",
      "Planned count",
      "Status",
    ];
    const lines = filtered.map((p) =>
      [
        p.patientName,
        p.phone,
        fmtD(p.lastVisit),
        procs(p.lastVisitProcedures),
        provName(p.lastVisitProvider),
        p.treatmentPlannedFee || 0,
        p.treatmentPlannedCount || 0,
        (STATUS[p.followUpStatus] || {}).text,
      ]
        .map(esc)
        .join(","),
    );
    const url = URL.createObjectURL(
      new Blob([[head.map(esc).join(","), ...lines].join("\n")], {
        type: "text/csv",
      }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "patients-without-next-appointment.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const cards = [
    {
      key: "seen",
      label: "Patients seen",
      value: k.seen.toLocaleString(),
      sub: "real treatment visits",
      tip: "Patients who had treatment in the selected period.",
      f: "all",
    },
    {
      key: "re",
      label: "Rebooked",
      value: `${k.rebooked}%`,
      sub: `${k.booked.toLocaleString()} have a next appointment`,
      cls: "grn",
      tip: "Share of patients seen who already have a future appointment booked.",
      f: "booked",
    },
    {
      key: "nb",
      label: "Not booked",
      value: k.notBooked.toLocaleString(),
      sub: "need a call / text",
      cls: "red",
      tip: "Patients with no future appointment. Call or text them to book.",
      f: "notBooked",
    },
    {
      key: "pl",
      label: "Planned treatment not booked",
      value: money(k.fee),
      sub: `${k.plannedCount.toLocaleString()} patients`,
      cls: "amb",
      tip: "Value of planned treatment for not-booked patients that has not been done yet.",
      f: "planned",
    },
    {
      key: "ne",
      label: "New-patient exams not booked",
      value: k.newExams.toLocaleString(),
      sub: "first visit, nothing next",
      cls: "blu",
      tip: "New patients who came for their first exam and have not booked their next visit.",
      f: "newExam",
    },
  ];

  return (
    <div className="pf-card">
      <div className="pf-card-head">
        <div>
          <div className="pf-card-title">
            Patients Without a Next Appointment
          </div>
          <div className="pf-card-sub">
            Patients treated in the selected period who have nothing booked.
            Call or text them to rebook.
          </div>
        </div>
        <div className="pf-card-actions">
          <Tooltip title={HELP.page}>
            <Button
              icon={<QuestionCircleOutlined />}
              aria-label="Help"
              onClick={() => setHelpOpen(true)}
            />
          </Tooltip>
          <button
            type="button"
            className="pf-btn-outline"
            onClick={exportCsv}
            disabled={filtered.length === 0}
          >
            Export
          </button>
        </div>
      </div>

      <div className="nn-kpis">
        {loading ? (
          <SectionLoader rows={5} height={65} />
        ) : (
          cards.map((c) => (
            <Tooltip key={c.key} title={c.tip}>
              <button
                type="button"
                className={`nn-kpi ${c.cls || ""} ${status === c.f ? "active" : ""}`}
                onClick={() => {
                  pick(c.f);
                  scrollToTable();
                }}
              >
                <span className="nn-kpi-label">{c.label}</span>
                <b>{c.value}</b>
                <span className="nn-kpi-sub">{c.sub}</span>
              </button>
            </Tooltip>
          ))
        )}
      </div>

      <div className="nn-charts">
        <div className="nn-panel">
          <div className="nn-h">
            Rebooked % by provider
            <Tooltip title={HELP.provider}>
              <InfoCircleOutlined className="pf-info" />
            </Tooltip>
          </div>

          {loading ? (
            <SectionLoader rows={5} height={22} />
          ) : byProvider.length > 0 ? (
            byProvider.map((b) => (
              <button
                type="button"
                key={b.name}
                className={`nn-bar-row ${provider === b.name ? "active" : ""}`}
              
              >
                <span className="nn-bar-name">{provName(b.name)}</span>
                <span className="nn-track">
                  <span
                    className="nn-fill"
                    style={{
                      width: `${b.rebookedPercentage}%`,
                      background: barColor(b.rebookedPercentage),
                    }}
                  />
                </span>
                <span className="nn-bar-txt">
                  {b.rebookedPercentage}% · {b.notBooked} not booked
                </span>
              </button>
            ))
          ) : (
            <div className="pf-empty">No provider data available.</div>
          )}
        </div>

        <div className="nn-panel">
          <div className="nn-h">
            Rebooked % by visit type
            <Tooltip title={HELP.visitType}>
              <InfoCircleOutlined className="pf-info" />
            </Tooltip>
          </div>

          {loading ? (
            <SectionLoader rows={3} height={75} />
          ) : byVisitType.length > 0 ? (
            <div className="nn-cols">
              {byVisitType.map((v) => (
                <button
                  type="button"
                  key={v.name}
                  className={`nn-col ${visitType === v.name ? "active" : ""}`}
                
                >
                  <b>{v.rebookedPercentage}%</b>
                  <span
                    className="nn-col-bar"
                    style={{
                      height: `${Math.max(6, v.rebookedPercentage)}px`,
                      background: barColor(v.rebookedPercentage),
                    }}
                  />
                  <span>
                    {v.name === "Other" ? "Treatment / other" : v.name}
                  </span>
                  <small>
                    {v.booked} of {v.patientsSeen}
                  </small>
                </button>
              ))}
            </div>
          ) : (
            <div className="pf-empty">No visit-type data available.</div>
          )}
        </div>
      </div>

      <div
        className="nn-list-head"
        ref={tableRef}
        style={{ scrollMarginTop: 80 }}
      >
        <div className="nn-h" style={{ padding: 0 }}>
          Patients to follow up (
          {loading ? (
            <Skeleton.Input active size="small" />
          ) : (
            filtered.length.toLocaleString()
          )}
          )
          <Tooltip title={HELP.list}>
            <InfoCircleOutlined className="pf-info" />
          </Tooltip>
        </div>
        <div className="nn-filters">
          {loading ? (
            <>
              <Skeleton.Input active size="small" />
              <Skeleton.Input active size="small" />
              <Skeleton.Input active size="small" />
              <Skeleton.Input active size="small" />
            </>
          ) : (
            <>
              <select
                className="nn-select"
                value={provider}
                onChange={(e) => {
                  setProvider(e.target.value);
                  setPage(1);
                }}
              >
                <option value="All">Provider: All</option>
                {byProvider.map((b) => (
                  <option key={b.name} value={b.name}>
                    {provName(b.name)}
                  </option>
                ))}
              </select>

              <select
                className="nn-select"
                value={visitType}
                onChange={(e) => {
                  setVisitType(e.target.value);
                  setPage(1);
                }}
              >
                <option value="All">Visit type: All</option>
                <option value="Hygiene">Hygiene</option>
                <option value="Other">Treatment / other</option>
              </select>

              <select
                className="nn-select"
                value={status}
                onChange={(e) => pick(e.target.value)}
              >
                {FILTERS.map(([v, l]) => (
                  <option key={v} value={v}>
                    Status: {l}
                  </option>
                ))}
              </select>

              <input
                className="pf-search nn-search"
                placeholder="Search name or phone"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </>
          )}
        </div>
      </div>

      <div className="nn-table-wrap">
        <table className="pf-table">
          <thead>
            <tr>
              <th className="nn-sort" onClick={() => toggleSort("name")}>
                Patient{arrow("name")}
              </th>
              <th>Phone</th>
              <th className="nn-sort" onClick={() => toggleSort("visit")}>
                Last visit{arrow("visit")}
              </th>
              <th>Done at last visit</th>
              <th>Provider</th>
              <th className="nn-sort" onClick={() => toggleSort("fee")}>
                Planned treatment{arrow("fee")}
              </th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i}>
                  <td colSpan={8}>
                    <Skeleton.Input active block size="small" />
                  </td>
                </tr>
              ))
            ) : pageRows.length === 0 ? (
              <tr>
                <td colSpan={8} className="pf-empty">
                  No treatment visits in this period.
                </td>
              </tr>
            ) : (
              pageRows.map((p) => {
                const st = STATUS[p.followUpStatus] || STATUS.CameBack;
                const key = rowKey(p);
                return (
                  <React.Fragment key={key}>
                    <tr
                      className="nn-row"
                      onClick={() => setOpen((o) => ({ ...o, [key]: !o[key] }))}
                    >
                      <td className="pf-patient">
                        {p.patientName ? (
                          <span
                            role="button"
                            tabIndex={0}
                            title="Open patient details"
                            style={{
                              cursor: "pointer",
                              color: "#1677ff",
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              showPatient(p);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                e.stopPropagation();
                                showPatient(p);
                              }
                            }}
                          >
                            {p.patientName}
                          </span>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td>
                        {p.phone ? (
                          <a onClick={(e) => e.stopPropagation()}>{p.phone}</a>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td>{fmtD(p.lastVisit)}</td>
                      <td>{procs(p.lastVisitProcedures)}</td>
                      <td>{provName(p.lastVisitProvider)}</td>
                      <td>
                        {p.treatmentPlannedFee > 0
                          ? `${money(p.treatmentPlannedFee)} (${p.treatmentPlannedCount})`
                          : "—"}
                      </td>
                      <td>
                        <Tooltip title={st.tip}>
                          <span className={`pf-badge ${st.cls}`}>
                            {p.followUpStatus === "Booked"
                              ? `Booked · ${fmtD(p.nextAppointmentDate)}`
                              : st.text}
                          </span>
                        </Tooltip>
                      </td>
                    </tr>
                    {open[key] && (
                      <tr className="nn-detail">
                        <td colSpan={8}>
                          <div className="nn-detail-grid">
                            <div>
                              <small>Recall due</small>
                              {fmtD(p.recallDue)}
                            </div>
                            <div>
                              <small>Visits in period</small>
                              {p.visitsInRange ?? "—"}
                            </div>
                            <div>
                              <small>Treatment done in period</small>
                              {money(p.productionInRange)}
                            </div>
                            <div>
                              <small>Missed appointments since visit</small>
                              {p.brokenAfterVisit ?? 0}
                            </div>
                            <div>
                              <small>New-patient exam</small>
                              {p.isNewPatientExam ? "Yes" : "No"}
                            </div>
                            {p.followUpStatus === "Booked" && (
                              <div>
                                <small>Next appointment</small>
                                {fmtDT(p.nextAppointmentDate)}
                              </div>
                            )}
                            {p.followUpStatus === "CameBack" && (
                              <div>
                                <small>Came back on</small>
                                {fmtD(p.cameBackOn)}
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {filtered.length > PAGE_SIZE && (
        <div className="nn-pager">
          <Pagination
            current={page}
            pageSize={PAGE_SIZE}
            total={filtered.length}
            showSizeChanger={false}
            onChange={setPage}
            showTotal={(t, [a, b]) => `Showing ${a}–${b} of ${t}`}
          />
        </div>
      )}
      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        isOpd={false}
      />
    </div>
  );
};

export default NoNextAppointmentTab;
