import React, { useContext, useState, useMemo, useEffect } from "react";
import { Container, Spinner, Alert } from "react-bootstrap";
import { Button, Modal, Tooltip } from "antd";
import { QuestionCircleOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import FilterDashboard from "../../dashboardHome/FilterDashboard";


import SearchPatientOverview from "../../../../components/PatientOverviews/SearchPatientOverview";
import { Context } from "../../../../components/common/AppCentralisedDataStore";

const fmtMoney = (n) =>
  Number(n || 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

// "2026-12-07T00:00:00" -> "12-07-2026" (string slice, no timezone shift)
const fmtDate = (s) => {
  if (!s) return "";
  const [y, m, d] = s.slice(0, 10).split("-");
  return `${m}-${d}-${y}`;
};

const fmtShort = (s) => {
  if (!s) return "";
  const [, m, d] = s.slice(0, 10).split("-");
  return `${m}/${d}`;
};

// zIndex is above the drill-down modal (2000) so tooltips show inside it
const Tip = ({ text, children }) =>
  text ? (
    <Tooltip title={text} zIndex={2300}>
      <span style={{ cursor: "help" }}>{children}</span>
    </Tooltip>
  ) : (
    <span>{children}</span>
  );

const collectionsTip = (row) =>
  `Patient ${fmtMoney(row.patientCollections)} · Insurance ${fmtMoney(row.insuranceCollections)}`;

const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;

const statusTone = (status) => {
  const s = (status || "").toLowerCase();
  if (!s) return "gray";
  if (s.includes("broken") || s.includes("cancel")) return "red";
  if (s.includes("complete")) return "green";
  return "amber";
};

const HELP_COLUMNS = [
  [
    "Insurance Carrier",
    "the patient's current primary insurance, spelled as in Open Dental.",
  ],
  ["Insurance Type", 'not available yet, so it shows "Unknown".'],
  ["Patient Count", "number of new patients with this insurance."],
  ["First Visit Fee", "fees for work done on the first visit."],
  ["First 30-Day Production", "fees for work done in the first 30 days."],
  [
    "First 30-Day Collections",
    "patient and insurance payments received in the first 30 days.",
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
    title="Insurance – New Patients: Help Guide"
    footer={
      <Button type="primary" onClick={onClose}>
        Got it
      </Button>
    }
  >
    <div className="pf-help inp-help">
      <p>
        This report shows where your new patients come from by insurance, and
        how much they brought in during their first 30 days.
      </p>

      <h6>Who is counted</h6>
      <p>
        New patients whose first visit date is in the selected date range.
        Patients whose first visit did not happen (nothing done, appointment
        still only scheduled) are not counted.
      </p>

      <h6>Columns</h6>
      <ul>
        {HELP_COLUMNS.map(([name, text]) => (
          <li key={name}>
            <strong>{name}</strong>: {text}
          </li>
        ))}
      </ul>
    </div>
  </Modal>
);

const styles = `
.inp-bar{display:flex;justify-content:flex-end;margin-bottom:12px}
.inp-help h6{font-size:13px;font-weight:700;color:#0b1b2b;margin:14px 0 6px}
.inp-help h6:first-child{margin-top:0}
.inp-help p{margin:0 0 6px;line-height:1.55}
.inp-help ul{padding-left:18px;margin:0}
.inp-help li{margin-bottom:4px;line-height:1.5}
.inp-cards{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;margin-bottom:16px}
@media (max-width:991px){.inp-cards{grid-template-columns:repeat(2,1fr)}}
.inp-card{background:#fff;border:1px solid #e9edf2;border-left-width:4px;border-radius:12px;padding:14px 18px;box-shadow:0 1px 2px rgba(16,24,40,.04)}
.inp-card-label{font-size:11px;letter-spacing:.4px;text-transform:uppercase;color:#5b6675}
.inp-card-value{font-size:26px;font-weight:700;color:#0b1b2b;line-height:1.25;margin-top:2px}
.inp-card-sub{font-size:11px;color:#8792a2}
.inp-wrap{background:#fff;border:1px solid #e9edf2;border-radius:12px;box-shadow:0 1px 2px rgba(16,24,40,.04);overflow:hidden;margin-bottom:16px}
.inp-wrap-head{display:flex;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid #eef1f5}
.inp-wrap-title{font-size:13px;font-weight:600;color:#0b1b2b}
.inp-wrap-count{font-size:11px;color:#4a7aa8}
.inp-export{font-size:11px;border:1px solid #dfe4ea;background:#fff;border-radius:8px;padding:4px 10px;color:#344054;margin-left:12px}
.inp-export:disabled{opacity:.5}
.inp-scroll{overflow-x:auto;max-height:560px;overflow-y:auto}
.inp-table{width:100%;border-collapse:collapse;font-size:12px;color:#1d2939}
.inp-table th{position:sticky;top:0;z-index:1;background:#f8f9fb;font-size:10.5px;letter-spacing:.5px;text-transform:uppercase;color:#667085;font-weight:600;padding:12px 18px;border-bottom:1px solid #eef1f5;white-space:nowrap}
.inp-table td{padding:11px 18px;border-bottom:1px solid #f1f3f6;vertical-align:middle}
.inp-table .num{text-align:right;white-space:nowrap}
.inp-search-row td{background:#fff;padding:8px 18px;position:sticky;top:41px;z-index:1}
.inp-search{width:100%;font-size:12px;border:1px solid #dfe4ea;border-radius:6px;padding:3px 8px;outline:none}
.inp-search:focus{border-color:#86b7fe}
.inp-row{cursor:pointer}
.inp-row:nth-child(even){background:#fafbfc}
.inp-row:hover{background:#f3f7fb}
.inp-unk{font-style:italic;color:#667085}
.inp-link{color:#2b6cb0}
.inp-linkbtn{background:none;border:0;padding:0;color:#2b6cb0;font:inherit;text-align:left;cursor:pointer}
.inp-linkbtn:hover{text-decoration:underline}
.inp-sub{font-size:10.5px;color:#8792a2}
.inp-pill{display:inline-block;min-width:34px;text-align:center;background:#e6f2fb;color:#0b6bb0;font-weight:700;font-size:12px;border-radius:8px;padding:2px 9px}
.inp-status{display:inline-flex;align-items:center;gap:6px;font-weight:600;font-size:11px;border-radius:999px;padding:3px 10px;white-space:nowrap}
.inp-status:before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
.inp-status.green{background:#e3f6ec;color:#12805c}
.inp-status.amber{background:#fdf0cf;color:#a15c07}
.inp-status.red{background:#fde8e8;color:#c0392b}
.inp-status.gray{background:#eef1f5;color:#667085}
.inp-progress{display:inline-block;background:#fdf0cf;color:#a15c07;font-size:10px;font-weight:600;border-radius:999px;padding:2px 8px;margin-left:8px;white-space:nowrap}
.inp-total{background:#0f2a3d;color:#fff;display:grid;grid-template-columns:2.2fr 1fr 1fr 1.2fr 1.4fr 1.4fr;align-items:center;padding:14px 18px;font-size:12px;font-weight:600}
.inp-total .num{text-align:right}
.inp-foot{display:flex;align-items:center;justify-content:space-between;padding:12px 18px;font-size:11px;color:#667085;background:#fff;border-top:1px solid #eef1f5}
.inp-foot select{font-size:12px;border:1px solid #dfe4ea;border-radius:6px;padding:3px 6px;margin:0 12px 0 6px}
.inp-pg{border:1px solid #e3e7ec;background:#fff;border-radius:6px;padding:4px 10px;font-size:12px;margin-left:4px;color:#344054}
.inp-pg:disabled{opacity:.45}
.inp-pg.active{background:#1a6dff;border-color:#1a6dff;color:#fff}
.inp-note{font-size:11px;color:#667085;margin-bottom:16px}
.inp-empty{padding:40px;text-align:center;color:#667085;font-size:13px}

.inp-modal .ant-modal-body{background:#f8f9fb;padding:18px 22px;max-height:75vh;overflow-y:auto}
.inp-mtitle{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:16px;font-weight:700;color:#0b1b2b}
.inp-mcards{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:16px}
@media (max-width:767px){.inp-mcards{grid-template-columns:repeat(2,1fr)}}
.inp-mtools{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
.inp-mtools .inp-search{max-width:260px;background:#fff}
.inp-mwrap{background:#fff;border:1px solid #e9edf2;border-radius:12px;overflow:hidden}
.inp-mwrap .inp-scroll{max-height:380px}
.inp-mwrap .inp-table th{top:0}
`;

const InsuranceNPs = () => {
  const { InsuranceNPs, isLoadingInsuranceNPs } = useSelector(
    (state) => state.insurancePageSlice,
  );
  const { setPatientInputFields } = useContext(Context);

  const [selectedIdx, setSelectedIdx] = useState(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [patientModal, setPatientModal] = useState(false);
  const [patientQ, setPatientQ] = useState("");
  const [carrierQ, setCarrierQ] = useState("");
  const [typeQ, setTypeQ] = useState("");
  const [rows, setRows] = useState(50);
  const [page, setPage] = useState(1);

  const isError =
    InsuranceNPs?.status && InsuranceNPs.status.isSuccess === false;
  const report =
    !isError && InsuranceNPs?.data && typeof InsuranceNPs.data === "object"
      ? InsuranceNPs.data
      : null;
  const carriers = report?.carriers || [];
  const summary = report?.summary;
  const total = report?.total;
  const defs = report?.definitions || {};

  const selected = selectedIdx !== null ? carriers[selectedIdx] : null;

  const modalPatients = useMemo(() => {
    const list = selected?.patients || [];
    const q = patientQ.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (p) =>
        (p.patientName || "").toLowerCase().includes(q) ||
        String(p.patNum ?? "").includes(q),
    );
  }, [selected, patientQ]);

  const openModal = (idx) => {
    setPatientQ("");
    setSelectedIdx(idx);
  };
  const closeModal = () => setSelectedIdx(null);

  // the carrier modal stays open underneath the patient view
  const showPatient = (p) => {
    setPatientInputFields(p?.patientId || p?.id);
    setPatientModal(true);
  };

  // close modal if the report changes (filters changed)
  useEffect(() => {
    setSelectedIdx(null);
    setPatientModal(false);
  }, [report]);

  // keep original index so selection survives filtering
  const filtered = useMemo(() => {
    const cq = carrierQ.trim().toLowerCase();
    const tq = typeQ.trim().toLowerCase();
    return carriers
      .map((c, idx) => ({ c, idx }))
      .filter(
        ({ c }) =>
          (!cq || (c.carrierName || "").toLowerCase().includes(cq)) &&
          (!tq || (c.insuranceType || "").toLowerCase().includes(tq)),
      );
  }, [carriers, carrierQ, typeQ]);

  useEffect(() => {
    setPage(1);
  }, [carrierQ, typeQ, rows, report]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / rows));
  const safePage = Math.min(page, pageCount);
  const startIdx = (safePage - 1) * rows;
  const pageRows = filtered.slice(startIdx, startIdx + rows);

  const handleExport = () => {
    if (!report) return;
    const header = [
      "Insurance Carrier",
      "Insurance Type",
      "Patient Count",
      "First Visit Fee",
      "First 30-Day Production",
      "First 30-Day Collections",
    ];
    const toRow = (r, name) => [
      name ?? r.carrierName,
      r.insuranceType ?? "",
      r.patientCount,
      Number(r.firstVisitFee || 0).toFixed(2),
      Number(r.first30DayProduction || 0).toFixed(2),
      Number(r.first30DayCollections || 0).toFixed(2),
    ];
    const out = carriers.map((c) => toRow(c));
    if (total) out.push(toRow({ ...total, insuranceType: "" }, "Total"));
    const csv = [header, ...out]
      .map((r) => r.map(csvCell).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `insurance-new-patients_${report.startDate?.slice(0, 10)}_${report.endDate?.slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const cards = useMemo(() => {
    if (!summary || !total) return [];
    return [
      {
        label: "New Patients",
        value: summary.newPatients,
        sub: "first visit in range",
        color: "#1a6dff",
      },
      {
        label: "Insured",
        value: `${Number(summary.insuredPercent || 0).toFixed(2)}%`,
        sub: `${summary.insuredPatients} insured · ${summary.uninsuredPatients} unknown`,
        color: "#12b76a",
      },
      {
        label: "Carriers",
        value: summary.carrierCount,
        sub: "plus Unknown",
        color: "#f79009",
      },
      {
        label: "30-Day Production",
        value: fmtMoney(total.first30DayProduction),
        sub: `avg ${fmtMoney(total.averageFirst30DayProduction)} / patient`,
        color: "#ef4444",
      },
      {
        label: "30-Day Collections",
        value: fmtMoney(total.first30DayCollections),
        sub: `avg ${fmtMoney(total.averageFirst30DayCollections)} / patient`,
        color: "#0f2a3d",
      },
    ];
  }, [summary, total]);

  const modalCards = useMemo(() => {
    if (!selected) return [];
    return [
      {
        label: "Patients",
        value: selected.patientCount,
        sub: `${selected.patientsWithIncompleteWindow || 0} in progress`,
        color: "#1a6dff",
      },
      {
        label: "First Visit Fee",
        value: fmtMoney(selected.firstVisitFee),
        sub: `avg ${fmtMoney(selected.averageFirstVisitFee)} / patient`,
        color: "#12b76a",
      },
      {
        label: "30-Day Production",
        value: fmtMoney(selected.first30DayProduction),
        sub: `avg ${fmtMoney(selected.averageFirst30DayProduction)} / patient`,
        color: "#f79009",
      },
      {
        label: "30-Day Collections",
        value: fmtMoney(selected.first30DayCollections),
        sub: `Patient ${fmtMoney(selected.patientCollections)} · Ins ${fmtMoney(selected.insuranceCollections)}`,
        color: "#0f2a3d",
      },
    ];
  }, [selected]);

  const pageButtons = useMemo(() => {
    const max = 5;
    let s = Math.max(1, safePage - 2);
    let e = Math.min(pageCount, s + max - 1);
    s = Math.max(1, e - max + 1);
    const arr = [];
    for (let i = s; i <= e; i++) arr.push(i);
    return arr;
  }, [safePage, pageCount]);

  return (
    <div>
      <style>{styles}</style>
      <Container className="mt-3">
        <div className="filter_dashboard_left_side d-flex align-items-center mb-3">
          <FilterDashboard />
        </div>

        <div className="inp-bar">
          <Tooltip title="Help">
            <Button
              icon={<QuestionCircleOutlined />}
              aria-label="Help"
              onClick={() => setHelpOpen(true)}
            />
          </Tooltip>
        </div>

        {isLoadingInsuranceNPs ? (
          <div className="d-flex justify-content-center align-items-center py-5">
            <Spinner animation="border" role="status" />
            <span className="ms-2">Loading…</span>
          </div>
        ) : isError ? (
          <Alert variant="warning">
            {InsuranceNPs.status.errorMessage || "Something went wrong."}
          </Alert>
        ) : !report ? null : carriers.length === 0 ? (
          <div className="inp-wrap">
            <div className="inp-empty">
              No new patients with a first visit in this period.
            </div>
          </div>
        ) : (
          <>
            <div className="inp-cards">
              {cards.map((c) => (
                <div
                  key={c.label}
                  className="inp-card"
                  style={{ borderLeftColor: c.color }}
                >
                  <div className="inp-card-label">{c.label}</div>
                  <div className="inp-card-value">{c.value}</div>
                  <div className="inp-card-sub">{c.sub}</div>
                </div>
              ))}
            </div>

            <div className="inp-wrap">
              <div className="inp-wrap-head">
                <span className="inp-wrap-title">
                  <Tip text={defs.newPatient}>Insurance – New Patients</Tip>
                </span>
                <span className="d-flex align-items-center">
                  <span className="inp-wrap-count">
                    {carriers.length} carriers
                  </span>
                  <button className="inp-export" onClick={handleExport}>
                    Export CSV
                  </button>
                </span>
              </div>

              <div className="inp-scroll">
                <table className="inp-table">
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left" }}>
                        <Tip text={defs.insuranceCarrier}>
                          Insurance Carrier
                        </Tip>
                      </th>
                      <th style={{ textAlign: "left" }}>
                        <Tip text={defs.insuranceType}>Insurance Type</Tip>
                      </th>
                      <th className="num">Patient Count</th>
                      <th className="num">
                        <Tip text={defs.firstVisitFee}>First Visit Fee</Tip>
                      </th>
                      <th className="num">
                        <Tip text={defs.first30DayProduction}>
                          First 30-Day Production
                        </Tip>
                      </th>
                      <th className="num">
                        <Tip text={defs.first30DayCollections}>
                          First 30-Day Collections
                        </Tip>
                      </th>
                    </tr>
                    <tr className="inp-search-row">
                      <td>
                        <input
                          className="inp-search"
                          placeholder="Search..."
                          value={carrierQ}
                          onChange={(e) => setCarrierQ(e.target.value)}
                        />
                      </td>
                      <td>
                        <input
                          className="inp-search"
                          placeholder="Search..."
                          value={typeQ}
                          onChange={(e) => setTypeQ(e.target.value)}
                        />
                      </td>
                      <td></td>
                      <td></td>
                      <td></td>
                      <td></td>
                    </tr>
                  </thead>
                  <tbody>
                    {pageRows.length === 0 && (
                      <tr>
                        <td colSpan={6} className="inp-empty">
                          No carriers match your search.
                        </td>
                      </tr>
                    )}
                    {pageRows.map(({ c, idx }) => {
                      const unk = c.isUninsured;
                      return (
                        <tr
                          key={`${c.carrierName}-${idx}`}
                          className={`inp-row ${unk ? "inp-unk" : ""}`}
                          onClick={() => openModal(idx)}
                        >
                          <td>
                            <span className={unk ? "" : "inp-link"}>
                              {c.carrierName}
                            </span>
                            {c.patientsWithIncompleteWindow > 0 && (
                              <span className="inp-progress">
                                {c.patientsWithIncompleteWindow} in progress
                              </span>
                            )}
                            {unk && (
                              <div className="inp-sub">
                                no insurance on file
                              </div>
                            )}
                          </td>
                          <td>{c.insuranceType}</td>
                          <td className="num">
                            <span className="inp-pill">{c.patientCount}</span>
                          </td>
                          <td className="num">{fmtMoney(c.firstVisitFee)}</td>
                          <td className="num">
                            {fmtMoney(c.first30DayProduction)}
                          </td>
                          <td className="num">
                            <Tip text={collectionsTip(c)}>
                              {fmtMoney(c.first30DayCollections)}
                            </Tip>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {total && (
                <div className="inp-total">
                  <span>Total</span>
                  <span></span>
                  <span className="num">{total.patientCount}</span>
                  <span className="num">{fmtMoney(total.firstVisitFee)}</span>
                  <span className="num">
                    {fmtMoney(total.first30DayProduction)}
                  </span>
                  <span className="num">
                    <Tip text={collectionsTip(total)}>
                      {fmtMoney(total.first30DayCollections)}
                    </Tip>
                  </span>
                </div>
              )}

              <div className="inp-foot">
                <span>
                  {filtered.length === 0
                    ? "Showing 0 of 0"
                    : `Showing ${startIdx + 1}–${Math.min(startIdx + rows, filtered.length)} of ${filtered.length}`}
                </span>
                <span className="d-flex align-items-center">
                  Rows
                  <select
                    value={rows}
                    onChange={(e) => setRows(Number(e.target.value))}
                  >
                    {[10, 25, 50, 100].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                  <button
                    className="inp-pg"
                    disabled={safePage <= 1}
                    onClick={() => setPage(safePage - 1)}
                  >
                    ‹ Prev
                  </button>
                  {pageButtons.map((n) => (
                    <button
                      key={n}
                      className={`inp-pg ${n === safePage ? "active" : ""}`}
                      onClick={() => setPage(n)}
                    >
                      {n}
                    </button>
                  ))}
                  <button
                    className="inp-pg"
                    disabled={safePage >= pageCount}
                    onClick={() => setPage(safePage + 1)}
                  >
                    Next ›
                  </button>
                </span>
              </div>
            </div>

            {summary?.patientsWithIncompleteWindow > 0 && (
              <div className="inp-note">
                ⓘ{" "}
                <Tip text={defs.windowIncomplete}>
                  {summary.patientsWithIncompleteWindow === summary.newPatients
                    ? `All ${summary.newPatients} patients are`
                    : `${summary.patientsWithIncompleteWindow} of ${summary.newPatients} patients are`}{" "}
                  still inside their 30-day window
                </Tip>
                : production and collections can still grow. · Data through{" "}
                {fmtDate(report.endDate)}.
              </div>
            )}
          </>
        )}
      </Container>

      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />

      {/* carrier modal: lowered while the patient view is open so that opens on top */}
      <Modal
        open={!!selected}
        onCancel={closeModal}
        width={1200}
        centered
        destroyOnClose
        zIndex={patientModal ? 1000 : 2000}
        footer={null}
        className="pf-modal inp-modal"
        title={
          selected ? (
            <div className="inp-mtitle">
              <span className={selected.isUninsured ? "inp-unk" : ""}>
                {selected.carrierName}
              </span>
              {selected.isUninsured && (
                <span className="inp-sub">no insurance on file</span>
              )}
              <span className="inp-pill">{selected.patientCount}</span>
            </div>
          ) : (
            ""
          )
        }
      >
        {selected && (
          <>
            <div className="inp-mcards">
              {modalCards.map((c) => (
                <div
                  key={c.label}
                  className="inp-card"
                  style={{ borderLeftColor: c.color }}
                >
                  <div className="inp-card-label">{c.label}</div>
                  <div className="inp-card-value" style={{ fontSize: 20 }}>
                    {c.value}
                  </div>
                  <div className="inp-card-sub">{c.sub}</div>
                </div>
              ))}
            </div>

            <div className="inp-mtools">
              <span className="inp-wrap-count">
                {modalPatients.length} of {(selected.patients || []).length}{" "}
                patients
              </span>
              <input
                className="inp-search"
                placeholder="Search patient or PatNum..."
                value={patientQ}
                onChange={(e) => setPatientQ(e.target.value)}
              />
            </div>

            <div className="inp-mwrap">
              <div className="inp-scroll">
                <table className="inp-table">
                  <thead>
                    <tr>
                      <th style={{ textAlign: "left" }}>Patient</th>
                      <th style={{ textAlign: "left" }}>PatNum</th>
                      <th style={{ textAlign: "left" }}>First Visit</th>
                      <th style={{ textAlign: "left" }}>Appt Status</th>
                      <th className="num">Procs</th>
                      <th className="num">
                        <Tip text={defs.firstVisitFee}>First Visit Fee</Tip>
                      </th>
                      <th className="num">
                        <Tip text={defs.first30DayProduction}>
                          30-Day Production
                        </Tip>
                      </th>
                      <th className="num">
                        <Tip text={defs.first30DayCollections}>
                          30-Day Collections
                        </Tip>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {modalPatients.length === 0 && (
                      <tr>
                        <td colSpan={8} className="inp-empty">
                          No patients found.
                        </td>
                      </tr>
                    )}
                    {modalPatients.map((p) => (
                      <tr key={`${p.patientId}-${p.firstVisitDate}`}>
                        <td>
                          <button
                            type="button"
                            className="inp-linkbtn"
                            onClick={() => showPatient(p)}
                          >
                            {p.patientName}
                          </button>
                          {!p.isWindowComplete && (
                            <span className="inp-progress">
                              In progress to {fmtShort(p.windowEndDate)}
                            </span>
                          )}
                        </td>
                        <td>{p.patNum}</td>
                        <td>{fmtDate(p.firstVisitDate)}</td>
                        <td>
                          <span
                            className={`inp-status ${statusTone(p.firstVisitAppointmentStatus)}`}
                          >
                            {p.firstVisitAppointmentStatus || "No appointment"}
                          </span>
                        </td>
                        <td className="num">{p.firstVisitProcedures}</td>
                        <td className="num">{fmtMoney(p.firstVisitFee)}</td>
                        <td className="num">
                          {fmtMoney(p.first30DayProduction)}
                        </td>
                        <td className="num">
                          <Tip text={collectionsTip(p)}>
                            {fmtMoney(p.first30DayCollections)}
                          </Tip>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </Modal>

      <SearchPatientOverview
        searchPatientOverviewModal={patientModal}
        setSearchPatientOverviewModal={setPatientModal}
        isOpd={false}
      />
    </div>
  );
};

export default InsuranceNPs;
