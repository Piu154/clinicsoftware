import React from "react";
import moment from "moment-timezone";
import { CaretDownOutlined, CaretUpOutlined } from "@ant-design/icons";

/* Shared helpers for the Appointment Confirmation and No-Show Risk tabs. */

export const TZ = "America/Menominee"; // US Central, same as the dashboard
export const DATE_FMT = "YYYY-MM-DD";
export const MAX_DAYS = 31;

export const todayM = () => moment.tz(TZ);

// thunk result -> { data, status } (handles envelope / bare / axios shapes)
export const toBody = (res) => {
  if (res && typeof res.status === "object" && "data" in res) return res;
  if (res?.data && typeof res.data.status === "object") return res.data;
  if (res?.summary) return { data: res, status: { isSuccess: true } };
  return res || {};
};

export const errText = (e) =>
  typeof e === "string" ? e : e?.message || "Something went wrong";

/* ---------- dates (plain calendar dates, no timezone conversion) ---------- */

export const dstr = (v) => (v ? String(v).slice(0, 10) : null);

const pm = (v) => moment(dstr(v), DATE_FMT);

export const fmtMD = (v) => (dstr(v) ? pm(v).format("MMM D") : "");
export const fmtMDY = (v) => (dstr(v) ? pm(v).format("MM/DD/YYYY") : "—");
export const fmtLong = (v) => (dstr(v) ? pm(v).format("MMM D, YYYY") : "—");
export const fmtDayHead = (v) => (dstr(v) ? pm(v).format("ddd MMM D") : "");

// appointmentDate is clinic local time: parse as local, never convert
export const fmtAppt = (v) => (v ? moment(v).format("ddd MM/DD hh:mm A") : "—");

export const daysInRange = (s, e) =>
  moment(e, DATE_FMT).diff(moment(s, DATE_FMT), "days") + 1;

export const rangeError = (s, e) => {
  if (!s || !e) return "Pick a start date and an end date.";
  if (moment(s, DATE_FMT).isAfter(moment(e, DATE_FMT)))
    return "Start date must not be after end date.";
  if (daysInRange(s, e) > MAX_DAYS)
    return `Please choose ${MAX_DAYS} days or less.`;
  return null;
};

/* ---------- default ranges and presets ---------- */

const f = (m) => m.format(DATE_FMT);

// today -> Saturday of next week
export const confirmDefault = () => {
  const t = todayM();
  return { start: f(t), end: f(t.clone().startOf("week").add(13, "days")) };
};

// today -> today + 6 days
export const riskDefault = () => {
  const t = todayM();
  return { start: f(t), end: f(t.clone().add(6, "days")) };
};

export const rangePresets = () => {
  const t = todayM();

  return [
    {
      label: "Next 7 days",
      start: f(t),
      end: f(t.clone().add(6, "days")),
    },
    {
      label: "This week",
      start: f(t),
      end: f(t.clone().endOf("week")),
    },
    {
      label: "Next week",
      start: f(t.clone().startOf("week").add(7, "days")),
      end: f(t.clone().startOf("week").add(13, "days")),
    },
    {
      label: "This month",
      start: f(t.clone().startOf("month")),
      end: f(t.clone().endOf("month")),
    },
  ];
};

/* ---------- small UI pieces ---------- */

// Always-visible sort indicator (both carets, active one highlighted).
export const SortIcon = ({ dir }) => (
  <span className="ap-sort" aria-hidden="true">
    <CaretUpOutlined className={dir === "asc" ? "on" : ""} />
    <CaretDownOutlined className={dir === "desc" ? "on" : ""} />
  </span>
);

export const PatientNameLink = ({ name, onOpen }) =>
  name ? (
    <span
      role="button"
      tabIndex={0}
      title="Open patient details"
      className="ap-plink"
      onClick={(e) => {
        e.stopPropagation();
        onOpen();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          onOpen();
        }
      }}
    >
      {name}
    </span>
  ) : (
    "—"
  );

export const telHref = (phone) =>
  phone ? `tel:${String(phone).replace(/[^\d+]/g, "")}` : undefined;

export const smsHref = (phone) =>
  phone ? `sms:${String(phone).replace(/[^\d+]/g, "")}` : undefined;

export const bookedText = (n) =>
  n == null ? "—" : n === 0 ? "today" : n === 1 ? "1 day ago" : `${n} days ago`;

export const downloadCsv = (name, head, rows) => {
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [
    head.map(esc).join(","),
    ...rows.map((r) => r.map(esc).join(",")),
  ].join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
};

export const AP_CSS = `
  .ap-range{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 18px;border-bottom:1px solid #eef0f4}
  .ap-range label{font-size:12px;font-weight:600;color:#475569}
  .ap-date{border:1px solid #d1d5db;border-radius:6px;padding:4px 8px;font-size:13px;background:#fff}
  .ap-date:focus{outline:none;border-color:#2563eb}
  .ap-presets{display:inline-flex;gap:4px;flex-wrap:wrap;margin-left:6px}
  .ap-presets button{border:1px solid #d1d5db;background:#fff;border-radius:999px;padding:2px 10px;font-size:12px;font-weight:600;color:#475569;cursor:pointer}
  .ap-presets button.on{background:#2563eb;border-color:#2563eb;color:#fff}
  .ap-err{color:#b91c1c;font-size:12px;font-weight:600}
  .ap-body{padding:12px 18px}
  .ap-sum{font-size:13px;color:#475569;margin-bottom:10px}
  .ap-note{font-size:12px;color:#64748b;margin-top:8px}
  .ap-tw{overflow-x:auto}
  .ap-matrix{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}
  .ap-matrix th{background:#f8fafc;text-align:right;font-size:9px;letter-spacing:.04em;text-transform:uppercase;color:#64748b;font-weight:700;padding:8px 10px;border-bottom:1px solid #e5e7eb;white-space:nowrap}
  .ap-matrix th small{display:block;text-transform:none;letter-spacing:0;font-weight:500;color:#94a3b8}
  .ap-matrix td{padding:9px 10px;border-bottom:1px solid #f1f5f9;text-align:right;white-space:nowrap}
  .ap-matrix th:first-child,.ap-matrix td:first-child{text-align:left;min-width:210px}
  .ap-matrix tfoot td{font-weight:700;background:#f8fafc}
  .ap-matrix .ap-tot{font-weight:700;color:#0f172a}
  .ap-pill{border:0;border-radius:999px;min-width:44px;padding:2px 10px;font-weight:700;font-size:13px;cursor:pointer}
  .ap-pill.red{background:#fee2e2;color:#b91c1c}
  .ap-pill.amber{background:#fef3c7;color:#b45309}
  .ap-pill.blue{background:#dbeafe;color:#1d4ed8}
  .ap-pill.green{background:#dcfce7;color:#166534}
  .ap-pill.grey{background:#f1f5f9;color:#64748b}
  .ap-pill:hover{filter:brightness(.95)}
  .ap-zero{color:#94a3b8}
  .ap-info{margin-left:6px;color:#94a3b8;cursor:help}
  .ap-sort{display:inline-flex;flex-direction:column;line-height:0;font-size:9px;color:#cbd5e1;margin-left:6px;vertical-align:middle}
  .ap-sort .anticon{display:block;height:9px}
  .ap-sort .anticon.on{color:#2563eb}
  .ap-table{width:100%;border-collapse:collapse;font-size:13px}
  .ap-table th{background:#f8fafc;text-align:left;font-size:12px;color:#475569;font-weight:700;padding:8px 10px;border-bottom:1px solid #e5e7eb;white-space:nowrap;user-select:none}
  .ap-table th.sortable{cursor:pointer}
  .ap-table th.sortable:hover{background:#eef2ff}
  .ap-table td{padding:8px 10px;border-bottom:1px solid #f1f5f9;vertical-align:top}
  .ap-table tr.ap-past td{color:#94a3b8}
  .ap-plink{color:#1677ff;cursor:pointer}
  .ap-act{display:inline-block;border:1px solid #d1d5db;border-radius:6px;padding:1px 8px;font-size:12px;font-weight:600;color:#2563eb;margin-right:4px}
  .ap-act.off{pointer-events:none;color:#cbd5e1}
  .ap-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:6px 0 10px;justify-content:space-between}
  .ap-search{border:1px solid #d1d5db;border-radius:6px;padding:4px 8px;font-size:13px;min-width:220px}
  .ap-pager{display:flex;justify-content:flex-end;padding:10px 0 0}
  .ap-empty{text-align:center;color:#64748b;padding:18px !important}
  .ap-badge{display:inline-block;border-radius:999px;padding:1px 10px;font-size:12px;font-weight:700}
  .ap-badge.High{background:#fee2e2;color:#b91c1c}
  .ap-badge.Medium{background:#fef3c7;color:#b45309}
  .ap-badge.Low{background:#dcfce7;color:#166534}
  .ap-badge.new{background:#e0e7ff;color:#3730a3}
`;
