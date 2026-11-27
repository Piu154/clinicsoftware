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

/* ---------- help text (copied from the design doc) ---------- */
const HELP = {
  subtitle: "",
  page: "This page shows the appointments in the selected dates and whether each patient has been sent their patient forms and sent them back. Select patients who have not received forms (or have not returned them) and send the forms by SMS and email in one click. Forms the patient fills in show up here automatically.",
  dates:
    "Choose the appointment dates to look at. Forms count as sent or received on the day it happened, so pick a range that includes today to see forms you just sent.",
  table:
    "Each row is a form status and each column is when the patient's appointment is. Click any number to see the patients behind it. Overdue means the appointment date is before today.",
  dialog:
    "Choose which forms to send. Each patient gets a personal link by SMS and email.",
  todayNote: "Sent forms will appear in a date range that includes today.",
  goodToKnow: [
    "A patient needs a valid email address to receive forms (SMS is extra, when there is a phone number).",
    "Each form is sent separately; sending again creates a new link, and old links keep working.",
    "Forms are linked to the patient, not to one specific appointment.",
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
const BUCKETS = [
  { key: "today", label: "Today" },
  { key: "yesterday", label: "Yesterday" },
  { key: "d2to7", label: "2-7 Days Ago" },
  { key: "d8to14", label: "8-14 Days Ago" },
  { key: "d15plus", label: "15+ Days Ago" },
];
const COLS = [
  ...BUCKETS,
  { key: "overdue", label: "Overdue" },
  // { key: "all", label: "Total" },
];
const ROWS = [
  {
    key: "notSent",
    label: "Forms To Be Sent",
    help: "Patients with an appointment who have not been sent any form. Select them and send forms.",
    match: (s) => s === "NotSent",
    selectable: true,
  },
  {
    key: "pending",
    label: "Forms Pending (Not Returned)",
    help: "Forms were sent but the patient has not filled them in yet. You can send them again.",
    match: (s) => s === "Pending",
    selectable: true,
  },
  {
    key: "submitted",
    label: "Forms Submitted",
    help: "Forms the patient filled in and sent back. No action needed.",
    match: (s) => s === "Submitted" || s === "SubmittedUnsolicited",
    selectable: false,
  },
];

const todayStr = () => moment.tz(TZ).format(FMT);

// appointmentDate has no tz: parse as local, no conversion
const fmtAppt = (v) => (v ? moment(v).format(APPT_FMT) : "—");
const fmtDate = (v) => (v ? moment(v).format("MMM D") : "");

const bucketOf = (apptStr) => {
  const d = moment(apptStr).startOf("day");
  const t = moment(todayStr());
  const ago = t.diff(d, "days"); // 0 = today, positive = past
  if (ago < 0) return null; // future: not shown
  if (ago === 0) return "today";
  if (ago === 1) return "yesterday";
  if (ago <= 7) return "d2to7";
  if (ago <= 14) return "d8to14";
  return "d15plus";
};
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
    case "Pending":
      return `Sent ${fmtDate(r.createdOn)}. Waiting for the patient to fill it in.`;
    case "Submitted":
      return `The patient filled in this form on ${fmtDate(r.modifiedOn)}.`;
    default:
      return "The patient filled in this form without a send being recorded (for example, a link shared another way).";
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

const HelpModal = ({ open, onClose }) => (
  <Modal
    open={open}
    onCancel={onClose}
    centered
    width={680}
    className="pf-modal"
    zIndex={2200}
    title="Patient Forms: Help"
    footer={
      <Button type="primary" onClick={onClose}>
        Got it
      </Button>
    }
  >
    <div className="pf-help">
      <p>{HELP.page}</p>

      <h6>Dates</h6>
      <p>{HELP.dates}</p>

      <h6>Reading the table</h6>
      <p>{HELP.table}</p>
      <ul>
        {ROWS.map((r) => (
          <li key={r.key}>
            <strong>{r.label}:</strong> {r.help}
          </li>
        ))}
      </ul>

      <h6>Status badges</h6>
      <ul className="pf-help-badges">
        <li>
          <span className="pf-badge red">Not sent</span>
          No form has been sent to this patient yet.
        </li>
        <li>
          <span className="pf-badge amber">Pending 3d</span>
          Sent (date). Waiting for the patient to fill it in. The number is the
          days since it was sent.
        </li>
        <li>
          <span className="pf-badge green">Submitted</span>
          The patient filled in this form (date shown).
        </li>
        <li>
          <span className="pf-badge gray">Received</span>
          The patient filled in this form without a send being recorded (for
          example, a link shared another way).
        </li>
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

const EMPTY_FILTERS = {
  patient: "",
  appt: "",
  provider: "",
  form: "",
  status: "",
};

const PatientFormsCriticalDashboard = () => {
  const dispatch = useDispatch();
  const { inputFields: clinicId, startDate, endDate } = useContext(Context);
  const {
    forms,
    isLoadingForms,
    formsError,
    summary,
    isLoadingSummary,
    summaryError,
    PatientsNoNtApp,
    CampaignResult,
  } = useSelector((state) => state.patientFormsSlices);
  // console.log("PatientsNoNtApp", PatientsNoNtApp);
  // console.log("CampaignResult", CampaignResult);
  // console.log("forms", forms);
  // console.log("summary", summary);
  // console.log("CampaignResult", CampaignResult);
  const [collapsed, setCollapsed] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");
  const [helpOpen, setHelpOpen] = useState(false);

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

  const includesToday =
    !!startDate &&
    !!endDate &&
    startDate <= todayStr() &&
    todayStr() <= endDate;

  const loadSummary = useCallback(() => {
    if (!clinicId || !startDate || !endDate) return;
    dispatch(fetchFormsSummary({ clinicId, startDate, endDate }));
  }, [dispatch, clinicId, startDate, endDate]);

  // clinic switch: reset + load forms (A)
  useEffect(() => {
    if (!clinicId) return;
    dispatch(resetPatientForms());
    setDrill(null);
    setSelected([]);
    dispatch(fetchClinicForms(clinicId));
  }, [clinicId, dispatch]);

  // clinic or date change: load dashboard data (B)
  useEffect(() => {
    loadSummary();
  }, [loadSummary]);

  useEffect(() => {
    if (summary) setLastUpdated(moment.tz(TZ).format("h:mm A"));
  }, [summary]);

  const rows = summary?.patientDetails || [];

  const matrix = useMemo(() => {
    const m = {};
    ROWS.forEach((r) => {
      m[r.key] = {};
      COLS.forEach((c) => {
        m[r.key][c.key] = [];
      });
    });
    rows.forEach((r) => {
      const def = ROWS.find((x) => x.match(r.formStatus));
      if (!def || !r.appointmentDate) return;
      const b = bucketOf(r.appointmentDate);
      if (!b) return; // future: not shown
      m[def.key][b].push(r);
      if (b !== "today") m[def.key].overdue.push(r); // all past appointments
    });
    return m;
  }, [rows]);

  const distinct = (list) => new Set(list.map((r) => r.patientId)).size;
  const colTotal = (key) => distinct(ROWS.flatMap((r) => matrix[r.key][key]));

  // drill-down data
  const drillRow = drill ? ROWS.find((r) => r.key === drill.rowKey) : null;
  const drillBucket = drill
    ? COLS.find((b) => b.key === drill.bucketKey)
    : null;
  const selectable = !!drillRow?.selectable;
  const showForm = drill?.rowKey !== "notSent";
  const drillRows = useMemo(() => {
    if (!drill) return [];
    const has = (v, q) =>
      !q ||
      String(v || "")
        .toLowerCase()
        .includes(q.toLowerCase());
    return matrix[drill.rowKey][drill.bucketKey].filter(
      (r) =>
        has(r.patientName, filters.patient) &&
        has(fmtAppt(r.appointmentDate), filters.appt) &&
        has(r.providerName, filters.provider) &&
        has(r.formName, filters.form) &&
        has(statusText(r), filters.status),
    );
  }, [drill, matrix, filters]);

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
    patientIds.forEach((id) => {
      const r = rows.find((x) => x.patientId === id);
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
      loadSummary();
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
      loadSummary();
    }
  };

  const sentCount = results.filter((r) => r.ok).length;
  const failedCount = results.length - sentCount;
  const loading = isLoadingSummary;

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
              onClick={loadSummary}
              disabled={loading}
            />
          </Tooltip>
          <Button
            icon={collapsed ? <DownOutlined /> : <UpOutlined />}
            onClick={() => setCollapsed((c) => !c)}
          />
        </div>
      </div>

      {summaryError && (
        <Alert
          className="m-3"
          type="error"
          showIcon
          message={summaryError}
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
                {COLS.map((c) => (
                  <th key={c.key} className="pf-num">
                    {c.label}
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
                  {COLS.map((c) => {
                    const n = distinct(matrix[r.key][c.key]);
                    return (
                      <td key={c.key} className="pf-num">
                        {loading ? (
                          <Skeleton.Button active size="small" />
                        ) : n > 0 ? (
                          <button
                            type="button"
                            className={`pf-pill-num pf-pill-${c.key}`}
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
                {COLS.map((c) => (
                  <td key={c.key} className="pf-num">
                    {loading ? "" : colTotal(c.key).toLocaleString()}
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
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
        title={drill ? `${drillRow.label} · ${drillBucket.label}` : ""}
      >
        <div className="pf-panel">
          <div className="pf-panel-bar">
            <span className="pf-panel-count">
              {distinct(drillRows).toLocaleString()} patients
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
                      No patients in this cell for the selected dates.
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
                      <td className="pf-patient">{r.patientName || "—"}</td>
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
            {!includesToday && (
              <Alert
                className="mt-3"
                type="info"
                showIcon
                message={HELP.todayNote}
              />
            )}
          </>
        )}

        {/* {(dialogStep === "sending" || dialogStep === "done") && (
          <>
            <p className="pf-muted">
              Sending {progress.k} of {progress.n}…
            </p>
            <div className="pf-bar">
              <div
                className="pf-bar-fill blue"
                style={{
                  width:
                    dialogStep === "done"
                      ? "100%"
                      : `${(progress.k / (progress.n || 1)) * 100}%`,
                }}
              />
            </div>
          </>
        )} */}

        {/* {dialogStep === "done" && (
          <>
            <p className="fw mt-3">
              Done: {sentCount} sent, {failedCount} failed
            </p>
            <ul className="pf-results">
              {results.map((r) => (
                <li key={r.patientId} className={r.ok ? "ok" : "fail"}>
                  <span>
                    {r.ok ? "✓" : "✕"} {namesRef.current[r.patientId]}
                  </span>
                  <span>{r.ok ? "Sent" : "Failed"}</span>
                  {!r.ok && <small>{r.reason}</small>}
                </li>
              ))}
            </ul>
            {!includesToday && (
              <Alert type="info" showIcon message={HELP.todayNote} />
            )}
          </>
        )} */}
      </Modal>
    </div>
  );
};

export default PatientFormsCriticalDashboard;
