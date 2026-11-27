import React, { useEffect, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { Button, Pagination, Skeleton, Tooltip } from "antd";
import { InfoCircleOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import moment from "moment-timezone";

const PAGE_SIZE = 25;

const HELP = {
  page: "Shows every patient who was added to a follow-up campaign in the selected period, and what happened afterwards. Only appointments booked AFTER the patient was added count, and only treatment from the day after. The visit that put the patient into the campaign is not counted. Data comes from Open Dental and refreshes every few minutes.",
  table:
    "How each campaign performed. Booked % leaves out patients still waiting (added less than 30 days ago and not booked yet). Click a row to filter the patient list.",
  list: "Red = no appointment booked within 30 days, call or text them. Amber = added recently, still has time to book. Green = booked an appointment after being added.",
};

const RESULT = {
  NotBooked: { text: "Not booked", cls: "red", tip: "No appointment booked within 30 days after being added." },
  Waiting: { text: "Waiting", cls: "amber", tip: "Added less than 30 days ago and not booked yet." },
  Booked: { text: "Booked", cls: "green", tip: "Booked an appointment within 30 days after being added." },
};

const money = (v) => `$${Math.round(v || 0).toLocaleString()}`;
const compact = (v) => (v >= 1000 ? `$${Math.round(v / 1000)}K` : money(v));
const fmtD = (v) => (v ? moment(v).format("MM/DD/YYYY") : "—");
const fmtDT = (v) => (v ? moment(v).format("MM/DD/YYYY hh:mm A") : "—");
const pctColor = (p) => (p >= 60 ? "#10b981" : p >= 30 ? "#f59e0b" : "#ef4444");

const CampaignResultsTab = () => {
  const { CampaignResult, isLoadingCampaign } = useSelector((s) => s.patientFormsSlices);
  const data = Array.isArray(CampaignResult) ? CampaignResult[0] : CampaignResult;
  const sm = data?.summary || {};
  const byCampaign = data?.byCampaign || [];
  const patients = useMemo(() => data?.patients || [], [data]);
  const loading = !!isLoadingCampaign && !data;

  const [campaign, setCampaign] = useState("All");
  const [result, setResult] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState({});

  useEffect(() => {
    setCampaign("All");
    setResult("All");
    setSearch("");
    setPage(1);
    setOpen({});
  }, [data]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return patients.filter((p) => {
      if (campaign !== "All" && p.campaignName !== campaign) return false;
      if (result !== "All" && p.result !== result) return false;
      if (q && !`${p.patientName || ""} ${p.phone || ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [patients, campaign, result, search]);

  useEffect(() => {
    const max = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (page > max) setPage(max);
  }, [filtered.length, page]);

  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const distinctPatients = new Set(filtered.map((p) => p.patientId ?? p.opdPatNum)).size;
  const rowKey = (p, i) => `${p.patientId ?? p.opdPatNum}-${p.campaignName}-${i}`;

  const exportCsv = () => {
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const head = ["Patient", "Phone", "Campaign", "Added", "Result", "Appointment booked", "Booked then broke", "Came in", "Treatment"];
    const lines = filtered.map((p) =>
      [p.patientName, p.phone, p.campaignName, fmtD(p.addedOn), (RESULT[p.result] || {}).text,
        fmtDT(p.bookedAppointmentDate), p.bookedThenBroken || 0, fmtD(p.firstVisitAfter), p.productionAfter || 0].map(esc).join(","),
    );
    const url = URL.createObjectURL(new Blob([[head.map(esc).join(","), ...lines].join("\n")], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "campaign-results.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const cards = [
    { l: "Patients added", v: (sm.added ?? 0).toLocaleString(), s: "to campaigns in period", tip: "Patients added to any follow-up campaign in the selected period. A patient in two campaigns is counted once." },
    { l: "Booked after campaign", v: `${sm.bookedPercentageExcludingWaiting ?? 0}%`, s: `${(sm.booked ?? 0).toLocaleString()} booked · ${sm.bookedPercentage ?? 0}% of all`, c: "grn", tip: "Share of patients who booked an appointment within 30 days after being added. Patients added in the last 30 days who have not booked yet are left out until their 30 days are over." },
    { l: "Waiting", v: (sm.waiting ?? 0).toLocaleString(), s: "added < 30 days ago", c: "amb", tip: "Added less than 30 days ago and not booked yet. They can still book." },
    { l: "Came in", v: (sm.cameIn ?? 0).toLocaleString(), s: `${sm.cameInPercentage ?? 0}% had treatment after`, c: "blu", tip: "Patients who had treatment from the day after they were added, within 90 days." },
    { l: "Treatment after campaign", v: compact(sm.productionAfter), s: "within 90 days of being added", tip: "Value of treatment done for these patients from the day after they were added, within 90 days." },
  ];

  return (
    <div className="pf-card">
      <div className="pf-card-head">
        <div>
          <div className="pf-card-title">Campaign Results</div>
          <div className="pf-card-sub">Did patients book and come in after they were added to a follow-up campaign?</div>
        </div>
        <div className="pf-card-actions">
          <Tooltip title={HELP.page}><Button icon={<QuestionCircleOutlined />} aria-label="Help" /></Tooltip>
          <button type="button" className="pf-btn-outline" onClick={exportCsv} disabled={filtered.length === 0}>Export</button>
        </div>
      </div>

      <div className="nn-kpis">
        {cards.map((c) => (
          <Tooltip key={c.l} title={c.tip}>
            <div className={`nn-kpi ${c.c || ""}`}>
              <span className="nn-kpi-label">{c.l}</span>
              {loading ? <Skeleton.Button active size="small" /> : <b>{c.v}</b>}
              <span className="nn-kpi-sub">{c.s}</span>
            </div>
          </Tooltip>
        ))}
      </div>

      <div className="nn-h" style={{ padding: "8px 18px" }}>
        Results by campaign<Tooltip title={HELP.table}><InfoCircleOutlined className="pf-info" /></Tooltip>
      </div>
      <div className="nn-table-wrap">
        <table className="pf-table">
          <thead>
            <tr>
              <th>Campaign</th><th>Added</th><th>Booked</th><th>Booked % (excl. waiting)</th>
              <th>Waiting</th><th>Came in</th><th>Booked, then broke</th><th>Treatment after</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(3)].map((_, i) => <tr key={i}><td colSpan={8}><Skeleton.Input active block size="small" /></td></tr>)
            ) : byCampaign.length === 0 ? (
              <tr><td colSpan={8} className="pf-empty">No patients were added to a campaign in this period.</td></tr>
            ) : (
              byCampaign.map((c) => (
                <tr key={c.campaignId ?? c.campaignName} className={`nn-row ${campaign === c.campaignName ? "nn-sel" : ""}`}
                  onClick={() => { setCampaign(campaign === c.campaignName ? "All" : c.campaignName); setPage(1); }}>
                  <td className="pf-patient">{c.campaignName}</td>
                  <td>{c.added}</td>
                  <td>{c.booked}</td>
                  <td>
                    <span className="nn-pct">
                      <span className="nn-track"><span className="nn-fill" style={{ width: `${Math.min(100, c.bookedPercentageExcludingWaiting)}%`, background: pctColor(c.bookedPercentageExcludingWaiting) }} /></span>
                      {c.bookedPercentageExcludingWaiting}%
                    </span>
                  </td>
                  <td>{c.waiting}</td>
                  <td>{c.cameIn}</td>
                  <td>{c.bookedThenBroken}</td>
                  <td>{money(c.productionAfter)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="nn-list-head">
        <div className="nn-h" style={{ padding: 0 }}>
          Patients ({filtered.length.toLocaleString()} rows · {distinctPatients.toLocaleString()} patients)
          <Tooltip title={HELP.list}><InfoCircleOutlined className="pf-info" /></Tooltip>
        </div>
        <div className="nn-filters">
          <select className="nn-select" value={campaign} onChange={(e) => { setCampaign(e.target.value); setPage(1); }}>
            <option value="All">Campaign: All</option>
            {byCampaign.map((c) => <option key={c.campaignName} value={c.campaignName}>{c.campaignName}</option>)}
          </select>
          <select className="nn-select" value={result} onChange={(e) => { setResult(e.target.value); setPage(1); }}>
            <option value="All">Result: All</option>
            <option value="NotBooked">Not booked</option>
            <option value="Waiting">Waiting</option>
            <option value="Booked">Booked</option>
          </select>
          <input className="pf-search nn-search" placeholder="Search name or phone" value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        </div>
      </div>

      <div className="nn-table-wrap">
        <table className="pf-table">
          <thead>
            <tr>
              <th>Patient</th><th>Phone</th><th>Campaign</th><th>Added</th><th>Result</th>
              <th>Appointment booked</th><th>Came in</th><th>Treatment</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => <tr key={i}><td colSpan={9}><Skeleton.Input active block size="small" /></td></tr>)
            ) : pageRows.length === 0 ? (
              <tr><td colSpan={9} className="pf-empty">No patients were added to a campaign in this period.</td></tr>
            ) : (
              pageRows.map((p, i) => {
                const r = RESULT[p.result] || RESULT.Waiting;
                const key = rowKey(p, i + (page - 1) * PAGE_SIZE);
                return (
                  <React.Fragment key={key}>
                    <tr className="nn-row" onClick={() => setOpen((o) => ({ ...o, [key]: !o[key] }))}>
                      <td className="pf-patient">{p.patientName || "—"}</td>
                      <td>{p.phone ? <a href={`tel:${p.phone}`} onClick={(e) => e.stopPropagation()}>{p.phone}</a> : "—"}</td>
                      <td>{p.campaignName}</td>
                      <td>{fmtD(p.addedOn)}</td>
                      <td><Tooltip title={r.tip}><span className={`pf-badge ${r.cls}`}>{r.text}</span></Tooltip></td>
                      <td>
                        {p.bookedAppointmentDate ? fmtDT(p.bookedAppointmentDate) : "—"}
                        {p.bookedThenBroken > 0 && <span className="nn-broke"> · broke</span>}
                      </td>
                      <td>{fmtD(p.firstVisitAfter)}</td>
                      <td>{p.productionAfter > 0 ? money(p.productionAfter) : "—"}</td>
                      <td onClick={(e) => e.stopPropagation()}>
                        {(p.result === "NotBooked" || p.result === "Waiting") && (
                          <>
                            <a className={`nn-act call ${p.phone ? "" : "off"}`} href={p.phone ? `tel:${p.phone}` : undefined}>Call</a>
                            <a className={`nn-act ${p.phone && p.patientId ? "" : "off"}`} href={p.phone && p.patientId ? `sms:${p.phone}` : undefined}>Text</a>
                          </>
                        )}
                      </td>
                    </tr>
                    {open[key] && (
                      <tr className="nn-detail">
                        <td colSpan={9}>
                          <div className="nn-detail-grid">
                            <div><small>Days since added</small>{p.daysSinceAdded ?? "—"}</div>
                            <div><small>Appointments booked</small>{p.appointmentsBooked ?? 0}</div>
                            <div><small>Booked on</small>{fmtDT(p.firstBookedOn)}</div>
                            <div><small>Missed / cancelled</small>{p.bookedThenBroken ?? 0}</div>
                            <div><small>Visits after</small>{p.visitsAfter ?? 0}</div>
                            <div><small>Open Dental patient #</small>{p.opdPatNum ?? "—"}</div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {filtered.length > PAGE_SIZE && (
        <div className="nn-pager">
          <Pagination current={page} pageSize={PAGE_SIZE} total={filtered.length} showSizeChanger={false}
            onChange={setPage} showTotal={(t, [a, b]) => `Showing ${a}–${b} of ${t}`} />
        </div>
      )}
    </div>
  );
};

export default CampaignResultsTab;