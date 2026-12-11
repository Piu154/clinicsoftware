import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useDispatch } from "react-redux";
import { Alert, Button, Modal, Pagination, Skeleton, Tooltip } from "antd";
import {
  InfoCircleOutlined,
  QuestionCircleOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import moment from "moment-timezone";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { NoShowRiskData } from "./PatientFormsSlice";
import {
  AP_CSS,
  PatientNameLink,
  SortIcon,
  dstr,
  downloadCsv,
  errText,
  fmtAppt,
  fmtLong,
  rangeError,
  riskDefault,
  smsHref,
  telHref,
  toBody,
} from "./AppointmentShared";

const PAGE_SIZE = 25;
const RISK_ORDER = { High: 0, Medium: 1, Low: 2 };
const RISK_COLOR = { High: "#ef4444", Medium: "#f59e0b", Low: "#10b981" };

const TIPS = {
  total: "All scheduled appointments in the selected range.",
  High: "New patients: the group that breaks most often at this clinic.",
  Medium: "Existing patients who booked more than 7 days ahead.",
  Low: "Existing patients who booked within the last 7 days.",
  expected: "How many appointments would break at this clinic's usual rates.",
  history: "Share of similar appointments that broke in the last 60 days.",
};

// value of each sortable column of the list
const SORT_VAL = {
  risk: (a) => RISK_ORDER[a.riskLevel] ?? 9,
  name: (a) => (a.patientName || "").toLowerCase(),
  phone: (a) => a.phone || "",
  appt: (a) => String(a.appointmentDate || ""),
  why: (a) => (a.reasons || []).join(" · ").toLowerCase(),
  hist: (a) => a.historicalBrokenPercentage ?? 0,
};

const HELP_KPIS = [
  [
    "High risk",
    "new patients. They break far more often than existing patients.",
  ],
  [
    "Medium risk",
    "existing patients who booked more than 7 days before the visit.",
  ],
  ["Low risk", "existing patients who booked within the last 7 days."],
  [
    "Expected to break",
    "how many of these appointments would break if this clinic's usual rates hold.",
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
    title="No-Show Risk: Help Guide"
    footer={
      <Button type="primary" onClick={onClose}>
        Got it
      </Button>
    }
  >
    <div className="pf-help">
      <p>
        This tab ranks the appointments in the selected dates (up to 31 days) by
        how likely they are to break, using this clinic's own history of the
        last 60 days. Call the High-risk, unconfirmed patients first.
      </p>

      <h6>KPI Calculation Explanation</h6>
      <ul>
        {HELP_KPIS.map(([k, t]) => (
          <li key={k}>
            <strong>{k}</strong>: {t}
          </li>
        ))}
      </ul>

      <h6>Formula</h6>
      <p>
        Broken rate (group) = Broken appointments ÷ All appointments of that
        group in the last 60 days × 100
      </p>
      <p>Expected to break = Sum of each appointment's group broken rate</p>

      <h6>Example</h6>
      <p className="mb-1">
        New patients booked more than 7 days ahead, last 60 days: 115
        appointments, 62 broken.
      </p>
      <p className="mb-1">
        Broken rate = 62 ÷ 115 × 100 = <strong>53.9%</strong>, so every such
        appointment is High risk.
      </p>

      <h6>Purpose</h6>
      <p>
        Shows where a confirmation call or reminder matters most, so the front
        desk can protect the schedule and production before the day starts.
      </p>

      <h6>Good to know</h6>
      <ul>
        <li>
          The list is sorted High risk first, unconfirmed first, then by time.
          By default it shows High and Medium, not confirmed only.
        </li>
        <li>
          The risk basis is always the last 60 days before today, whatever range
          is selected.
        </li>
        <li>
          Earlier missed appointments and the weekday were tested and do not
          predict breaking, so they are not used.
        </li>
        <li>
          Days before today are greyed out: those appointments are still
          Scheduled in Open Dental, and their risk and the Expected to break
          figure mean little for days already over.
        </li>
      </ul>
    </div>
  </Modal>
);

const NoShowRiskTab = () => {
  const dispatch = useDispatch();
  const { inputFields: clinicId, setPatientInputFields } = useContext(Context);

  const [range, setRange] = useState(riskDefault);
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [patientModal, setPatientModal] = useState(false);

  // list filters (default: High + Medium, not confirmed only)
  const [risks, setRisks] = useState({ High: true, Medium: true, Low: false });
  const [notConfOnly, setNotConfOnly] = useState(true);
  const [day, setDay] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState({ key: null, dir: null });
  const [page, setPage] = useState(1);

  const listRef = useRef(null);
  const reqId = useRef(0);
  const rangeErr = rangeError(range.start, range.end);

  const load = useCallback(async () => {
    if (!clinicId || rangeErr) return;

    reqId.current += 1;
    const id = reqId.current;

    setIsLoading(true);
    setLoadError(null);

    try {
      const res = await dispatch(
        NoShowRiskData({
          clinicId,
          startDate: range.start,
          endDate: range.end,
        }),
      ).unwrap();

      if (id !== reqId.current) return;

      const body = toBody(res);

      if (body.status && body.status.isSuccess === false) {
        setData(null);
        setLoadError(body.status.errorMessage || "Something went wrong");
        return;
      }

      setData(body.data || null);
    } catch (e) {
      if (id === reqId.current) setLoadError(errText(e));
    } finally {
      if (id === reqId.current) setIsLoading(false);
    }
  }, [dispatch, clinicId, range.start, range.end, rangeErr]);

  useEffect(() => {
    load();
  }, [load]);

  // new data: reset the day filter and page
  useEffect(() => {
    setDay("All");
    setPage(1);
  }, [data]);

  const showPatient = (p) => {
    setPatientInputFields(p?.patientId || p?.id);
    setPatientModal(true);
  };

  const todayStr = dstr(data?.today);
  const tomorrowStr = todayStr
    ? moment(todayStr, "YYYY-MM-DD").add(1, "day").format("YYYY-MM-DD")
    : null;

  const apptLabel = (a) => {
    const d = dstr(a.appointmentDate);
    const time = moment(a.appointmentDate).format("HH:mm");
    const date = moment(d, "YYYY-MM-DD").format("MM/DD/YYYY");

    return `${date} ${time}`;
  };
  const isPastRow = (a) => !!todayStr && dstr(a.appointmentDate) < todayStr;

  const appointments = useMemo(() => data?.appointments || [], [data]);
  const byDay = useMemo(() => data?.byDay || [], [data]);
  const groups = data?.basis?.groups || [];

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = appointments.filter((a) => {
      if (!risks[a.riskLevel]) return false;
      if (notConfOnly && a.isConfirmed) return false;
      if (day !== "All" && dstr(a.appointmentDate) !== day) return false;
      if (
        q &&
        !`${a.patientName || ""} ${a.phone || ""}`.toLowerCase().includes(q)
      )
        return false;

      return true;
    });

    // API order is already: High first, not confirmed first, then time
    if (!sort.key || !sort.dir) return list;

    const val = SORT_VAL[sort.key];
    const d = sort.dir === "asc" ? 1 : -1;

    return [...list].sort((a, b) => {
      const va = val(a);
      const vb = val(b);

      if (va === "" && vb === "") return 0;
      if (va === "") return 1;
      if (vb === "") return -1;

      if (typeof va === "string") return d * va.localeCompare(vb);

      return d * (va - vb);
    });
  }, [appointments, risks, notConfOnly, day, search, sort]);

  useEffect(() => {
    const max = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (page > max) setPage(max);
  }, [filtered.length, page]);

  const pageRows = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // none -> ascending -> descending -> none
  const toggleSort = (key) => {
    setSort((s) => {
      if (s.key !== key) return { key, dir: "asc" };
      if (s.dir === "asc") return { key, dir: "desc" };
      return { key: null, dir: null };
    });
    setPage(1);
  };

  const dirOf = (key) => (sort.key === key ? sort.dir : null);

  const sortTh = (key, label) => (
    <th
      className="sortable"
      aria-sort={
        dirOf(key) === "asc"
          ? "ascending"
          : dirOf(key) === "desc"
            ? "descending"
            : "none"
      }
      tabIndex={0}
      onClick={() => toggleSort(key)}
      onKeyDown={(e) => {
        if (e.key === "Enter") toggleSort(key);
      }}
    >
      {label}
      <SortIcon dir={dirOf(key)} />
    </th>
  );

  const scrollToList = () =>
    requestAnimationFrame(() => {
      listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

  // click a risk card: list shows exactly that level
  const pickRisk = (level) => {
    setRisks({
      High: level === "High" || level === "All",
      Medium: level === "Medium" || level === "All",
      Low: level === "Low" || level === "All",
    });
    setNotConfOnly(false);
    setDay("All");
    setSearch("");
    setPage(1);
    scrollToList();
  };

  const pickDay = (d) => {
    setDay((cur) => (cur === d ? "All" : d));
    setPage(1);
    scrollToList();
  };

  const exportCsv = () =>
    downloadCsv(
      "no-show-risk.csv",
      [
        "Risk",
        "Patient",
        "Phone",
        "Appointment",
        "Why",
        "Historical broken %",
        "Confirmation status",
      ],
      filtered.map((a) => [
        a.riskLevel,
        a.patientName,
        a.phone,
        fmtAppt(a.appointmentDate),
        (a.reasons || []).join(" · "),
        a.historicalBrokenPercentage,
        a.confirmationStatus,
      ]),
    );

  const s = data?.summary;
  const maxDay = Math.max(1, ...byDay.map((d) => d.total || 0));
  const hasPast = !!data && !!todayStr && dstr(data.startDate) < todayStr;

  const cards = s
    ? [
        {
          key: "total",
          label: "Appointments",
          value: s.totalAppointments,
          sub: "in the selected range",
          tip: TIPS.total,
          onClick: () => pickRisk("All"),
        },
        {
          key: "High",
          label: "High risk",
          value: s.high,
          sub: `${(s.highNotConfirmed ?? 0).toLocaleString()} not confirmed`,
          cls: "High",
          tip: TIPS.High,
          onClick: () => pickRisk("High"),
        },
        {
          key: "Medium",
          label: "Medium risk",
          value: s.medium,
          sub: "booked > 7 days ahead",
          cls: "Medium",
          tip: TIPS.Medium,
          onClick: () => pickRisk("Medium"),
        },
        {
          key: "Low",
          label: "Low risk",
          value: s.low,
          sub: "booked within 7 days",
          cls: "Low",
          tip: TIPS.Low,
          onClick: () => pickRisk("Low"),
        },
        {
          key: "exp",
          label: "Expected to break",
          value: `≈ ${(s.expectedBroken ?? 0).toLocaleString()}`,
          sub: "at this clinic's usual rates",
          tip: TIPS.expected,
        },
      ]
    : [];

  return (
    <div className="pf-card">
      <style>{AP_CSS}</style>
      <style>{`
        .ns-cards{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;margin-bottom:14px}
        .ns-card{background:#fff;border:1px solid #e5e7eb;border-radius:12px;padding:12px 14px;text-align:left}
        button.ns-card{cursor:pointer}
        button.ns-card:hover{box-shadow:0 4px 12px rgba(37,99,235,.15)}
        .ns-card.High{border-top:3px solid #ef4444}
        .ns-card.Medium{border-top:3px solid #f59e0b}
        .ns-card.Low{border-top:3px solid #10b981}
        .ns-l{display:block;font-size:12px;color:#475569}
        .ns-v{display:block;font-size:24px;font-weight:700;color:#0f172a;line-height:1.2}
        .ns-s{display:block;font-size:11px;color:#64748b}
        .ns-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;margin-bottom:14px}
        .ns-panel{border:1px solid #e5e7eb;border-radius:12px;padding:12px 14px;min-width:0}
        .ns-h{font-weight:700;font-size:15px;color:#0f172a;margin-bottom:2px}
        .ns-days{display:flex;gap:6px;align-items:flex-end;overflow-x:auto;padding:6px 2px 2px}
        .ns-day{border:0;background:transparent;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;min-width:34px;padding:2px 2px 4px;border-radius:6px}
        .ns-day.on{background:#eef2ff}
        .ns-day.past{opacity:.45}
        .ns-stack{display:flex;flex-direction:column-reverse;width:22px;height:96px;justify-content:flex-start}
        .ns-seg{width:100%}
        .ns-dl{font-size:10px;color:#64748b;white-space:nowrap}
        .ns-dn{font-size:10px;color:#0f172a;font-weight:700}
        .ns-filters{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0}
        .ns-chip{border:1px solid #d1d5db;background:#fff;border-radius:999px;padding:2px 12px;font-size:12px;font-weight:600;color:#475569;cursor:pointer}
        .ns-chip.High.on{background:#fee2e2;border-color:#ef4444;color:#b91c1c}
        .ns-chip.Medium.on{background:#fef3c7;border-color:#f59e0b;color:#b45309}
        .ns-chip.Low.on{background:#dcfce7;border-color:#10b981;color:#166534}
        .ns-sel{border:1px solid #d1d5db;border-radius:6px;padding:4px 8px;font-size:13px;background:#fff}
        .ns-chk{display:inline-flex;gap:6px;align-items:center;font-size:13px;color:#334155}
        @media (max-width:1199px){.ns-cards{grid-template-columns:repeat(3,minmax(0,1fr))}}
        @media (max-width:991px){.ns-two{grid-template-columns:minmax(0,1fr)}}
        @media (max-width:575px){.ns-cards{grid-template-columns:repeat(2,minmax(0,1fr))}}
      `}</style>

      <div className="pf-card-head">
        <div>
          <div className="pf-card-title">No-Show Risk</div>
          <div className="pf-card-sub">
            {data
              ? `${moment(data.startDate).format("MM/DD/YYYY")} – ${moment(data.endDate).format("MM/DD/YYYY")} (selected range) · risk from this clinic's own last 60 days before today`
              : "Which appointments are most likely to break?"}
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
          <Tooltip title="Refresh">
            <Button
              icon={<ReloadOutlined />}
              aria-label="Refresh"
              onClick={load}
              disabled={isLoading || !!rangeErr}
            />
          </Tooltip>
        </div>
      </div>

      {loadError && (
        <Alert
          className="m-3"
          type="error"
          showIcon
          message={loadError}
          action={
            <Button size="small" onClick={load}>
              Retry
            </Button>
          }
        />
      )}

      <div className="ap-body">
        {isLoading && !data ? (
          <Skeleton active paragraph={{ rows: 8 }} />
        ) : !data ? (
          !loadError &&
          !rangeErr && <div className="ap-note">No data for this range.</div>
        ) : (
          <div style={{ opacity: isLoading ? 0.6 : 1 }}>
            {/* cards */}
            <div className="ns-cards">
              {cards.map((c) => {
                const inner = (
                  <>
                    <span className="ns-l">{c.label}</span>
                    <span className="ns-v">
                      {typeof c.value === "number"
                        ? c.value.toLocaleString()
                        : c.value}
                    </span>
                    <span className="ns-s">{c.sub}</span>
                  </>
                );

                return (
                  <Tooltip key={c.key} title={c.tip}>
                    {c.onClick ? (
                      <button
                        type="button"
                        className={`ns-card ${c.cls || ""}`}
                        onClick={c.onClick}
                      >
                        {inner}
                      </button>
                    ) : (
                      <div className={`ns-card ${c.cls || ""}`}>{inner}</div>
                    )}
                  </Tooltip>
                );
              })}
            </div>

            <div className="ns-two">
              {/* why table */}
              <div className="ns-panel">
                <div className="ns-h">Why: broken rate in the last 60 days</div>
                <div className="ap-note" style={{ marginTop: 0 }}>
                  {data.basis?.description}
                </div>

                <div className="ap-tw">
                  <table className="ap-table" style={{ marginTop: 8 }}>
                    <thead>
                      <tr>
                        <th>Patient</th>
                        <th>Booked</th>
                        <th>Appointments</th>
                        <th>Broken</th>
                        <th>Level</th>
                      </tr>
                    </thead>
                    <tbody>
                      {groups.map((g) => (
                        <tr
                          key={`${g.newPatient}-${g.bookedMoreThan7DaysAhead}`}
                        >
                          <td>{g.newPatient ? "New" : "Existing"}</td>
                          <td>
                            {g.bookedMoreThan7DaysAhead
                              ? "> 7 days ahead"
                              : "within 7 days"}
                          </td>
                          <td>{(g.appointments ?? 0).toLocaleString()}</td>
                          <td title={`${g.broken} broken`}>
                            {g.brokenPercentage}%
                          </td>
                          <td>
                            <span className={`ap-badge ${g.riskLevel}`}>
                              {g.riskLevel}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* by day */}
              <div className="ns-panel">
                <div className="ns-h">By day (High / Medium / Low)</div>
                <div className="ap-note" style={{ marginTop: 0 }}>
                  Click a day to list its appointments.
                </div>

                {byDay.length === 0 ? (
                  <div className="ap-note">No appointments in this range.</div>
                ) : (
                  <div className="ns-days">
                    {byDay.map((d) => {
                      const ds = dstr(d.date);
                      const px = (n) => ((n || 0) / maxDay) * 96;

                      return (
                        <button
                          key={ds}
                          type="button"
                          className={`ns-day ${day === ds ? "on" : ""} ${todayStr && ds < todayStr ? "past" : ""}`}
                          title={`${moment(ds, "YYYY-MM-DD").format("ddd MMM D")}: ${d.total} appointments (High ${d.high}, Medium ${d.medium}, Low ${d.low})`}
                          onClick={() => pickDay(ds)}
                        >
                          <span className="ns-dn">{d.total}</span>
                          <span className="ns-stack">
                            <span
                              className="ns-seg"
                              style={{
                                height: px(d.high),
                                background: RISK_COLOR.High,
                              }}
                            />
                            <span
                              className="ns-seg"
                              style={{
                                height: px(d.medium),
                                background: RISK_COLOR.Medium,
                              }}
                            />
                            <span
                              className="ns-seg"
                              style={{
                                height: px(d.low),
                                background: RISK_COLOR.Low,
                              }}
                            />
                          </span>
                          <span className="ns-dl">
                            {moment(ds, "YYYY-MM-DD").format("ddd D")}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* list */}
            <div ref={listRef} style={{ scrollMarginTop: 80 }}>
              <div className="ns-h">
                Appointments to call first ({filtered.length.toLocaleString()})
                <Tooltip title="Sorted High risk first, unconfirmed first, then by time. Click a heading to sort.">
                  <InfoCircleOutlined className="ap-info" />
                </Tooltip>
              </div>

              {hasPast && (
                <div className="ap-note" style={{ marginTop: 0 }}>
                  Rows before today are greyed out: they are still Scheduled in
                  Open Dental, and their risk level means little for days
                  already over.
                </div>
              )}

              <div className="ns-filters" style={{
  display: "flex",
  justifyContent: "space-between",
}}>
                <div style={{
                  gap:"10px"
                }}>       {["High", "Medium", "Low"].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    className={`ns-chip ${lvl} ${risks[lvl] ? "on" : ""}`}
                    onClick={() => {
                      setRisks((r) => ({ ...r, [lvl]: !r[lvl] }));
                      setPage(1);
                    }}
                  >
                    {lvl}
                  </button>
                ))}

                <label className="ns-chk">
                  <input
                    type="checkbox"
                    checked={notConfOnly}
                    onChange={(e) => {
                      setNotConfOnly(e.target.checked);
                      setPage(1);
                    }}
                  />
                  Not confirmed only
                </label></div>
         
<div>   <button
                  type="button"
                  className="pf-btn-outline"
                  onClick={exportCsv}
                  disabled={filtered.length === 0}
                >
                  Export
                </button></div>
             
              </div>

              <div className="ap-tw">
                <table className="ap-table">
                  <thead>
                    <tr>
                      {sortTh("risk", "Risk")}
                      {sortTh("name", "Patient")}
                      {sortTh("phone", "Phone")}
                      {sortTh("appt", "Appointment")}
                      {sortTh("why", "Why")}
                      <th
                        className="sortable"
                        aria-sort={
                          dirOf("hist") === "asc"
                            ? "ascending"
                            : dirOf("hist") === "desc"
                              ? "descending"
                              : "none"
                        }
                        tabIndex={0}
                        onClick={() => toggleSort("hist")}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") toggleSort("hist");
                        }}
                      >
                        <Tooltip title={TIPS.history}>
                          <span>History</span>
                        </Tooltip>
                        <SortIcon dir={dirOf("hist")} />
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageRows.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="ap-empty">
                          No appointments match the filters.
                        </td>
                      </tr>
                    ) : (
                      pageRows.map((a) => {
                        const past = isPastRow(a);

                        return (
                          <tr
                            key={a.appointmentId}
                            className={past ? "ap-past" : ""}
                          >
                            <td>
                              <span className={`ap-badge ${a.riskLevel}`}>
                                {a.riskLevel}
                              </span>
                            </td>
                            <td>
                              <PatientNameLink
                                name={a.patientName}
                                onOpen={() => showPatient(a)}
                              />
                            </td>
                            <td>
                              {a.phone ? (
                                <a href={telHref(a.phone)}>{a.phone}</a>
                              ) : (
                                "—"
                              )}
                            </td>
                            <td title={fmtAppt(a.appointmentDate)}>
                              {apptLabel(a)}
                            </td>
                            <td>{(a.reasons || []).join(" · ")}</td>
                            <td>
                              {a.historicalBrokenPercentage != null
                                ? `${a.historicalBrokenPercentage}% broke`
                                : "—"}
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>

              {filtered.length > PAGE_SIZE && (
                <div className="ap-pager">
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
            </div>
          </div>
        )}
      </div>

      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />

      <SearchPatientOverview
        searchPatientOverviewModal={patientModal}
        setSearchPatientOverviewModal={setPatientModal}
        isOpd={false}
      />
    </div>
  );
};

export default NoShowRiskTab;
