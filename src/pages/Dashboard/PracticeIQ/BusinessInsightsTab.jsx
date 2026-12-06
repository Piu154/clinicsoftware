import React, { useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Button, Modal, Skeleton, Tooltip } from "antd";
import {
  ArrowDownOutlined,
  ArrowRightOutlined,
  ArrowUpOutlined,
  CalendarOutlined,
  DollarOutlined,
  LineChartOutlined,
  MedicineBoxOutlined,
  QuestionCircleOutlined,
  TeamOutlined,
} from "@ant-design/icons";
import moment from "moment-timezone";

const GREEN = "#10b981";
const RED = "#ef4444";
const GREY = "#6b7280";

const CARDS = [
  {
    title: "Production",
    icon: <MedicineBoxOutlined />,
    keys: ["grossProduction", "netProduction", "productionPerVisit", "adjustments"],
  },
  {
    title: "Collections",
    icon: <DollarOutlined />,
    keys: [
      "totalCollections",
      "collectionRate",
      "insuranceCollections",
      "patientCollections",
    ],
  },
  {
    title: "Patients",
    icon: <TeamOutlined />,
    keys: ["patientsSeen", "newPatients", "visits"],
  },
  {
    title: "Appointments",
    icon: <CalendarOutlined />,
    keys: [
      "appointmentsScheduled",
      "appointmentsBooked",
      "appointmentsBroken",
      "brokenRate",
    ],
  },
];

const CHART_FIELDS = [
  { key: "grossProduction", label: "Gross Production", unit: "Currency" },
  { key: "adjustments", label: "Adjustments", unit: "Currency" },
  { key: "writeOffs", label: "Insurance Write-offs", unit: "Currency" },
  { key: "netProduction", label: "Net Production", unit: "Currency" },
  { key: "patientCollections", label: "Patient Collections", unit: "Currency" },
  {
    key: "insuranceCollections",
    label: "Insurance Collections",
    unit: "Currency",
  },
  { key: "totalCollections", label: "Total Collections", unit: "Currency" },
  { key: "visits", label: "Visits", unit: "Count" },
  { key: "newPatients", label: "New Patients", unit: "Count" },
  {
    key: "appointmentsScheduled",
    label: "Appointments Scheduled",
    unit: "Count",
  },
  { key: "appointmentsBooked", label: "Appointments Booked", unit: "Count" },
  { key: "appointmentsBroken", label: "Broken Appointments", unit: "Count" },
];
const CHART_KEYS = CHART_FIELDS.map((f) => f.key);

// short meaning of each KPI (from the help guide), shown in the details modal
const DEFS = {
  grossProduction:
    "Fees of procedures completed in the period. Missed and cancelled appointment fees are not included.",
  adjustments:
    "Discounts, credits and charges on patient accounts. They can be positive or negative.",
  netProduction:
    "Gross production plus adjustments minus insurance write-offs.",
  productionPerVisit: "Gross production divided by visits.",
  totalCollections: "Patient and insurance payments received in the period.",
  collectionRate:
    "Total collections as a percentage of net production. It can be above 100% when older balances are paid.",
  insuranceCollections: "Insurance payments, by check date.",
  patientCollections: "Patient payments, by payment date.",
  patientsSeen: "Different patients with at least one completed procedure.",
  newPatients:
    "Patients who had their first comprehensive exam (D0150) in the period.",
  visits: "One per patient per day with completed treatment.",
  appointmentsScheduled:
    "Appointments dated in the period (scheduled, completed or broken).",
  appointmentsBooked:
    "Appointments created in the period, whatever date they are for.",
  appointmentsBroken:
    "Missed or late-cancelled appointments in the period. Lower is better.",
  brokenRate: "Broken ÷ scheduled. Lower is better.",
};

const first = (v) => (Array.isArray(v) ? v[0] : v);

// Dates come as yyyy-MM-ddT00:00:00 with no timezone: treat as plain calendar dates.
const toDate = (v) => (v ? moment(String(v).slice(0, 10), "YYYY-MM-DD") : null);
const fmtDay = (v) => (toDate(v) ? toDate(v).format("MMM D") : "—");
const fmtMDY = (v) => (toDate(v) ? toDate(v).format("MM/DD/YYYY") : "—");

const fmtValue = (k, v) => {
  const n = Number(v || 0);
  if (k.unit === "Percent") return `${n.toFixed(1)}%`;
  if (k.unit === "Currency") {
    const dec = k.key === "productionPerVisit" ? 2 : 0;
    return `$${n.toLocaleString(undefined, {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec,
    })}`;
  }
  return Math.round(n).toLocaleString();
};

const fmtUnit = (unit, v) => {
  const n = Number(v || 0);
  if (unit === "Currency")
    return `$${n.toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  return Math.round(n).toLocaleString();
};

const compactAxis = (unit, v) => {
  if (unit === "Currency") {
    if (Math.abs(v) >= 1000000) return `$${(v / 1000000).toFixed(1)}M`;
    if (Math.abs(v) >= 1000) return `$${Math.round(v / 1000)}k`;
    return `$${Math.round(v)}`;
  }
  return Math.round(v).toLocaleString();
};

const colorOf = (assessment) =>
  assessment === "Positive" ? GREEN : assessment === "Negative" ? RED : GREY;

const statusText = (assessment) =>
  assessment === "Positive"
    ? "Improved"
    : assessment === "Negative"
      ? "Needs attention"
      : "Neutral";

const Arrow = ({ direction, color }) =>
  direction === "Up" ? (
    <ArrowUpOutlined style={{ color }} />
  ) : direction === "Down" ? (
    <ArrowDownOutlined style={{ color }} />
  ) : (
    <span style={{ color }}>–</span>
  );

// text for the change under a KPI
const changeText = (k, differ) => {
  if (k.unit === "Percent") {
    const c = Math.abs(Number(k.change || 0));
    return `${c.toFixed(1)} pp`;
  }
  const useDay = k.changePercentPerDay != null;
  const p = k.changePercentPerDay ?? k.changePercent;
  if (p == null) return Number(k.current) > 0 ? "new" : "–";
  return `${Math.abs(Number(p)).toFixed(1)}%${useDay && differ ? " per day" : ""}`;
};

// signed absolute change for the details table
const fmtChange = (k) => {
  const c = Number(k.change || 0);
  const sign = c > 0 ? "+" : c < 0 ? "−" : "";
  const abs = Math.abs(c);
  if (k.unit === "Percent") return `${sign}${abs.toFixed(1)} pp`;
  if (k.unit === "Currency")
    return `${sign}$${abs.toLocaleString(undefined, {
      minimumFractionDigits: 0,
      maximumFractionDigits: k.key === "productionPerVisit" ? 2 : 0,
    })}`;
  return `${sign}${Math.round(abs).toLocaleString()}`;
};

// signed % change for the details table
const fmtPct = (k) => {
  if (k.unit === "Percent") return "–";
  const p = k.changePercentPerDay ?? k.changePercent;
  if (p == null) return Number(k.current) > 0 ? "new" : "–";
  const n = Number(p);
  return `${n > 0 ? "+" : n < 0 ? "−" : ""}${Math.abs(n).toFixed(1)}%`;
};

/* ---------- trend grouping (Daily / Weekly / Monthly) ---------- */
const SUM_KEYS = CHART_KEYS;

const bucketKey = (iso, mode) => {
  const m = toDate(iso);
  return mode === "Week"
    ? m.clone().startOf("week").format("YYYY-MM-DD") // Sunday-Saturday
    : m.format("YYYY-MM");
};

const aggregate = (points, mode, base) => {
  if (mode === base) return points;
  const map = new Map();
  points.forEach((p) => {
    const key = bucketKey(p.periodStart, mode);
    let b = map.get(key);
    if (!b) {
      b = { periodStart: p.periodStart, periodEnd: p.periodEnd };
      SUM_KEYS.forEach((k) => (b[k] = 0));
      map.set(key, b);
    }
    b.periodEnd = p.periodEnd;
    SUM_KEYS.forEach((k) => (b[k] += Number(p[k] || 0)));
  });
  return [...map.values()];
};

const axisLabel = (p, mode) =>
  mode === "Month" ? toDate(p.periodStart).format("MMM YYYY") : fmtDay(p.periodStart);

const hoverLabel = (p, mode) =>
  mode === "Week"
    ? `${fmtDay(p.periodStart)} – ${fmtDay(p.periodEnd)}`
    : axisLabel(p, mode);

const MODE_LABEL = { Day: "Daily", Week: "Weekly", Month: "Monthly" };

/* ---------- inline SVG line chart (no chart lib needed) ---------- */
const TrendChart = ({ trend, comparisonTrend, field, unit, mode }) => {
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
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        role="img"
        aria-label="Performance trend chart"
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
              {axisLabel(p, mode)}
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
        {cur.map((v, i) => (
          <circle key={i} cx={x(i)} cy={y(v)} r="3" fill="#2563eb" />
        ))}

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
            <circle cx={x(hover)} cy={y(cur[hover])} r="5" fill="#2563eb" />
            {cmp[hover] != null && (
              <circle cx={x(hover)} cy={y(cmp[hover])} r="5" fill="#9ca3af" />
            )}
          </g>
        )}
      </svg>

      <div className="bp-hover">
        {hover != null ? (
          <>
            {hoverLabel(trend[hover], mode)}: <b>{fmtUnit(unit, cur[hover])}</b>
            {cmp[hover] != null && (
              <>
                {" "}
                vs {hoverLabel(comparisonTrend[hover], mode)}:{" "}
                <b>{fmtUnit(unit, cmp[hover])}</b>
              </>
            )}
          </>
        ) : (
          "\u00A0"
        )}
      </div>
    </div>
  );
};

/* ---------- help modal ---------- */
const HelpModal = ({ open, onClose }) => (
  <Modal
    open={open}
    onCancel={onClose}
    centered
    width={720}
    className="pf-modal"
    zIndex={2200}
    title="Business Performance: Help"
    footer={
      <Button type="primary" onClick={onClose}>
        Got it
      </Button>
    }
  >
    <div className="pf-help">
      <h6>Header</h6>
      <ul>
        <li>
          <strong>Date ranges:</strong> your selected period first, then the
          period it is compared with.
        </li>
        <li>
          <strong>vs previous period:</strong> compares with the period just
          before yours. Whole months compare with the month before; any other
          range compares with the same number of days just before it.
        </li>
        <li>
          <strong>vs last year:</strong> compares with the same dates one year
          earlier, which removes seasonal effects.
        </li>
        <li>
          <strong>"Data through [date]":</strong> only complete days are
          counted. If your range includes today, the numbers stop at yesterday,
          and the comparison period is cut to the same number of days.
        </li>
      </ul>

      <h6>Cards</h6>
      <ul>
        <li>
          <strong>Big number:</strong> your selected period.{" "}
          <strong>"vs …":</strong> the comparison period.
        </li>
        <li>
          <strong>Arrow:</strong> whether the number went up or down.
        </li>
        <li>
          <strong>Colour:</strong>
          <ul>
            <li>
              <span style={{ color: GREEN }}>Green:</span> the change is good
              for the practice.
            </li>
            <li>
              <span style={{ color: RED }}>Red:</span> the change needs
              attention.
            </li>
          </ul>
        </li>
        <li>
          <strong>pp (percentage points):</strong> used for rates; the
          difference between two percentages.
        </li>
        <li>
          If the two periods have a different number of days, the % compares
          daily averages.
        </li>
        <li>
          <strong>View Details:</strong> opens a popup with that card's
          insights and a full table of its figures. Click a row to see its
          trend.
        </li>
      </ul>

      <h6>Production</h6>
      <ul>
        <li>
          <strong>Gross production:</strong> fees of procedures completed in
          the period. Missed and cancelled appointment fees are not included.
        </li>
        <li>
          <strong>Net production:</strong> gross production plus adjustments
          minus insurance write-offs.
        </li>
        <li>
          <strong>Production per visit:</strong> gross production divided by
          visits.
        </li>
        <li>
          <strong>Adjustments:</strong> discounts, credits and charges on
          patient accounts. They can be positive or negative.
        </li>
      </ul>

      <h6>Collections</h6>
      <ul>
        <li>
          <strong>Total collections:</strong> patient and insurance payments
          received in the period.
        </li>
        <li>
          <strong>Collection rate (of net production):</strong> total
          collections as a percentage of net production. It can be above 100%
          when older balances are paid.
        </li>
        <li>
          <strong>Insurance collections:</strong> insurance payments, by check
          date.
        </li>
        <li>
          <strong>Patient collections:</strong> patient payments, by payment
          date.
        </li>
      </ul>

      <h6>Patients</h6>
      <ul>
        <li>
          <strong>Patients seen:</strong> different patients with at least one
          completed procedure.
        </li>
        <li>
          <strong>New patients:</strong> patients who had their first
          comprehensive exam (D0150) in the period.
        </li>
        <li>
          <strong>Visits:</strong> one per patient per day with completed
          treatment.
        </li>
      </ul>

      <h6>Appointments</h6>
      <ul>
        <li>
          <strong>Appointments scheduled:</strong> appointments dated in the
          period (scheduled, completed or broken).
        </li>
        <li>
          <strong>Appointments booked:</strong> appointments created in the
          period, whatever date they are for.
        </li>
        <li>
          <strong>Broken appointments:</strong> missed or late-cancelled
          appointments in the period. Lower is better.
        </li>
        <li>
          <strong>Broken appointment rate:</strong> broken ÷ scheduled. Lower
          is better.
        </li>
      </ul>

      <h6>Performance Trends</h6>
      <ul>
        <li>
          Pick any figure from the list. The solid line is your selected period
          and the dashed line is the comparison period.
        </li>
        <li>
          <strong>Daily / Weekly / Monthly:</strong> groups the same data into
          days, weeks (Sunday to Saturday) or calendar months. Weekly and
          monthly values are totals for that week or month.
        </li>
      </ul>

      <h6>Business Insights</h6>
      <p>Shows only the changes big enough to matter:</p>
      <ul>
        <li>money and counts that changed by 10% or more;</li>
        <li>rates that changed by 3 pp or more;</li>
        <li>counts must also change by at least 5.</li>
      </ul>
      <p>
        Green items improved; red items need attention. If nothing moved that
        much, the panel says "No significant changes". For Today, insights
        appear once the day is complete.
      </p>
    </div>
  </Modal>
);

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
  const [view, setView] = useState("Day");
  const [detail, setDetail] = useState(null); // title of the card whose modal is open
  const [helpOpen, setHelpOpen] = useState(false);
  const chartRef = useRef(null);

  const kpiMap = useMemo(() => {
    const m = {};
    (hasData ? data.kpis : []).forEach((k) => (m[k.key] = k));
    return m;
  }, [hasData, data]);

  const insights = useMemo(
    () => (hasData ? data.insights || [] : []),
    [hasData, data],
  );

  // trend grouping: the API returns one grouping (data.groupBy); we can only
  // group a finer series into a coarser one (Day -> Week -> Month).
  const baseMode = hasData ? data.groupBy || "Day" : "Day";
  const modeOptions =
    baseMode === "Day"
      ? ["Day", "Week", "Month"]
      : baseMode === "Week"
        ? ["Week"]
        : ["Month"];
  const mode = modeOptions.includes(view) ? view : baseMode;

  const rawTrend = useMemo(
    () => (hasData ? data.trend || [] : []),
    [hasData, data],
  );
  const rawComparison = useMemo(
    () => (hasData ? data.comparisonTrend || [] : []),
    [hasData, data],
  );
  const trend = useMemo(
    () => aggregate(rawTrend, mode, baseMode),
    [rawTrend, mode, baseMode],
  );
  const comparisonTrend = useMemo(
    () => aggregate(rawComparison, mode, baseMode),
    [rawComparison, mode, baseMode],
  );

  // biggest movers (skip neutral KPIs), per-day change when period lengths differ
  const keyChanges = useMemo(() => {
    if (!hasData) return [];
    return data.kpis
      .filter((k) => k.assessment !== "Neutral" && k.direction !== "Flat")
      .map((k) => ({
        k,
        size: Math.abs(
          k.unit === "Percent"
            ? Number(k.change || 0) * 3
            : Number(k.changePercentPerDay ?? k.changePercent ?? 0),
        ),
      }))
      .sort((a, b) => b.size - a.size)
      .slice(0, 6)
      .map((x) => x.k);
  }, [hasData, data]);

  const chartField = CHART_FIELDS.find((f) => f.key === field) || CHART_FIELDS[0];
  const differ = hasData && data.currentDays !== data.comparisonDays;

  const showChart = (key) => {
    if (CHART_KEYS.includes(key)) setField(key);
    // small delay so a closing modal has released the page scroll first
    setTimeout(() => {
      chartRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  };

  // When the range isn't finished the API counts only up to dataThrough,
  // so show the days actually counted instead of the requested end date.
  const countedEnd = hasData
    ? data.isPartialPeriod && data.dataThrough
      ? data.dataThrough
      : data.endDate
    : null;

  const headerText = hasData
    ? `${fmtMDY(data.startDate)} – ${fmtMDY(countedEnd)} vs ${fmtMDY(
        data.comparisonStartDate,
      )} – ${fmtMDY(data.comparisonEndDate)}`
    : "";

  // data for the open details modal
  const detailCard = CARDS.find((c) => c.title === detail) || null;
  const detailKpis = detailCard
    ? detailCard.keys.map((key) => kpiMap[key]).filter(Boolean)
    : [];
  const detailInsights = detailCard
    ? insights.filter((i) => i.category === detailCard.title)
    : [];
  const detailGood = detailKpis.filter((k) => k.assessment === "Positive").length;
  const detailBad = detailKpis.filter((k) => k.assessment === "Negative").length;

  return (
    <div className="bp-wrap">
      <style>{`
        .bp-wrap{background:linear-gradient(180deg,#eef2ff 0%,#f8fafc 100%);border-radius:14px;padding:16px}
        .bp-top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:flex-start;margin-bottom:14px}
        .bp-title{font-size:26px;font-weight:700;color:#0f172a;line-height:1.2;margin:0}
        .bp-sub{font-size:13px;color:#64748b;margin-top:2px}
        .bp-pills{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
        .bp-pill{background:#fff;border:1px solid #e2e8f0;border-radius:999px;padding:2px 10px;font-size:12px;color:#475569}
        .bp-grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-bottom:14px}
        .bp-card{background:#fff;border-radius:12px;box-shadow:0 1px 3px rgba(15,23,42,.08);padding:12px 14px}
        .bp-card-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;flex-wrap:wrap}
        .bp-card-title{display:flex;align-items:center;gap:8px;font-weight:700;font-size:16px;color:#0f172a}
        .bp-card-title .anticon{color:#2563eb;font-size:20px}
        .bp-link{border:0;background:#eef2ff;color:#2563eb;border-radius:8px;padding:4px 10px;font-size:12px;font-weight:600;cursor:pointer;display:inline-flex;gap:6px;align-items:center}
        .bp-link:hover{background:#dbe4ff}
        .bp-kpis{display:flex;flex-wrap:wrap}
        .bp-kpi{flex:1 1 0;min-width:110px;padding:2px 12px;border-left:1px solid #eef0f4;cursor:pointer;background:transparent;border-top:0;border-right:0;border-bottom:0;text-align:left}
        .bp-kpi:first-child{border-left:0;padding-left:0}
        .bp-kpi:hover .bp-kpi-val{color:#2563eb}
        .bp-kpi-label{display:block;font-size:12px;color:#475569;margin-bottom:2px}
        .bp-kpi-val{display:block;font-size:22px;font-weight:700;color:#0f172a;line-height:1.2}
        .bp-kpi-chg{display:block;font-size:12px;font-weight:700;margin-top:2px}
        .bp-kpi-prev{display:block;font-size:11px;color:#64748b;margin-top:2px}
        .bp-none{font-size:12px;color:#64748b}
        .bp-detail-sum{font-size:13px;color:#475569;margin-bottom:10px}
        .bp-ins{padding:8px 10px;border:1px solid #e5e7eb;border-radius:8px;margin-bottom:6px}
        .bp-ins-t{font-weight:700;font-size:13px;display:flex;align-items:center;gap:6px}
        .bp-ins-m{font-size:12px;color:#334155;margin-top:1px}
        .bp-sub-h{font-weight:600;font-size:13px;color:#0f172a;margin:12px 0 6px}
        .bp-tw{overflow-x:auto}
        .bp-table{width:100%;border-collapse:collapse;font-size:13px}
        .bp-table th{text-align:left;font-size:12px;color:#64748b;font-weight:600;padding:6px 10px;border-bottom:1px solid #e5e7eb;white-space:nowrap}
        .bp-table td{padding:8px 10px;border-bottom:1px solid #f1f5f9;vertical-align:top}
        .bp-table tr.bp-tr{cursor:pointer}
        .bp-table tr.bp-tr:hover{background:#f8fafc}
        .bp-table td.num,.bp-table th.num{text-align:right;white-space:nowrap}
        .bp-def{display:block;font-size:11px;color:#64748b;margin-top:2px;font-weight:400}
        .bp-bottom{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:14px}
        .bp-legend{display:flex;gap:14px;font-size:11px;color:#64748b;align-items:center}
        .bp-legend i{display:inline-block;width:18px;height:3px;vertical-align:middle;margin-right:4px;background:#2563eb}
        .bp-legend i.dash{background:repeating-linear-gradient(90deg,#9ca3af 0 6px,transparent 6px 10px)}
        .bp-select{border:1px solid #d1d5db;border-radius:8px;padding:4px 10px;font-size:13px;font-weight:600;background:#fff;cursor:pointer}
        .bp-seg{display:inline-flex;border:1px solid #d1d5db;border-radius:8px;overflow:hidden}
        .bp-seg button{border:0;background:#fff;padding:4px 10px;font-size:12px;font-weight:600;color:#475569;cursor:pointer}
        .bp-seg button+button{border-left:1px solid #d1d5db}
        .bp-seg button.on{background:#2563eb;color:#fff}
        .bp-hover{font-size:12px;color:#475569;min-height:18px;padding:2px 6px}
        .bp-kc-row{display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px solid #f1f5f9;font-size:13px;cursor:pointer}
        .bp-kc-row:last-child{border-bottom:0}
        .bp-kc-row:hover{background:#f8fafc}
        .bp-kc-name{flex:1;color:#334155}
        .bp-kc-val{font-weight:700;white-space:nowrap}
        .bp-empty{padding:18px;color:#64748b;font-size:13px;background:#fff;border-radius:12px}
        @media (max-width:991px){
          .bp-grid2,.bp-bottom{grid-template-columns:minmax(0,1fr)}
        }
      `}</style>

      <div className="bp-top">
        <div>
          <h2 className="bp-title">Business Performance</h2>
          {hasData && <div className="bp-sub">{headerText}</div>}
          {hasData && (
            <div className="bp-pills">
              {differ && (
                <span className="bp-pill">
                  {data.currentDays} vs {data.comparisonDays} days
                </span>
              )}
              {data.isPartialPeriod && (
                <span className="bp-pill">
                  Data through {fmtMDY(data.dataThrough)}
                </span>
              )}
              <span className="bp-pill">
                {data.compareTo === "LastYear"
                  ? "vs last year"
                  : "vs previous period"}
              </span>
            </div>
          )}
        </div>
        <Tooltip title="Help">
          <Button
            icon={<QuestionCircleOutlined />}
            aria-label="Help"
            onClick={() => setHelpOpen(true)}
          />
        </Tooltip>
      </div>

      {loading ? (
        <div className="bp-card">
          <Skeleton active paragraph={{ rows: 10 }} />
        </div>
      ) : !hasData ? (
        <div className="bp-empty">No business insights for this period.</div>
      ) : (
        <>
          {/* Category cards */}
          <div className="bp-grid2">
            {CARDS.map((c) => (
              <div className="bp-card" key={c.title}>
                <div className="bp-card-head">
                  <div className="bp-card-title">
                    {c.icon} {c.title}
                  </div>
                  <button
                    type="button"
                    className="bp-link"
                    onClick={() => setDetail(c.title)}
                  >
                    View Details <ArrowRightOutlined />
                  </button>
                </div>
                <div className="bp-kpis">
                  {c.keys
                    .map((key) => kpiMap[key])
                    .filter(Boolean)
                    .map((k) => {
                      const col = colorOf(k.assessment);
                      return (
                        <button
                          type="button"
                          className="bp-kpi"
                          key={k.key}
                          onClick={() => showChart(k.key)}
                        >
                          <span className="bp-kpi-label">{k.name}</span>
                          <span className="bp-kpi-val">
                            {fmtValue(k, k.current)}
                          </span>
                          <span className="bp-kpi-chg" style={{ color: col }}>
                            <Arrow direction={k.direction} color={col} />{" "}
                            {changeText(k, differ)}
                          </span>
                          <span className="bp-kpi-prev">
                            vs {fmtValue(k, k.previous)}
                          </span>
                        </button>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>

          {/* Trends + key changes */}
          <div className="bp-bottom">
            <div
              className="bp-card"
              ref={chartRef}
              style={{ scrollMarginTop: 80 }}
            >
              <div className="bp-card-head">
                <div className="bp-card-title">
                  <LineChartOutlined /> Performance Trends
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    alignItems: "center",
                    flexWrap: "wrap",
                  }}
                >
                  {modeOptions.length > 1 && (
                    <div className="bp-seg" role="group" aria-label="Trend grouping">
                      {modeOptions.map((m) => (
                        <button
                          key={m}
                          type="button"
                          className={mode === m ? "on" : ""}
                          onClick={() => setView(m)}
                        >
                          {MODE_LABEL[m]}
                        </button>
                      ))}
                    </div>
                  )}
                  <div className="bp-legend">
                    <span>
                      <i /> Current Period
                    </span>
                    <span>
                      <i className="dash" /> Comparison Period
                    </span>
                  </div>
                  <select
                    className="bp-select"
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
              </div>
              {trend.length === 0 ? (
                <div className="bp-none">No trend data.</div>
              ) : (
                <TrendChart
                  trend={trend}
                  comparisonTrend={comparisonTrend}
                  field={chartField.key}
                  unit={chartField.unit}
                  mode={mode}
                />
              )}
            </div>

            <div className="bp-card">
              <div className="bp-card-head">
                <div className="bp-card-title">
                  <LineChartOutlined /> Key Changes
                </div>
                <Tooltip
                  title={`Biggest movements vs the comparison period. A KPI counts as an insight at ${data.insightThresholdPercent}% (amounts and counts) or ${data.insightThresholdPoints} points (rates).`}
                >
                  <span className="bp-none">?</span>
                </Tooltip>
              </div>
              {keyChanges.length === 0 ? (
                <div className="bp-none">No significant changes.</div>
              ) : (
                keyChanges.map((k) => {
                  const col = colorOf(k.assessment);
                  return (
                    <div
                      className="bp-kc-row"
                      key={k.key}
                      onClick={() => showChart(k.key)}
                    >
                      <Arrow direction={k.direction} color={col} />
                      <span className="bp-kc-name">{k.name}</span>
                      <span className="bp-kc-val" style={{ color: col }}>
                        <Arrow direction={k.direction} color={col} />{" "}
                        {changeText(k, differ)}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </>
      )}

      {/* View Details popup */}
      <Modal
        open={!!detailCard}
        onCancel={() => setDetail(null)}
        centered
        width={900}
        className="pf-modal"
        zIndex={2200}
        title={detailCard ? `${detailCard.title} Details` : ""}
        footer={
          <Button type="primary" onClick={() => setDetail(null)}>
            Close
          </Button>
        }
      >
        {detailCard && hasData && (
          <div>
            <div className="bp-detail-sum">
              {headerText}
              {" · "}
              <span style={{ color: GREEN, fontWeight: 600 }}>
                {detailGood} improved
              </span>
              {", "}
              <span style={{ color: RED, fontWeight: 600 }}>
                {detailBad} need attention
              </span>
              {", "}
              {detailKpis.length - detailGood - detailBad} neutral
            </div>

            <div className="bp-sub-h">Insights</div>
            {detailInsights.length === 0 ? (
              <div className="bp-none">
                {data.includesToday
                  ? "Insights are available once the day is complete."
                  : `No significant changes in ${detailCard.title.toLowerCase()}.`}
              </div>
            ) : (
              detailInsights.map((i) => {
                const col = colorOf(i.assessment);
                return (
                  <div className="bp-ins" key={i.key}>
                    <div className="bp-ins-t" style={{ color: col }}>
                      <Arrow direction={i.direction} color={col} /> {i.name}{" "}
                      {i.direction === "Up" ? "increased" : "decreased"}
                    </div>
                    <div className="bp-ins-m">{i.message}</div>
                  </div>
                );
              })
            )}

            <div className="bp-sub-h">
              All {detailCard.title.toLowerCase()} figures
            </div>
            <div className="bp-tw">
              <table className="bp-table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th className="num">Current</th>
                    <th className="num">Previous</th>
                    <th className="num">Change</th>
                    <th className="num">% Change</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {detailKpis.map((k) => {
                    const col = colorOf(k.assessment);
                    return (
                      <tr
                        key={k.key}
                        className="bp-tr"
                        onClick={() => {
                          setDetail(null);
                          showChart(k.key);
                        }}
                      >
                        <td>
                          <b>{k.name}</b>
                          {DEFS[k.key] && (
                            <span className="bp-def">{DEFS[k.key]}</span>
                          )}
                        </td>
                        <td className="num">{fmtValue(k, k.current)}</td>
                        <td className="num">{fmtValue(k, k.previous)}</td>
                        <td
                          className="num"
                          style={{ color: col, fontWeight: 600 }}
                        >
                          <Arrow direction={k.direction} color={col} />{" "}
                          {fmtChange(k)}
                        </td>
                        <td
                          className="num"
                          style={{ color: col, fontWeight: 600 }}
                        >
                          {fmtPct(k)}
                          {differ &&
                          k.unit !== "Percent" &&
                          k.changePercentPerDay != null
                            ? " /day"
                            : ""}
                        </td>
                        <td style={{ color: col, fontWeight: 600 }}>
                          {statusText(k.assessment)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="bp-none" style={{ marginTop: 6 }}>
              Click a row to close this and see its trend.
            </div>
          </div>
        )}
      </Modal>

      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
    </div>
  );
};

export default BusinessInsightsTab;