import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { Alert, Button, Checkbox, Modal, Skeleton, Tooltip } from "antd";
import {
  ReloadOutlined,
  SendOutlined,
  UpOutlined,
  DownOutlined,
  QuestionCircleOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";
import moment from "moment-timezone";
import { toast } from "react-toastify";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import {
  fetchClinicForms,
  fetchFormsSummary,
  sendFormsToPatient,
  resetPatientForms,
} from "../PracticeIQ/PatientFormsSlice";

const TZ = "America/Menominee";
const FMT = "YYYY-MM-DD";
const APPT_FMT = "MM-DD-YYYY HH:mm"; // use "MM-DD-YYYY" for date only
const PAGE_SIZES = [10, 25, 50];

/* ---------- help text (Critical Action Dashboard help doc: Guide 1, 1.1 - 1.8) ---------- */
const HELP = {
  subtitle: "",
  // Guide 0 line for this tab
  tabLine:
    "Dates = appointment date: appointments in the selected dates and whether each patient has been sent their forms and sent them back.",

  // Guide 1
  page: "This tab tracks whether patients with an appointment in the selected dates have been sent their patient forms (patient information, health history, arbitration agreement) and whether they have filled them in. Forms can be sent from this screen by SMS and email.",
  kpis: [
    [
      "Appointments",
      "Scheduled and completed appointments in the selected dates.",
    ],
    ["Patients", "different patients with those appointments."],
    [
      "Forms Sent",
      "forms sent to patients in the selected dates. A form sent again to the same patient counts once.",
    ],
    [
      "Forms Submitted",
      "forms patients filled in and returned in the selected dates.",
    ],
    [
      "Forms Pending",
      "forms sent in the selected dates that the patient has not returned yet.",
    ],
    [
      "Form Coverage",
      "share of patients with an appointment who were sent at least one form.",
    ],
  ],
  formula:
    "Form Coverage % = Patients sent at least one form ÷ Patients with an appointment × 100",
  example: [
    "Patients with an appointment = 440",
    "Patients sent at least one form = 396",
    ["Form Coverage = 396 ÷ 440 × 100 =", "90%"],
  ],
  purpose:
    "Patients who complete forms before they arrive check in faster, keep the schedule on time and give the dentist an up-to-date health history. This tab shows who still needs forms so the front desk can send them in one click.",

  // Guides 1.1 - 1.6
  guides: [
    {
      id: "1.1",
      title: "1.1 Appointments",
      text: "Total Scheduled and completed appointments in the selected dates.",
      formula:
        "Appointments = count of Scheduled + Complete appointments in the date range",
      example: ["499 Scheduled + 2 Complete =", "501", "appointments"],
      purpose: "Shows how many visits need forms in the period.",
    },
    {
      id: "1.2",
      title: "1.2 Patients",
      text: "Number of different patients with an appointment in the selected dates. A patient with two appointments counts once.",
      formula:
        "Patients = distinct patients with an appointment in the date range",
      example: ["501 appointments for", "440", "different patients"],
      purpose: "The number of patients who should receive forms.",
    },
    {
      id: "1.3",
      title: "1.3 Forms Sent",
      text: "Forms sent to patients in the selected dates, counted once per patient and form, even if the form was sent again.",
      formula:
        "Forms Sent = distinct (patient, form) pairs with a send in the date range",
      example: [
        "Health History sent to 120 patients + Patient Information sent to 80 patients =",
        "200",
        "forms sent",
      ],
      purpose: "Shows how much of the paperwork has been requested.",
    },
    {
      id: "1.4",
      title: "1.4 Forms Submitted",
      text: "Forms that patients filled in and returned in the selected dates, including forms returned through a link shared another way.",
      formula:
        "Forms Submitted = distinct (patient, form) pairs returned in the date range",
      example: ["200 forms sent,", "150", "returned"],
      purpose: "Shows how much paperwork is already done before the visit.",
    },
    {
      id: "1.5",
      title: "1.5 Forms Pending",
      text: "Forms sent in the selected dates that the patient has not returned yet.",
      formula:
        "Forms Pending = Forms Sent in the range − forms from those sends that were returned",
      example: ["200 sent − 150 returned =", "50", "pending"],
      purpose:
        "The list to remind. Select these patients and send the form again.",
    },
    {
      id: "1.6",
      title: "1.6 Form Coverage",
      text: "Share of patients with an appointment who have been sent at least one form. Goal: 90%.",
      formula:
        "Form Coverage % = Patients sent at least one form ÷ Patients with an appointment × 100",
      example: ["396 ÷ 440 × 100 =", "90%"],
      purpose:
        "One number that shows whether every patient is getting their forms before the visit.",
    },
  ],

  // Guide 1.7
  actions: {
    title:
      "1.7 Forms To Be Sent / Forms Pending (Not Returned) / Forms Submitted (Critical Actions table)",
    items: [
      [
        "Forms To Be Sent",
        "patients with an appointment in the selected dates who have not been sent any form yet.",
        "Action: select them and send forms.",
      ],
      [
        "Forms Pending (Not Returned)",
        "forms that were sent but not filled in yet.",
        "Action: send the form again or call the patient.",
      ],
      [
        "Forms Submitted",
        "forms the patient filled in and returned.",
        "No action needed.",
      ],
    ],
    formula: "Total = Forms To Be Sent + Forms Pending + Forms Submitted",
    example: ["300 to be sent + 50 pending + 150 submitted =", "500"],
    purpose:
      "Shows the remaining paperwork work at a glance, from most to least urgent.",
  },

  // Guide 1.8
  badges: [
    ["red", "Not sent", "no form has been sent to this patient yet."],
    [
      "amber",
      "Pending (n days)",
      "sent n days ago and waiting for the patient to fill it in.",
    ],
    [
      "green",
      "Submitted (date)",
      "the patient filled in this form on that date.",
    ],
    [
      "gray",
      "Received (date)",
      "the patient filled in this form without a send being recorded (for example, a link shared another way).",
    ],
  ],

  // send dialog / operational help (not part of the help doc)
  dialog:
    "Choose which forms to send. Each patient gets a personal link by SMS and email.",
  goodToKnow: [
    "The table always shows last month and this month. Patients are placed by their next appointment date; Overdue = last month. Columns are Overdue, Today, Tomorrow, This Week, Next Week and Later This Month.",
    "Forms that are already submitted are not shown in the Overdue column, whatever the appointment date.",
    "A patient needs a valid email address to receive forms (SMS is extra, when there is a phone number).",
    "Each form is sent separately; sending again creates a new link, and old links keep working.",
    "Forms are linked to the patient, not to one specific appointment.",
    "Click a patient name in the list to open the patient's details.",
  ],
  failures: [
    ["Email not sent, please check details.", "No valid email on file"],
    [
      "Sms not sent,Due to invalid GHL info. please check details.",
      "SMS couldn't be sent (SMS account problem)",
    ],
    [
      "Email template not found / This template is not available for the selected clinic.",
      "Form sending isn't set up for this clinic. Contact support.",
    ],
    ["Anything else", "The text as is"],
  ],
};

// Overdue first, then the rest in screen order. key = API columnKey
const BUCKETS = [
  { key: "overdue", label: "Overdue", cls: "overdue" },
  { key: "today", label: "Today", cls: "today" },
  { key: "tomorrow", label: "Tomorrow", cls: "yesterday" },
  { key: "thisWeek", label: "This Week", cls: "d2to7" },
  { key: "nextWeek", label: "Next Week", cls: "d8to14" },
  { key: "laterThisMonth", label: "This Month", cls: "d15plus" },
];

// key = API row key
const ROWS = [
  {
    key: "formsToBeSent",
    label: "Forms To Be Sent",
    help: "Patients with an appointment who have not been sent any form yet. Action: select them and send forms.",
    selectable: true,
  },
  {
    key: "formsPending",
    label: "Forms Pending (Not Returned)",
    help: "Forms that were sent but not filled in yet. Action: send the form again or call the patient.",
    selectable: true,
  },
  {
    key: "formsSubmitted",
    label: "Forms Submitted",
    help: "Forms the patient filled in and returned. No action needed.",
    selectable: false,
  },
];

// Submitted forms are never shown in the Overdue column.
const isHiddenCell = (rowKey, columnKey) =>
  rowKey === "formsSubmitted" && columnKey === "overdue";

const todayStr = () => moment.tz(TZ).format(FMT);

// appointmentDate has no tz: parse as local, no conversion
const fmtAppt = (v) => (v ? moment(v).format(APPT_FMT) : "—");
const fmtDate = (v) => (v ? moment(v).format("MMM D") : "");
const fmtRangeDate = (v) => (v ? moment(v).format("MMM D") : "");

const statusText = (r) => {
  if (r.formStatus === "NotSent") return "Not sent";
  if (r.formStatus === "Pending") {
    const days = moment(todayStr()).diff(
      moment(r.createdOn).startOf("day"),
      "days",
    );
    return days >= 1 ? `Pending ${days}d` : "Pending";
  }
  if (r.formStatus === "Submitted") return "Submitted";
  return "Received";
};

const statusTip = (r) => {
  switch (r.formStatus) {
    case "NotSent":
      return "No form has been sent to this patient yet.";
    case "Pending": {
      const days = moment(todayStr()).diff(
        moment(r.createdOn).startOf("day"),
        "days",
      );
      return `Sent ${days >= 1 ? `${days} day${days === 1 ? "" : "s"} ago` : "today"} (${fmtDate(r.createdOn)}) and waiting for the patient to fill it in.`;
    }
    case "Submitted":
      return `The patient filled in this form on ${fmtDate(r.modifiedOn)}.`;
    default:
      return `The patient filled in this form${r.modifiedOn ? ` on ${fmtDate(r.modifiedOn)}` : ""} without a send being recorded (for example, a link shared another way).`;
  }
};

const friendlyReason = (m = "") => {
  if (m === "Please send a valid clinicId") return "Clinic not found";
  if (
    m === "Email template not found" ||
    m === "This template is not available for the selected clinic."
  )
    return "Form sending isn't set up for this clinic. Contact support.";
  if (m === "Sms not sent,Due to invalid GHL info. please check details.")
    return "SMS couldn't be sent (SMS account problem)";
  if (m === "Email not sent, please check details.")
    return "No valid email on file";
  return m || "Unknown error";
};

const isClinicSetupError = (m) =>
  [
    "Please send a valid clinicId",
    "Email template not found",
    "This template is not available for the selected clinic.",
  ].includes(m);

const StatusBadge = ({ row }) => {
  const cls =
    row.formStatus === "NotSent"
      ? "red"
      : row.formStatus === "Pending"
        ? "amber"
        : row.formStatus === "Submitted"
          ? "green"
          : "gray";
  const date =
    row.formStatus === "Submitted" || row.formStatus === "SubmittedUnsolicited"
      ? fmtDate(row.modifiedOn)
      : "";
  return (
    <Tooltip title={statusTip(row)}>
      <span className={`pf-badge ${cls}`}>
        {statusText(row)} {date && <small>{date}</small>}
      </span>
    </Tooltip>
  );
};

const Pager = ({ page, pageSize, total, onPage, onSize }) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const end = Math.min(totalPages, Math.max(1, page - 2) + 4);
  const start = Math.max(1, end - 4);
  const pages = [];
  for (let i = start; i <= end; i += 1) pages.push(i);
  const a = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const b = Math.min(page * pageSize, total);
  return (
    <div className="pf-pager">
      <span className="pf-pager-info">
        Showing {a}–{b} of {total}
      </span>
      <div className="pf-pager-ctrl">
        <select
          className="pf-pager-size"
          value={pageSize}
          onChange={(e) => onSize(Number(e.target.value))}
        >
          {PAGE_SIZES.map((s) => (
            <option key={s} value={s}>
              {s} / page
            </option>
          ))}
        </select>
        <button
          type="button"
          className="pf-pager-btn"
          disabled={page <= 1}
          onClick={() => onPage(page - 1)}
        >
          Prev
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            className={`pf-pager-btn ${p === page ? "active" : ""}`}
            onClick={() => onPage(p)}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          className="pf-pager-btn"
          disabled={page >= totalPages}
          onClick={() => onPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

/* ---------- help modal pieces ---------- */

// example: array of strings; a nested array is [text, boldResult, suffix?]
const ExampleLines = ({ lines }) => (
  <>
    {lines.map((l, i) =>
      Array.isArray(l) ? (
        <p key={i} className="mb-1">
          {l[0]} <strong>{l[1]}</strong>
          {l[2] ? ` ${l[2]}` : ""}
        </p>
      ) : (
        <p key={i} className="mb-1">
          {l}
        </p>
      ),
    )}
  </>
);

const Formula = ({ text }) => (
  <>
    <h6>Formula</h6>
    <p>{text}</p>
  </>
);

const Example = ({ lines }) => (
  <>
    <h6>Example</h6>
    <ExampleLines lines={lines} />
  </>
);

const Purpose = ({ text }) => (
  <>
    <h6>Purpose</h6>
    <p>{text}</p>
  </>
);

const HelpModal = ({ open, onClose }) => (
  <Modal
    open={open}
    onCancel={onClose}
    centered
    width={720}
    className="pf-modal"
    zIndex={2200}
    title="Patient Forms: Help Guide"
    footer={
      <Button type="primary" onClick={onClose}>
        Got it
      </Button>
    }
  >
    <div className="pf-help">
      {/* Guide 1 */}
      <p>{HELP.page}</p>
      <p>{HELP.tabLine}</p>

      <h6>KPI Calculation Explanation</h6>
      <ul>
        {HELP.kpis.map(([k, t]) => (
          <li key={k}>
            <strong>{k}</strong>: {t}
          </li>
        ))}
      </ul>

      <Formula text={HELP.formula} />
      <Example lines={HELP.example} />
      <Purpose text={HELP.purpose} />

      {/* Guides 1.1 - 1.6 */}
      <h6>KPI guides</h6>
      {HELP.guides.map((g) => (
        <details key={g.id} className="mb-2">
          <summary>
            <strong>{g.title}</strong>
          </summary>
          <p>{g.text}</p>
          <Formula text={g.formula} />
          <Example lines={[g.example]} />
          <Purpose text={g.purpose} />
        </details>
      ))}

      {/* Guide 1.7 */}
      <h6>{HELP.actions.title}</h6>
      <ul>
        {HELP.actions.items.map(([name, text, action]) => (
          <li key={name}>
            <strong>{name}</strong>: {text} <strong>{action}</strong>
          </li>
        ))}
      </ul>
      <Formula text={HELP.actions.formula} />
      <Example lines={[HELP.actions.example]} />
      <Purpose text={HELP.actions.purpose} />

      {/* Guide 1.8 */}
      <h6>1.8 Status badges</h6>
      <ul className="pf-help-badges">
        {HELP.badges.map(([cls, name, text]) => (
          <li key={name}>
            <span className={`pf-badge ${cls}`}>{name}</span>
            {text}
          </li>
        ))}
      </ul>

      <p>
        Open a number in <em>Forms To Be Sent</em> or <em>Forms Pending</em>,
        tick the patients and click <strong>Send forms</strong>. {HELP.dialog}
      </p>

      <h6>If a send fails</h6>
      <table className="pf-help-table">
        <thead>
          <tr>
            <th>Error from server</th>
            <th>What you see</th>
          </tr>
        </thead>
        <tbody>
          {HELP.failures.map(([a, b]) => (
            <tr key={a}>
              <td>{a}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h6>Good to know</h6>
      <ul>
        {HELP.goodToKnow.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  </Modal>
);

// thunk result -> { data, status } (handles wrapped / unwrapped responses)
const toBody = (res) => {
  if (res?.data?.rows || res?.status) return res; // { data, status }
  if (res?.rows) return { data: res, status: { isSuccess: true } };
  if (res?.data?.data?.rows) return res.data;
  return res || {};
};

const errText = (e) =>
  typeof e === "string" ? e : e?.message || "Something went wrong";

const EMPTY_FILTERS = {
  patient: "",
  appt: "",
  provider: "",
  form: "",
  status: "",
};

const PatientFormsCriticalDashboard = ({ onBadge }) => {
  const dispatch = useDispatch();
  const { inputFields: clinicId, setPatientInputFields } = useContext(Context);
  const { forms, isLoadingForms, formsError } = useSelector(
    (state) => state.patientFormsSlices,
  );
  const [collapsed, setCollapsed] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");
  const [helpOpen, setHelpOpen] = useState(false);

  // patient overview modal
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);

  const [summary, setSummary] = useState(null); // API `data`
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const reqId = useRef(0);

  // drill-down modal
  const [drill, setDrill] = useState(null); // { rowKey, bucketKey }
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [selected, setSelected] = useState([]); // distinct patientIds

  // send dialog
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogStep, setDialogStep] = useState("pick"); // pick | sending | done
  const [pickedForms, setPickedForms] = useState([]);
  const [progress, setProgress] = useState({ k: 0, n: 0 });
  const [results, setResults] = useState([]);
  const namesRef = useRef({});

  const showPatient = (p) => {
    setPatientInputFields(p?.patientId || p?.id);
    setSearchPatientOverviewModal(true);
  };

  // the one and only API call (dates are fixed by the backend)
  const loadSummary = useCallback(async () => {
    if (!clinicId) return;
    reqId.current += 1;
    const id = reqId.current;
    setIsLoading(true);
    setLoadError(null);
    try {
      const res = await dispatch(fetchFormsSummary({ clinicId })).unwrap();
      if (id !== reqId.current) return;
      const body = toBody(res);
      if (body.status && body.status.isSuccess === false) {
        setSummary(null);
        setLoadError(friendlyReason(body.status.errorMessage));
        return;
      }
      setSummary(body.data || null);
    } catch (e) {
      if (id === reqId.current) setLoadError(errText(e));
    } finally {
      if (id === reqId.current) setIsLoading(false);
    }
  }, [dispatch, clinicId]);

  const reloadAll = () => loadSummary();

  // clinic switch: reset + load forms for the send dialog
  useEffect(() => {
    if (!clinicId) return;
    dispatch(resetPatientForms());
    setSummary(null);
    setDrill(null);
    setSelected([]);
    dispatch(fetchClinicForms(clinicId));
  }, [clinicId, dispatch]);

  // clinic change / mount: load dashboard data
  useEffect(() => {
    loadSummary();
  }, [loadSummary]);

  useEffect(() => {
    if (summary) {
      setLastUpdated(moment.tz(TZ).format("MM/DD/YYYY"));
    }
  }, [summary]);

  // lookups: cellMap[rowKey][columnKey] = { count, patients }
  const cellMap = useMemo(() => {
    const m = {};
    ROWS.forEach((r) => {
      m[r.key] = {};
      BUCKETS.forEach((c) => {
        m[r.key][c.key] = { count: 0, patients: [] };
      });
    });
    (summary?.rows || []).forEach((row) => {
      if (!m[row.key]) return;
      (row.cells || []).forEach((cell) => {
        if (!m[row.key][cell.columnKey]) return;
        // already-submitted forms are not shown in Overdue
        if (isHiddenCell(row.key, cell.columnKey)) return;
        m[row.key][cell.columnKey] = {
          count: cell.count || 0,
          patients: cell.patients || [],
        };
      });
    });
    return m;
  }, [summary]);

  const totalMap = useMemo(() => {
    const t = {};
    (summary?.total?.cells || []).forEach((c) => {
      t[c.columnKey] = c.count;
    });

    (summary?.rows || []).forEach((row) => {
      (row.cells || []).forEach((cell) => {
        if (isHiddenCell(row.key, cell.columnKey)) {
          t[cell.columnKey] = Math.max(
            0,
            (t[cell.columnKey] || 0) - (cell.count || 0),
          );
        }
      });
    });

    return t;
  }, [summary]);

  useEffect(() => {
    if (summary && onBadge) onBadge(totalMap.today || 0);
  }, [summary, totalMap, onBadge]);
  const colMeta = useMemo(() => {
    const t = {};
    (summary?.columns || []).forEach((c) => {
      t[c.key] = c;
    });
    return t;
  }, [summary]);

  const colTip = (key) => {
    const c = colMeta[key];
    if (!c?.startDate || !c?.endDate) return "";
    const a = fmtRangeDate(c.startDate);
    const b = fmtRangeDate(c.endDate);
    return a === b ? a : `${a} – ${b}`;
  };

  const cols = BUCKETS;
  const colLoading = () => isLoading;
  const allZero = !!summary && cols.every((c) => (totalMap[c.key] || 0) === 0);

  // drill-down data
  const drillRow = drill ? ROWS.find((r) => r.key === drill.rowKey) : null;
  const drillBucket = drill
    ? BUCKETS.find((b) => b.key === drill.bucketKey)
    : null;
  const drillCell = drill ? cellMap[drill.rowKey][drill.bucketKey] : null;
  const selectable = !!drillRow?.selectable;
  const showForm = drill?.rowKey !== "formsToBeSent";
  const drillRows = useMemo(() => {
    if (!drill) return [];
    const has = (v, q) =>
      !q ||
      String(v || "")
        .toLowerCase()
        .includes(q.toLowerCase());
    return cellMap[drill.rowKey][drill.bucketKey].patients.filter(
      (r) =>
        has(r.patientName, filters.patient) &&
        has(fmtAppt(r.appointmentDate), filters.appt) &&
        has(r.providerName, filters.provider) &&
        has(r.formName, filters.form) &&
        has(statusText(r), filters.status),
    );
  }, [drill, cellMap, filters]);

  const pageRows = drillRows.slice((page - 1) * pageSize, page * pageSize);
  const pageIds = useMemo(
    () => [...new Set(pageRows.map((r) => r.patientId))],
    [pageRows],
  );
  const selectedOnPage = pageIds.filter((id) => selected.includes(id)).length;
  const allOnPage = pageIds.length > 0 && selectedOnPage === pageIds.length;

  // keep page valid after reloads / filtering
  useEffect(() => {
    const maxPage = Math.max(1, Math.ceil(drillRows.length / pageSize));
    if (page > maxPage) setPage(maxPage);
  }, [drillRows.length, page, pageSize]);

  const openDrill = (rowKey, bucketKey) => {
    setDrill({ rowKey, bucketKey });
    setPage(1);
    setFilters(EMPTY_FILTERS);
    setSelected([]);
  };

  const closeDrill = () => {
    setDrill(null);
    setSelected([]);
  };

  const setFilter = (k, v) => {
    setFilters((f) => ({ ...f, [k]: v }));
    setPage(1);
  };

  const toggleAll = () =>
    setSelected((prev) =>
      allOnPage
        ? prev.filter((id) => !pageIds.includes(id))
        : [...new Set([...prev, ...pageIds])],
    );
  const toggleOne = (id) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const exportCsv = () => {
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const head = ["Patient", "Appointment", "Provider", "Form", "Status"];
    const lines = drillRows.map((r) =>
      [
        r.patientName,
        fmtAppt(r.appointmentDate),
        r.providerName,
        r.formName,
        statusText(r),
      ]
        .map(esc)
        .join(","),
    );
    const csv = [head.map(esc).join(","), ...lines].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `patient-forms-${drill.rowKey}-${drill.bucketKey}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // send dialog
  const openDialog = () => {
    setPickedForms([]);
    setResults([]);
    setDialogStep("pick");
    setDialogOpen(true);
  };

  const doSend = async () => {
    const patientIds = [...selected];
    const allPatients = ROWS.flatMap((r) =>
      BUCKETS.flatMap((c) => cellMap[r.key][c.key].patients),
    );
    patientIds.forEach((id) => {
      const r = allPatients.find((x) => x.patientId === id);
      namesRef.current[id] = r?.patientName || `Patient ${id}`;
    });
    const out = [];
    setResults([]);
    setProgress({ k: 0, n: patientIds.length });
    setDialogStep("sending");

    for (let i = 0; i < patientIds.length; i += 1) {
      const patientId = patientIds[i];
      setProgress({ k: i + 1, n: patientIds.length });
      // eslint-disable-next-line no-await-in-loop
      const res = await dispatch(
        sendFormsToPatient({ clinicId, formIds: pickedForms, patientId }),
      ).unwrap();

      if (res.unauthorized) {
        window.location.href = "/login"; // TODO: your login route
        return;
      }
      if (res.ok) {
        out.push({ patientId, ok: true });
      } else {
        out.push({ patientId, ok: false, reason: friendlyReason(res.message) });
        if (isClinicSetupError(res.message)) {
          patientIds.slice(i + 1).forEach((id) =>
            out.push({
              patientId: id,
              ok: false,
              reason: friendlyReason(res.message),
            }),
          );
          break;
        }
      }
      setResults([...out]);
    }

    const failed = out.filter((r) => !r.ok).length;
    const sent = out.length - failed;

    if (failed === 0) {
      // all sent: close both modals, toast, fresh API call
      toast.success(
        `Forms sent successfully to ${sent} patient${sent === 1 ? "" : "s"}.`,
        { position: "top-right" },
      );
      setDialogOpen(false);
      setDialogStep("pick");
      setResults([]);
      setSelected([]);
      setDrill(null);
      reloadAll();
      return;
    }

    // some failed: keep the result dialog so the reasons are visible
    setResults(out);
    setDialogStep("done");
    toast.error(`${sent} sent, ${failed} failed. See details.`, {
      position: "top-right",
    });
  };

  const closeDialog = () => {
    if (dialogStep === "sending") return;
    const wasDone = dialogStep === "done";
    setDialogOpen(false);
    if (wasDone) {
      setSelected(results.filter((r) => !r.ok).map((r) => r.patientId)); // failed stay selected for retry
      reloadAll();
    }
  };

  return (
    <div className="pf-card">
      {/* header */}
      <div className="pf-card-head">
        <div>
          <div className="pf-card-title">Critical Actions Dashboard</div>
          <div className="pf-card-sub">{HELP.subtitle}</div>
          <div className="pf-card-sub">Last updated: {lastUpdated || "—"}</div>
        </div>
        <div className="pf-card-actions">
          <Tooltip title="Help">
            <Button
              icon={<QuestionCircleOutlined />}
              onClick={() => setHelpOpen(true)}
              aria-label="Help"
            />
          </Tooltip>
          <Tooltip title="Refresh">
            <Button
              icon={<ReloadOutlined />}
              onClick={reloadAll}
              disabled={isLoading}
            />
          </Tooltip>
          <Button
            icon={collapsed ? <DownOutlined /> : <UpOutlined />}
            onClick={() => setCollapsed((c) => !c)}
          />
        </div>
      </div>

      {loadError && (
        <Alert
          className="m-3"
          type="error"
          showIcon
          message={loadError}
          action={
            <Button size="small" onClick={loadSummary}>
              Retry
            </Button>
          }
        />
      )}

      {/* matrix */}
      {!collapsed && (
        <div className="pf-card-body">
          <table className="pf-matrix">
            <thead>
              <tr>
                <th className="pf-desc">Description</th>
                {cols.map((c) => (
                  <th key={c.key} className="pf-num">
                    <Tooltip title={colTip(c.key)}>
                      <span>{colMeta[c.key]?.label || c.label}</span>
                    </Tooltip>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((r) => (
                <tr key={r.key}>
                  <td className="pf-desc">
                    {r.label}
                    <Tooltip title={r.help}>
                      <InfoCircleOutlined className="pf-info" />
                    </Tooltip>
                  </td>
                  {cols.map((c) => {
                    const n = cellMap[r.key][c.key].count;
                    const hideZero =
                      r.key === "formsSubmitted" && c.key === "overdue";

                    return (
                      <td key={c.key} className="pf-num">
                        {colLoading(c.key) ? (
                          <Skeleton.Button active size="small" />
                        ) : hideZero ? null : n > 0 ? (
                          <button
                            type="button"
                            className={`pf-pill-num pf-pill-${c.cls}`}
                            onClick={() => openDrill(r.key, c.key)}
                          >
                            {n.toLocaleString()}
                          </button>
                        ) : (
                          <span className="pf-zero">0</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td className="pf-desc">Total</td>
                {cols.map((c) => (
                  <td key={c.key} className="pf-num">
                    {colLoading(c.key)
                      ? ""
                      : (totalMap[c.key] || 0).toLocaleString()}
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
          {allZero && !isLoading && (
            <p className="pf-muted m-3">
              No appointments or forms in this period.
            </p>
          )}
        </div>
      )}

      {/* help modal */}
      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />

      {/* drill-down modal */}
      <Modal
        open={!!drill}
        onCancel={closeDrill}
        width={960}
        centered
        destroyOnClose
        zIndex={2000}
        footer={null}
        className="pf-modal"
        title={
          drill
            ? `${drillRow.label} · ${drillBucket.label} (${(drillCell?.count || 0).toLocaleString()})`
            : ""
        }
      >
        <div className="pf-panel">
          <div className="pf-panel-bar">
            <span className="pf-panel-count">
              {drillRows.length.toLocaleString()} rows
            </span>
            {selectable && (
              <Tooltip
                title={selected.length === 0 ? "Select patients first" : ""}
              >
                <span>
                  <button
                    type="button"
                    className="pf-btn-outline"
                    disabled={selected.length === 0 || isLoadingForms}
                    onClick={openDialog}
                  >
                    <SendOutlined /> Send forms
                    {selected.length > 0 ? ` (${selected.length})` : ""}
                  </button>
                </span>
              </Tooltip>
            )}
            <button
              type="button"
              className="pf-btn-outline"
              onClick={exportCsv}
              disabled={drillRows.length === 0}
            >
              Export
            </button>
          </div>

          <div className="pf-table-wrap">
            <table className="pf-table">
              <thead>
                <tr>
                  {selectable && (
                    <th style={{ width: 40 }}>
                      <Checkbox
                        checked={allOnPage}
                        indeterminate={selectedOnPage > 0 && !allOnPage}
                        disabled={pageIds.length === 0}
                        onChange={toggleAll}
                      />
                    </th>
                  )}
                  <th>Patient</th>
                  <th>Appt Date</th>
                  <th>Provider</th>
                  {showForm && <th>Form</th>}
                  <th>Status</th>
                </tr>
                <tr className="pf-filter-row">
                  {selectable && <th />}
                  {[
                    ["patient", true],
                    ["appt", true],
                    ["provider", true],
                    ["form", showForm],
                    ["status", true],
                  ]
                    .filter(([, on]) => on)
                    .map(([k]) => (
                      <th key={k}>
                        <input
                          className="pf-search"
                          placeholder="Search..."
                          value={filters[k]}
                          onChange={(e) => setFilter(k, e.target.value)}
                        />
                      </th>
                    ))}
                </tr>
              </thead>
              <tbody>
                {pageRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={(selectable ? 1 : 0) + (showForm ? 5 : 4)}
                      className="pf-empty"
                    >
                      No patients in this cell.
                    </td>
                  </tr>
                ) : (
                  pageRows.map((r) => (
                    <tr key={r.documentLogId ?? `${r.patientId}-none`}>
                      {selectable && (
                        <td>
                          <Checkbox
                            checked={selected.includes(r.patientId)}
                            onChange={() => toggleOne(r.patientId)}
                          />
                        </td>
                      )}
                      <td className="pf-patient">
                        {r.patientName ? (
                          <span
                            role="button"
                            tabIndex={0}
                            title="Open patient details"
                            style={{
                              cursor: "pointer",
                              color: "#1677ff",
                            }}
                            onClick={() => showPatient(r)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                showPatient(r);
                              }
                            }}
                          >
                            {r.patientName}
                          </span>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td>
                        {fmtAppt(r.appointmentDate)}
                        {r.appointmentsInRange > 1 && (
                          <small className="pf-more">
                            {" "}
                            +{r.appointmentsInRange - 1} more
                          </small>
                        )}
                      </td>
                      <td>{r.providerName || "—"}</td>
                      {showForm && <td>{r.formName || "—"}</td>}
                      <td>
                        <StatusBadge row={r} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <Pager
          page={page}
          pageSize={pageSize}
          total={drillRows.length}
          onPage={setPage}
          onSize={(s) => {
            setPageSize(s);
            setPage(1);
          }}
        />
      </Modal>

      {/* send forms dialog */}
      <Modal
        open={dialogOpen}
        centered
        destroyOnClose
        zIndex={2100}
        className="pf-modal"
        maskClosable={dialogStep !== "sending"}
        closable={dialogStep !== "sending"}
        onCancel={closeDialog}
        title={dialogStep === "pick" ? "Send forms" : "Sending forms"}
        footer={
          dialogStep === "pick" ? (
            <>
              <Button onClick={closeDialog}>Cancel</Button>
              <Button
                type="primary"
                disabled={pickedForms.length === 0}
                onClick={doSend}
              >
                Send
              </Button>
            </>
          ) : dialogStep === "done" ? (
            <Button type="primary" onClick={closeDialog}>
              Close
            </Button>
          ) : null
        }
      >
        {dialogStep === "pick" && (
          <>
            <p className="pf-muted">
              {selected.length} patient{selected.length === 1 ? "" : "s"}{" "}
              selected
            </p>
            <p className="pf-help-line">
              <InfoCircleOutlined /> {HELP.dialog}
            </p>
            <p className="pf-choose">Choose forms</p>
            <div className="pf-form-list">
              <Checkbox.Group
                value={pickedForms}
                onChange={setPickedForms}
                options={forms.map((f) => ({ label: f.formName, value: f.id }))}
              />
              {formsError && (
                <Alert
                  type="error"
                  showIcon
                  message={formsError}
                  action={
                    <Button
                      size="small"
                      onClick={() => dispatch(fetchClinicForms(clinicId))}
                    >
                      Retry
                    </Button>
                  }
                />
              )}
              {!isLoadingForms && !formsError && forms.length === 0 && (
                <span className="pf-muted">
                  No forms are set up for this clinic.
                </span>
              )}
            </div>
          </>
        )}

        {dialogStep !== "pick" && (
          <>
            <p className="pf-muted">
              {dialogStep === "sending"
                ? `Sending ${progress.k} of ${progress.n}…`
                : `${results.filter((r) => r.ok).length} sent, ${results.filter((r) => !r.ok).length} failed`}
            </p>
            <ul className="pf-results">
              {results.map((r) => (
                <li key={r.patientId}>
                  {namesRef.current[r.patientId] || r.patientId}:{" "}
                  {r.ok ? "Sent" : r.reason}
                </li>
              ))}
            </ul>
          </>
        )}
      </Modal>

      {/* patient overview modal */}
      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        isOpd={false}
      />
    </div>
  );
};

export default PatientFormsCriticalDashboard;
