import React, { useContext, useMemo, useRef, useState } from "react";
import { DownloadTableExcel } from "react-export-table-to-excel";
import Skeleton from "react-loading-skeleton";
import { useDispatch, useSelector } from "react-redux";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const METRICS = [
  { key: "avgCollections", label: "Avg Collections", kind: "mean" },
  { key: "collections", label: "Collections", kind: "sum" },
  { key: "grossAmount", label: "Production", kind: "sum" },
];

const money = (v) =>
  new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    style: "currency",
    currency: "USD",
  }).format(Number(v) || 0);

const Dashboard = () => {
  const tableRef = useRef(null);
  const dispatch = useDispatch();
  const [groupBy, setGroupBy] = useState("Practice"); // Practice | KPI | Provider

  const { inputFields, startDate, endDate } = useContext(Context);
  const { doctorDashboardData, isLoadingDocotrDashboard } = useSelector(
    (state) => state.doctorDashboardtSlices,
  );

  /* ---------- derived data ---------- */
  const clinics = useMemo(
    () =>
      (Array.isArray(doctorDashboardData) ? doctorDashboardData : [])
        .filter((c) => c && Array.isArray(c.months))
        .map((c) => {
          // providers across ALL months, not just the first one
          const providers = [];
          c.months.forEach((m) =>
            (m.details || []).forEach((d) => {
              if (!providers.includes(d.provName)) providers.push(d.provName);
            }),
          );
          return { ...c, providers };
        }),
    [doctorDashboardData],
  );

  const months = useMemo(
    () => [
      ...new Set(clinics.flatMap((c) => c.months.map((m) => m.monthName))),
    ],
    [clinics],
  );

  const value = (clinic, month, prov, key) => {
    const m = clinic.months.find((x) => x.monthName === month);
    const d = m?.details?.find((x) => x.provName === prov);
    return Number(d?.[key]) || 0;
  };

  const series = (clinic, prov, metric) => {
    const vals = months.map((mo) => value(clinic, mo, prov, metric.key));
    const sum = vals.reduce((s, x) => s + x, 0);
    const avg = months.length ? sum / months.length : 0;
    return {
      vals,
      total: metric.kind === "sum" ? sum : null, // a sum of averages is meaningless
      average: avg,
    };
  };

  /* ---------- render helpers ---------- */
  const row = (key, cls, label, s) => (
    <tr key={key} className={cls}>
      <td>{label}</td>
      {s.vals.map((v, i) => (
        <td key={i}>{money(v)}</td>
      ))}
      <td>{s.total === null ? "—" : money(s.total)}</td>
      <td>{money(s.average)}</td>
    </tr>
  );

  const band = (key, label, extra = "") => (
    <tr key={key} className={`ep-band ${extra}`}>
      <td>{label}</td>
      <td colSpan={months.length + 2} />
    </tr>
  );

  const providerBlock = (clinic, prov, keyBase, label) => (
    <React.Fragment key={keyBase}>
      {band(`${keyBase}-b`, label, "ep-band--sub")}
      {METRICS.map((m, i) =>
        row(
          `${keyBase}-${m.key}`,
          `ep-row ${i % 2 ? "ep-row--alt" : ""}`,
          m.label,
          series(clinic, prov, m),
        ),
      )}
    </React.Fragment>
  );

  const renderPractice = () =>
    clinics.map((clinic, ci) => (
      <React.Fragment key={ci}>
        {band(`c${ci}`, clinic.clinicName)}
        {clinic.providers.map((prov, pi) =>
          providerBlock(clinic, prov, `${ci}-${pi}`, prov),
        )}
      </React.Fragment>
    ));

  const renderProvider = () =>
    clinics.flatMap((clinic, ci) =>
      clinic.providers.map((prov, pi) =>
        providerBlock(
          clinic,
          prov,
          `${ci}-${pi}`,
          `${prov} (${clinic.clinicName})`,
        ),
      ),
    );

  const renderKpi = () =>
    METRICS.map((m) => (
      <React.Fragment key={m.key}>
        {band(`k-${m.key}`, m.label)}
        {clinics.map((clinic, ci) => (
          <React.Fragment key={ci}>
            {band(`k-${m.key}-${ci}`, clinic.clinicName, "ep-band--sub")}
            {clinic.providers.map((prov, pi) =>
              row(
                `k-${m.key}-${ci}-${pi}`,
                `ep-row ${pi % 2 ? "ep-row--alt" : ""}`,
                prov,
                series(clinic, prov, m),
              ),
            )}
          </React.Fragment>
        ))}
      </React.Fragment>
    ));

  const handleExport = () => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Doctor Excel exported : ${startDate} to ${endDate}`,
      }),
    );
  };

  /* ---------- UI ---------- */
  return (
    <div className="ep-page">
      <div className="ep-toolbar">
        <FilterDashboard />
      </div>

      <div className="ep-card">
        <div className="ep-card__bar">
          <h6 className="ep-card__title">Doctors</h6>
          {clinics.length > 0 && (
            <DownloadTableExcel
              filename="DoctorReport"
              sheet="ReportSheet"
              currentTableRef={tableRef.current}
            >
              <button
                type="button"
                className="ep-export"
                onClick={handleExport}
              >
                Export
              </button>
            </DownloadTableExcel>
          )}
        </div>

        <div className="ep-filterbar">
          <div className="ep-field">
            <label className="ep-field__label">Group by</label>
            <div className="ep-seg">
              {["Practice", "KPI", "Provider"].map((g) => (
                <button
                  key={g}
                  type="button"
                  className={groupBy === g ? "is-active" : ""}
                  onClick={() => setGroupBy(g)}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </div>

        {isLoadingDocotrDashboard ? (
          <div style={{ padding: 16 }}>
            <Skeleton
              count={12}
              style={{ height: "2.2rem" }}
              baseColor="#f7f7f7"
              highlightColor="#D4D4D8"
            />
          </div>
        ) : (
          <div className="ep-scroll">
            <table className="ep-table ep-table--left" ref={tableRef}>
              <thead>
                <tr>
                  <th style={{ cursor: "default" }}>
                    {groupBy === "KPI" ? "Provider" : "KPI"}
                  </th>
                  {months.map((mo) => (
                    <th key={mo} style={{ cursor: "default" }}>
                      {mo}
                    </th>
                  ))}
                  <th style={{ cursor: "default" }}>Total</th>
                  <th style={{ cursor: "default" }}>Average</th>
                </tr>
              </thead>
              <tbody>
                {clinics.length === 0 ? (
                  <tr>
                    <td colSpan={months.length + 3} className="ep-empty">
                      No data present here
                    </td>
                  </tr>
                ) : groupBy === "Practice" ? (
                  renderPractice()
                ) : groupBy === "KPI" ? (
                  renderKpi()
                ) : (
                  renderProvider()
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
