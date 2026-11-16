import React, { useMemo } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";


const PALETTE = ["#0d6efd", "#12b76a", "#f79009", "#7a5af8", "#06aed4", "#98a2b3"];
const FONT = "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif";

// ---- hardcoded sample data (replace with real data later) ----
const SAMPLE_DATA = [
  { providerName: "Dr. Virginia Wang", total: 103937 },
  { providerName: "Dr. Alan Brooks", total: 87450 },
  { providerName: "Dr. Priya Nair", total: 64210 },
  { providerName: "Dr. Mark Taylor", total: 41800 },
  { providerName: "Dr. Sofia Lopez", total: 22500 },
  { providerName: "Dr. John Reed", total: 9800 },
  { providerName: "Dr. Emma Clark", total: 5400 },
];

const money = (v) =>
  `$${Number(v || 0).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

const ProviderGrossDonut = ({
  data = SAMPLE_DATA,
  loading = false,
  maxItems = 5,
  nameKey = "providerName",
  valueKey = "total",
}) => {
  const { items, total } = useMemo(() => {
    const clean = (Array.isArray(data) ? data : [])
      .map((d) => ({
        name: d[nameKey] || "Unknown",
        value: Number(d[valueKey]) || 0,
      }))
      .filter((d) => d.value > 0)
      .sort((a, b) => b.value - a.value);

    const sum = clean.reduce((s, d) => s + d.value, 0);
    const top = clean.slice(0, maxItems);
    const others = clean.slice(maxItems).reduce((s, d) => s + d.value, 0);
    if (others > 0) top.push({ name: "Others", value: others });

    return {
      total: sum,
      items: top.map((d, i) => ({
        ...d,
        color: PALETTE[i % PALETTE.length],
        pct: sum ? (d.value / sum) * 100 : 0,
      })),
    };
  }, [data, maxItems, nameKey, valueKey]);

  const options = useMemo(
    () => ({
      chart: {
        type: "pie",
        height: 190,
        backgroundColor: "transparent",
        style: { fontFamily: FONT },
        spacing: [0, 0, 0, 0],
      },
      credits: { enabled: false },
      title: { text: null },
      legend: { enabled: false },
      tooltip: {
        useHTML: true,
        backgroundColor: "#fff",
        borderColor: "#e4e7ec",
        borderRadius: 10,
        padding: 0,
        formatter() {
          return `<div style="padding:8px 12px">
            <div style="font-size:12px;color:#667085">${this.point.name}</div>
            <div style="font-size:15px;font-weight:700;color:#101828">${money(this.y)}</div>
            <div style="font-size:11px;color:#98a2b3">${this.percentage.toFixed(1)}% of gross</div>
          </div>`;
        },
      },
      plotOptions: {
        pie: {
          innerSize: "74%",
          borderWidth: 3,
          borderColor: "#ffffff",
          borderRadius: 6,
          dataLabels: { enabled: false },
          states: { hover: { halo: { size: 4 } } },
        },
      },
      series: [
        {
          name: "Gross",
          data: items.map((d) => ({ name: d.name, y: d.value, color: d.color })),
        },
      ],
    }),
    [items],
  );

  if (loading) return <div className="pgd-empty">Loading...</div>;
  if (!items.length) return <div className="pgd-empty">No provider data</div>;

  return (
    <div className="pgd">
      <div className="pgd-chart">
        <HighchartsReact highcharts={Highcharts} options={options} />
        <div className="pgd-center">
          <div className="pgd-center-label">Total gross</div>
          <div className="pgd-center-value">{money(total)}</div>
        </div>
      </div>

      <ul className="pgd-list">
        {items.map((d) => (
          <li key={d.name}>
            <div className="pgd-row">
              <span className="pgd-dot" style={{ background: d.color }} />
              <span className="pgd-name" title={d.name}>{d.name}</span>
              <span className="pgd-amt">{money(d.value)}</span>
              <span className="pgd-pct">{d.pct.toFixed(0)}%</span>
            </div>
            <div className="pgd-bar">
              <div style={{ width: `${d.pct}%`, background: d.color }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProviderGrossDonut;