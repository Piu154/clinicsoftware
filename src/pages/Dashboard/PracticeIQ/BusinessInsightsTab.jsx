import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Skeleton, Tooltip } from "antd";
import { InfoCircleOutlined } from "@ant-design/icons";
import moment from "moment-timezone";

const GREEN = "#10b981";
const RED = "#ef4444";
const GREY = "#6b7280";

const CATEGORIES = ["Production", "Collections", "Patients", "Appointments"];

const CHART_FIELDS = [
  { key: "grossProduction", label: "Gross production", unit: "Currency" },
  { key: "adjustments", label: "Adjustments", unit: "Currency" },
  { key: "writeOffs", label: "Insurance write-offs", unit: "Currency" },
  { key: "netProduction", label: "Net production", unit: "Currency" },
  { key: "patientCollections", label: "Patient collections", unit: "Currency" },
  {
    key: "insuranceCollections",
    label: "Insurance collections",
    unit: "Currency",
  },
  { key: "totalCollections", label: "Total collections", unit: "Currency" },
  { key: "visits", label: "Visits", unit: "Count" },
  { key: "newPatients", label: "New patients", unit: "Count" },
  {
    key: "appointmentsScheduled",
    label: "Appointments scheduled",
    unit: "Count",
  },
  { key: "appointmentsBooked", label: "Appointments booked", unit: "Count" },
  { key: "appointmentsBroken", label: "Broken appointments", unit: "Count" },
];

const first = (v) => (Array.isArray(v) ? v[0] : v);

// Dates come as yyyy-MM-ddT00:00:00 with no timezone: treat as plain calendar dates.
const toDate = (v) => (v ? moment(String(v).slice(0, 10), "YYYY-MM-DD") : null);
const fmtDay = (v) => (toDate(v) ? toDate(v).format("MMM D") : "—");
const fmtDayYear = (v) => (toDate(v) ? toDate(v).format("MMM D, YYYY") : "—");

const money2 = (v) =>
  `$${Number(v || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
const count = (v) => Math.round(Number(v || 0)).toLocaleString();
const pct1 = (v) => `${Number(v || 0).toFixed(1)}%`;

const fmtValue = (unit, v) =>
  unit === "Currency" ? money2(v) : unit === "Percent" ? pct1(v) : count(v);

const compactAxis = (unit, v) => {
  if (unit === "Currency") {
    if (Math.abs(v) >= 1000000) return `$${(v / 1000000).toFixed(1)}M`;
    if (Math.abs(v) >= 1000) return `$${Math.round(v / 1000)}K`;
    return `$${Math.round(v)}`;
  }
  return Math.round(v).toLocaleString();
};

const colorOf = (assessment) =>
  assessment === "Positive" ? GREEN : assessment === "Negative" ? RED : GREY;

const arrowOf = (direction) =>
  direction === "Up" ? "▲" : direction === "Down" ? "▼" : "▬";

const changeText = (k, differ) => {
  if (k.unit === "Percent") {
    const c = Number(k.change || 0);
    return `${c > 0 ? "+" : ""}${c.toFixed(1)}pts`;
  }
  const useDay = k.changePercentPerDay != null;
  const p = k.changePercentPerDay ?? k.changePercent;
  if (p == null) return Number(k.current) > 0 ? "new" : "–";
  return `${p > 0 ? "+" : ""}${Number(p).toFixed(1)}%${
    useDay && differ ? "/day" : ""
  }`;
};

/* ---------- inline SVG line chart (no chart lib needed) ---------- */
const TrendChart = ({ trend, comparisonTrend, field, unit }) => {
  const [hover, setHover] = useState(null);

  const W = 800;
  const H = 260;
  const PAD = { l: 56, r: 16, t: 14, b: 30 };
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;

  const cur = trend.map((p) => Number(p[field] || 0));
  // comparison lines up by index; ignore its extra points
  const cmp = trend.map((_, i) =>
    comparisonTrend[i] ? Number(comparisonTrend[i][field] || 0) : null,
  );

  const all = [...cur, ...cmp.filter((v) => v != null)];
  const max = Math.max(1, ...all);
  const min = Math.min(0, ...all);
  const range = max - min || 1;

  const x = (i) =>
    PAD.l + (trend.length <= 1 ? iw / 2 : (i * iw) / (trend.length - 1));
  const y = (v) => PAD.t + ih - ((v - min) / range) * ih;

  const path = (arr) =>
    arr
      .map((v, i) => (v == null ? null : `${i === 0 ? "M" : "L"}${x(i)},${y(v)}`))
      .filter(Boolean)
      .join(" ")
      .replace(/^L/, "M");

  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => min + t * range);
  const step = Math.max(1, Math.ceil(trend.length / 8));

  return (
    <div className="bi-chart-wrap">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        role="img"
        aria-label="Trend chart"
        onMouseLeave={() => setHover(null)}
      >
        {ticks.map((t, i) => (
          <g key={i}>
            <line
              x1={PAD.l}
              x2={W - PAD.r}
              y1={y(t)}
              y2={y(t)}
              stroke="#e5e7eb"
              strokeWidth="1"
            />
            <text
              x={PAD.l - 8}
              y={y(t) + 4}
              textAnchor="end"
              fontSize="11"
              fill="#6b7280"
            >
              {compactAxis(unit, t)}
            </text>
          </g>
        ))}

        {trend.map((p, i) =>
          i % step === 0 ? (
            <text
              key={i}
              x={x(i)}
              y={H - 8}
              textAnchor="middle"
              fontSize="11"
              fill="#6b7280"
            >
              {fmtDay(p.periodStart)}
            </text>
          ) : null,
        )}

        <path
          d={path(cmp)}
          fill="none"
          stroke="#9ca3af"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <path d={path(cur)} fill="none" stroke="#2563eb" strokeWidth="2.5" />

        {trend.map((_, i) => (
          <rect
            key={i}
            x={x(i) - iw / Math.max(1, trend.length) / 2}
            y={PAD.t}
            width={iw / Math.max(1, trend.length)}
            height={ih}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
          />
        ))}

        {hover != null && (
          <g pointerEvents="none">
            <line
              x1={x(hover)}
              x2={x(hover)}
              y1={PAD.t}
              y2={PAD.t + ih}
              stroke="#cbd5e1"
            />
            <circle cx={x(hover)} cy={y(cur[hover])} r="4" fill="#2563eb" />
            {cmp[hover] != null && (
              <circle cx={x(hover)} cy={y(cmp[hover])} r="4" fill="#9ca3af" />
            )}
          </g>
        )}
      </svg>

      <div className="bi-chart-legend">
        <span>
          <i style={{ background: "#2563eb" }} /> Selected period
        </span>
        <span>
          <i className="dash" /> Comparison period
        </span>
        {hover != null && (
          <span className="bi-hover">
            {fmtDay(trend[hover].periodStart)}: <b>{fmtValue(unit, cur[hover])}</b>
            {cmp[hover] != null && (
              <>
                {" "}
                vs {fmtDay(comparisonTrend[hover].periodStart)}:{" "}
                <b>{fmtValue(unit, cmp[hover])}</b>
              </>
            )}
          </span>
        )}
      </div>
    </div>
  );
};

const BusinessInsightsTab = () => {
  const { BusinessInsights, isLoadingBusinessInsights } = useSelector(
    (s) => s.patientFormsSlices,
  );

  const raw = first(BusinessInsights);
  // tolerate either the bare report or the { data, status } envelope
  const data = raw?.data && typeof raw.data === "object" ? raw.data : raw;
  const hasData = !!data && Array.isArray(data.kpis);
  const loading = !!isLoadingBusinessInsights && !hasData;

  const [field, setField] = useState("grossProduction");
  const [highlight, setHighlight] = useState(null);

  const kpis = useMemo(() => (hasData ? data.kpis : []), [hasData, data]);
  const insights = useMemo(
    () => (hasData ? data.insights || [] : []),
    [hasData, data],
  );
  const trend = useMemo(() => (hasData ? data.trend || [] : []), [hasData, data]);
  const comparisonTrend = useMemo(
    () => (hasData ? data.comparisonTrend || [] : []),
    [hasData, data],
  );

  const grouped = useMemo(() => {
    const g = {};
    CATEGORIES.forEach((c) => (g[c] = []));
    kpis.forEach((k) => {
      if (!g[k.category]) g[k.category] = [];
      g[k.category].push(k);
    });
    return g;
  }, [kpis]);

  const chartField = CHART_FIELDS.find((f) => f.key === field) || CHART_FIELDS[0];
  const differ = hasData && data.currentDays !== data.comparisonDays;

  const headerText = hasData
    ? `${fmtDayYear(data.startDate)} – ${fmtDayYear(data.endDate)} vs ${fmtDayYear(
        data.comparisonStartDate,
      )} – ${fmtDayYear(data.comparisonEndDate)}`
    : "";

  return (
    <div className="pf-card bi-card">
      <style>{`
        .bi-meta{padding:4px 18px 10px;font-size:13px;color:#4b5563;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}
        .bi-meta .bi-pill{background:#f3f4f6;border-radius:999px;padding:2px 10px;font-size:12px}
        .bi-sec{padding:8px 18px}
        .bi-h{font-weight:600;font-size:14px;margin:10px 0 8px;display:flex;align-items:center;gap:6px}
        .bi-insights{list-style:none;margin:0;padding:0;display:grid;gap:6px}
        .bi-insight{display:flex;gap:8px;align-items:flex-start;padding:8px 10px;border:1px solid #e5e7eb;border-radius:8px;font-size:13px;cursor:pointer;background:#fff}
        .bi-insight:hover{background:#f9fafb}
        .bi-dot{width:18px;height:18px;border-radius:50%;color:#fff;font-size:10px;display:flex;align-items:center;justify-content:center;flex:0 0 18px;margin-top:1px}
        .bi-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
        .bi-kpi{border:1px solid #e5e7eb;border-radius:10px;padding:10px 12px;background:#fff;transition:box-shadow .15s,border-color .15s}
        .bi-kpi.hl{border-color:#2563eb;box-shadow:0 0 0 2px rgba(37,99,235,.2)}
        .bi-kpi-label{font-size:12px;color:#6b7280;display:block}
        .bi-kpi-val{font-size:20px;font-weight:700;display:block;margin:2px 0}
        .bi-kpi-prev{font-size:12px;color:#6b7280;display:block}
        .bi-kpi-chg{font-size:12px;font-weight:600;display:inline-block;margin-top:4px}
        .bi-chart-head{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}
        .bi-select{border:1px solid #d1d5db;border-radius:6px;padding:4px 8px;font-size:13px;background:#fff}
        .bi-chart-wrap{border:1px solid #e5e7eb;border-radius:10px;padding:8px;background:#fff}
        .bi-chart-legend{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:12px;color:#4b5563;padding:4px 8px}
        .bi-chart-legend i{display:inline-block;width:18px;height:3px;vertical-align:middle;margin-right:4px}
        .bi-chart-legend i.dash{background:repeating-linear-gradient(90deg,#9ca3af 0 6px,transparent 6px 10px)}
        .bi-empty{padding:18px;color:#6b7280;font-size:13px}
      `}</style>

      <div className="pf-card-head">
        <div>
          <div className="pf-card-title">Business Insights</div>
          <div className="pf-card-sub">
            Production, collections, patients and appointments compared with an
            earlier period
          </div>
        </div>
      </div>

      {loading ? (
        <div className="bi-sec">
          <Skeleton active paragraph={{ rows: 6 }} />
        </div>
      ) : !hasData ? (
        <div className="bi-empty">No business insights for this period.</div>
      ) : (
        <>
          <div className="bi-meta">
            <b>{headerText}</b>
            {differ && (
              <span className="bi-pill">
                {data.currentDays} vs {data.comparisonDays} days
              </span>
            )}
            {data.isPartialPeriod && (
              <span className="bi-pill">
                Data through {fmtDay(data.dataThrough)}
              </span>
            )}
            <span className="bi-pill">
              {data.compareTo === "LastYear" ? "vs last year" : "vs previous period"}
            </span>
          </div>

          {/* Insights */}
          <div className="bi-sec">
            <div className="bi-h">
              Insights
              <Tooltip
                title={`A KPI becomes an insight when it moves by at least ${data.insightThresholdPercent}% (amounts and counts) or ${data.insightThresholdPoints} points (rates). Counts must also move by at least ${data.insightMinimumCountChange}.`}
              >
                <InfoCircleOutlined className="pf-info" />
              </Tooltip>
            </div>
            {insights.length === 0 ? (
              <div className="bi-empty" style={{ padding: 0 }}>
                {data.includesToday
                  ? "Insights are available once the day is complete."
                  : "No significant changes."}
              </div>
            ) : (
              <ul className="bi-insights">
                {insights.map((i) => (
                  <li
                    key={i.key}
                    className="bi-insight"
                    onClick={() => setHighlight(highlight === i.key ? null : i.key)}
                  >
                    <span
                      className="bi-dot"
                      style={{ background: colorOf(i.assessment) }}
                    >
                      {arrowOf(i.direction)}
                    </span>
                    <span>{i.message}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* KPI cards by category */}
          <div className="bi-sec">
            {CATEGORIES.filter((c) => grouped[c] && grouped[c].length).map((c) => (
              <div key={c}>
                <div className="bi-h">{c}</div>
                <div className="bi-grid">
                  {grouped[c].map((k) => (
                    <div
                      key={k.key}
                      className={`bi-kpi ${highlight === k.key ? "hl" : ""}`}
                    >
                      <span className="bi-kpi-label">{k.name}</span>
                      <span className="bi-kpi-val">
                        {fmtValue(k.unit, k.current)}
                      </span>
                      <span className="bi-kpi-prev">
                        vs {fmtValue(k.unit, k.previous)}
                      </span>
                      <span
                        className="bi-kpi-chg"
                        style={{ color: colorOf(k.assessment) }}
                      >
                        {arrowOf(k.direction)} {changeText(k, differ)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Trend chart */}
          <div className="bi-sec" style={{ paddingBottom: 18 }}>
            <div className="bi-chart-head">
              <div className="bi-h" style={{ margin: 0 }}>
                Trend ({data.groupBy || "Day"})
              </div>
              <select
                className="bi-select"
                value={field}
                onChange={(e) => setField(e.target.value)}
              >
                {CHART_FIELDS.map((f) => (
                  <option key={f.key} value={f.key}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ marginTop: 8 }}>
              {trend.length === 0 ? (
                <div className="bi-empty">No trend data.</div>
              ) : (
                <TrendChart
                  trend={trend}
                  comparisonTrend={comparisonTrend}
                  field={chartField.key}
                  unit={chartField.unit}
                />
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default BusinessInsightsTab;