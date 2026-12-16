import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useDispatch } from "react-redux";
import { Alert, Button, Modal, Pagination, Skeleton, Tooltip } from "antd";
import {
  InfoCircleOutlined,
  QuestionCircleOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import moment from "moment-timezone";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { AppointmentAnalysisData } from "./PatientFormsSlice";
import { useColumnFilters, FilterRow } from "./ColumnFilters";
import {
  AP_CSS,
  PatientNameLink,
  downloadCsv,
  errText,
  fmtAppt,
  telHref,
  toBody,
} from "./AppointmentShared";

const TZ = "America/Chicago";
const DAY = "YYYY-MM-DD";
const PAGE_SIZE = 25;

const COLORS = {
  completed: "#0AAC23",
  failed: "#DC3C3D",
  cancelled: "#F18A59",
  unresolved: "#A7ADB8",
  scheduled: "#84B9F3",
};
const SERIES = [
  ["completed", "Completed"],
  ["failed", "Failed"],
  ["cancelled", "Cancelled"],
  ["unresolved", "Unresolved"],
  ["scheduled", "Scheduled"],
];
const TILE_KEYS = [
  "appointments",
  "completed",
  "failedPercentage",
  "cancelledPercentage",
  "unresolved",
  "scheduledProduction",
];
const ARROW = { Up: "▲", Down: "▼", Flat: "–" };
const ASSESS = {
  Positive: "#10b981",
  Negative: "#ef4444",
  Neutral: "#94a3b8",
};

const PRESETS = [
  ["last", "Last month"],
  ["this", "This month"],
  ["3", "Last 3 months"],
  ["6", "Last 6 months"],
  ["12", "Last 12 months"],
  ["custom", "Custom"],
];

const presetRange = (key) => {
  const now = moment.tz(TZ);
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

const n = (v) => Number(v || 0).toLocaleString("en-US");
const money = (v, cents) =>
  `$${Number(v || 0).toLocaleString("en-US", {
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  })}`;
const pct = (v) => `${Number(v || 0).toFixed(1)}%`;
const d10 = (v) => String(v || "").slice(0, 10);
const fmtD = (v) => (v ? moment(d10(v), DAY).format("MM/DD/YYYY") : "");
const sumOf = (item) => SERIES.reduce((s, [k]) => s + (item?.[k] || 0), 0);

const kpiValue = (k, v) =>
  k.unit === "Percent" ? pct(v) : k.unit === "Currency" ? money(v) : n(v);

const changeText = (k) => {
  if (k.unit === "Percent") {
    return k.change == null
      ? ""
      : `${k.change >= 0 ? "+" : "−"}${Math.abs(k.change).toFixed(1)} pts`;
  }

  const v = k.changePercentPerDay ?? k.changePercent;

  return v == null ? "" : `${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(1)}%`;
};

const isWholeMonth = (s, e) => {
  const a = moment(d10(s), DAY);
  const b = moment(d10(e), DAY);

  return a.date() === 1 && b.isSame(a.clone().endOf("month"), "day");
};

const CALL_COLS = [
  { key: "name", label: "Patient", get: (p) => p.patientName },
  { key: "phone", label: "Phone", get: (p) => p.phone },
  { key: "date", label: "Date", type: "date", get: (p) => p.appointmentDate },
  { key: "provider", label: "Provider", get: (p) => p.providerName },
  {
    key: "new",
    label: "New",
    type: "select",
    options: ["Yes", "No"],
    get: (p) => (p.isNewPatient ? "Yes" : "No"),
  },
  {
    key: "prod",
    label: "Production",
    type: "min",
    get: (p) => p.scheduledProduction,
  },
];
const NO_ROWS = [];

const HELP_TEXT = [
  [
    "Completed",
    "the patient came. Marked Complete, or still Scheduled but the patient had a completed procedure that day.",
  ],
  ["Failed", "marked Broken in Open Dental (no-show or late cancellation)."],
  ["Cancelled", "moved to the Unscheduled list."],
  [
    "Unresolved",
    "the day has passed, the appointment is still Scheduled and there was no completed procedure. Usually a no-show nobody marked: set it to Broken or Complete in Open Dental.",
  ],
  ["Scheduled", "today or later, still to come."],
  [
    "Pre-appointment",
    "the patient left the visit with the next appointment already booked. The success rate is how many of those the patient kept.",
  ],
];

const Stack = ({ item, max, asPct, height = 120, width = 26, title }) => {
  const total = sumOf(item);
  const base = asPct ? total : max;

  return (
    <span className="aa-stack" style={{ height, width }} title={title}>
      {SERIES.map(([k]) => {
        const v = item?.[k] || 0;

        if (!v) return null;

        return (
          <span
            key={k}
            className="aa-seg"
            style={{
              height: `${base ? (v / base) * 100 : 0}%`,
              background: COLORS[k],
            }}
          />
        );
      })}
    </span>
  );
};

const tipText = (cur, prev) => {
  const line = (x) =>
    `${x.name}: ${SERIES.map(([k, l]) => `${l} ${n(x[k])}`).join(", ")}`;

  return prev ? `${line(cur)}\nvs ${line(prev)}` : line(cur);
};

const MiniChart = ({ rows, asPct }) => {
  const max = Math.max(1, ...rows.map(sumOf));

  return (
    <div className="aa-mini">
      {rows.map((r) => (
        <div key={r.key} className="aa-mini-col">
          <Stack
            item={r}
            max={max}
            asPct={asPct}
            height={90}
            width={16}
            title={tipText(r)}
          />
          <span className="aa-mini-l">{r.name}</span>
        </div>
      ))}
    </div>
  );
};

// columns of the two tables; a tile opens the table sorted by its column
const BREAK_COLS = [
  ["appointments", "Appointments", (r) => n(r.appointments)],
  ["completed", "Completed", (r) => n(r.completed)],
  ["failed", "Failed", (r) => n(r.failed)],
  ["failedPercentage", "Failed %", (r) => pct(r.failedPercentage)],
  ["cancelled", "Cancelled", (r) => n(r.cancelled)],
  ["cancelledPercentage", "Cancelled %", (r) => pct(r.cancelledPercentage)],
  ["unresolved", "Unresolved", (r) => n(r.unresolved)],
  ["scheduled", "Scheduled", (r) => n(r.scheduled)],
  [
    "scheduledProduction",
    "Production",
    (r) => money(r.scheduledProduction, true),
  ],
];

const BreakdownTable = ({ rows, first, focus, onFocus }) => {
  const sorted = useMemo(
    () =>
      focus
        ? [...rows].sort((x, y) => (y[focus] || 0) - (x[focus] || 0))
        : rows,
    [rows, focus],
  );

  return (
    <div className="ap-tw">
      <table className="ap-table">
        <thead>
          <tr>
            <th>{first}</th>
            {BREAK_COLS.map(([key, label]) => (
              <th
                key={key}
                className="sortable"
                tabIndex={0}
                aria-sort={focus === key ? "descending" : "none"}
                style={focus === key ? { background: "#eef2ff" } : undefined}
                onClick={() => onFocus(key)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onFocus(key);
                }}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.length === 0 ? (
            <tr>
              <td colSpan={BREAK_COLS.length + 1} className="ap-empty">
                No data.
              </td>
            </tr>
          ) : (
            sorted.map((r) => (
              <tr key={r.key}>
                <td>{r.name}</td>
                {BREAK_COLS.map(([key, , render]) => (
                  <td
                    key={key}
                    style={{
                      background: focus === key ? "#f5f8ff" : undefined,
                      fontWeight: focus === key ? 600 : undefined,
                      color:
                        key === "failedPercentage" && r.failedPercentage >= 30
                          ? COLORS.failed
                          : undefined,
                    }}
                  >
                    {render(r)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

const HelpModal = ({ open, onClose, definitions }) => (
  <Modal
    open={open}
    onCancel={onClose}
    centered
    width={720}
    className="pf-modal"
    zIndex={2200}
    title="Appointment Analysis: Help Guide"
    footer={
      <Button type="primary" onClick={onClose}>
        Got it
      </Button>
    }
  >
    <div className="pf-help">
      <p>
        What happened to the clinic's appointments in the period you choose,
        compared with an earlier period: how many were completed, failed,
        cancelled or are still open, and whether patients came back after a
        failed appointment.
      </p>

      <h6>The words on this screen</h6>
      <ul>
        {HELP_TEXT.map(([k, t]) => (
          <li key={k}>
            <strong>{k}</strong>: {t}
          </li>
        ))}
      </ul>

      <h6>How to use it</h6>
      <ul>
        <li>
          Pick a period (default: last month) and what to compare it with.
        </li>
        <li>
          Tiles: red is worse than the earlier period, green is better, grey is
          no real change.
        </li>
        <li>
          "After a failed or cancelled appointment" shows how many patients came
          back. The red box opens the list of patients to call.
        </li>
        <li>
          "By when scheduled" shows that appointments booked far ahead fail more
          often: confirm those first.
        </li>
      </ul>

      <h6>Good to know</h6>
      <ul>
        <li>Figures come from Open Dental and refresh every few minutes.</li>
        <li>
          When the period includes today, the tiles compare complete days only
          (up to yesterday).
        </li>
        <li>Appointments deleted in Open Dental can still be counted.</li>
      </ul>

      {definitions && Object.keys(definitions).length > 0 && (
        <>
          <h6>Definitions used by the report</h6>
          <ul>
            {Object.entries(definitions).map(([k, t]) => (
              <li key={k}>
                <strong>{k}</strong>: {t}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  </Modal>
);

const AppointmentAnalysisTab = ({ onBadge }) => {
  const dispatch = useDispatch();
  const { inputFields: clinicId, setPatientInputFields } = useContext(Context);

  // filters
  const [preset, setPreset] = useState("last");
  const [custom, setCustom] = useState(() => {
    const [a, b] = presetRange("last");

    return { start: a.format(DAY), end: b.format(DAY) };
  });
  const [compareTo, setCompareTo] = useState("PreviousPeriod");
  const [groupBy, setGroupBy] = useState("Auto");
  const [providerId, setProviderId] = useState("");
  const [providers, setProviders] = useState([]);

  // data
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);

  // ui
  const [asPct, setAsPct] = useState(false);
  const [focus, setFocus] = useState(null);
  const [showList, setShowList] = useState(false);
  const [page, setPage] = useState(1);
  const [helpOpen, setHelpOpen] = useState(false);
  const [patientModal, setPatientModal] = useState(false);

  const listRef = useRef(null);
  const tableRef = useRef(null);
  const reqId = useRef(0);

  const range = useMemo(() => {
    if (preset === "custom") return { start: custom.start, end: custom.end };

    const [a, b] = presetRange(preset);

    return { start: a.format(DAY), end: b.format(DAY) };
  }, [preset, custom]);

  const rangeErr = useMemo(() => {
    if (!range.start || !range.end) return "Pick a start and an end date.";

    const a = moment(range.start, DAY);
    const b = moment(range.end, DAY);

    if (a.isAfter(b)) return "The start date must not be after the end date.";
    if (b.diff(a, "days") + 1 > 366)
      return "Please choose a range of 366 days or less.";
    if (a.isAfter(moment.tz(TZ), "day"))
      return "The start date must not be in the future.";

    return null;
  }, [range]);

  // the provider list is taken from an unfiltered answer, so it stays complete
  useEffect(() => {
    if (data && !providerId) {
      setProviders(
        (data.byProvider || []).map((p) => ({ key: p.key, name: p.name })),
      );
    }
  }, [data, providerId]);

  // another clinic has other providers
  useEffect(() => {
    setProviderId("");
    setProviders([]);
  }, [clinicId]);

  const load = useCallback(async () => {
    if (!clinicId || rangeErr) return;

    const id = ++reqId.current;
    setIsLoading(true);
    setLoadError(null);

    try {
      const res = await dispatch(
        AppointmentAnalysisData({
          clinicId,
          startDate: range.start,
          endDate: range.end,
          compareTo,
          groupBy: groupBy === "Auto" ? undefined : groupBy,
          providerId: providerId || undefined,
        }),
      ).unwrap();

      if (id !== reqId.current) return; // stale response

      if (res?.status?.isSuccess) {
        setData(res.data);
      } else {
        setData(null);
        setLoadError(res?.status?.errorMessage || "Could not load data.");
      }
    } catch (err) {
      if (id !== reqId.current) return;
      setData(null);
      setLoadError(typeof err === "string" ? err : "Could not load data.");
    } finally {
      if (id === reqId.current) setIsLoading(false);
    }
  }, [
    dispatch,
    clinicId,
    rangeErr,
    range.start,
    range.end,
    compareTo,
    groupBy,
    providerId,
  ]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    setPage(1);
  }, [data]);

  // tab badge = failed appointments with no follow-up (all providers only)
  useEffect(() => {
    if (data && onBadge && data.providerId == null) {
      onBadge(data.summary?.followUp?.failedNoFollowUp ?? 0);
    }
  }, [data, onBadge]);

  const showPatient = (p) => {
    setPatientInputFields(p?.patientId ?? p?.opdPatNum);
    setPatientModal(true);
  };

  const s = data?.summary;
  const a = s?.appointments;
  const kpiByKey = useMemo(() => {
    const m = {};
    (data?.kpis || []).forEach((k) => {
      m[k.key] = k;
    });
    return m;
  }, [data]);

  const trend = useMemo(() => data?.trend || [], [data]);
  const compTrend = useMemo(() => data?.comparisonTrend || [], [data]);
  const trendMax = Math.max(1, ...trend.map(sumOf));
  const usedSeries = SERIES.filter(([k]) => trend.some((t) => t[k] > 0));

  const whenRows = data?.byWhenScheduled || [];
  const whenMax = Math.max(1, ...whenRows.map((r) => r.appointments || 0));

  const callRows = data?.failedNoFollowUp || NO_ROWS;
  const { filters, setFilter, filtered } = useColumnFilters(
    callRows,
    CALL_COLS,
  );
  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openList = () => {
    setShowList(true);
    requestAnimationFrame(() => {
      listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const exportCsv = () =>
    downloadCsv(
      "failed-no-follow-up.csv",
      [
        "Patient",
        "Phone",
        "Appointment",
        "Provider",
        "New patient",
        "Production",
      ],
      filtered.map((p) => [
        p.patientName,
        p.phone,
        fmtAppt(p.appointmentDate),
        p.providerName,
        p.isNewPatient ? "Yes" : "No",
        p.scheduledProduction,
      ]),
    );

  // click a tile: scroll to the tables, sorted by that column (click again to clear)
  const focusTable = (key) => {
    if (focus === key) {
      setFocus(null);
      return;
    }

    setFocus(key);
    requestAnimationFrame(() => {
      tableRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const focusLabel = BREAK_COLS.find(([key]) => key === focus)?.[1];

  const pre = s?.preAppointment;
  const succ = pre?.success;
  const fu = s?.followUp;
  const due = succ?.due || 0;
  const seg = (v) => (due ? `${(v / due) * 100}%` : "0%");

  return (
    <div className="pf-card">
      <style>{AP_CSS}</style>
      <style>{`
        .aa-filters{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;margin-bottom:12px}
        .aa-f{display:flex;flex-direction:column;gap:2px;font-size:11px;color:#64748b;font-weight:600}
        .aa-f select,.aa-f input{border:1px solid #d1d5db;border-radius:6px;padding:4px 8px;font-size:13px;background:#fff;color:#0f172a;font-weight:400}
        .aa-tiles{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-bottom:14px}
        .aa-tile{background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:12px 14px;min-width:0}
        .aa-tl{font-size:12px;color:#475569}
        .aa-tv{font-size:24px;font-weight:700;color:#0f172a;line-height:1.2}
        .aa-ts{font-size:11px;color:#64748b;display:flex;gap:6px;flex-wrap:wrap}
        .aa-click{cursor:pointer;transition:box-shadow .15s ease}
        .aa-click:hover{box-shadow:0 4px 12px rgba(37,99,235,.15)}
        .aa-click:focus-visible{outline:2px solid #2563eb;outline-offset:2px}
        .aa-click.on{border-color:#2563eb;background:#f5f8ff}
        .aa-panel{border:1px solid #e5e7eb;border-radius:12px;padding:12px 14px;min-width:0;margin-bottom:14px;background:#fff}
        .aa-h{font-weight:700;font-size:15px;color:#0f172a;margin-bottom:6px;display:flex;align-items:center;gap:6px;justify-content:space-between;flex-wrap:wrap}
        .aa-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}
        .aa-three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
        .aa-bars{display:flex;gap:14px;align-items:flex-end;overflow-x:auto;padding:6px 2px 2px}
        .aa-bar{display:flex;flex-direction:column;align-items:center;gap:3px;min-width:70px}
        .aa-stack{display:flex;flex-direction:column-reverse;justify-content:flex-start;background:#f8fafc}
        .aa-seg{display:block;width:100%;box-sizing:border-box;border-top:1px solid #fff;border-bottom:1px solid #fff}
        .aa-bt{font-size:11px;font-weight:700;color:#0f172a}
        .aa-bl{font-size:10px;color:#64748b;text-align:center;white-space:nowrap}
        .aa-legend{display:flex;gap:12px;flex-wrap:wrap;font-size:12px;color:#475569}
        .aa-dot{display:inline-block;width:9px;height:9px;border-radius:2px;margin-right:4px}
        .aa-toggle button{border:1px solid #d1d5db;background:#fff;padding:2px 10px;font-size:12px;font-weight:600;color:#475569;cursor:pointer}
        .aa-toggle button:first-child{border-radius:6px 0 0 6px}
        .aa-toggle button:last-child{border-radius:0 6px 6px 0;border-left:0}
        .aa-toggle button.on{background:#2563eb;border-color:#2563eb;color:#fff}
        .aa-row{display:flex;justify-content:space-between;gap:8px;font-size:13px;padding:3px 0;color:#334155}
        .aa-row b{color:#0f172a}
        .aa-track{display:flex;height:12px;border-radius:4px;overflow:hidden;background:#f1f5f9;margin:6px 0 4px}
        .aa-red{width:100%;text-align:left;border:1px solid #fecaca;background:#fef2f2;color:#b91c1c;border-radius:8px;padding:8px 10px;font-size:13px;font-weight:600;cursor:pointer;margin-top:8px}
        .aa-w{display:grid;grid-template-columns:90px 1fr 52px;gap:8px;align-items:center;font-size:12px;padding:3px 0}
        .aa-wt{height:12px;background:#f1f5f9;border-radius:4px}
        .aa-wf{height:100%;border-radius:4px}
        .aa-mini{display:flex;gap:6px;align-items:flex-end;overflow-x:auto;padding-top:4px}
        .aa-mini-col{display:flex;flex-direction:column;align-items:center;gap:2px}
        .aa-mini-l{font-size:9px;color:#64748b;white-space:nowrap}
        @media (max-width:1199px){.aa-tiles{grid-template-columns:repeat(3,minmax(0,1fr))}}
        @media (max-width:991px){.aa-two,.aa-three{grid-template-columns:minmax(0,1fr)}}
        @media (max-width:575px){.aa-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}}
      `}</style>

      <div className="pf-card-head">
        <div>
          <div className="pf-card-title">Appointment Analysis</div>
          <div className="pf-card-sub">
            {data
              ? `${fmtD(data.startDate)} – ${fmtD(data.endDate)} vs ${fmtD(data.comparisonStartDate)} – ${fmtD(data.comparisonEndDate)}${data.providerName ? ` · ${data.providerName}` : ""}`
              : "What happened to the clinic's appointments, and who needs a call?"}
          </div>
        </div>

        <div className="pf-card-actions">
          <Tooltip title="Help">
            <Button
              icon={<QuestionCircleOutlined />}
              aria-label="Help"
              onClick={() => setHelpOpen(true)}
            />
          </Tooltip>
          <Tooltip title="Refresh">
            <Button
              icon={<ReloadOutlined />}
              aria-label="Refresh"
              onClick={load}
              disabled={isLoading || !!rangeErr}
            />
          </Tooltip>
        </div>
      </div>

      <div className="ap-body">
        {/* filters */}
        <div className="aa-filters">
          <label className="aa-f">
            Period
            <select value={preset} onChange={(e) => setPreset(e.target.value)}>
              {PRESETS.map(([k, l]) => (
                <option key={k} value={k}>
                  {l}
                </option>
              ))}
            </select>
          </label>

          {preset === "custom" && (
            <>
              <label className="aa-f">
                From
                <input
                  type="date"
                  value={custom.start}
                  onClick={(e) => e.currentTarget.showPicker?.()}
                  onChange={(e) =>
                    setCustom((c) => ({ ...c, start: e.target.value }))
                  }
                />
              </label>
              <label className="aa-f">
                To
                <input
                  type="date"
                  value={custom.end}
                  onClick={(e) => e.currentTarget.showPicker?.()}
                  onChange={(e) =>
                    setCustom((c) => ({ ...c, end: e.target.value }))
                  }
                />
              </label>
            </>
          )}

          <label className="aa-f">
            Compare to
            <select
              value={compareTo}
              onChange={(e) => setCompareTo(e.target.value)}
            >
              <option value="PreviousPeriod">Previous period</option>
              <option value="LastYear">Last year</option>
            </select>
          </label>

          <label className="aa-f">
            Group by
            <select
              value={groupBy}
              onChange={(e) => setGroupBy(e.target.value)}
            >
              <option value="Auto">Auto</option>
              <option value="Day">Day</option>
              <option value="Week">Week</option>
              <option value="Month">Month</option>
            </select>
          </label>

          <label className="aa-f">
            Provider
            <select
              value={providerId}
              onChange={(e) => setProviderId(e.target.value)}
            >
              <option value="">All providers</option>
              {providers.map((p) => (
                <option key={p.key} value={p.key}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        {rangeErr && <Alert type="warning" showIcon message={rangeErr} />}

        {loadError && (
          <Alert
            type="error"
            showIcon
            message={loadError}
            action={
              <Button size="small" onClick={load}>
                Retry
              </Button>
            }
          />
        )}

        {isLoading && !data ? (
          <Skeleton active paragraph={{ rows: 10 }} />
        ) : !data ? (
          !loadError &&
          !rangeErr && <div className="ap-note">No data for this range.</div>
        ) : (
          <div style={{ opacity: isLoading ? 0.6 : 1 }}>
            {data.isPartialPeriod && (
              <div className="ap-note" style={{ marginTop: 0 }}>
                Comparison up to {fmtD(data.dataThrough)} (today is not finished
                yet).
              </div>
            )}

            {a?.appointments === 0 ? (
              <div className="ap-note">No appointments in this period.</div>
            ) : (
              <>
                {/* tiles */}
                <div className="aa-tiles">
                  {TILE_KEYS.map((key) => {
                    const k = kpiByKey[key];

                    if (!k) return null;

                    const whole = isWholeMonth(
                      data.comparisonStartDate,
                      data.comparisonEndDate,
                    );
                    const prevLabel = whole
                      ? moment(d10(data.comparisonStartDate), DAY).format("MMM")
                      : "prev.";

                    return (
                      <div
                        className={`aa-tile aa-click ${focus === key ? "on" : ""}`}
                        key={key}
                        role="button"
                        tabIndex={0}
                        title="Show in the tables below"
                        onClick={() => focusTable(key)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            focusTable(key);
                          }
                        }}
                      >
                        <div className="aa-tl">{k.name}</div>
                        <div className="aa-tv">{kpiValue(k, k.current)}</div>
                        <div className="aa-ts">
                          {changeText(k) && (
                            <span
                              style={{
                                color: ASSESS[k.assessment] || ASSESS.Neutral,
                                fontWeight: 600,
                              }}
                            >
                              {ARROW[k.direction] || "–"} {changeText(k)}
                            </span>
                          )}
                          <span>
                            {prevLabel} {kpiValue(k, k.previous)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* chart */}
                <div className="aa-panel">
                  <div className="aa-h">
                    <span>Appointments by status</span>
                    <span className="aa-toggle">
                      <button
                        type="button"
                        className={!asPct ? "on" : ""}
                        onClick={() => setAsPct(false)}
                      >
                        #
                      </button>
                      <button
                        type="button"
                        className={asPct ? "on" : ""}
                        onClick={() => setAsPct(true)}
                      >
                        %
                      </button>
                    </span>
                  </div>

                  <div className="aa-legend">
                    {usedSeries.map(([k, l]) => (
                      <span key={k}>
                        <span
                          className="aa-dot"
                          style={{ background: COLORS[k] }}
                        />
                        {l}
                      </span>
                    ))}
                  </div>

                  <div className="aa-bars">
                    {trend.map((t, i) => (
                      <div className="aa-bar" key={t.key}>
                        <span className="aa-bt">
                          {asPct ? "100%" : n(sumOf(t))}
                        </span>
                        <Stack
                          item={t}
                          max={trendMax}
                          asPct={asPct}
                          height={140}
                          width={34}
                          title={tipText(t, compTrend[i])}
                        />
                        <span className="aa-bl">{t.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* pre-appointment + follow-up */}
                <div className="aa-two">
                  <div className="aa-panel">
                    <div className="aa-h">
                      <span>
                        Pre-appointment
                        <Tooltip title="Visits where the next appointment was already booked when the patient left.">
                          <InfoCircleOutlined className="ap-info" />
                        </Tooltip>
                      </span>
                    </div>
                    <div className="aa-row">
                      <span>Visits pre-appointed</span>
                      <b>
                        {n(pre?.preAppointed)} of {n(pre?.visits)} ·{" "}
                        {pct(pre?.preAppointedPercentage)}
                      </b>
                    </div>
                    <div className="aa-row">
                      <span>New patients pre-appointed</span>
                      <b>
                        {n(pre?.newPatientsPreAppointed)} of{" "}
                        {n(pre?.newPatientVisits)} ·{" "}
                        {pct(pre?.newPatientPreAppointedPercentage)}
                      </b>
                    </div>
                    <div className="aa-row">
                      <span>Pre-appointment success</span>
                      <b>{pct(succ?.successPercentage)}</b>
                    </div>
                    <div className="aa-track">
                      <span
                        style={{
                          width: seg(succ?.kept),
                          background: COLORS.completed,
                        }}
                        title={`Kept ${n(succ?.kept)}`}
                      />
                      <span
                        style={{
                          width: seg(succ?.failedOrCancelled),
                          background: COLORS.failed,
                        }}
                        title={`Failed or cancelled ${n(succ?.failedOrCancelled)}`}
                      />
                      <span
                        style={{
                          width: seg(succ?.notKept),
                          background: COLORS.unresolved,
                        }}
                        title={`Not kept ${n(succ?.notKept)}`}
                      />
                    </div>
                    <div className="ap-note" style={{ marginTop: 0 }}>
                      Kept {n(succ?.kept)} · failed or cancelled{" "}
                      {n(succ?.failedOrCancelled)} · not kept {n(succ?.notKept)}{" "}
                      of {n(due)} due · {n(succ?.pending)} still upcoming
                    </div>
                  </div>

                  <div className="aa-panel">
                    <div className="aa-h">
                      <span>After a failed or cancelled appointment</span>
                    </div>
                    <div className="aa-row">
                      <span>Failed, came back for a visit</span>
                      <b>
                        {n(fu?.failedWithLaterVisit)} ·{" "}
                        {pct(fu?.failedWithLaterVisitPercentage)}
                      </b>
                    </div>
                    <div className="aa-row">
                      <span>Failed, has a new appointment</span>
                      <b>
                        {n(fu?.failedWithLaterAppointment)} ·{" "}
                        {pct(fu?.failedWithLaterAppointmentPercentage)}
                      </b>
                    </div>
                    <div className="aa-row">
                      <span>Cancelled, re-appointed</span>
                      <b>
                        {n(fu?.cancelledReappointed)} ·{" "}
                        {pct(fu?.cancelledReappointedPercentage)}
                      </b>
                    </div>
                    <button
                      type="button"
                      className="aa-red"
                      onClick={openList}
                      disabled={!fu?.failedNoFollowUp}
                    >
                      {n(fu?.failedNoFollowUp)} failed with no follow-up: open
                      the call list →
                    </button>
                  </div>
                </div>

                {/* small panels */}
                <div className="aa-three">
                  <div className="aa-panel">
                    <div className="aa-h">By when scheduled</div>
                    {whenRows.map((r) => (
                      <div className="aa-w" key={r.key}>
                        <span>{r.name}</span>
                        <span className="aa-wt">
                          <span
                            className="aa-wf"
                            style={{
                              display: "block",
                              width: `${((r.appointments || 0) / whenMax) * 100}%`,
                              background:
                                r.failedPercentage >= 30
                                  ? COLORS.failed
                                  : COLORS.scheduled,
                            }}
                            title={`${n(r.appointments)} appointments`}
                          />
                        </span>
                        <b>{pct(r.failedPercentage)}</b>
                      </div>
                    ))}
                    <div className="ap-note">
                      Number = failed %. Red from 30%.
                    </div>
                  </div>

                  <div className="aa-panel">
                    <div className="aa-h">By weekday</div>
                    <MiniChart rows={data.byWeekday || []} asPct={asPct} />
                  </div>

                  <div className="aa-panel">
                    <div className="aa-h">
                      By hour
                      <Tooltip title="Kept and open appointments only: offices move broken appointments to off-hours times.">
                        <InfoCircleOutlined className="ap-info" />
                      </Tooltip>
                    </div>
                    <MiniChart rows={data.byHour || []} asPct={asPct} />
                  </div>
                </div>

                {/* tables */}
                <div
                  className="aa-panel"
                  ref={tableRef}
                  style={{ scrollMarginTop: 80 }}
                >
                  <div className="aa-h">
                    <span>By provider</span>
                    {focus && (
                      <span className="ap-note" style={{ margin: 0 }}>
                        Sorted by {focusLabel}, highest first ·{" "}
                        <button
                          type="button"
                          className="pf-btn-outline"
                          onClick={() => setFocus(null)}
                        >
                          Clear
                        </button>
                      </span>
                    )}
                  </div>
                  <BreakdownTable
                    rows={data.byProvider || []}
                    first="Provider"
                    focus={focus}
                    onFocus={(key) => setFocus((f) => (f === key ? null : key))}
                  />
                </div>

                <div className="aa-panel">
                  <div className="aa-h">New vs existing patients</div>
                  <BreakdownTable
                    rows={data.byPatientType || []}
                    first="Patients"
                    focus={focus}
                    onFocus={(key) => setFocus((f) => (f === key ? null : key))}
                  />
                </div>
              </>
            )}

            {/* call list */}
            <div ref={listRef} style={{ scrollMarginTop: 80 }}>
              <div className="aa-h">
                <button
                  type="button"
                  className="pf-btn-outline"
                  onClick={() => setShowList((v) => !v)}
                >
                  {showList ? "Hide" : "Show"} failed, no follow-up list (
                  {n(callRows.length)})
                </button>
                {showList && (
                  <button
                    type="button"
                    className="pf-btn-outline"
                    onClick={exportCsv}
                    disabled={filtered.length === 0}
                  >
                    Export
                  </button>
                )}
              </div>

              {showList && (
                <>
                  <div className="ap-tw">
                    <table className="ap-table">
                      <thead>
                        <tr>
                          <th>Patient</th>
                          <th>Phone</th>
                          <th>Appointment</th>
                          <th>Provider</th>
                          <th>New</th>
                          <th>Production</th>
                        </tr>
                        <FilterRow
                          columns={CALL_COLS}
                          filters={filters}
                          onChange={(k, v) => {
                            setFilter(k, v);
                            setPage(1);
                          }}
                        />
                      </thead>
                      <tbody>
                        {pageRows.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="ap-empty">
                              No patients match.
                            </td>
                          </tr>
                        ) : (
                          pageRows.map((p) => (
                            <tr key={p.appointmentId}>
                              <td>
                                <PatientNameLink
                                  name={p.patientName}
                                  onOpen={() => showPatient(p)}
                                />
                              </td>
                              <td>
                                {p.phone ? (
                                  <a href={telHref(p.phone)}>{p.phone}</a>
                                ) : (
                                  "—"
                                )}
                              </td>
                              <td>{fmtAppt(p.appointmentDate)}</td>
                              <td>{p.providerName || "—"}</td>
                              <td>{p.isNewPatient ? "New" : "—"}</td>
                              <td>{money(p.scheduledProduction, true)}</td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>

                  {filtered.length > PAGE_SIZE && (
                    <div className="ap-pager">
                      <Pagination
                        current={page}
                        pageSize={PAGE_SIZE}
                        total={filtered.length}
                        showSizeChanger={false}
                        onChange={setPage}
                        showTotal={(t, [x, y]) => `Showing ${x}–${y} of ${t}`}
                      />
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>

      <HelpModal
        open={helpOpen}
        onClose={() => setHelpOpen(false)}
        definitions={data?.definitions}
      />

      <SearchPatientOverview
        searchPatientOverviewModal={patientModal}
        setSearchPatientOverviewModal={setPatientModal}
        isOpd={true}
      />
    </div>
  );
};

export default AppointmentAnalysisTab;
