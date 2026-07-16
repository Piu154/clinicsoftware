import React, { useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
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

// -------- hardcoded data --------
const STATS = {
  patientsScheduled: 1058,
  insuredPatients: 510,
  ppoPatients: 510,
  ffsPatients: 474,
};

const PATIENTS_SEEN = [
  { name: "Aetna Dental", value: 404 },
  { name: "Ameritas", value: 149 },
  { name: "Ameritas (Physicians Mutual Plan)", value: 33 },
  { name: "BCBS Anthem", value: 27 },
  { name: "BCBS of Illinois", value: 21 },
];

const PRODUCTION_BY_INSURANCE = [
  { name: "Aetna Dental", value: 219000 },
  { name: "Aflac", value: 40000 },
  { name: "Ameritas", value: 18300 },
  { name: "Ameritas (Physicians Mutual Plan)", value: 10200 },
  { name: "BCBS Anthem", value: 9000 },
];

const COLLECTION_BY_INSURANCE = [
  { name: "Aetna Dental", value: 268000 },
  { name: "Ameritas", value: 17000 },
  { name: "Ameritas (Physicians Mutual Plan)", value: 14000 },
  { name: "BCBS of Texas", value: 9000 },
  { name: "BCBS of TN", value: 6000 },
];

const ADJUSTMENTS_BY_INSURANCE = [
  { name: "Aetna Dental", value: 1510 },
  { name: "Ameritas", value: 620 },
  { name: "Ameritas (Physicians Mutual Plan)", value: 210 },
  { name: "BCBS of Texas", value: 150 },
  { name: "Blue Cross Blue Shield of Texas", value: 90 },
];

// -------- Stat card (top row) --------
const StatCard = ({ icon, iconBg, label, value }) => (
  <div className="pm-stat-card">
    <div className="pm-stat-card__top">
      <div className="pm-stat-card__icon" style={{ background: iconBg }}>
        {icon}
      </div>
      <MoreHorizontal size={16} className="pm-stat-card__menu" />
    </div>
    <div className="pm-stat-card__label">{label}</div>
    <div className="pm-stat-card__value">
      {value?.toLocaleString?.() ?? value}
    </div>
  </div>
);

// -------- Donut insight card (bottom grid) --------
const DonutInsightCard = ({
  title,
  data, // [{ name, value }]
  palette,
  showBarIcon = false,
}) => {
  const [mode, setMode] = useState("count"); // "count" | "percent"
  const [checked, setChecked] = useState(() =>
    Object.fromEntries(data.map((d) => [d.name, true])),
  );
  const [search, setSearch] = useState("");

  const activeData = useMemo(
    () => data.filter((d) => checked[d.name]),
    [data, checked],
  );

  const total = useMemo(
    () => activeData.reduce((sum, d) => sum + d.value, 0),
    [activeData],
  );

  const chartSeriesData = useMemo(
    () =>
      activeData.map((d) => ({
        name: d.name,
        y: d.value,
        color: colorFor(
          palette,
          data.findIndex((x) => x.name === d.name),
        ),
      })),
    [activeData, data, palette],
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
        dataLabels: { enabled: false },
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

  const filteredCategories = data.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()),
  );

  const setAll = (value) =>
    setChecked(Object.fromEntries(data.map((d) => [d.name, value])));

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
          <MoreHorizontal size={16} className="pm-icon-btn" />
        </div>
      </div>

      <div className="pm-chart-card__body">
        <div className="pm-chart-card__chart">
          <HighchartsReact highcharts={Highcharts} options={options} />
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
            <button title="Sort A-Z">
              <ArrowUp size={13} />
            </button>
            <button title="Sort Z-A">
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
    </div>
  );
};

function formatCompact(n) {
  if (n == null) return "0";
  if (Math.abs(n) >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return `${n}`;
}

const Patient_Mix = () => {
  return (
    <div className="patient-mix-page">
      <h6 className="patient-mix-page__title">Insurance</h6>

      <div className="pm-stat-grid">
        <StatCard
          icon={<Folder size={20} color="#c2410c" />}
          iconBg="#fde7d3"
          label="Patients Scheduled"
          value={STATS.patientsScheduled}
        />
        <StatCard
          icon={<CreditCard size={20} color="#0e7490" />}
          iconBg="#d6f0f5"
          label="Insured Patients"
          value={STATS.insuredPatients}
        />
        <StatCard
          icon={<HeartPulse size={20} color="#0f9d78" />}
          iconBg="#d7f5ea"
          label="PPO Patients"
          value={STATS.ppoPatients}
        />
        <StatCard
          icon={<HandCoins size={20} color="#16a34a" />}
          iconBg="#dcfce7"
          label="FFS Patients"
          value={STATS.ffsPatients}
        />
      </div>

      <div className="pm-chart-grid">
        <DonutInsightCard
          title="Patients Seen by Insurance"
          data={PATIENTS_SEEN}
          palette={BLUE_PALETTE}
        />
        <DonutInsightCard
          title="Production by Insurance (gross)"
          data={PRODUCTION_BY_INSURANCE}
          palette={GREEN_PALETTE}
          showBarIcon
        />
        <DonutInsightCard
          title="Collection by Insurance"
          data={COLLECTION_BY_INSURANCE}
          palette={GREEN_PALETTE}
          showBarIcon
        />
        <DonutInsightCard
          title="Adjustments by Insurance"
          data={ADJUSTMENTS_BY_INSURANCE}
          palette={GREEN_PALETTE}
        />
      </div>
    </div>
  );
};

export default Patient_Mix;
