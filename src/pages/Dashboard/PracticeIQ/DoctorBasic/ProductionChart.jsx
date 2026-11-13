import React, { useMemo, useState } from "react";
import { LoadingOutlined } from "@ant-design/icons";
import { FaChartPie, FaChartBar } from "react-icons/fa";
import { Spin } from "antd";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";


const PALETTE = ["#0d6efd", "#12b76a", "#f79009", "#7a5af8", "#06aed4", "#f04438", "#0f2a3d", "#667085"];
const FONT = "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif";

const money = (v) =>
  `$${Number(v || 0).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

const getTrendLine = (points) => {
  const n = points.length;
  if (n < 2) return [];
  let sx = 0, sy = 0, sxy = 0, sx2 = 0;
  points.forEach(([x, y]) => {
    sx += x; sy += y; sxy += x * y; sx2 += x * x;
  });
  const denom = n * sx2 - sx * sx;
  if (!denom) return [];
  const slope = (n * sxy - sx * sy) / denom;
  const intercept = (sy - slope * sx) / n;
  const xs = points.map(([x]) => x);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  return [[minX, minX * slope + intercept], [maxX, maxX * slope + intercept]];
};

/**
 * items: [{ label, name, value, head }]
 *   label = x-axis text, name = pie slice name, head = tooltip title
 */
const ProductionChart = ({
  title,
  items = [],
  loading = false,
  isMultiGraph = false,
  caption = "Production",
  xTickInterval,
}) => {
  const [isPie, setIsPie] = useState(false);
  const [line, setLine] = useState("none"); // none | average | trend | overlay

  const total = useMemo(() => items.reduce((s, d) => s + (Number(d.value) || 0), 0), [items]);
  const average = items.length ? total / items.length : 0;

  const options = useMemo(() => {
    const small = !!isMultiGraph;
    const labelStyle = { fontSize: small ? "9px" : "12px", color: "#667085" };
    const points = items.map((d, i) => [i, Number(d.value) || 0]);
    const trend = getTrendLine(points);

    const lineDef = (name, color, data) => ({
      name, type: "line", data, color,
      dashStyle: "ShortDash", lineWidth: 2,
      marker: { enabled: false }, enableMouseTracking: false,
    });

    const lines = [];
    if (!isPie) {
      if (line === "trend" && trend.length) lines.push(lineDef("Trend line", "#f79009", trend));
      if (line === "average" && items.length)
        lines.push(lineDef("Average", "#12b76a", [[0, average], [items.length - 1, average]]));
      if (line === "overlay" && trend.length)
        lines.push(lineDef("Overlay", "#7a5af8", trend.map(([x, y]) => [x, y - average])));
    }

    return {
      chart: {
        type: isPie ? "pie" : "column",
        height: isPie ? (small ? 270 : 360) : small ? 300 : 400,
        backgroundColor: "transparent",
        style: { fontFamily: FONT },
        spacingTop: 16,
      },
      credits: { enabled: false },
      title: { text: null },
      legend: { enabled: false },
      colors: PALETTE,
      xAxis: {
        categories: items.length ? items.map((d) => d.label) : ["No data available"],
        lineColor: "#e4e7ec",
        tickLength: 0,
        tickInterval: xTickInterval ?? (items.length > 14 ? 2 : 1),
        crosshair: { color: "rgba(13,110,253,0.06)", width: 20 },
        labels: { style: labelStyle },
      },
      yAxis: {
        title: { text: null },
        min: 0,
        gridLineDashStyle: "Dash",
        gridLineColor: "#eaecf0",
        labels: { style: labelStyle, formatter() { return money(this.value); } },
      },
      tooltip: {
        useHTML: true,
        backgroundColor: "#ffffff",
        borderColor: "#e4e7ec",
        borderRadius: 10,
        shadow: { color: "rgba(16,24,40,0.12)", offsetY: 4, width: 12 },
        padding: 0,
        formatter() {
          const item = items[this.point.index];
          return `
            <div style="padding:10px 14px;min-width:150px">
              <div style="font-size:12px;color:#667085;margin-bottom:4px">${item?.head ?? ""}</div>
              <div style="font-size:16px;font-weight:700;color:#101828">${money(this.y)}</div>
              <div style="font-size:11px;color:#98a2b3;margin-top:2px">${caption}</div>
            </div>`;
        },
      },
      plotOptions: {
        column: {
          borderRadius: 6,
          borderWidth: 0,
          pointPadding: 0.08,
          groupPadding: 0.1,
          maxPointWidth: 44,
          states: { hover: { brightness: 0.08 } },
          dataLabels: {
            enabled: items.length <= 12,
            style: { fontSize: small ? "9px" : "11px", fontWeight: "600", color: "#475467", textOutline: "none" },
            formatter() { return money(this.y); },
          },
        },
        pie: {
          innerSize: "62%",
          borderWidth: 3,
          borderColor: "#ffffff",
          allowPointSelect: true,
          dataLabels: {
            enabled: true,
            distance: 12,
            connectorWidth: 1,
            connectorColor: "#d0d5dd",
            style: { fontSize: small ? "9px" : "12px", fontWeight: "600", color: "#475467", textOutline: "none" },
            formatter() { return `${this.point.name}: ${money(this.y)}`; },
          },
        },
      },
      series: isPie
        ? [{
            name: caption,
            data: items.length
              ? items.map((d) => ({ name: d.name ?? d.label, y: Number(d.value) || 0 }))
              : [{ name: "No data", y: 0 }],
          }]
        : [
            {
              name: caption,
              data: items.map((d) => (Number(d.value) === 0 ? null : Number(d.value))),
              color: {
                linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                stops: [[0, "#4f93ff"], [1, "#0d6efd"]],
              },
            },
            ...lines,
          ],
    };
  }, [items, isPie, line, average, isMultiGraph, caption, xTickInterval]);

  const lineOptions = [["none", "None"], ["average", "Average"], ["trend", "Trend"], ["overlay", "Overlay"]];

  return (
    <div className="gv-card">
      <div className="gv-head">
        <div>
          <h4 className="gv-title" style={{ fontSize: isMultiGraph ? "16px" : "20px" }}>
            {title}
          </h4>
          <p className="gv-sub">
            {items.length > 0
              ? `${money(total)} total  ·  ${money(average)} average`
              : "No data for the selected range"}
          </p>
        </div>

        <div className="gv-controls">
          <div className="gv-seg" title="Reference line">
            {lineOptions.map(([key, label]) => (
              <button
                key={key}
                type="button"
                disabled={isPie}
                className={line === key && !isPie ? "is-active" : ""}
                onClick={() => setLine(key)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="gv-seg">
            <button type="button" className={!isPie ? "is-active" : ""} onClick={() => setIsPie(false)}>
              <FaChartBar /> Column
            </button>
            <button type="button" className={isPie ? "is-active" : ""} onClick={() => setIsPie(true)}>
              <FaChartPie /> Pie
            </button>
          </div>
        </div>
      </div>

      <div className="gv-body" style={{ minHeight: isMultiGraph ? 300 : 400 }}>
        {loading ? (
          <div className="gv-center" style={{ height: 400 }}>
            <Spin indicator={<LoadingOutlined style={{ fontSize: 40 }} spin />} />
          </div>
        ) : items.length === 0 ? (
          <div className="gv-center" style={{ height: 300 }}>
            <span className="gv-empty">No data available</span>
          </div>
        ) : (
          <HighchartsReact highcharts={Highcharts} options={options} />
        )}
      </div>
    </div>
  );
};

export default ProductionChart;