import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import FilterDashboard from "../../../pages/Dashboard/dashboardHome/FilterDashboard";
import { Dropdown, Menu, Modal } from "antd";
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Check,
  CreditCard,
  Folder,
  HandCoins,
  HeartPulse,
  MoreHorizontal,
  X,
} from "lucide-react";
import { useSelector } from "react-redux";

// -------- palette (matches the blue/green donut families in the design) --------
const BLUE_PALETTE = [
  "#a9d3f5",
  "#6fb6ef",
  "#3f9ae6",
  "#7c6fef",
  "#b98af0",
  "#e58ad6",
  "#f0a8c4",
  "#f5c66f",
  "#f0955f",
  "#8fd3c0",
  "#5fbfa8",
  "#4a90d9",
];

const GREEN_PALETTE = [
  "#4caf7d",
  "#6fbf95",
  "#8fd3c0",
  "#a9d3f5",
  "#6fb6ef",
  "#f5c66f",
  "#f0955f",
  "#b98af0",
  "#e58ad6",
  "#3f9ae6",
  "#7c6fef",
  "#f0a8c4",
];

const colorFor = (palette, i) => palette[i % palette.length];

// -------- data helpers --------

// Sum a numeric field across an array of records (insuranceBasic can be
// one row per location/provider — adjust if it's actually a single object).
const sumBy = (arr, key) =>
  Array.isArray(arr)
    ? arr.reduce((sum, item) => sum + (Number(item?.[key]) || 0), 0)
    : Number(arr?.[key]) || 0;

// Turn a carrier-summary array (grossWise / patientsSeenWise / etc.) into
// [{ name, value }], sorted descending. No truncation here — the sidebar
// checkbox list (with search) is meant to show every carrier; truncation
// happens only for the pie itself, in buildPieSlices below.
const toChartData = (arr, valueKey = "value") => {
  if (!Array.isArray(arr)) return [];
  return arr
    .map((item) => ({
      name: (item?.carrierName || "Unknown").trim(),
      value: Number(item?.[valueKey]) || 0,
    }))
    .filter((d) => d.value > 0)
    .sort((a, b) => b.value - a.value);
};

// For the donut itself: keep the top N slices and roll everything else into
// a single "Other" slice, so the chart stays readable even when there are
// 80+ carriers. The full list (unaffected by this) still drives the sidebar.
const buildPieSlices = (data, topN = 8) => {
  if (data.length <= topN) return data;
  const top = data.slice(0, topN);
  const otherValue = data.slice(topN).reduce((sum, d) => sum + d.value, 0);
  return otherValue > 0 ? [...top, { name: "Other", value: otherValue }] : top;
};

// Try a few likely key names for arrays we haven't confirmed from the API yet.
const pickArray = (obj, keys) => {
  for (const k of keys) {
    if (Array.isArray(obj?.[k])) return obj[k];
  }
  return [];
};

function formatCompact(n) {
  if (n == null) return "0";
  if (Math.abs(n) >= 1000)
    return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`;
  return `${n}`;
}

// -------- Stat card (top row) --------
const StatCard = ({ icon, iconBg, label, value, loading }) => (
  <div className="pm-stat-card">
    <div className="pm-stat-card__top">
      <div className="pm-stat-card__icon" style={{ background: iconBg }}>
        {icon}
      </div>
      <MoreHorizontal size={16} className="pm-stat-card__menu" />
    </div>
    <div className="pm-stat-card__label">{label}</div>
    <div className="pm-stat-card__value">
      {loading ? "…" : (value?.toLocaleString?.() ?? value ?? 0)}
    </div>
  </div>
);

// -------- Donut insight card (bottom grid) --------
const DonutInsightCard = ({
  title,
  data, // [{ name, value }]
  palette,
  showBarIcon = false,
  loading = false,
  helpText = null, // ReactNode shown in the Help modal; null => "not available yet"
}) => {
  const [mode, setMode] = useState("count"); // "count" | "percent"
  const [checked, setChecked] = useState({});
  const [search, setSearch] = useState("");
  const [sortDir, setSortDir] = useState(null); // null | "asc" | "desc" (by name)
  const [helpOpen, setHelpOpen] = useState(false);

  // Resync selection whenever the underlying data actually changes
  // (e.g. once the async carrier summary finishes loading).
  useEffect(() => {
    setChecked(Object.fromEntries(data.map((d) => [d.name, true])));
  }, [data]);

  const activeData = useMemo(
    () => data.filter((d) => checked[d.name]),
    [data, checked],
  );

  const total = useMemo(
    () => activeData.reduce((sum, d) => sum + d.value, 0),
    [activeData],
  );

  // Chart itself: top 8 checked carriers + a combined "Other" slice, so it
  // stays readable regardless of how many carriers are checked. Color
  // lookups fall back to the last palette color for the synthetic "Other".
  const pieSlices = useMemo(() => buildPieSlices(activeData, 8), [activeData]);

  const chartSeriesData = useMemo(
    () =>
      pieSlices.map((d) => {
        const idx = data.findIndex((x) => x.name === d.name);
        return {
          name: d.name,
          y: d.value,
          color: idx >= 0 ? colorFor(palette, idx) : "#cbd5e1",
        };
      }),
    [pieSlices, data, palette],
  );

  const options = {
    chart: {
      type: "pie",
      height: 190,
      backgroundColor: "transparent",
    },
    title: {
      text: mode === "percent" ? "100%" : formatCompact(total),
      align: "center",
      verticalAlign: "middle",
      y: 6,
      style: { fontSize: "18px", fontWeight: 700, color: "#1f2937" },
    },
    credits: { enabled: false },
    tooltip: {
      pointFormatter: function () {
        const pct = total ? ((this.y / total) * 100).toFixed(1) : 0;
        return mode === "percent"
          ? `${this.series.name}: <b>${pct}%</b>`
          : `${this.series.name}: <b>${this.y.toLocaleString()}</b>`;
      },
    },
    plotOptions: {
      pie: {
        innerSize: "70%",
        borderWidth: 2,
        borderColor: "#fff",
        // Data labels ON, matching the reference image: small value/percent
        // tags sitting just outside each slice, connected with a thin line.
        dataLabels: {
          enabled: true,
          distance: 12,
          connectorShape: "fixedOffset",
          connectorWidth: 1,
          connectorColor: "#cbd5e1",
          crop: false,
          overflow: "allow",
          style: {
            fontSize: "11px",
            fontWeight: 600,
            color: "#374151",
            textOutline: "none",
          },
          formatter: function () {
            // Hide the label for tiny slivers so labels don't collide,
            // same behaviour as the reference chart (small slices unlabeled).
            if (total && this.y / total < 0.015) return null;
            if (mode === "percent") {
              const pct = total ? (this.y / total) * 100 : 0;
              return `${pct.toFixed(0)}%`;
            }
            return formatCompact(this.y);
          },
        },
        states: { hover: { halo: { size: 4 } } },
      },
    },
    legend: { enabled: false },
    series: [
      {
        name: "Patients",
        data: chartSeriesData,
      },
    ],
  };

  const filteredCategories = useMemo(() => {
    const list = data.filter((d) =>
      d.name.toLowerCase().includes(search.toLowerCase()),
    );
    if (sortDir === "asc") {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortDir === "desc") {
      return [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return list; // null = original (value-sorted) order from toChartData
  }, [data, search, sortDir]);

  const setAll = (value) =>
    setChecked(Object.fromEntries(data.map((d) => [d.name, value])));

  const menuItems = [
    { label: <span>Set Goal</span>, key: "set-goal" },
    { label: <span>Add to Home Page</span>, key: "add-home" },
    { label: <span>Show Detail Panel</span>, key: "detail-panel" },
    { label: <span>Help</span>, key: "help" },
  ];

  const handleMenuClick = ({ key }) => {
    if (key === "help") {
      setHelpOpen(true);
    }
    // "set-goal" / "add-home" / "detail-panel" intentionally no-op for now —
    // wire these up once those flows exist.
  };

  return (
    <div className="pm-chart-card">
      <div className="pm-chart-card__header">
        <span className="pm-chart-card__title">{title}</span>
        <div className="pm-chart-card__actions">
          <ArrowDown size={14} className="pm-icon-btn" />
          {showBarIcon && <BarChart3 size={14} className="pm-icon-btn" />}
          <div className="pm-toggle">
            <button
              className={mode === "count" ? "active" : ""}
              onClick={() => setMode("count")}
            >
              #
            </button>
            <button
              className={mode === "percent" ? "active" : ""}
              onClick={() => setMode("percent")}
            >
              %
            </button>
          </div>
          <Dropdown
            placement="bottomRight"
            arrow
            trigger={["click"]}
            menu={{ items: menuItems, onClick: handleMenuClick }}
          >
            <MoreHorizontal
              size={16}
              className="pm-icon-btn"
              style={{ cursor: "pointer" }}
              onClick={(e) => e.preventDefault()}
            />
          </Dropdown>
        </div>
      </div>

      <div className="pm-chart-card__body">
        <div className="pm-chart-card__chart">
          {loading ? (
            <div className="pm-chart-card__loading">Loading…</div>
          ) : (
            <HighchartsReact highcharts={Highcharts} options={options} />
          )}
        </div>

        <div className="pm-chart-card__side">
          <span className="pm-pill">Insurance</span>
          <div className="pm-filter-toolbar">
            <button title="Clear all" onClick={() => setAll(false)}>
              <X size={13} />
            </button>
            <button title="Select all" onClick={() => setAll(true)}>
              <Check size={13} />
            </button>
            <button
              title="Sort A-Z"
              className={sortDir === "asc" ? "active" : ""}
              onClick={() => setSortDir(sortDir === "asc" ? null : "asc")}
            >
              <ArrowUp size={13} />
            </button>
            <button
              title="Sort Z-A"
              className={sortDir === "desc" ? "active" : ""}
              onClick={() => setSortDir(sortDir === "desc" ? null : "desc")}
            >
              <ArrowDown size={13} />
            </button>
          </div>

          <input
            className="pm-search"
            type="text"
            placeholder="Search categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <ul className="pm-category-list">
            {filteredCategories.map((d) => {
              const idx = data.findIndex((x) => x.name === d.name);
              return (
                <li key={d.name}>
                  <label>
                    <input
                      type="checkbox"
                      checked={!!checked[d.name]}
                      onChange={(e) =>
                        setChecked((prev) => ({
                          ...prev,
                          [d.name]: e.target.checked,
                        }))
                      }
                    />
                    <span className="pm-category-name">{d.name}</span>
                  </label>
                  <span
                    className="pm-color-chip"
                    style={{ background: colorFor(palette, idx) }}
                  />
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <Modal
        title={title}
        open={helpOpen}
        onCancel={() => setHelpOpen(false)}
        footer={null}
        centered
      >
        {helpText || (
          <div>Help content for this chart isn't available yet.</div>
        )}
      </Modal>
    </div>
  );
};

const productionByInsuranceHelpText = (
  <>
    <h5>Production by Insurance – Help Guide</h5>

    <strong>Description:</strong>
    <div style={{ marginTop: "8px" }}>
      This report shows how much production (treatment value) comes from each
      insurance company.
    </div>

    <div style={{ marginTop: "8px" }}>
      The chart displays each insurance company along with its total production
      amount. It helps you see which insurance companies generate the most
      production and compare their contribution to your practice. This
      information can help you understand your insurance mix and identify your
      top-performing insurance providers.
    </div>
  </>
);

const patientsSeenByInsuranceHelpText = (
  <>
    <h5>Patients Seen by Insurance – Help Guide</h5>

    <strong>Description:</strong>
    <div style={{ marginTop: "8px" }}>
      This report shows the number of patients seen for each insurance company
      during the selected date range.
    </div>

    <div style={{ marginTop: "8px" }}>
      The chart groups patient visits by insurance company and displays the
      total number of unique appointments for each. It helps you identify which
      insurance companies are associated with the highest patient volume and
      compare their contribution to the total patients seen.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Chart Details:</strong>
    </div>

    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>
          <strong>Category:</strong> Insurance Company
        </li>
        <li>
          <strong>Value:</strong> Number of unique patient appointments
        </li>
        <li>
          <strong>Percentage:</strong> Each insurance company's share of the
          total patients seen during the selected date range.
        </li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      This report only includes completed and confirmed appointments that have
      an associated insurance plan.
    </div>
  </>
);

const Patient_Mix = () => {
  const {
    insuranceBasic,
    isLoadingInsuranceBasic,
    GetInsuranceCarrierSummary,
    isLoadingGetInsuranceCarrierSummary,
  } = useSelector((state) => state.insurancePageSlice);

  const carrierData = GetInsuranceCarrierSummary?.data || {};

  // ---- top stat cards ----
  const stats = useMemo(() => {
    const rows = Array.isArray(insuranceBasic)
      ? insuranceBasic
      : insuranceBasic
        ? [insuranceBasic]
        : [];
    return {
      patientsScheduled: sumBy(rows, "patientsScheduled"),
      insuredPatients: sumBy(rows, "insuredPatients"),
      // Not present in the sample payload — update the key names once
      // confirmed from the API (or derive from `verified` if that's it).
      ppoPatients: sumBy(rows, "ppoPatients"),
      ffsPatients: sumBy(rows, "ffsPatients"),
    };
  }, [insuranceBasic]);

  // ---- donut cards ----
  const patientsSeenData = useMemo(
    () => toChartData(carrierData.patientsSeenWise, "count"),
    [carrierData.patientsSeenWise],
  );

  const productionData = useMemo(
    () => toChartData(carrierData.grossWise, "value"),
    [carrierData.grossWise],
  );

  // Guessed key names — confirm against the real payload and swap in the
  // exact key(s) once known.
  const collectionData = useMemo(
    () =>
      toChartData(
        pickArray(carrierData, [
          "collectionWise",
          "collectionsWise",
          "netWise",
        ]),
        "value",
      ),
    [carrierData],
  );

  const adjustmentData = useMemo(
    () =>
      toChartData(
        pickArray(carrierData, [
          "adjustmentWise",
          "adjustmentsWise",
          "adjWise",
        ]),
        "value",
      ),
    [carrierData],
  );

  return (
    <div className="patient-mix-page">
      <div className="w-100 w-md-auto">
        <FilterDashboard />
      </div>
      <h6 className="patient-mix-page__title">Insurance</h6>

      <div className="pm-stat-grid">
        <StatCard
          icon={<Folder size={20} color="#c2410c" />}
          iconBg="#fde7d3"
          label="Patients Scheduled"
          value={stats.patientsScheduled}
          loading={isLoadingInsuranceBasic}
        />
        <StatCard
          icon={<CreditCard size={20} color="#0e7490" />}
          iconBg="#d6f0f5"
          label="Insured Patients"
          value={stats.insuredPatients}
          loading={isLoadingInsuranceBasic}
        />
        <StatCard
          icon={<HeartPulse size={20} color="#0f9d78" />}
          iconBg="#d7f5ea"
          label="PPO Patients"
          value={stats.ppoPatients}
          loading={isLoadingInsuranceBasic}
        />
        <StatCard
          icon={<HandCoins size={20} color="#16a34a" />}
          iconBg="#dcfce7"
          label="FFS Patients"
          value={stats.ffsPatients}
          loading={isLoadingInsuranceBasic}
        />
      </div>

      <div className="pm-chart-grid">
        <DonutInsightCard
          title="Patients Seen by Insurance"
          data={patientsSeenData}
          palette={BLUE_PALETTE}
          loading={isLoadingGetInsuranceCarrierSummary}
          helpText={patientsSeenByInsuranceHelpText}
        />
        <DonutInsightCard
          title="Production by Insurance (gross)"
          data={productionData}
          palette={GREEN_PALETTE}
          showBarIcon
          loading={isLoadingGetInsuranceCarrierSummary}
          helpText={productionByInsuranceHelpText}
        />
        <DonutInsightCard
          title="Collection by Insurance"
          data={collectionData}
          palette={GREEN_PALETTE}
          showBarIcon
          loading={isLoadingGetInsuranceCarrierSummary}
        />
        <DonutInsightCard
          title="Adjustments by Insurance"
          data={adjustmentData}
          palette={GREEN_PALETTE}
          loading={isLoadingGetInsuranceCarrierSummary}
        />
      </div>
    </div>
  );
};

export default Patient_Mix;
