import React, { useContext, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import { FaChartPie, FaChartBar } from "react-icons/fa";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import StandardDataModal from "../../../../components/common/StandardDataModal";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";


const PALETTE = [
  "#0d6efd",
  "#12b76a",
  "#f79009",
  "#7a5af8",
  "#06aed4",
  "#f04438",
  "#0f2a3d",
  "#667085",
];
const FONT = "Inter, system-ui, -apple-system, 'Segoe UI', sans-serif";

const money = (v) =>
  `$${Number(v || 0).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;

const getTrendLine = (points) => {
  const n = points.length;
  if (n < 2) return [];
  let sx = 0,
    sy = 0,
    sxy = 0,
    sx2 = 0;
  points.forEach(([x, y]) => {
    sx += x;
    sy += y;
    sxy += x * y;
    sx2 += x * x;
  });
  const denom = n * sx2 - sx * sx;
  if (!denom) return [];
  const slope = (n * sxy - sx * sy) / denom;
  const intercept = (sy - slope * sx) / n;
  return [
    [0, intercept],
    [n - 1, (n - 1) * slope + intercept],
  ];
};

const Collectioin = ({ collectionOpen, setcollectionOpen }) => {
  const dispatch = useDispatch();
  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);

  const {
    colectionData,
    isLoadingcollectionData,
    colectionGraphData,
    collectionGraphLoading,
  } = useSelector((state) => state.collection);

  const [isPie, setIsPie] = useState(false);
  const [line, setLine] = useState("none"); // none | average | trend

  // audit trail when the modal opens
  useEffect(() => {
    if (collectionOpen) {
      dispatch(
        audittrial({
          clinicId: inputFields,
          comment: `Details of Collection (Allocated) on Doctor page for ${startDate} to ${endDate}`,
        }),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDate, endDate, inputFields, collectionOpen]);

  const rows = useMemo(
    () => (Array.isArray(colectionData) ? colectionData : []),
    [colectionData],
  );

  const columns = useMemo(
    () => [
      {
        key: "providerName",
        label: "Provider Name",
        type: "text",
        width: "60%",
        footer: "Total",
      },
      {
        key: "totalSum",
        label: "Total Sum",
        type: "currency",
        width: "40%",
        footer: "sum",
      },
    ],
    [],
  );

  /* ---------- chart data ---------- */
  const data = useMemo(
    () => (Array.isArray(colectionGraphData) ? colectionGraphData : []),
    [colectionGraphData],
  );

  const total = useMemo(
    () => data.reduce((s, d) => s + (Number(d.totalSum) || 0), 0),
    [data],
  );
  const average = data.length ? total / data.length : 0;

  const options = useMemo(() => {
    const labelStyle = { fontSize: "12px", color: "#667085" };

    const categories = data.map((item, i, arr) => {
      const d = new Date(item.date);
      if (isNaN(d.getTime())) return item.providerName || "";
      const month = d.toLocaleString("en-US", { month: "short" });
      const dayName = d.toLocaleString("en-US", { weekday: "short" });
      const day = String(d.getDate()).padStart(2, "0");
      const prev = i > 0 ? new Date(arr[i - 1].date) : null;
      return i === 0 || !prev || prev.getMonth() !== d.getMonth()
        ? `${month} ${dayName} ${day}`
        : `${dayName} ${day}`;
    });

    const lineDef = (name, color, pts) => ({
      name,
      type: "line",
      data: pts,
      color,
      dashStyle: "ShortDash",
      lineWidth: 2,
      marker: { enabled: false },
      enableMouseTracking: false,
    });

    const extra = [];
    if (!isPie && line === "average" && data.length) {
      extra.push(
        lineDef("Average", "#12b76a", [
          [0, average],
          [data.length - 1, average],
        ]),
      );
    }
    if (!isPie && line === "trend") {
      const t = getTrendLine(data.map((d, i) => [i, Number(d.totalSum) || 0]));
      if (t.length) extra.push(lineDef("Trend", "#f79009", t));
    }

    return {
      chart: {
        type: isPie ? "pie" : "column",
        height: isPie ? 360 : 400,
        backgroundColor: "transparent",
        style: { fontFamily: FONT },
        spacingTop: 16,
        reflow: true,
      },
      credits: { enabled: false },
      title: { text: null },
      legend: { enabled: false },
      colors: PALETTE,
      xAxis: {
        categories: data.length ? categories : ["No data available"],
        lineColor: "#e4e7ec",
        tickLength: 0,
        tickInterval: data.length > 14 ? 2 : 1,
        crosshair: { color: "rgba(13,110,253,0.06)", width: 20 },
        labels: { style: labelStyle },
      },
      yAxis: {
        title: { text: null },
        min: 0,
        gridLineDashStyle: "Dash",
        gridLineColor: "#eaecf0",
        labels: {
          style: labelStyle,
          formatter() {
            return money(this.value);
          },
        },
      },
      tooltip: {
        useHTML: true,
        backgroundColor: "#ffffff",
        borderColor: "#e4e7ec",
        borderRadius: 10,
        shadow: { color: "rgba(16,24,40,0.12)", offsetY: 4, width: 12 },
        padding: 0,
        formatter() {
          const item = data[this.point.index];
          const head = isPie
            ? item?.providerName || "Provider"
            : item?.date
              ? moment(item.date).format("MM-DD-YYYY")
              : "";
          return `
            <div style="padding:10px 14px;min-width:150px">
              <div style="font-size:12px;color:#667085;margin-bottom:4px">${head}</div>
              <div style="font-size:16px;font-weight:700;color:#101828">${money(this.y)}</div>
              <div style="font-size:11px;color:#98a2b3;margin-top:2px">Collection</div>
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
          dataLabels: {
            enabled: data.length <= 12,
            style: {
              fontSize: "11px",
              fontWeight: "600",
              color: "#475467",
              textOutline: "none",
            },
            formatter() {
              return money(this.y);
            },
          },
        },
        pie: {
          innerSize: "62%",
          borderWidth: 3,
          borderColor: "#ffffff",
          dataLabels: {
            enabled: true,
            distance: 12,
            connectorColor: "#d0d5dd",
            style: {
              fontSize: "12px",
              fontWeight: "600",
              color: "#475467",
              textOutline: "none",
            },
            formatter() {
              return `${this.point.name}: ${money(this.y)}`;
            },
          },
        },
      },
      series: isPie
        ? [
            {
              name: "Collection",
              data: data.length
                ? data.map((d) => ({
                    name: d.providerName,
                    y: Number(d.totalSum) || 0,
                  }))
                : [{ name: "No data", y: 0 }],
            },
          ]
        : [
            {
              name: "Collection",
              data: data.map((d) =>
                Number(d.totalSum) === 0 ? null : Number(d.totalSum),
              ),
              color: {
                linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
                stops: [
                  [0, "#4f93ff"],
                  [1, "#0d6efd"],
                ],
              },
            },
            ...extra,
          ],
    };
  }, [data, isPie, line, average]);

  const chart = (
    <div className="cl-card">
      <div className="cl-head">
        <div>
          <h4 className="cl-title">Collection By Provider</h4>
          <p className="cl-sub">
            {data.length > 0
              ? `${money(total)} total  ·  ${money(average)} average`
              : "No data for the selected range"}
          </p>
        </div>
        <div className="cl-controls">
          <div className="cl-seg">
            {[
              ["none", "No line"],
              ["average", "Average"],
              ["trend", "Trend"],
            ].map(([k, label]) => (
              <button
                key={k}
                type="button"
                disabled={isPie}
                className={line === k && !isPie ? "is-active" : ""}
                onClick={() => setLine(k)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="cl-seg">
            <button
              type="button"
              className={!isPie ? "is-active" : ""}
              onClick={() => setIsPie(false)}
            >
              <FaChartBar /> Column
            </button>
            <button
              type="button"
              className={isPie ? "is-active" : ""}
              onClick={() => setIsPie(true)}
            >
              <FaChartPie /> Pie
            </button>
          </div>
        </div>
      </div>

      <div className="cl-body">
        {collectionGraphLoading ? (
          <div className="cl-center" style={{ height: 400 }}>
            <Spin
              indicator={<LoadingOutlined style={{ fontSize: 40 }} spin />}
            />
          </div>
        ) : data.length === 0 ? (
          <div className="cl-center">No data available</div>
        ) : (
          <HighchartsReact
            key={isPie ? "pie" : "column"}
            highcharts={Highcharts}
            options={options}
            containerProps={{ style: { width: "100%" } }}
            callback={(c) => setTimeout(() => c.reflow(), 300)}
          />
        )}
      </div>
    </div>
  );

  const handleClose = () => {
    setcollectionOpen(false);
    setLine("none");
    setIsPie(false);
  };

  return (
    <StandardDataModal
      show={collectionOpen}
      onHide={handleClose}
      title="Collection"
      topContent={chart}
      columns={columns}
      rows={rows}
      loading={isLoadingcollectionData}
      countLabel={["provider", "providers"]}
      emptyText="No providers found"
      exportFileName={`${inputFieldsValue} Collection.csv`}
      onExport={() =>
        dispatch(
          audittrial({
            clinicId: inputFields,
            comment: `Collection Excel exported: ${startDate} to ${endDate}`,
          }),
        )
      }
      rowKey={(row, i) => `${row.providerName}-${i}`}
    />
  );
};

export default Collectioin;