import React, { useState, useRef, useEffect, useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  RecallIQ,
  resetTreatMentIQData,
} from "../../../redux/TreatMentRevenIqSlice/TreatMentRevenIqSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";

// ─── Patient Status Multi-Select Dropdown ────────────────────────────────────
const STATUS_OPTIONS = [
  { label: "Active", value: 0 },
  { label: "Inactive", value: 2 },
  { label: "NonPatient", value: 1 },
];

function PatientStatusDropdown({ selected, onChange }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const filtered = STATUS_OPTIONS.filter((o) =>
    o.label.toLowerCase().includes(search.toLowerCase()),
  );
  const toggleOption = (val) =>
    selected.includes(val)
      ? onChange(selected.filter((v) => v !== val))
      : onChange([...selected, val]);
  const toggleAll = () =>
    selected.length === STATUS_OPTIONS.length
      ? onChange([])
      : onChange(STATUS_OPTIONS.map((o) => o.value));
  const displayLabel =
    selected.length === 0
      ? "Select Status"
      : selected.length === STATUS_OPTIONS.length
        ? "All"
        : STATUS_OPTIONS.filter((o) => selected.includes(o.value))
            .map((o) => o.label)
            .join(", ");

  return (
    <div className="ps-dropdown-wrapper" ref={ref}>
      <div className="ps-pill-row">
        <div
          className={`ps-pill ${open ? "active" : ""}`}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="ps-pill-label">{displayLabel}</span>
          <svg
            className={`ps-chevron ${open ? "up" : ""}`}
            viewBox="0 0 10 6"
            width="10"
            height="6"
          >
            <path
              d="M0 0L5 6L10 0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </div>
        {selected.length > 0 && (
          <button className="ps-clear-btn" onClick={() => onChange([])}>
            ✕
          </button>
        )}
      </div>
      {open && (
        <div className="ps-dropdown-panel">
          <div className="ps-search-row">
            <svg viewBox="0 0 16 16" width="14" height="14">
              <circle
                cx="6"
                cy="6"
                r="4.5"
                fill="none"
                stroke="#aaa"
                strokeWidth="1.5"
              />
              <line
                x1="9.5"
                y1="9.5"
                x2="14"
                y2="14"
                stroke="#aaa"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <input
              className="ps-search-input"
              placeholder="Search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
            {search && (
              <button className="ps-search-clear" onClick={() => setSearch("")}>
                ✕
              </button>
            )}
          </div>
          <div className="ps-option" onClick={toggleAll}>
            <input
              type="checkbox"
              readOnly
              checked={selected.length === STATUS_OPTIONS.length}
              className="ps-checkbox"
            />
            <span>Select all</span>
          </div>
          {filtered.map((opt) => (
            <div
              key={opt.value}
              className={`ps-option ${selected.includes(opt.value) ? "selected" : ""}`}
              onClick={() => toggleOption(opt.value)}
            >
              <input
                type="checkbox"
                readOnly
                checked={selected.includes(opt.value)}
                className="ps-checkbox"
              />
              <span>{opt.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Date Range Input ─────────────────────────────────────────────────────────
function DateRangeInput({
  startDate,
  endDate,
  onStartChange,
  onEndChange,
  showClock,
}) {
  return (
    <div className="date-range-box">
      <input
        type="date"
        value={startDate}
        onChange={(e) => onStartChange(e.target.value)}
        className="date-input"
      />
      <span className="date-to">to</span>
      <input
        type="date"
        value={endDate}
        onChange={(e) => onEndChange(e.target.value)}
        className="date-input"
      />
      {showClock && (
        <button className="clock-btn" title="Quick date select">
          <svg viewBox="0 0 16 16" width="14" height="14" fill="none">
            <circle cx="8" cy="8" r="6.5" stroke="#6b7280" strokeWidth="1.4" />
            <path
              d="M8 4.5v3.8l2.5 1.5"
              stroke="#6b7280"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </div>
  );
}

function formatDate(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d)) return iso;

  return d.toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
}
// ─── Results Table ────────────────────────────────────────────────────────────
function ResultsTable({ data, loading, onRowAction }) {
  const [filter, setFilter] = useState("");
  const filtered = data.filter((r) => {
    const q = filter.toLowerCase();
    const name = (r.name || "").toLowerCase();
    const dateDue = (r.dateDue || "").toLowerCase();
    const lastVisit = (r.lastVisit || "").toLowerCase();
    return name.includes(q) || dateDue.includes(q) || lastVisit.includes(q);
  });

  return (
    <div className="results-section">
      <div className="results-actions-bar">
        <div className="results-search-row">
          <span className="results-search-label">Search:</span>
          <input
            className="results-search-input"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter results…"
          />
        </div>
      </div>
      <div className="table-wrapper">
        <table className="results-table">
          <thead>
            <tr>
              <th style={{ width: 36 }}>
                <input type="checkbox" />
              </th>
              <th>NAME</th>
              <th>DUE DATE</th>
              <th>LAST VISIT</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5} className="state-cell">
                  <div className="spinner" />
                  <span>Searching patients…</span>
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="state-cell">
                  No results found.
                </td>
              </tr>
            ) : (
              filtered.map((row, idx) => {
                const name = row.name || "—";
                const initials = name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();
                return (
                  <tr key={row.id ?? idx} className="result-row">
                    <td>
                      <input type="checkbox" />
                    </td>
                    <td>
                      <div className="patient-name-cell">
                        <div className="patient-avatar">{initials}</div>
                        <span
                          className="patient-name-link"
                          onClick={() => onRowAction(row)}
                        >
                          {name}
                        </span>
                      </div>
                    </td>
                    <td className="date-cell">{formatDate(row.dateDue)}</td>
                    <td className="date-cell">{formatDate(row.lastVisit)}</td>
                    <td>
                      <button
                        className="undo-btn"
                        onClick={() => onRowAction(row)}
                        title="View patient"
                      >
                        ↩
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// Main Component
// ═══════════════════════════════════════════════════════════════════════════════
const Recall = () => {
  const dispatch = useDispatch();
  const {
    inputFields: clinicId,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    setPatientInputFields,
  } = useContext(Context);

  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);

  const sliceState = useSelector((state) => state.treatMentRevenIQSlices);
  const RecallIQData = sliceState?.RecallIQData ?? [];
  const isLoadingRecallIQData = sliceState?.isLoadingRecallIQData ?? false;

  // ── Filter state ──────────────────────────────────────────────────────────
  const [patStatus, setPatStatus] = useState([0]); // default: Inactive (value 2)

  const [notOnRecall, setNotOnRecall] = useState(false);

  // Recall Due date range
  const [recallStartDate, setRecallStartDate] = useState(startDate || "");
  const [recallEndDate, setRecallEndDate] = useState(endDate || "");

  // Last Visit date range — only active when notOnRecall is true
  const [lastVisitStartDate, setLastVisitStartDate] = useState("");
  const [lastVisitEndDate, setLastVisitEndDate] = useState("");

  const [searched, setSearched] = useState(false);

  useEffect(() => {
    return () => {
      dispatch(resetTreatMentIQData());
    };
  }, []);

  const handleSearch = () => {
    if (!clinicId) return;
    setSearched(true);

    const payload = {
      ClinicId: clinicId,
      patStatus: patStatus,
      tpStatus: 0,
      startDate: recallStartDate,
      endDate: recallEndDate,
      NotOnRecall: notOnRecall ? true : false,
      ...(notOnRecall && {
        lastVisitStartDate,
        lastVisitEndDate,
      }),
    };

    dispatch(RecallIQ(payload));
  };

  const rows = Array.isArray(RecallIQData) ? RecallIQData : [];
  const totalFound = rows.length;
  const isLoading = isLoadingRecallIQData === true;
  // patStatus default [0] = Active

  return (
    <div className="tiq-root">
      <style>{`
        .tiq-root {
          font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 13px;
          color: #007bff;
          background: #f1f5f9;
          min-height: 100vh;
          padding: 20px;
          box-sizing: border-box;
        }

        /* ── Search Card ── */
        .search-card {
          background: #fff;
          border-radius: 10px;
          box-shadow: 0 1px 4px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04);
          margin-bottom: 16px;
          border: 1px solid #e2e8f0;
        }
        .search-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 20px;
          border-bottom: 1px solid #e2e8f0;
        }
        .search-card-title {
          font-size: 15px;
          font-weight: 700;
          margin: 0;
          color: #0f172a;
        }
        .help-btn {
          background: #007bff;
          border: none;
          border-radius: 50%;
          width: 26px;
          height: 26px;
          color: white;
          font-weight: 700;
          font-size: 12px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .search-card-body { padding: 16px 20px 20px; }

        /* ── Filter rows ── */
        .filter-row {
          display: flex;
          gap: 24px;
          flex-wrap: wrap;
          align-items: flex-end;
          margin-bottom: 14px;
        }
        .filter-block {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .filter-block-label {
          font-size: 11.5px;
          font-weight: 600;
          color: #4c4e50;
          white-space: nowrap;
        }
        .inline-check-block {
          display: flex;
          align-items: center;
          gap: 7px;
          padding-bottom: 2px;
        }
        .inline-check-block input[type="checkbox"] {
          accent-color: #007bff;
          width: 14px;
          height: 14px;
          cursor: pointer;
          margin: 0;
        }
        .inline-check-block label {
          font-size: 13px;
          color: #374151;
          cursor: pointer;
          user-select: none;
        }

        /* ── Patient Status Dropdown ── */
        .ps-dropdown-wrapper { position: relative; }
        .ps-pill-row { display: flex; align-items: center; gap: 6px; }
        .ps-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          border: 1.5px solid #cbd5e1;
          border-radius: 6px;
          padding: 6px 12px;
          cursor: pointer;
          background: #fff;
          font-size: 13px;
          color: #374151;
          user-select: none;
          transition: border-color 0.15s;
          min-width: 150px;
        }
        .ps-pill:hover { border-color: #94a3b8; }
        .ps-pill.active { border-color: #007bff; }
        .ps-pill-label { flex: 1; }
        .ps-chevron { transition: transform 0.2s; flex-shrink: 0; color: #64748b; }
        .ps-chevron.up { transform: rotate(180deg); }
        .ps-clear-btn { border: none; background: none; color: #9ca3af; cursor: pointer; font-size: 12px; }
        .ps-dropdown-panel {
          position: absolute;
          top: calc(100% + 4px);
          left: 0;
          z-index: 999;
          background: #fff;
          border: 1.5px solid #e2e8f0;
          border-radius: 8px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.12);
          min-width: 210px;
          animation: dropIn 0.15s ease;
        }
        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .ps-search-row {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 10px;
          border-bottom: 1px solid #f1f5f9;
        }
        .ps-search-input { border: none; outline: none; font-size: 13px; flex: 1; background: transparent; color: #374151; }
        .ps-search-clear { border: none; background: none; color: #9ca3af; cursor: pointer; font-size: 11px; }
        .ps-option {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 12px;
          cursor: pointer;
          font-size: 13px;
          color: #374151;
          transition: background 0.1s;
        }
        .ps-option:hover { background: #f8fafc; }
        .ps-option.selected { background: #eff6ff; color: #007bff; font-weight: 500; }
        .ps-checkbox { accent-color: #007bff; width: 14px; height: 14px; cursor: pointer; }

        /* ── Date Range Box ── */
        .date-range-box {
          display: flex;
          align-items: center;
          gap: 8px;
          border: 1.5px solid #cbd5e1;
          border-radius: 6px;
          padding: 6px 10px;
          background: #fff;
          transition: border-color 0.15s;
        }
        .date-range-box:focus-within { border-color: #007bff; }
        .date-input {
          border: none;
          outline: none;
          font-size: 13px;
          color: #374151;
          background: transparent;
          cursor: pointer;
          min-width: 110px;
        }
        .date-to { color: #94a3b8; font-size: 12px; }
        .clock-btn {
          border: none;
          background: none;
          cursor: pointer;
          padding: 0;
          display: flex;
          align-items: center;
          opacity: 0.7;
          transition: opacity 0.15s;
        }
        .clock-btn:hover { opacity: 1; }

     
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── Footer ── */
        .search-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 16px;
          padding-top: 14px;
          border-top: 1px solid #f1f5f9;
        }
        .patients-found { font-size: 13px; color: #64748b; }
        .patients-found strong { color: #0f172a; font-weight: 700; }
        .search-btn {
          background: #007bff;
          color: #fff;
          border: none;
          border-radius: 6px;
          padding: 9px 32px;
          font-size: 13.5px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s, transform 0.1s;
          letter-spacing: 0.01em;
        }
        .search-btn:hover:not(:disabled) { background: #007bff; }
        .search-btn:active:not(:disabled) { transform: scale(0.98); }
        .search-btn:disabled { background: #94a3b8; cursor: not-allowed; }

        /* ── Results ── */
        .results-section {
          background: #fff;
          border-radius: 10px;
          box-shadow: 0 1px 4px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04);
          overflow: hidden;
          border: 1px solid #e2e8f0;
        }
        .results-actions-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px 16px;
          border-bottom: 1px solid #e2e8f0;
          background: #f8fafc;
        }
        .results-search-row { display: flex; align-items: center; gap: 8px; }
        .results-search-label { font-size: 13px; color: #64748b; }
        .results-search-input {
          border: 1.5px solid #e2e8f0;
          border-radius: 6px;
          padding: 5px 10px;
          font-size: 13px;
          outline: none;
          transition: border-color 0.15s;
          width: 180px;
        }
        .results-search-input:focus { border-color: #007bff; }

        /* ── Table ── */
        .table-wrapper { overflow-x: auto; }
        .results-table { width: 100%; border-collapse: collapse; font-size: 13px; }
        .results-table thead tr { background: #f8fafc; }
        .results-table th {
          padding: 10px 14px;
          text-align: left;
          font-size: 11px;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          white-space: nowrap;
          border-bottom: 1.5px solid #e2e8f0;
        }
        .results-table td {
          padding: 11px 14px;
          border-bottom: 1px solid #f1f5f9;
          color: #374151;
          vertical-align: middle;
        }
        .result-row:last-child td { border-bottom: none; }
        .result-row:hover { background: #f8fafc; }
        .patient-name-cell { display: flex; align-items: center; gap: 9px; }
        .patient-avatar {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #dbeafe;
          color: #007bff;
          font-size: 11px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          text-transform: uppercase;
        }
        .patient-name-link {
          font-weight: 500;
          color: #007bff
          cursor: pointer;
        }
        .patient-name-link:hover { text-decoration: underline; }
        .date-cell { color: #64748b; white-space: nowrap; }
        .services-cell { color: #374151; max-width: 180px; }
        .amount-cell { font-weight: 600; color: #0f172a; text-align: right; }
        .undo-btn {
          border: none;
          background: #f1f5f9;
          border-radius: 50%;
          width: 28px;
          height: 28px;
          cursor: pointer;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s;
        }
        .undo-btn:hover { background: #e2e8f0; }
        .state-cell { text-align: center; padding: 40px 0; color: #94a3b8; font-size: 14px; }
        .spinner {
          display: inline-block;
          width: 18px;
          height: 18px;
          border: 2px solid #e2e8f0;
          border-top-color: #007bff;
          border-radius: 50%;
          animation: spin 0.7s linear infinite;
          vertical-align: middle;
          margin-right: 8px;
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      {/* ── SEARCH CARD ─────────────────────────────────────────────────── */}
      <div className="search-card">
        <div className="search-card-header">
          <h2 className="search-card-title">Search</h2>
          <button className="help-btn" title="Help">
            ?
          </button>
        </div>

        <div className="search-card-body">
          {/* Row 1: Patient Status · Recall Due · Not on Recall */}
          <div className="filter-row">
            {/* Patient Status */}
            <div className="filter-block">
              <span className="filter-block-label">Patient Status</span>
              <PatientStatusDropdown
                selected={patStatus}
                onChange={setPatStatus}
              />
            </div>

            {/* Recall Due date range */}
            <div className="filter-block">
              <span className="filter-block-label">Recall Due</span>
              <DateRangeInput
                startDate={recallStartDate}
                endDate={recallEndDate}
                onStartChange={setRecallStartDate}
                onEndChange={setRecallEndDate}
                // showClock={true}
              />
            </div>

            {/* Not on Recall checkbox — aligned to bottom of row */}
            <div
              className="filter-block"
              style={{ justifyContent: "flex-end" }}
            >
              <div className="inline-check-block">
                <input
                  type="checkbox"
                  id="notOnRecall"
                  checked={notOnRecall}
                  onChange={(e) => setNotOnRecall(e.target.checked)}
                />
                <label htmlFor="notOnRecall">Not on recall</label>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="search-footer">
            {searched && !isLoading ? (
              <span className="patients-found">
                <strong>{totalFound.toLocaleString()}</strong> patients found
              </span>
            ) : (
              <span />
            )}
            <button
              className="search-btn"
              onClick={handleSearch}
              disabled={isLoading}
            >
              {isLoading ? "Searching…" : "Search"}
            </button>
          </div>
        </div>
      </div>

      {/* ── RESULTS TABLE ───────────────────────────────────────────────── */}
      {searched && (
        <ResultsTable
          data={rows}
          loading={isLoading}
          onRowAction={(row) => {
            setPatientInputFields(row.id);
            setSearchPatientOverviewModal(true);
          }}
        />
      )}

      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        isOpd={false}
      />
    </div>
  );
};

export default Recall;
