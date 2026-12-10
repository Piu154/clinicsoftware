import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Button, Modal, Pagination, Skeleton, Tooltip } from "antd";
import { InfoCircleOutlined, QuestionCircleOutlined } from "@ant-design/icons";
import moment from "moment-timezone";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { Context } from "../../../components/common/AppCentralisedDataStore";

const PAGE_SIZE = 25;

const HELP = {
  table:
    "How each campaign performed. Booked % = booked ÷ added. Patients still waiting (added less than 30 days ago and not booked yet) are shown separately and can still book. Click a number to list exactly those patients below.",
  list: "Red = no appointment booked within 30 days, call or text them. Amber = added recently, still has time to book. Green = booked an appointment after being added. Click a patient name to open the patient's details.",
};

/* ---------- help modal text (Critical Action Dashboard help doc: Guide 3, 3.1 - 3.8) ---------- */
const GUIDE = {
  tabLine:
    "Dates = date the patient was added to a campaign: whether patients booked and came in after they were added to a follow-up campaign. Bookings count for 30 days after being added, treatment for 90 days.",
  page: "This tab shows every patient who was added to a follow-up campaign (sent by SMS / email through GoHighLevel) in the selected dates, and what happened afterwards. Only appointments booked after the patient was added count, and only treatment from the day after. The visit that put the patient into the campaign does not count.",
  kpis: [
    [
      "Patients Added",
      "patients added to any campaign in the selected dates. A patient in two campaigns counts once.",
    ],
    [
      "Booked After Campaign",
      "patients who booked an appointment within 30 days after being added.",
    ],
    [
      "Waiting",
      "patients added less than 30 days ago who have not booked yet. They still have time to book.",
    ],
    [
      "Came In",
      "patients who had treatment from the day after being added, within 90 days.",
    ],
    ["Treatment After Campaign", "value of that treatment."],
  ],
  formula: "Booked % = Patients Booked ÷ Patients Added × 100",
  example: [
    "Patients Added = 722",
    "Waiting = 107",
    "Patients Booked = 253",
    ["Booked % = 253 ÷ 722 × 100 =", "35.0%"],
  ],
  purpose:
    "Shows whether follow-up campaigns bring patients back, so the practice can keep the campaigns that work, improve or stop the ones that don't, and call the patients the campaign did not reach.",
  guides: [
    {
      id: "3.1",
      title: "3.1 Patients Added",
      text: "Patients added to any follow-up campaign in the selected dates. A patient in two campaigns counts once here.",
      formula:
        "Patients Added = distinct patients added to a campaign in the date range",
      example: ["736 campaign additions for", "722", "different patients"],
      purpose: "The base for the campaign KPIs.",
    },
    {
      id: "3.2",
      title: "3.2 Booked After Campaign",
      text: "Share of patients who booked an appointment within 30 days after being added. Bookings made before the patient was added (for example at checkout) do not count.",
      formula: "Booked % = Booked ÷ Patients Added × 100",
      example: ["253 ÷ 722 × 100 =", "35.0%"],
      purpose: "The main campaign KPI: how many patients responded by booking.",
    },
    {
      id: "3.3",
      title: "3.3 Waiting",
      text: "Patients added less than 30 days ago who have not booked yet.",
      formula:
        "Waiting = patients added in the last 30 days with no booking yet",
      example: ["", "107", "patients still inside their 30 days"],
      purpose:
        "Shows how many patients can still book, so a low booked % is not misread while recent patients are still inside their 30 days.",
    },
    {
      id: "3.4",
      title: "3.4 Came In",
      text: "Patients who had treatment from the day after being added, within 90 days.",
      formula:
        "Came In % = Patients with treatment after being added ÷ Patients Added × 100",
      example: ["181 ÷ 722 × 100 =", "25.1%"],
      purpose: "Shows whether bookings turned into real visits.",
    },
    {
      id: "3.5",
      title: "3.5 Treatment After Campaign",
      text: "Value of treatment done for campaign patients from the day after they were added, within 90 days.",
      formula:
        "Treatment After Campaign = sum of completed procedure fees within 90 days after being added",
      example: ["", "$338,250", "of treatment after 722 patients were added"],
      purpose: "Puts a dollar value on what happened after the campaign.",
    },
    {
      id: "3.6",
      title: "3.6 Results by Campaign",
      text: "The same KPIs for each campaign.",
      formula:
        "Booked % (campaign) = campaign's booked ÷ campaign's added × 100",
      example: ["Campaign A: 213 ÷ 530 × 100 =", "40.2%"],
      purpose:
        "Compare campaigns: keep the ones with high booking rates and fix or stop the rest.",
      note: 'A patient in two campaigns appears in both rows, so campaign rows can add up to more than "Patients Added".',
    },
    {
      id: "3.7",
      title: "3.7 Booked, Then Broke",
      text: "Patients who booked after the campaign but then missed or cancelled that appointment.",
      formula:
        "count of booked patients whose booked appointment is now Broken",
      example: ["", "66", "of 213 booked patients missed or cancelled"],
      purpose:
        "Shows where a reminder or confirmation call is needed after booking.",
    },
  ],
  listTitle: "3.8 Patients (list and results)",
  listText:
    "Every patient added in the period, with the most urgent first. Click a patient name to open the patient's details.",
  badges: [
    [
      "Not booked",
      "no appointment booked within 30 days after being added. Call or text the patient.",
    ],
    [
      "Waiting",
      "added less than 30 days ago and not booked yet; they can still book.",
    ],
    ["Booked", "booked an appointment within 30 days after being added."],
  ],
  goodToKnow:
    "the system knows when a patient was added to a campaign, not which messages GoHighLevel actually sent. The results show what happened after a campaign, not proof that the campaign caused it.",
};

const RESULT = {
  NotBooked: {
    text: "Not booked",
    cls: "red",
    tip: "No appointment booked within 30 days after being added.",
  },
  Waiting: {
    text: "Waiting",
    cls: "amber",
    tip: "Added less than 30 days ago and not booked yet.",
  },
  Booked: {
    text: "Booked",
    cls: "green",
    tip: "Booked an appointment within 30 days after being added.",
  },
};

const money = (v) => `$${Math.round(v || 0).toLocaleString()}`;
const compact = (v) => (v >= 1000 ? `$${Math.round(v / 1000)}K` : money(v));
const fmtD = (v) => (v ? moment(v).format("MM/DD/YYYY") : "—");
const fmtDT = (v) => (v ? moment(v).format("MM/DD/YYYY hh:mm A") : "—");
const pctOf = (n, d) => (d > 0 ? Math.round((n / d) * 1000) / 10 : 0);
const norm = (v) =>
  String(v ?? "")
    .trim()
    .toLowerCase();
const pctColor = (p) => (p >= 60 ? "#10b981" : p >= 30 ? "#f59e0b" : "#ef4444");

// A number in the campaign table that filters the patient list when clicked.
const CellLink = ({ n, active, onClick, children }) =>
  Number(n) > 0 ? (
    <button
      type="button"
      onClick={onClick}
      title="Show these patients"
      style={{
        border: 0,
        background: "transparent",
        padding: 0,
        color: "#2563eb",
        cursor: "pointer",
        fontWeight: 600,
        textDecoration: active ? "underline" : "none",
      }}
    >
      {children ?? n}
    </button>
  ) : (
    <span>{children ?? n}</span>
  );

// Filter applied to the patient list when a KPI card is clicked.
const CARD_FILTER = {
  "Patients added": { res: "All", met: "All" },
  "Booked after campaign": { res: "Booked", met: "All" },
  Waiting: { res: "Waiting", met: "All" },
  "Came in": { res: "All", met: "CameIn" },
  "Treatment after campaign": { res: "All", met: "CameIn" },
};

const EMPTY_CF = {
  name: "",
  phone: "",
  campaign: "",
  result: "",
  added: { op: "eq", v1: "", v2: "" },
  booked: { op: "eq", v1: "", v2: "" },
  cameIn: { op: "eq", v1: "", v2: "" },
  treatment: { op: "gte", v1: "", v2: "" },
};

const toNum = (v) =>
  v === "" || v == null || Number.isNaN(Number(v)) ? null : Number(v);

const toDateStr = (v) => (v ? String(v).slice(0, 10) : null);

const rangeActive = (f, parse) =>
  !!f && (parse(f.v1) != null || (f.op === "btw" && parse(f.v2) != null));

const rangeMatch = (value, f, parse) => {
  if (value == null || value === "") return false;

  const a = parse(f.v1);
  const b = parse(f.v2);

  switch (f.op) {
    case "gt":
      return a == null || value > a;
    case "gte":
      return a == null || value >= a;
    case "lt":
      return a == null || value < a;
    case "lte":
      return a == null || value <= a;
    case "eq":
      return (
        a == null ||
        (typeof value === "number" ? Math.abs(value - a) < 0.005 : value === a)
      );
    case "btw":
      return (a == null || value >= a) && (b == null || value <= b);
    default:
      return true;
  }
};

const FILTER_OPS = [
  ["gte", "≥"],
  ["gt", ">"],
  ["lte", "≤"],
  ["lt", "<"],
  ["eq", "="],
  ["btw", "Between"],
];

const CampaignResultsTab = () => {
  const { CampaignResult, isLoadingCampaign } = useSelector(
    (s) => s.patientFormsSlices,
  );
  const { setPatientInputFields } = useContext(Context);
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const [cf, setCf] = useState(EMPTY_CF);
  const data = Array.isArray(CampaignResult)
    ? CampaignResult[0]
    : CampaignResult;
  const sm = data?.summary || {};
  const byCampaign = data?.byCampaign || [];
  const patients = useMemo(() => data?.patients || [], [data]);
  const loading = !!isLoadingCampaign && !data;

  const [campaign, setCampaign] = useState("All");
  const [result, setResult] = useState("All");
  const [metric, setMetric] = useState("All"); // All | CameIn | Broke
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState({});
  const [helpOpen, setHelpOpen] = useState(false);

  const showPatient = (p) => {
    setPatientInputFields(p?.patientId || p?.id);
    setSearchPatientOverviewModal(true);
  };

  const listRef = useRef(null);

  // The campaign row that is currently selected (null = All).
  const selRow = useMemo(
    () => byCampaign.find((c) => c.campaignName === campaign) || null,
    [byCampaign, campaign],
  );

  const isSel = (name, res = "All", met = "All") =>
    campaign === name && result === res && metric === met;

  // Click a number in the campaign table: the patient list shows exactly
  // those patients. Click the same number again to clear.
  const pickCell = (name, { res = "All", met = "All" } = {}) => {
    if (isSel(name, res, met)) {
      setCampaign("All");
      setResult("All");
      setMetric("All");
      setPage(1);
      return;
    }

    setCampaign(name);
    setResult(res);
    setMetric(met);
    setSearch("");
    setPage(1);

    requestAnimationFrame(() => {
      listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  useEffect(() => {
    setCampaign("All");
    setResult("All");
    setMetric("All");
    setSearch("");
    setPage(1);
    setOpen({});
  }, [data]);
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return patients.filter((p) => {
      if (campaign !== "All") {
        const sameCampaign =
          selRow && selRow.campaignId != null && p.campaignId != null
            ? selRow.campaignId === p.campaignId
            : norm(p.campaignName) === norm(campaign);

        if (!sameCampaign) return false;
      }

      if (result !== "All" && p.result !== result) return false;

      if (metric === "CameIn" && !(p.firstVisitAfter || p.visitsAfter > 0))
        return false;

      if (metric === "Broke" && !(p.bookedThenBroken > 0)) return false;

      if (
        q &&
        !`${p.patientName || ""} ${p.phone || ""}`.toLowerCase().includes(q)
      )
        return false;

      // Patient column
      if (cf.name && !norm(p.patientName).includes(norm(cf.name))) return false;

      // Phone column
      if (cf.phone && !norm(p.phone).includes(norm(cf.phone))) return false;

      // Campaign column
      if (cf.campaign && !norm(p.campaignName).includes(norm(cf.campaign)))
        return false;

      // Result column
      if (cf.result && p.result !== cf.result) return false;

      // Added date
      if (
        rangeActive(cf.added, toDateStr) &&
        !rangeMatch(toDateStr(p.addedOn), cf.added, toDateStr)
      )
        return false;

      // Appointment booked date
      if (
        rangeActive(cf.booked, toDateStr) &&
        !rangeMatch(toDateStr(p.bookedAppointmentDate), cf.booked, toDateStr)
      )
        return false;

      // Came in date
      if (
        rangeActive(cf.cameIn, toDateStr) &&
        !rangeMatch(toDateStr(p.firstVisitAfter), cf.cameIn, toDateStr)
      )
        return false;

      // Treatment amount
      if (
        rangeActive(cf.treatment, toNum) &&
        !rangeMatch(Number(p.productionAfter || 0), cf.treatment, toNum)
      )
        return false;

      return true;
    });
  }, [patients, campaign, selRow, result, metric, search, cf]);

  useEffect(() => {
    const max = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (page > max) setPage(max);
  }, [filtered.length, page]);

  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const distinctPatients = new Set(
    filtered.map((p) => p.patientId ?? p.opdPatNum),
  ).size;
  const rowKey = (p, i) =>
    `${p.patientId ?? p.opdPatNum}-${p.campaignName}-${i}`;

  const exportCsv = () => {
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const head = [
      "Patient",
      "Phone",
      "Campaign",
      "Added",
      "Result",
      "Appointment booked",
      "Booked then broke",
      "Came in",
      "Treatment",
    ];
    const lines = filtered.map((p) =>
      [
        p.patientName,
        p.phone,
        p.campaignName,
        fmtD(p.addedOn),
        (RESULT[p.result] || {}).text,
        fmtDT(p.bookedAppointmentDate),
        p.bookedThenBroken || 0,
        fmtD(p.firstVisitAfter),
        p.productionAfter || 0,
      ]
        .map(esc)
        .join(","),
    );
    const url = URL.createObjectURL(
      new Blob([[head.map(esc).join(","), ...lines].join("\n")], {
        type: "text/csv",
      }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "campaign-results.csv";
    a.click();
    URL.revokeObjectURL(url);
  };


  const src = selRow || (campaign === "All" ? sm : null);

  const expected =
    !src || search.trim()
      ? null
      : result === "All" && metric === "All"
        ? src.added
        : result === "Booked" && metric === "All"
          ? src.booked
          : result === "Waiting" && metric === "All"
            ? src.waiting
            : result === "All" && metric === "CameIn"
              ? src.cameIn
              : result === "All" && metric === "Broke"
                ? src.bookedThenBroken
                : null;

  const actual = selRow ? filtered.length : distinctPatients;

  // Click a KPI card: show exactly those patients (all campaigns).
  const pickCard = (res, met) => {
    setCampaign("All");
    setResult(res);
    setMetric(met);
    setSearch("");
    setPage(1);

    requestAnimationFrame(() => {
      listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const added = sm.added ?? 0;
  const booked = sm.booked ?? 0;
  const waiting = sm.waiting ?? 0;

  const cards = [
    {
      l: "Patients added",
      v: added.toLocaleString(),
      s: "to campaigns in period",
      tip: "Patients added to any follow-up campaign in the selected period. A patient in two campaigns is counted once.",
    },
    {
      l: "Booked after campaign",
      v: `${pctOf(booked, added)}%`,
      s: `${booked.toLocaleString()} of ${added.toLocaleString()} booked · ${waiting.toLocaleString()} waiting`,
      c: "grn",
      tip: `Booked ÷ Added = ${booked.toLocaleString()} ÷ ${added.toLocaleString()}. ${waiting.toLocaleString()} patients were added less than 30 days ago and can still book.`,
    },
    {
      l: "Waiting",
      v: waiting.toLocaleString(),
      s: "added < 30 days ago",
      c: "amb",
      tip: "Added less than 30 days ago and not booked yet. They can still book.",
    },
    {
      l: "Came in",
      v: (sm.cameIn ?? 0).toLocaleString(),
      s: `${sm.cameInPercentage ?? 0}% had treatment after`,
      c: "blu",
      tip: "Patients who had treatment from the day after they were added, within 90 days.",
    },
    {
      l: "Treatment after campaign",
      v: compact(sm.productionAfter),
      s: "within 90 days of being added",
      tip: "Value of treatment done for these patients from the day after they were added, within 90 days.",
    },
  ];
  const setText = (key, value) => {
    setCf((f) => ({ ...f, [key]: value }));
    setPage(1);
  };

  const setRange = (key, patch) => {
    setCf((f) => ({
      ...f,
      [key]: { ...f[key], ...patch },
    }));
    setPage(1);
  };
  const activeFilters =
    [cf.name, cf.phone, cf.campaign, cf.result].filter(
      (v) => String(v).trim() !== "",
    ).length +
    [
      rangeActive(cf.added, toDateStr),
      rangeActive(cf.booked, toDateStr),
      rangeActive(cf.cameIn, toDateStr),
      rangeActive(cf.treatment, toNum),
    ].filter(Boolean).length;
  return (
    <div className="pf-card">
      <div className="pf-card-head">
        <div>
          <div className="pf-card-title">Campaign Results</div>
          <div className="pf-card-sub">
            Did patients book and come in after they were added to a follow-up
            campaign?
          </div>
        </div>
        <div className="pf-card-actions">
          <Tooltip title="Help">
            <Button
              icon={<QuestionCircleOutlined />}
              aria-label="Help"
              onClick={() => setHelpOpen(true)}
            />
          </Tooltip>
          <button
            type="button"
            className="pf-btn-outline"
            onClick={exportCsv}
            disabled={filtered.length === 0}
          >
            Export
          </button>
        </div>
      </div>

      <div className="nn-kpis">
        {cards.map((c) => {
          const f = CARD_FILTER[c.l];
          const isDefault = f.res === "All" && f.met === "All";
          const active =
            !isDefault &&
            campaign === "All" &&
            result === f.res &&
            metric === f.met;

          return (
            <Tooltip key={c.l} title={c.tip}>
              <button
                type="button"
                className={`nn-kpi ${c.c || ""} ${active ? "active" : ""}`}
                onClick={() => pickCard(f.res, f.met)}
              >
                <span className="nn-kpi-label">{c.l}</span>
                {loading ? (
                  <Skeleton.Button active size="small" />
                ) : (
                  <b>{c.v}</b>
                )}
                <span className="nn-kpi-sub">{c.s}</span>
              </button>
            </Tooltip>
          );
        })}
      </div>

      <div className="nn-h" style={{ padding: "8px 18px" }}>
        Results by campaign
        <Tooltip title={HELP.table}>
          <InfoCircleOutlined className="pf-info" />
        </Tooltip>
      </div>
      <div className="nn-table-wrap">
        <table className="pf-table">
          <thead>
            <tr>
              <th>Campaign</th>
              <th>Added</th>
              <th>Booked</th>
              <th>Booked %</th>
              <th>Waiting</th>
              <th>Came in</th>
              <th>Booked, then broke</th>
              <th>Treatment after</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(3)].map((_, i) => (
                <tr key={i}>
                  <td colSpan={8}>
                    <Skeleton.Input active block size="small" />
                  </td>
                </tr>
              ))
            ) : byCampaign.length === 0 ? (
              <tr>
                <td colSpan={8} className="pf-empty">
                  No patients were added to a campaign in this period.
                </td>
              </tr>
            ) : (
              byCampaign.map((c) => (
                <tr
                  key={c.campaignId ?? c.campaignName}
                  className={`nn-row ${campaign === c.campaignName ? "nn-sel" : ""}`}
                >
                  <td className="pf-patient">{c.campaignName}</td>
                  <td>
                    <CellLink
                      n={c.added}
                      active={isSel(c.campaignName)}
                      onClick={() => pickCell(c.campaignName)}
                    />
                  </td>
                  <td>
                    <CellLink
                      n={c.booked}
                      active={isSel(c.campaignName, "Booked")}
                      onClick={() =>
                        pickCell(c.campaignName, { res: "Booked" })
                      }
                    >
                      {c.booked} / {c.added}
                    </CellLink>
                  </td>
                  <td>
                    <Tooltip title={`${c.booked} ÷ ${c.added} × 100`}>
                      <span className="nn-pct">
                        <span className="nn-track">
                          <span
                            className="nn-fill"
                            style={{
                              width: `${Math.min(100, pctOf(c.booked, c.added))}%`,
                              background: pctColor(pctOf(c.booked, c.added)),
                            }}
                          />
                        </span>
                        {pctOf(c.booked, c.added)}%
                      </span>
                    </Tooltip>
                  </td>
                  <td>
                    <CellLink
                      n={c.waiting}
                      active={isSel(c.campaignName, "Waiting")}
                      onClick={() =>
                        pickCell(c.campaignName, { res: "Waiting" })
                      }
                    />
                  </td>
                  <td>
                    <CellLink
                      n={c.cameIn}
                      active={isSel(c.campaignName, "All", "CameIn")}
                      onClick={() =>
                        pickCell(c.campaignName, { met: "CameIn" })
                      }
                    />
                  </td>
                  <td>
                    <CellLink
                      n={c.bookedThenBroken}
                      active={isSel(c.campaignName, "All", "Broke")}
                      onClick={() => pickCell(c.campaignName, { met: "Broke" })}
                    />
                  </td>
                  <td>
                    <CellLink
                      n={c.cameIn}
                      active={isSel(c.campaignName, "All", "CameIn")}
                      onClick={() =>
                        pickCell(c.campaignName, { met: "CameIn" })
                      }
                    >
                      {money(c.productionAfter)}
                    </CellLink>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div
        className="nn-list-head"
        ref={listRef}
        style={{ scrollMarginTop: 80 }}
      >
        <div className="nn-h" style={{ padding: 0 }}>
          Patients ({filtered.length.toLocaleString()} rows ·{" "}
          {distinctPatients.toLocaleString()} patients)
          <Tooltip title={HELP.list}>
            <InfoCircleOutlined className="pf-info" />
          </Tooltip>
        </div>
        <div className="nn-filters">
          <select
            className="nn-select"
            value={campaign}
            onChange={(e) => {
              setCampaign(e.target.value);
              setPage(1);
            }}
          >
            <option value="All">Campaign: All</option>
            {byCampaign.map((c) => (
              <option key={c.campaignName} value={c.campaignName}>
                {c.campaignName}
              </option>
            ))}
          </select>
          <select
            className="nn-select"
            value={result}
            onChange={(e) => {
              setResult(e.target.value);
              setPage(1);
            }}
          >
            <option value="All">Result: All</option>
            <option value="NotBooked">Not booked</option>
            <option value="Waiting">Waiting</option>
            <option value="Booked">Booked</option>
          </select>
          <select
            className="nn-select"
            value={metric}
            onChange={(e) => {
              setMetric(e.target.value);
              setPage(1);
            }}
          >
            <option value="All">Show: All</option>
            <option value="CameIn">Came in</option>
            <option value="Broke">Booked, then broke</option>
          </select>
          <input
            className="pf-search nn-search"
            placeholder="Search name or phone"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

      {expected != null && actual !== Number(expected) && (
        <div className="pf-muted" style={{ padding: "4px 18px" }}>
          {selRow ? selRow.campaignName : "All campaigns"}: the numbers above
          say {expected}, but the patient list has {actual}{" "}
          {selRow ? "rows" : "patients"} for this filter.
        </div>
      )}

      <div className="nn-table-wrap">
        <table className="pf-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>Phone</th>
              <th>Campaign</th>
              <th>Added</th>
              <th>Result</th>
              <th>Appointment booked</th>
              <th>Came in</th>
              <th>Treatment</th>
            </tr>

            {/* Column filters */}
            <tr className="nn-filter-row">
              <th>
                <input
                  placeholder="Patient"
                  value={cf.name}
                  onChange={(e) => setText("name", e.target.value)}
                />
              </th>

              <th>
                <input
                  placeholder="Phone"
                  value={cf.phone}
                  onChange={(e) => setText("phone", e.target.value)}
                />
              </th>

              <th>
                <input
                  placeholder="Campaign"
                  value={cf.campaign}
                  onChange={(e) => setText("campaign", e.target.value)}
                />
              </th>

              <th>
                <input
                  type="date"
                  value={cf.added.v1}
                  onChange={(e) =>
                    setRange("added", { op: "eq", v1: e.target.value })
                  }
                />
              </th>

              <th>
                <select
                  value={cf.result}
                  onChange={(e) => setText("result", e.target.value)}
                >
                  <option value="">All</option>
                  <option value="NotBooked">Not booked</option>
                  <option value="Waiting">Waiting</option>
                  <option value="Booked">Booked</option>
                </select>
              </th>

              <th>
                <input
                  type="date"
                  value={cf.booked.v1}
                  onChange={(e) =>
                    setRange("booked", { op: "eq", v1: e.target.value })
                  }
                />
              </th>

              <th>
                <input
                  type="date"
                  value={cf.cameIn.v1}
                  onChange={(e) =>
                    setRange("cameIn", { op: "eq", v1: e.target.value })
                  }
                />
              </th>

              <th>
                <input
                  type="number"
                  placeholder="Amount ≥"
                  value={cf.treatment.v1}
                  onChange={(e) =>
                    setRange("treatment", { op: "gte", v1: e.target.value })
                  }
                />
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i}>
                  <td colSpan={9}>
                    <Skeleton.Input active block size="small" />
                  </td>
                </tr>
              ))
            ) : pageRows.length === 0 ? (
              <tr>
                <td colSpan={9} className="pf-empty">
                  No patients were added to a campaign in this period.
                </td>
              </tr>
            ) : (
              pageRows.map((p, i) => {
                const r = RESULT[p.result] || RESULT.Waiting;
                const key = rowKey(p, i + (page - 1) * PAGE_SIZE);
                return (
                  <React.Fragment key={key}>
                    <tr
                      className="nn-row"
                      onClick={() => setOpen((o) => ({ ...o, [key]: !o[key] }))}
                    >
                      <td className="pf-patient">
                        {p.patientName ? (
                          <span
                            role="button"
                            tabIndex={0}
                            title="Open patient details"
                            style={{
                              cursor: "pointer",
                              color: "#1677ff",
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              showPatient(p);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                e.stopPropagation();
                                showPatient(p);
                              }
                            }}
                          >
                            {p.patientName}
                          </span>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td>
                        {p.phone ? (
                          <a onClick={(e) => e.stopPropagation()}>{p.phone}</a>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td>{p.campaignName}</td>
                      <td>{fmtD(p.addedOn)}</td>
                      <td>
                        <Tooltip title={r.tip}>
                          <span className={`pf-badge ${r.cls}`}>{r.text}</span>
                        </Tooltip>
                      </td>
                      <td>
                        {p.bookedAppointmentDate
                          ? fmtDT(p.bookedAppointmentDate)
                          : "—"}
                        {p.bookedThenBroken > 0 && (
                          <span className="nn-broke"> · broke</span>
                        )}
                      </td>
                      <td>{fmtD(p.firstVisitAfter)}</td>
                      <td>
                        {p.productionAfter > 0 ? money(p.productionAfter) : "—"}
                      </td>
                    </tr>
                    {open[key] && (
                      <tr className="nn-detail">
                        <td colSpan={9}>
                          <div className="nn-detail-grid">
                            <div>
                              <small>Days since added</small>
                              {p.daysSinceAdded ?? "—"}
                            </div>
                            <div>
                              <small>Appointments booked</small>
                              {p.appointmentsBooked ?? 0}
                            </div>
                            <div>
                              <small>Booked on</small>
                              {fmtDT(p.firstBookedOn)}
                            </div>
                            <div>
                              <small>Missed / cancelled</small>
                              {p.bookedThenBroken ?? 0}
                            </div>
                            <div>
                              <small>Visits after</small>
                              {p.visitsAfter ?? 0}
                            </div>
                            <div>
                              <small>Open Dental patient #</small>
                              {p.opdPatNum ?? "—"}
                            </div>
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
          <Pagination
            current={page}
            pageSize={PAGE_SIZE}
            total={filtered.length}
            showSizeChanger={false}
            onChange={setPage}
            showTotal={(t, [a, b]) => `Showing ${a}–${b} of ${t}`}
          />
        </div>
      )}

      {/* help modal */}
      <Modal
        open={helpOpen}
        onCancel={() => setHelpOpen(false)}
        centered
        width={720}
        className="pf-modal"
        zIndex={2200}
        title="Campaign Results: Help Guide"
        footer={
          <Button type="primary" onClick={() => setHelpOpen(false)}>
            Got it
          </Button>
        }
      >
        <div className="pf-help">
          <p>{GUIDE.page}</p>
          <p>{GUIDE.tabLine}</p>

          <h6>KPI Calculation Explanation</h6>
          <ul>
            {GUIDE.kpis.map(([k, t]) => (
              <li key={k}>
                <strong>{k}</strong>: {t}
              </li>
            ))}
          </ul>

          <h6>Formula</h6>
          <p>{GUIDE.formula}</p>

          <h6>Example</h6>
          {GUIDE.example.map((l, i) =>
            Array.isArray(l) ? (
              <p key={i} className="mb-1">
                {l[0]} <strong>{l[1]}</strong>
              </p>
            ) : (
              <p key={i} className="mb-1">
                {l}
              </p>
            ),
          )}

          <h6>Purpose</h6>
          <p>{GUIDE.purpose}</p>

          <h6>KPI guides</h6>
          {GUIDE.guides.map((g) => (
            <details key={g.id} className="mb-2">
              <summary>
                <strong>{g.title}</strong>
              </summary>
              <p>{g.text}</p>
              <h6>Formula</h6>
              <p>{g.formula}</p>
              <h6>Example</h6>
              <p className="mb-1">
                {g.example[0]} <strong>{g.example[1]}</strong>
                {g.example[2] ? ` ${g.example[2]}` : ""}
              </p>
              <h6>Purpose</h6>
              <p>{g.purpose}</p>
              {g.note && (
                <p>
                  <strong>Note:</strong> {g.note}
                </p>
              )}
            </details>
          ))}

          <h6>{GUIDE.listTitle}</h6>
          <p>{GUIDE.listText}</p>
          <ul>
            {GUIDE.badges.map(([name, text]) => (
              <li key={name}>
                <strong>{name}</strong>: {text}
              </li>
            ))}
          </ul>
          <p>
            <strong>Good to know:</strong> {GUIDE.goodToKnow}
          </p>
        </div>
      </Modal>

      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        isOpd={false}
      />
    </div>
  );
};

export default CampaignResultsTab;
