import React, { useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Button, Drawer, Modal, Skeleton, Tooltip } from "antd";
import { InfoCircleOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import moment from "moment-timezone";

const GREEN = "#10b981";
const RED = "#ef4444";

const CARD_KEYS = [
  "netProduction",
  "totalCollections",
  "collectionRate",
  "productionPerVisit",
  "newPatients",
  "brokenRate",
];
const CATEGORIES = ["Production", "Collections", "Patients", "Appointments"];

const first = (v) => (Array.isArray(v) ? v[0] : v);

// Dates come as yyyy-MM-ddT00:00:00 with no timezone: plain calendar dates.
const fmtMDY = (v) =>
  v ? moment(String(v).slice(0, 10), "YYYY-MM-DD").format("MM/DD/YYYY") : "—";

const isRatio = (g) => g.unit === "Percent" || g.key === "productionPerVisit";

const fmt = (v, unit, short = true) => {
  const n = Number(v || 0);
  if (unit === "Currency") {
    const dec = short ? 0 : 2;
    return (
      (n < 0 ? "-$" : "$") +
      Math.abs(n).toLocaleString("en-US", {
        minimumFractionDigits: dec,
        maximumFractionDigits: dec,
      })
    );
  }
  if (unit === "Percent") return `${n.toFixed(1)}%`;
  return n.toLocaleString("en-US", { maximumFractionDigits: 1 });
};

// per-visit values show cents, everything else whole dollars
const fmtKpi = (v, g) => fmt(v, g.unit, g.key !== "productionPerVisit");

const vsText = (k, g) => {
  if (g.unit === "Percent")
    return `${k.vsBenchmark >= 0 ? "+" : ""}${Number(k.vsBenchmark).toFixed(1)} pts`;
  return k.vsBenchmarkPercent == null
    ? "–"
    : `${k.vsBenchmarkPercent >= 0 ? "+" : ""}${Number(
        k.vsBenchmarkPercent,
      ).toFixed(1)}%`;
};

// colour only rates and per-visit values; Neutral = no colour
const colourClass = (k, g) => {
  if (!isRatio(g) || k.assessment === "Neutral") return "";
  return k.assessment === "Positive" ? "pos" : "neg";
};

const insightText = (i) =>
  i.message.startsWith(`${i.clinicName}: `)
    ? i.message.slice(i.clinicName.length + 2)
    : i.message;

const shareText = (k, g) =>
  !isRatio(g) && g.higherIsBetter !== null && k.shareOfTotalPercent != null
    ? `${Number(k.shareOfTotalPercent).toFixed(1)}% of total`
    : "";

/* ---------- help modal (texts from the API guide, section 7) ---------- */
const HELP_ROWS = [
  [
    "Page title",
    'Compares your clinics with each other for the same period. "This month" shows every clinic\'s month so far; "Last month" shows every clinic\'s full last month. It does not compare a clinic with its own past. For that, use Business Insights.',
  ],
  [
    '"Data through" chip',
    "The current period isn't finished. Only complete days up to this date are counted, so every clinic is compared over the same days.",
  ],
  [
    "Benchmark chip",
    "Each clinic is compared with a benchmark. For totals (production, collections, patients, appointments) it is the average per clinic. For rates and production per visit it is the figure for all clinics together, so large clinics weigh more.",
  ],
  [
    "Cards",
    "Big number: the total for all clinics, or the all-clinics figure for rates and per-visit values. Best and Worst: the clinics with the best and weakest value for this KPI. For broken appointments, lower is better.",
  ],
  [
    "Clinic ranking",
    "Clinics ranked for the KPI you pick, 1 = best. The black line is the benchmark. Green or red is shown only for rates and production per visit, because totals mainly reflect clinic size.",
  ],
  [
    "Insights",
    "Clinics that stand out on measures that don't depend on clinic size: collection rate or broken appointment rate at least 5 points from all clinics, or production per visit at least 20% from all clinics. Red needs attention; green is a strong result.",
  ],
  [
    "All clinics table",
    'Every clinic and KPI. The small grey number is the rank (1 = best). "% of total" is the clinic\'s share of all clinics together. Click a column to sort, and click a clinic for its details.',
  ],
  [
    "Clinic drawer",
    "All KPIs of this clinic, with its rank, the benchmark, how far it is from the benchmark (in % for amounts and counts, in points for rates) and its share of the total.",
  ],
  [
    "Net production",
    "Gross production plus adjustments, minus insurance write-offs.",
  ],
  [
    "Total collections",
    "Patient payments (by payment date) plus insurance payments (by check date).",
  ],
  [
    "Collection rate",
    "Total collections as a share of net production. It can be above 100% when older balances are collected. Payments come after the work, so this rate is low early in a month.",
  ],
  [
    "Production per visit",
    "Gross production divided by visits (patient-days with completed treatment).",
  ],
  [
    "New patients",
    "Patients whose first comprehensive exam (D0150) falls in the period.",
  ],
  [
    "Broken appointment rate",
    "Broken appointments as a share of appointments scheduled in the period. Lower is better.",
  ],
  [
    "Adjustments / write-offs",
    "Shown for information. They are not judged as good or bad.",
  ],
  [
    "Data note",
    "Figures come from Open Dental data synced every few minutes. Recent days can still change slightly, and items deleted in Open Dental may still be counted.",
  ],
];

const HelpModal = ({ open, onClose }) => (
  <Modal
    open={open}
    onCancel={onClose}
    centered
    width={720}
    className="pf-modal"
    zIndex={2200}
    title="Clinic Comparison: Help"
    footer={
      <Button type="primary" onClick={onClose}>
        Got it
      </Button>
    }
  >
    <div className="pf-help">
      <ul>
        {HELP_ROWS.map(([k, t]) => (
          <li key={k}>
            <strong>{k}:</strong> {t}
          </li>
        ))}
      </ul>
    </div>
  </Modal>
);

const ClinicComparisonTab = () => {
  const { ClinicComparision, isLoadingClinicComparision } = useSelector(
    (s) => s.patientFormsSlices,
  );

  const raw = first(ClinicComparision);
  // tolerate either the bare report or the { data, status } envelope
  const data = raw?.data && typeof raw.data === "object" ? raw.data : raw;
  const hasData =
    !!data && Array.isArray(data.group) && Array.isArray(data.clinics);
  const loading = !!isLoadingClinicComparision && !hasData;

  const [kpiKey, setKpiKey] = useState("netProduction");
  const [tab, setTab] = useState("Production");
  const [sort, setSort] = useState({ key: "netProduction", dir: 1 });
  const [drawerId, setDrawerId] = useState(null);
  const [helpOpen, setHelpOpen] = useState(false);

  const groupMap = useMemo(() => {
    const m = {};
    (hasData ? data.group : []).forEach((g) => (m[g.key] = g));
    return m;
  }, [hasData, data]);

  const clinics = useMemo(() => (hasData ? data.clinics : []), [hasData, data]);
  const insights = useMemo(
    () => (hasData ? data.insights || [] : []),
    [hasData, data],
  );

  const kpiOf = (clinic, key) => clinic.kpis.find((k) => k.key === key);

  const barKpis = useMemo(
    () => (hasData ? data.group.filter((g) => g.higherIsBetter !== null) : []),
    [hasData, data],
  );

  const barG = groupMap[kpiKey] || barKpis[0];

  const bars = useMemo(() => {
    if (!hasData || !barG) return null;
    const rows = clinics
      .map((c) => ({ c, k: kpiOf(c, barG.key) }))
      .filter((x) => x.k)
      .sort((a, b) => a.k.rank - b.k.rank);
    const max =
      Math.max(
        ...rows.map((x) => Math.abs(x.k.value)),
        Math.abs(barG.benchmark),
      ) || 1;
    return {
      max,
      benchmarkPct: (Math.max(0, barG.benchmark) / max) * 100,
      rows,
    };
  }, [hasData, barG, clinics]);

  const tableCols = useMemo(
    () =>
      hasData
        ? data.group.filter((g) => tab === "All" || g.category === tab)
        : [],
    [hasData, data, tab],
  );

  const tableRows = useMemo(() => {
    const rows = [...clinics];
    rows.sort((a, b) => {
      const ka = kpiOf(a, sort.key);
      const kb = kpiOf(b, sort.key);
      return sort.dir * ((ka?.rank ?? 999) - (kb?.rank ?? 999));
    });
    return rows;
  }, [clinics, sort]);

  const toggleSort = (key) =>
    setSort((s) => (s.key === key ? { key, dir: -s.dir } : { key, dir: 1 }));

  const needAttention = insights.filter(
    (i) => i.assessment === "Negative",
  ).length;
  const strong = insights.filter((i) => i.assessment === "Positive").length;

  const countedEnd = hasData
    ? data.isPartialPeriod && data.dataThrough
      ? data.dataThrough
      : data.endDate
    : null;

  const drawerClinic = clinics.find((c) => c.clinicId === drawerId) || null;
  const drawerInsights = drawerClinic
    ? insights.filter((i) => i.clinicId === drawerClinic.clinicId)
    : [];

  const openClinic = (id) => setDrawerId(id);

  return (
    <div className="cc-wrap">
      <style>{`
        .cc-wrap{background:linear-gradient(180deg,#eef2ff 0%,#f8fafc 100%);border-radius:14px;padding:16px}
        .cc-top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:flex-start;margin-bottom:14px}
        .cc-title{font-size:26px;font-weight:700;color:#0f172a;line-height:1.2;margin:0;display:flex;align-items:center;gap:8px}
        .cc-sub{font-size:13px;color:#64748b;margin-top:2px}
        .cc-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
        .cc-chip{background:#fff;border:1px solid #e2e8f0;border-radius:999px;padding:2px 10px;font-size:12px;color:#475569;display:inline-flex;gap:4px;align-items:center}
        .cc-cards{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;margin-bottom:14px}
        .cc-card{background:#fff;border-radius:12px;box-shadow:0 1px 3px rgba(15,23,42,.08);padding:12px 14px;min-width:0}
        .cc-card-t{font-size:12px;color:#475569;min-height:32px}
        .cc-card-v{font-size:22px;font-weight:700;color:#0f172a;line-height:1.2;margin-top:2px}
        .cc-card-s{font-size:11px;color:#64748b;margin:2px 0 8px}
        .cc-bw{display:block;width:100%;border:0;background:transparent;padding:0;text-align:left;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;color:#334155}
        .cc-bw:hover{text-decoration:underline}
        .cc-bw.best b{color:${GREEN}}
        .cc-bw.worst b{color:${RED}}
        .cc-mid{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:14px;margin-bottom:14px}
        .cc-panel{background:#fff;border-radius:12px;box-shadow:0 1px 3px rgba(15,23,42,.08);padding:12px 14px;min-width:0}
        .cc-ph{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;flex-wrap:wrap}
        .cc-pt{font-weight:700;font-size:16px;color:#0f172a;display:flex;align-items:center;gap:6px}
        .cc-select{border:1px solid #d1d5db;border-radius:8px;padding:4px 10px;font-size:13px;font-weight:600;background:#fff;cursor:pointer;max-width:240px}
        .cc-bars{max-height:520px;overflow-y:auto;position:relative}
    .cc-brow{
  display:grid;
  grid-template-columns:34px minmax(180px, 2fr) minmax(100px, 1.5fr) 86px;
  gap:10px;
  align-items:center;
  padding:6px 0;
  border:0;
  background:transparent;
  width:100%;
  text-align:left;
  cursor:pointer;
  font-size:12px;
}

.cc-bn{
  white-space:normal;
  overflow:visible;
  text-overflow:unset;
  color:#334155;
  line-height:1.4;
  overflow-wrap:anywhere;
}

.cc-track{
  position:relative;
  height:14px;
  background:#f1f5f9;
  border-radius:4px;
  width:100%;
}
        .cc-rk{color:#94a3b8;font-size:11px}
        .cc-bn{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#334155}
        .cc-track{position:relative;height:14px;background:#f1f5f9;border-radius:4px}
        .cc-fill{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:#2563eb}
        .cc-fill.pos{background:${GREEN}}
        .cc-fill.neg{background:${RED}}
        .cc-bm{position:absolute;top:-2px;bottom:-2px;width:2px;background:#0f172a}
        .cc-bv{text-align:right;font-weight:600;color:#0f172a;white-space:nowrap}
        .cc-note{font-size:11px;color:#64748b;margin-top:8px}
        .cc-ins{max-height:520px;overflow-y:auto}
        .cc-i{display:flex;gap:8px;padding:8px 0;border-bottom:1px solid #f1f5f9;cursor:pointer}
        .cc-i:last-child{border-bottom:0}
        .cc-i:hover{background:#f8fafc}
        .cc-dot{width:8px;height:8px;border-radius:50%;margin-top:6px;flex:0 0 8px}
        .cc-it{font-weight:600;font-size:13px;color:#0f172a}
        .cc-im{font-size:12px;color:#475569}
        .cc-cnt{font-size:12px;color:#64748b;font-weight:600}
        .cc-tabs{display:inline-flex;gap:4px;flex-wrap:wrap}
        .cc-tabs button{border:1px solid #d1d5db;background:#fff;border-radius:8px;padding:4px 10px;font-size:12px;font-weight:600;color:#475569;cursor:pointer}
        .cc-tabs button.on{background:#2563eb;border-color:#2563eb;color:#fff}
        .cc-tw{overflow-x:auto}
        .cc-table{width:100%;border-collapse:separate;border-spacing:0;font-size:13px}
        .cc-table th{background:#f8fafc;text-align:right;font-size:12px;color:#475569;font-weight:700;padding:8px 10px;border-bottom:1px solid #e5e7eb;white-space:nowrap;cursor:pointer;user-select:none}
        .cc-table th:first-child,.cc-table td:first-child{text-align:left;position:sticky;left:0;background:#fff;z-index:1;min-width:220px}
        .cc-table th:first-child{background:#f8fafc;cursor:default}
        .cc-table td{padding:8px 10px;border-bottom:1px solid #f1f5f9;text-align:right;white-space:nowrap;vertical-align:top}
        .cc-table tbody tr:hover td{background:#f8fafc}
        .cc-table tfoot td{font-weight:700;background:#f8fafc}
        .cc-link{border:0;background:transparent;color:#2563eb;padding:0;cursor:pointer;text-align:left;font-size:13px}
        .cc-link:hover{text-decoration:underline}
        .cc-cv{display:inline-block;padding:0 6px;border-radius:6px}
        .cc-cv.pos{background:#dcfce7;color:#166534}
        .cc-cv.neg{background:#fee2e2;color:#991b1b}
        .cc-cr{font-size:10px;color:#94a3b8;margin-left:4px}
        .cc-cs{display:block;font-size:10px;color:#64748b}
        .cc-dt{width:100%;border-collapse:collapse;font-size:12px;margin-bottom:14px}
        .cc-dt th{text-align:right;color:#64748b;font-weight:600;padding:4px 6px;border-bottom:1px solid #e5e7eb;white-space:nowrap}
        .cc-dt td{text-align:right;padding:6px;border-bottom:1px solid #f1f5f9;white-space:nowrap}
        .cc-dt th:first-child,.cc-dt td:first-child{text-align:left;white-space:normal}
        .cc-dt td.pos{color:${GREEN};font-weight:600}
        .cc-dt td.neg{color:${RED};font-weight:600}
        .cc-dh{font-weight:700;font-size:14px;margin:10px 0 4px;color:#0f172a}
        .cc-empty{padding:18px;color:#64748b;font-size:13px;background:#fff;border-radius:12px}
        .cc-foot{font-size:11px;color:#64748b;margin-top:10px}
        @media (max-width:1199px){.cc-cards{grid-template-columns:repeat(3,minmax(0,1fr))}}
        @media (max-width:991px){.cc-mid{grid-template-columns:minmax(0,1fr)}}
       @media (max-width:575px){
  .cc-cards{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cc-brow{
    grid-template-columns:30px minmax(100px,1.5fr) minmax(70px,1fr) 72px;
  }
}
      `}</style>

      <div className="cc-top">
        <div>
          <h2 className="cc-title">
            Clinic Comparison
            <Tooltip title={HELP_ROWS[0][1]}>
              <InfoCircleOutlined style={{ fontSize: 16, color: "#64748b" }} />
            </Tooltip>
          </h2>
          {hasData && (
            <>
              <div className="cc-sub">
                {fmtMDY(data.startDate)} – {fmtMDY(countedEnd)} ·{" "}
                {data.clinicCount ?? clinics.length} clinics compared with each
                other
              </div>
              <div className="cc-chips">
                {data.isPartialPeriod && (
                  <Tooltip title={HELP_ROWS[1][1]}>
                    <span className="cc-chip">
                      Data through {fmtMDY(data.dataThrough)}
                    </span>
                  </Tooltip>
                )}
                <span className="cc-chip">{data.days} days</span>
                <Tooltip title={HELP_ROWS[2][1]}>
                  <span className="cc-chip">
                    Benchmark: avg per clinic / all clinics
                  </span>
                </Tooltip>
              </div>
            </>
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
        <div className="cc-panel">
          <div style={{ fontSize: 13, color: "#64748b", marginBottom: 8 }}>
            Comparing clinics… this can take a minute
          </div>
          <Skeleton active paragraph={{ rows: 10 }} />
        </div>
      ) : !hasData || clinics.length === 0 ? (
        <div className="cc-empty">
          No clinic comparison data for this period.
        </div>
      ) : (
        <>
          {/* Cards */}
          <div className="cc-cards">
            {CARD_KEYS.map((key) => {
              const g = groupMap[key];
              if (!g) return null;
              return (
                <div className="cc-card" key={key}>
                  <div className="cc-card-t">{g.name}</div>
                  <div className="cc-card-v">
                    {isRatio(g)
                      ? fmt(g.benchmark, g.unit, false)
                      : fmt(g.total ?? 0, g.unit)}
                  </div>
                  <div className="cc-card-s">
                    {isRatio(g)
                      ? "All clinics"
                      : `Total · avg per clinic ${fmt(g.benchmark, g.unit)}`}
                  </div>
                  <button
                    type="button"
                    className="cc-bw best"
                    title={g.best.clinicName}
                    onClick={() => openClinic(g.best.clinicId)}
                  >
                    <b>▲ Best</b> {g.best.clinicName} ·{" "}
                    {fmt(g.best.value, g.unit, g.key !== "productionPerVisit")}
                  </button>
                  <button
                    type="button"
                    className="cc-bw worst"
                    title={g.worst.clinicName}
                    onClick={() => openClinic(g.worst.clinicId)}
                  >
                    <b>▼ Worst</b> {g.worst.clinicName} ·{" "}
                    {fmt(g.worst.value, g.unit, g.key !== "productionPerVisit")}
                  </button>
                </div>
              );
            })}
          </div>

          {/* Ranking + insights */}
          <div className="cc-mid">
            <div className="cc-panel">
              <div className="cc-ph">
                <div className="cc-pt">
                  Clinic ranking
                  <Tooltip title={HELP_ROWS[4][1]}>
                    <InfoCircleOutlined
                      style={{ fontSize: 13, color: "#94a3b8" }}
                    />
                  </Tooltip>
                </div>
                <select
                  className="cc-select"
                  value={barG?.key}
                  onChange={(e) => setKpiKey(e.target.value)}
                >
                  {barKpis.map((g) => (
                    <option key={g.key} value={g.key}>
                      {g.name}
                    </option>
                  ))}
                </select>
              </div>
              {bars && (
                <>
                  <div className="cc-bars">
                    {bars.rows.map(({ c, k }) => {
                      const cls = colourClass(k, barG);
                      return (
                        <button
                          type="button"
                          className="cc-brow"
                          key={c.clinicId}
                          onClick={() => openClinic(c.clinicId)}
                          title={c.clinicName}
                        >
                          <span className="cc-rk">#{k.rank}</span>
                          <span className="cc-bn">{c.clinicName}</span>
                          <span className="cc-track">
                            <span
                              className={`cc-fill ${cls}`}
                              style={{
                                width: `${(Math.max(0, k.value) / bars.max) * 100}%`,
                              }}
                            />
                            <span
                              className="cc-bm"
                              style={{ left: `${bars.benchmarkPct}%` }}
                            />
                          </span>
                          <span className="cc-bv">{fmtKpi(k.value, barG)}</span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="cc-note">
                    The black line is the benchmark:{" "}
                    {barG.benchmarkType === "AveragePerClinic"
                      ? "average per clinic"
                      : "the all-clinics figure"}{" "}
                    ({fmtKpi(barG.benchmark, barG)}). Click a clinic for
                    details.
                  </div>
                </>
              )}
            </div>

            <div className="cc-panel">
              <div className="cc-ph">
                <div className="cc-pt">
                  Insights
                  <Tooltip title={HELP_ROWS[5][1]}>
                    <InfoCircleOutlined
                      style={{ fontSize: 13, color: "#94a3b8" }}
                    />
                  </Tooltip>
                </div>
                <span className="cc-cnt">
                  {needAttention} need attention · {strong} strong
                </span>
              </div>
              <div className="cc-ins">
                {insights.length === 0 ? (
                  <div className="cc-note">
                    No clinic is far from the all-clinics figures.
                  </div>
                ) : (
                  insights.map((i, idx) => (
                    <div
                      className="cc-i"
                      key={`${i.clinicId}-${i.key}-${idx}`}
                      onClick={() => openClinic(i.clinicId)}
                    >
                      <span
                        className="cc-dot"
                        style={{
                          background: i.assessment === "Positive" ? GREEN : RED,
                        }}
                      />
                      <div>
                        <div className="cc-it">{i.clinicName}</div>
                        <div className="cc-im">{insightText(i)}</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* All clinics table */}
          <div className="cc-panel">
            <div className="cc-ph">
              <div className="cc-pt">
                All clinics
                <Tooltip title={HELP_ROWS[6][1]}>
                  <InfoCircleOutlined
                    style={{ fontSize: 13, color: "#94a3b8" }}
                  />
                </Tooltip>
              </div>
              <div className="cc-tabs" role="tablist">
                {[...CATEGORIES, "All"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={tab === t ? "on" : ""}
                    onClick={() => setTab(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="cc-tw">
              <table className="cc-table">
                <thead>
                  <tr>
                    <th>Clinic</th>
                    {tableCols.map((g) => (
                      <th key={g.key} onClick={() => toggleSort(g.key)}>
                        {g.name}
                        {sort.key === g.key
                          ? sort.dir === 1
                            ? " ↓"
                            : " ↑"
                          : ""}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tableRows.map((c) => (
                    <tr key={c.clinicId}>
                      <td>
                        <button
                          type="button"
                          className="cc-link"
                          onClick={() => openClinic(c.clinicId)}
                        >
                          {c.clinicName}
                        </button>
                      </td>
                      {tableCols.map((g) => {
                        const k = kpiOf(c, g.key);
                        if (!k) return <td key={g.key}>—</td>;
                        const cls = colourClass(k, g);
                        const share = shareText(k, g);
                        return (
                          <td key={g.key}>
                            <span className={`cc-cv ${cls}`}>
                              {fmtKpi(k.value, g)}
                            </span>
                            <span className="cc-cr">#{k.rank}</span>
                            {share && <span className="cc-cs">{share}</span>}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td>All clinics</td>
                    {tableCols.map((g) => (
                      <td key={g.key}>
                        {isRatio(g)
                          ? fmt(g.benchmark, g.unit, false)
                          : fmt(g.total ?? 0, g.unit)}
                        <span className="cc-cs">
                          {isRatio(g)
                            ? "all clinics"
                            : `avg ${fmt(g.benchmark, g.unit)}`}
                        </span>
                      </td>
                    ))}
                  </tr>
                </tfoot>
              </table>
            </div>
            {/* <div className="cc-foot">
              The small grey number is the rank (1 = best). Colour is used only
              for rates and per-visit values, so clinic size doesn't decide red
              or green. Click a column header to sort.
            </div> */}
          </div>
          <div className="cc-foot">{HELP_ROWS[HELP_ROWS.length - 1][1]}</div>
        </>
      )}

      {/* Clinic drawer */}
      {/* <Drawer
        open={!!drawerClinic}
        onClose={() => setDrawerId(null)}
        width={620}
        zIndex={2200}
        title={drawerClinic?.clinicName}
      >
        {drawerClinic && hasData && (
          <div>
            <div className="cc-sub" style={{ marginBottom: 8 }}>
              {fmtMDY(data.startDate)} – {fmtMDY(countedEnd)} · compared with{" "}
              {(data.clinicCount ?? clinics.length) - 1} other clinics
            </div>

            {drawerInsights.length > 0 && (
              <>
                <div className="cc-dh">Insights</div>
                {drawerInsights.map((i, idx) => (
                  <div
                    className="cc-i"
                    key={`${i.key}-${idx}`}
                    style={{ cursor: "default" }}
                  >
                    <span
                      className="cc-dot"
                      style={{
                        background: i.assessment === "Positive" ? GREEN : RED,
                      }}
                    />
                    <div className="cc-im">{insightText(i)}</div>
                  </div>
                ))}
              </>
            )}

            {CATEGORIES.map((cat) => {
              const cols = data.group.filter((g) => g.category === cat);
              return (
                <div key={cat}>
                  <div className="cc-dh">{cat}</div>
                  <table className="cc-dt">
                    <thead>
                      <tr>
                        <th>KPI</th>
                        <th>Value</th>
                        <th>Rank</th>
                        <th>Benchmark</th>
                        <th>vs benchmark</th>
                        <th>Share</th>
                      </tr>
                    </thead>
                    <tbody>
                      {cols.map((g) => {
                        const k = kpiOf(drawerClinic, g.key);
                        if (!k) return null;
                        const cls = colourClass(k, g);
                        return (
                          <tr key={g.key}>
                            <td>{g.name}</td>
                            <td>{fmtKpi(k.value, g)}</td>
                            <td>
                              #{k.rank} of {data.clinicCount ?? clinics.length}
                            </td>
                            <td>{fmtKpi(k.benchmark, g)}</td>
                            <td className={cls}>{vsText(k, g)}</td>
                            <td>
                              {k.shareOfTotalPercent == null
                                ? "–"
                                : `${Number(k.shareOfTotalPercent).toFixed(1)}%`}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </div>
        )}
      </Drawer> */}

      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
    </div>
  );
};

export default ClinicComparisonTab;
