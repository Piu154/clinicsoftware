import React, {
  useState,
  useRef,
  useEffect,
  useContext,
  useCallback,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  treatMentRevenIQ,
  resetTreatMentIQData,
  fetchProcCode,
} from "../../../redux/TreatMentRevenIqSlice/TreatMentRevenIqSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { Button } from "react-bootstrap";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import * as XLSX from "xlsx";
import { fetchAddTag } from "../../../redux/tagSlice/AddTagSlice";
import NPSeenTag from "../../../components/Popup_Modals/NPSeenTag";

import { toast } from "react-toastify";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";
import { DateShortcutDropdown } from "./DateShortcutDropdown";
import moment from "moment";
import HelpMessage from "../../../components/common/HelpMessage";

// ─── Patient Status Multi-Select Dropdown ────────────────────────────────────
const STATUS_OPTIONS = [
  { label: "Active", value: 0 },
  { label: "Inactive", value: 2 },
  { label: "NonPatient", value: 1 },
];

const SearchIcon = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" style={{ flexShrink: 0 }}>
    <circle cx="6" cy="6" r="4.5" fill="none" stroke="#98a2b3" strokeWidth="1.5" />
    <line
      x1="9.5"
      y1="9.5"
      x2="14"
      y2="14"
      stroke="#98a2b3"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const Chevron = ({ open }) => (
  <svg
    className={`ps-chevron ${open ? "up" : ""}`}
    viewBox="0 0 10 6"
    width="10"
    height="6"
  >
    <path d="M0 0L5 6L10 0" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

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
          <Chevron open={open} />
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
            <SearchIcon />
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

// ─── Proc Codes Multi-Select Dropdown ────────────────────────────────────────
function ProcCodesDropdown({ options, selected, onChange }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef();
  const listRef = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    if (open && listRef.current) listRef.current.scrollTop = 0;
  }, [open]);

  const filtered = options.filter((o) => {
    const q = search.toLowerCase();
    return (
      (o.procCode || "").toLowerCase().includes(q) ||
      (o.descript || "").toLowerCase().includes(q)
    );
  });

  const toggleOption = (code) =>
    selected.includes(code)
      ? onChange(selected.filter((v) => v !== code))
      : onChange([...selected, code]);

  const toggleAll = () =>
    selected.length === options.length
      ? onChange([])
      : onChange(options.map((o) => o.procCode));

  const displayLabel =
    selected.length === 0
      ? "Any Service"
      : selected.length <= 2
        ? selected.join(", ")
        : `${selected.slice(0, 2).join(", ")} +${selected.length - 2}`;

  return (
    <div className="ps-dropdown-wrapper" ref={ref}>
      <div className="ps-pill-row">
        <div
          className={`ps-pill ${open ? "active" : ""}`}
          onClick={() => setOpen((v) => !v)}
          style={{ minWidth: 180 }}
        >
          <span className="ps-pill-label">{displayLabel}</span>
          <Chevron open={open} />
        </div>
        {selected.length > 0 && (
          <button
            className="ps-clear-btn"
            title="Clear selection"
            onClick={(e) => {
              e.stopPropagation();
              onChange([]);
            }}
          >
            ✕
          </button>
        )}
      </div>

      {open && (
        <div className="ps-dropdown-panel">
          <div className="ps-search-row">
            <SearchIcon />
            <input
              className="ps-search-input"
              placeholder="Search code or description…"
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

          {!search && (
            <div className="ps-option" onClick={toggleAll}>
              <input
                type="checkbox"
                readOnly
                className="ps-checkbox"
                checked={selected.length === options.length}
                ref={(el) => {
                  if (el)
                    el.indeterminate =
                      selected.length > 0 && selected.length < options.length;
                }}
              />
              <span style={{ fontWeight: 500 }}>
                {selected.length === options.length ? "Deselect all" : "Select all"}
              </span>
              <span style={{ marginLeft: "auto", fontSize: 11, color: "#98a2b3" }}>
                {options.length} codes
              </span>
            </div>
          )}

          <div ref={listRef} style={{ maxHeight: 240, overflowY: "auto" }}>
            {filtered.length === 0 ? (
              <div
                style={{
                  padding: "12px 14px",
                  fontSize: 12,
                  color: "#98a2b3",
                  textAlign: "center",
                }}
              >
                No codes match "{search}"
              </div>
            ) : (
              filtered.map((opt) => (
                <div
                  key={opt.procCode}
                  className={`ps-option ${selected.includes(opt.procCode) ? "selected" : ""}`}
                  onClick={() => toggleOption(opt.procCode)}
                >
                  <input
                    type="checkbox"
                    readOnly
                    checked={selected.includes(opt.procCode)}
                    className="ps-checkbox"
                  />
                  <span
                    style={{
                      fontWeight: 600,
                      flexShrink: 0,
                      minWidth: 60,
                      fontSize: 12,
                    }}
                  >
                    {opt.procCode}
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      color: selected.includes(opt.procCode) ? "#1d4ed8" : "#667085",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {/* {opt.descript} */}
                  </span>
                </div>
              ))
            )}
          </div>

          <div
            style={{
              padding: "8px 12px",
              borderTop: "1px solid #eaecf0",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 11,
              color: "#667085",
            }}
          >
            <span>
              {selected.length > 0 ? (
                <>
                  <strong style={{ color: "#1d4ed8" }}>{selected.length}</strong>{" "}
                  selected
                </>
              ) : (
                `${filtered.length} of ${options.length} codes`
              )}
            </span>
            {selected.length > 0 && (
              <button
                onClick={() => onChange([])}
                style={{
                  border: "none",
                  background: "none",
                  color: "#d92d20",
                  fontSize: 11,
                  cursor: "pointer",
                  padding: 0,
                }}
              >
                Clear all
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── TP Status Radio Group ────────────────────────────────────────────────────
function TpStatusGroup({ value, onChange }) {
  const options = [
    {
      label: "Active Treatment Plan",
      value: 1,
      sub: "Make sure Treatment Plan Ignore service codes are up-to-date",
    },
    { label: "Saved Treatment Plans", value: 0 },
    { label: "Both Active and Saved Treatment Plans", value: 9 },
  ];
  return (
    <div className="tp-group">
      {options.map((opt) => (
        <label
          key={opt.value}
          className={`tp-radio-label ${value === opt.value ? "is-on" : ""}`}
        >
          <input
            type="radio"
            name="tpStatus"
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            className="tp-radio"
          />
          <span className="tp-radio-text">
            {opt.label}
            {opt.sub && (
              <span className="tp-sub-text">
                {opt.sub} <span className="tp-gear">⚙</span>
              </span>
            )}
          </span>
        </label>
      ))}
    </div>
  );
}

function DateRangeFilter({
  startDate,
  endDate,
  enabled,
  onToggle,
  onStartChange,
  onEndChange,
  onShortcutSelect,
}) {
  const toDisplay = (date) => {
    const m = moment(date, ["MM-DD-YYYY", "YYYY-MM-DD", moment.ISO_8601], true);
    return m.isValid() ? m.format("MM-DD-YYYY") : "";
  };

  const toInputValue = (date) => {
    const m = moment(date, ["MM-DD-YYYY", "YYYY-MM-DD", moment.ISO_8601], true);
    return m.isValid() ? m.format("YYYY-MM-DD") : "";
  };

  const startPickerRef = useRef();
  const endPickerRef = useRef();

  const handleStartChange = (val) => {
    const m = moment(val, "YYYY-MM-DD", true);
    if (m.isValid()) onStartChange(m.format("MM-DD-YYYY"));
  };

  const handleEndChange = (val) => {
    const m = moment(val, "YYYY-MM-DD", true);
    if (m.isValid()) onEndChange(m.format("MM-DD-YYYY"));
  };

  const hiddenPicker = (enabled) => ({
    position: "absolute",
    right: 0,
    width: 22,
    opacity: 0,
    pointerEvents: enabled ? "all" : "none",
    cursor: "pointer",
    border: "none",
    outline: "none",
  });

  return (
    <div className={`date-range-wrapper ${!enabled ? "disabled" : ""}`}>
      <div style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
        <span
          className="date-input"
          style={{ cursor: enabled ? "pointer" : "default", minWidth: 90 }}
          onClick={() => enabled && startPickerRef.current?.showPicker?.()}
        >
          {toDisplay(startDate) || "MM-DD-YYYY"}
        </span>
        <input
          ref={startPickerRef}
          type="date"
          value={toInputValue(startDate)}
          onChange={(e) => handleStartChange(e.target.value)}
          disabled={!enabled}
          style={hiddenPicker(enabled)}
        />
      </div>

      <span className="date-to">to</span>

      <div style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
        <span
          className="date-input"
          style={{ cursor: enabled ? "pointer" : "default", minWidth: 90 }}
          onClick={() => enabled && endPickerRef.current?.showPicker?.()}
        >
          {toDisplay(endDate) || "MM-DD-YYYY"}
        </span>
        <input
          ref={endPickerRef}
          type="date"
          value={toInputValue(endDate)}
          onChange={(e) => handleEndChange(e.target.value)}
          disabled={!enabled}
          style={hiddenPicker(enabled)}
        />
      </div>

      {onShortcutSelect && <DateShortcutDropdown onSelect={onShortcutSelect} />}
    </div>
  );
}

const PAGE_SIZE = 10;

function Pagination({ total, currentPage, onPageChange }) {
  const totalPages = Math.ceil(total / PAGE_SIZE);
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 4) pages.push("...");
      const start = Math.max(2, currentPage - 2);
      const end = Math.min(totalPages - 1, currentPage + 2);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 3) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="pagination-bar">
      <span className="pagination-info">
        Showing {Math.min((currentPage - 1) * PAGE_SIZE + 1, total)}–
        {Math.min(currentPage * PAGE_SIZE, total)} of {total}
      </span>
      <div className="pagination-controls">
        <button
          className="page-btn"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          title="First"
        >
          «
        </button>
        <button
          className="page-btn"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          title="Previous"
        >
          ‹
        </button>
        {getPages().map((p, i) =>
          p === "..." ? (
            <span key={`ellipsis-${i}`} className="page-ellipsis">
              …
            </span>
          ) : (
            <button
              key={p}
              className={`page-btn ${p === currentPage ? "active" : ""}`}
              onClick={() => onPageChange(p)}
            >
              {p}
            </button>
          ),
        )}
        <button
          className="page-btn"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          title="Next"
        >
          ›
        </button>
        <button
          className="page-btn"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          title="Last"
        >
          »
        </button>
      </div>
    </div>
  );
}

function ResultsTable({
  data,
  loading,
  isLoading,
  onRowAction,
  addTagData,
  clinicId,
}) {
  const [isLoadingLocal, setIsLoadingLocal] = useState(false);
  const [filter, setFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const gridRef = useRef();
  const { inputFields, startDate, endDate } = useContext(Context);
  const [selectedRows, setSelectedRows] = useState([]);
  const [tags, setTags] = useState([]);
  const [hasSelection, setHasSelection] = useState(false);

  const filtered = data.filter((r) => {
    const q = filter.toLowerCase();
    const name = (r.patientName || "").toLowerCase();
    const svc = (r.procCodes || "").toLowerCase();
    const date = (r.date || "").toLowerCase();
    return name.includes(q) || svc.includes(q) || date.includes(q);
  });

  const dispatch = useDispatch();

  const filterValidTags = (tagData, clinicId) => {
    if (!Array.isArray(tagData)) return [];
    const seenTagNames = new Set();
    const uniqueTags = [];
    for (const tag of tagData) {
      const isValidTag =
        tag.isActive && (tag.clinicId === clinicId || tag.clinicId === 0);
      if (isValidTag && !seenTagNames.has(tag.tagName)) {
        seenTagNames.add(tag.tagName);
        uniqueTags.push(tag);
      }
    }
    return uniqueTags;
  };

  const globalTags = filterValidTags(addTagData, clinicId);

  const handleAssignData = async () => {
    if (tags.length === 0) {
      toast.error("Please select at least one tag.", { position: "top-right" });
      return;
    }
    if (selectedRows.length === 0) {
      toast.error("Please select at least one patient.", {
        position: "top-right",
      });
      return;
    }

    const patId = [...new Set(selectedRows.map((row) => row.id))];
    setIsLoadingLocal(true);

    try {
      const response = await axiosInstance.post(
        `/api/Patient/postassigntag/${clinicId}/tag/${tags[0]?.id}/${tags[0]?.name}`,
        patId,
      );

      if (response?.data?.status?.isSuccess) {
        toast.success("Tag Added Successfully for all patients", {
          position: "top-right",
        });
        setSelectedRows([]);
        setTags([]);
        setHasSelection(false);
      } else {
        toast.error("Failed to Add Tag", { position: "top-right" });
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong", { position: "top-right" });
    } finally {
      setIsLoadingLocal(false);
    }
  };

  const toggleRow = (row) => {
    setSelectedRows((prev) => {
      const next = prev.find((r) => r.id === row.id)
        ? prev.filter((r) => r.id !== row.id)
        : [...prev, row];
      setHasSelection(next.length > 0);
      return next;
    });
  };

  const toggleAll = (pageRows) => {
    const allSelected = pageRows.every((r) =>
      selectedRows.find((s) => s.id === r.id),
    );
    setSelectedRows((prev) => {
      const next = allSelected
        ? prev.filter((r) => !pageRows.find((p) => p.id === r.id))
        : [...prev, ...pageRows.filter((r) => !prev.find((s) => s.id === r.id))];
      setHasSelection(next.length > 0);
      return next;
    });
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const pageRows = filtered.slice(startIdx, startIdx + PAGE_SIZE);

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `TreatmentIQ Excel exported: ${startDate} to ${endDate}`,
      }),
    );
    const exportRows = filtered.map((row) => ({
      Name: row.patientName || row.name || "—",
      Date: row.date || row.treatDate || "",
      "Service: Tooth / Surface": row.procCodes || row.services || "—",
      Amount: row.amount ?? row.total ?? 0,
    }));
    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "TreatmentIQ");
    XLSX.writeFile(workbook, "TreatmentIQReport.csv", { bookType: "csv" });
  }, [filtered, inputFields, startDate, endDate, dispatch]);

  return (
    <div className="results-section">
      <div className="results-actions-bar">
        <div className="results-search-row">
          <div className="results-search-box">
            <SearchIcon />
            <input
              className="results-search-input"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter results…"
            />
          </div>
        </div>

        <div className="results-tools">
          <span className="results-count">
            {filtered.length} {filtered.length === 1 ? "patient" : "patients"}
          </span>
          {selectedRows.length > 0 && (
            <span className="results-chip">{selectedRows.length} selected</span>
          )}
          <div className="tag-select-wrap">
            <NPSeenTag
              selectedTags={tags}
              setSelectedTags={setTags}
              clinicId={clinicId}
              mergeTag={globalTags}
              customStyle={{ marginTop: "0px" }}
              disabled={!hasSelection}
            />
          </div>
          <button
            type="button"
            className="btn btn-primary tiq-btn"
            onClick={handleAssignData}
            disabled={isLoadingLocal || !hasSelection}
          >
            {isLoadingLocal ? (
              <span className="spinner-border spinner-border-sm" />
            ) : (
              "Assign Tag"
            )}
          </button>

          <Button onClick={onBtnExport} className="tiq-btn tiq-btn-outline">
            Export
          </Button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="results-table">
          <thead>
            <tr>
              <th style={{ width: 40 }}>
                <input
                  type="checkbox"
                  className="tiq-check"
                  checked={
                    pageRows.length > 0 &&
                    pageRows.every((r) => selectedRows.some((s) => s.id === r.id))
                  }
                  onChange={() => toggleAll(pageRows)}
                />
              </th>
              <th>Name</th>
              <th>Date</th>
              <th>Service: Tooth / Surface</th>
              <th style={{ textAlign: "right" }}>Amount</th>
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
            ) : pageRows.length === 0 ? (
              <tr>
                <td colSpan={5} className="state-cell">
                  No patients match these filters. Try widening the date range or clearing services.
                </td>
              </tr>
            ) : (
              pageRows.map((row, idx) => {
                const name = row.patientName || row.name || "—";
                const date = row.date || row.treatDate || "";
                const services = row.procCodes || row.services || "—";
                const amount = row.amount ?? row.total ?? 0;
                const initials = name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();
                const isSel = selectedRows.some((r) => r.id === row.id);
                return (
                  <tr
                    key={row.id ?? startIdx + idx}
                    className={`result-row ${isSel ? "is-selected" : ""}`}
                  >
                    <td>
                      <input
                        type="checkbox"
                        className="tiq-check"
                        checked={isSel}
                        onChange={() => toggleRow(row)}
                      />
                    </td>
                    <td style={{ maxWidth: 220 }}>
                      <div className="patient-name-cell">
                        <div className="patient-avatar">{initials}</div>
                        <span className="patient-name" onClick={() => onRowAction(row)}>
                          {name}
                        </span>
                      </div>
                    </td>
                    <td className="date-cell">{date}</td>
                    <td className="services-cell" style={{ maxWidth: 220 }}>
                      {services}
                    </td>
                    <td className="amount-cell">${Number(amount).toLocaleString()}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {!loading && (
        <Pagination
          total={filtered.length}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
const TreatmentIQSearch = () => {
  const dispatch = useDispatch();
  const {
    inputFields: clinicId,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    setPatientInputFields,
    isModalOpen,
    setIsModalOpen,
    msg,
    setMsg,
    inputFields,
  } = useContext(Context);
  const { addTagData } = useSelector((state) => state.addTagSlices);
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);

  const sliceState = useSelector((state) => state.treatMentRevenIQSlices);
  const treatMentIQData = sliceState?.treatMentIQData ?? [];
  const ProcCodeData = sliceState?.ProcCodeData ?? [];
  const isLoadingTreatMentIQData = sliceState?.isLoadingTreatMentIQData ?? false;
  const isErrorTreatMentIQData = sliceState?.isErrorTreatMentIQData ?? null;

  const [patStatus, setPatStatus] = useState([0]);
  const [tpStatus, setTpStatus] = useState(9);
  const [dateEnabled, setDateEnabled] = useState(true);
  const [searched, setSearched] = useState(false);
  const [selectedProcCodes, setSelectedProcCodes] = useState([]);
  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };
  useEffect(() => {
    return () => {
      dispatch(resetTreatMentIQData());
    };
  }, []);

  useEffect(() => {
    dispatch(fetchProcCode(clinicId));
  }, [clinicId]);
  useEffect(() => {
    if (clinicId) {
      dispatch(fetchAddTag({ clinicId, Inactive: false }));
    }
  }, [clinicId, dispatch]);

  const treatmentIQHelpText = (
    <>
      <h5>TreatmentIQ – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        The TreatmentIQ screen helps identify patients with unfinished treatment
        plans within a selected date range. You can filter by patient status,
        treatment plan type, and specific procedure codes to quickly locate
        treatment opportunities and follow-up cases.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Patient Status:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        Use the Patient Status dropdown to filter patients by status.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Examples:</strong>
      </div>
      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>Active</li>
        <li>Inactive</li>
        <li>Non-Patient</li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        Only patients matching the selected status will appear in the results.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Date Range:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        Select the date range used to search treatment plans.
      </div>

      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>The system returns treatment plans during the selected period.</li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Services:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        Use the Services filter to narrow results by procedure codes.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Features:</strong>
      </div>
      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>Search by procedure code or description</li>
        <li>Select individual codes</li>
        <li>Use Select All to include all services</li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Examples:</strong>
      </div>
      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>D1110 – Adult Prophylaxis</li>
        <li>D0210 – Intraoral X-rays</li>
        <li>D0150 – Comprehensive Oral Evaluation</li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        If no services are selected, all services are included.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Unfinished Treatment:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        Choose which unfinished treatment plans to include:
      </div>

      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>
          <strong>Active Treatment Plan:</strong> Returns procedures currently
          assigned to the patient&apos;s active treatment plan.
        </li>
        <li>
          <strong>Saved Treatment Plans:</strong> Returns procedures saved in
          inactive or previously saved treatment plans.
        </li>
        <li>
          <strong>Both Active And Saved Treatment Plans:</strong> Includes
          procedures from both active and saved treatment plans.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Results:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        The results section displays all matching unfinished treatment records.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Columns:</strong>
      </div>

      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>
          <strong>Name:</strong> Displays the patient name.
        </li>
        <li>
          <strong>Date:</strong> Displays the treatment plan or procedure date.
        </li>
        <li>
          <strong>Service: Tooth / Surface:</strong> Shows the procedure codes
          and associated tooth or surface information when available.
        </li>
        <li>
          <strong>Amount:</strong> Displays the estimated production amount
          associated with the unfinished treatment.
        </li>
      </ul>
    </>
  );

  const handleSearch = useCallback(
    (overrideStart, overrideEnd) => {
      if (!clinicId) return;
      setSearched(true);

      const toApiDate = (date) => {
        const m = moment(date, ["MM-DD-YYYY", "YYYY-MM-DD", moment.ISO_8601], true);
        return m.isValid() ? m.format("YYYY-MM-DD") : "";
      };

      dispatch(
        treatMentRevenIQ({
          ClinicId: clinicId,
          patStatus: Array.isArray(patStatus) ? patStatus : [patStatus],
          tpStatus,
          startDate: dateEnabled ? toApiDate(overrideStart ?? startDate) : "",
          endDate: dateEnabled ? toApiDate(overrideEnd ?? endDate) : "",
          services: selectedProcCodes.length > 0 ? selectedProcCodes : [],
        }),
      );
    },
    [
      clinicId,
      patStatus,
      tpStatus,
      dateEnabled,
      startDate,
      endDate,
      selectedProcCodes,
      dispatch,
    ],
  );
  const rows = Array.isArray(treatMentIQData) ? treatMentIQData : [];
  const totalFound = rows.length;
  const isLoading = isLoadingTreatMentIQData === true;

  return (
    <div className="tiq-root">
      <style>{`
        .tiq-root {
          --tiq-border:#eaecf0; --tiq-text:#101828; --tiq-muted:#475467; --tiq-soft:#f9fafb;
          --tiq-primary:var(--bs-primary,#0d6efd);
          font-family:'Segoe UI',-apple-system,sans-serif; font-size:13px; color:var(--tiq-text);
          max-width:1280px; margin:0 auto; padding:16px 12px 32px; box-sizing:border-box;
        }

        /* Cards */
        .search-card, .results-section {
          background:#fff; border:1px solid var(--tiq-border); border-radius:12px;
          box-shadow:0 1px 2px rgba(16,24,40,.05); margin-bottom:16px;
        }
        .results-section { overflow:hidden; }
        .search-card-header {
          display:flex; align-items:center; justify-content:space-between; gap:12px;
          padding:14px 20px; border-bottom:1px solid var(--tiq-border); background:var(--tiq-soft);
          border-radius:12px 12px 0 0;
        }
        .search-card-title { font-size:1.05rem; font-weight:600; margin:0; color:var(--tiq-text); }
        .search-card-sub { margin:2px 0 0; font-size:.82rem; color:var(--tiq-muted); }
        .help-btn {
          width:24px; height:24px; border-radius:50%; border:1px solid #d0d5dd; background:#fff;
          color:var(--tiq-muted); font-weight:700; font-size:12px; cursor:pointer;
          display:flex; align-items:center; justify-content:center; flex-shrink:0; transition:all .15s;
        }
        .help-btn:hover { background:var(--tiq-primary); border-color:var(--tiq-primary); color:#fff; }
        .search-card-body { padding:20px; }

        /* Filters */
        .filter-row { display:flex; gap:20px 28px; flex-wrap:wrap; margin-bottom:20px; align-items:flex-start; }
        .filter-block { display:flex; flex-direction:column; gap:6px; }
        .filter-block-label { font-size:.8rem; font-weight:600; color:var(--tiq-muted); }

        /* Dropdowns */
        .ps-dropdown-wrapper { position:relative; }
        .ps-pill-row { display:flex; align-items:center; gap:6px; }
        .ps-pill {
          display:flex; align-items:center; gap:8px; border:1px solid #d0d5dd; border-radius:8px;
          padding:7px 12px; cursor:pointer; background:#fff; font-size:13px; color:var(--tiq-text);
          user-select:none; transition:border-color .15s, box-shadow .15s; min-width:160px; height:38px;
        }
        .ps-pill:hover { border-color:#98a2b3; }
        .ps-pill.active { border-color:var(--tiq-primary); box-shadow:0 0 0 3px rgba(13,110,253,.12); }
        .ps-pill-label { flex:1; }
        .ps-chevron { transition:transform .2s; flex-shrink:0; color:#98a2b3; }
        .ps-chevron.up { transform:rotate(180deg); }
        .ps-clear-btn { border:none; background:none; color:#98a2b3; cursor:pointer; font-size:12px; }
        .ps-clear-btn:hover { color:#d92d20; }
        .ps-dropdown-panel {
          position:absolute; top:calc(100% + 6px); left:0; z-index:999; background:#fff;
          border:1px solid var(--tiq-border); border-radius:10px; box-shadow:0 12px 28px rgba(16,24,40,.14);
          min-width:230px; overflow:hidden; animation:dropIn .15s ease;
        }
        @keyframes dropIn { from{opacity:0;transform:translateY(-5px)} to{opacity:1;transform:translateY(0)} }
        .ps-search-row { display:flex; align-items:center; gap:6px; padding:9px 12px; border-bottom:1px solid var(--tiq-border); }
        .ps-search-input { border:none; outline:none; font-size:13px; flex:1; background:transparent; color:var(--tiq-text); }
        .ps-search-clear { border:none; background:none; color:#98a2b3; cursor:pointer; font-size:11px; }
        .ps-option { display:flex; align-items:center; gap:8px; padding:8px 12px; cursor:pointer; font-size:13px; color:var(--tiq-text); transition:background .1s; }
        .ps-option:hover { background:var(--tiq-soft); }
        .ps-option.selected { background:rgba(13,110,253,.07); color:#1d4ed8; font-weight:500; }
        .ps-checkbox, .tiq-check { accent-color:var(--tiq-primary); width:14px; height:14px; cursor:pointer; }

        /* Date range */
        .date-range-wrapper {
          display:flex; align-items:center; gap:8px; border:1px solid #d0d5dd; border-radius:8px;
          padding:0 12px; height:38px; background:#fff; flex-wrap:nowrap;
        }
        .date-range-wrapper.disabled { background:var(--tiq-soft); }
        .date-input { border:none; outline:none; font-size:13px; color:var(--tiq-text); background:transparent; }
        .date-to { color:#98a2b3; font-size:12px; }

        /* Unfinished treatment — segmented cards */
        .tp-group { display:flex; flex-wrap:wrap; gap:10px; }
        .tp-radio-label {
          display:flex; align-items:flex-start; gap:8px; cursor:pointer; font-size:13px; color:var(--tiq-text);
          padding:10px 14px; border:1px solid var(--tiq-border); border-radius:10px; background:#fff;
          transition:all .15s; margin:0; max-width:320px;
        }
        .tp-radio-label:hover { background:var(--tiq-soft); }
        .tp-radio-label.is-on { border-color:var(--tiq-primary); background:rgba(13,110,253,.05); }
        .tp-radio { accent-color:var(--tiq-primary); margin-top:3px; cursor:pointer; }
        .tp-radio-text { display:flex; flex-direction:column; gap:2px; font-weight:500; }
        .tp-sub-text { font-size:11px; color:#98a2b3; font-weight:400; }
        .tp-gear { cursor:pointer; }

        /* Footer */
        .search-footer { display:flex; justify-content:space-between; align-items:center; margin-top:20px; padding-top:16px; border-top:1px dashed var(--tiq-border); }
        .patients-found { font-size:13px; color:var(--tiq-muted); }
        .patients-found strong { color:var(--tiq-text); font-weight:700; }
        .search-btn {
          background:var(--tiq-primary); color:#fff; border:none; border-radius:8px; padding:9px 28px;
          font-size:14px; font-weight:500; cursor:pointer; transition:filter .15s, transform .1s;
        }
        .search-btn:hover:not(:disabled) { filter:brightness(.92); }
        .search-btn:active:not(:disabled) { transform:scale(.98); }
        .search-btn:disabled { background:#98a2b3; cursor:not-allowed; }

        .error-banner { background:#fef3f2; border:1px solid #fecdca; border-radius:8px; padding:10px 14px; margin-bottom:16px; color:#b42318; font-size:13px; }

        /* Results toolbar */
        .results-actions-bar { display:flex; justify-content:space-between; align-items:center; padding:12px 16px; border-bottom:1px solid var(--tiq-border); flex-wrap:wrap; gap:10px; }
        .results-search-row { display:flex; align-items:center; gap:12px; flex-wrap:wrap; }
        .results-search-box { display:flex; align-items:center; gap:8px; border:1px solid #d0d5dd; border-radius:8px; padding:0 10px; height:38px; background:#fff; transition:border-color .15s, box-shadow .15s; }
        .results-search-box:focus-within { border-color:var(--tiq-primary); box-shadow:0 0 0 3px rgba(13,110,253,.12); }
        .results-search-input { border:none; outline:none; font-size:13px; width:180px; background:transparent; }
        .results-count { font-size:12px; color:var(--tiq-muted); font-weight:500; }
        .results-tools { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
        .results-count { font-size:12px; color:var(--tiq-muted); }
        .results-chip { display:inline-flex; align-items:center; padding:3px 12px; border-radius:999px; background:#e0f0fb; color:#0b5f8a; font-size:12px; font-weight:600; }

        /* Action buttons — compact, same height as the tag picker */
        .results-tools .tiq-btn {
          height:36px; padding:0 16px; border-radius:6px !important; font-size:13px; font-weight:600;
          display:inline-flex; align-items:center; justify-content:center; line-height:1; box-shadow:none !important;
        }
        .results-tools .btn-primary.tiq-btn { background:var(--tiq-primary) !important; border:1px solid var(--tiq-primary) !important; color:#fff !important; }
        .results-tools .btn-primary.tiq-btn:disabled { opacity:.5; }
        .results-tools .tiq-btn-outline { background:#fff !important; border:1px solid var(--tiq-primary) !important; color:var(--tiq-primary) !important; }
        .results-tools .tiq-btn-outline:hover { background:rgba(13,110,253,.06) !important; }

        /* Tag picker — rounded pill, same height as the buttons */
        .tag-select-wrap { display:flex; align-items:center; height:36px; width:200px; }
        .tag-select-wrap > * { margin:0 !important; width:100%; }
        .tag-select-wrap .ant-select { width:100% !important; height:36px; }
        .tag-select-wrap .ant-select-selector,
        .tag-select-wrap .select__control,
        .tag-select-wrap select,
        .tag-select-wrap input[type="text"] {
          min-height:36px !important; height:36px !important;
          border:1px solid #d0d5dd !important; border-radius:999px !important;
          background:#fff !important; box-shadow:none !important;
          display:flex; align-items:center; padding-left:14px !important;
        }
        .tag-select-wrap .ant-select-selection-placeholder,
        .tag-select-wrap .ant-select-selection-item { line-height:34px !important; font-size:13px; color:#98a2b3; }
        .tag-select-wrap .ant-select-selection-item { color:var(--tiq-text); }
        .tag-select-wrap .ant-select-focused .ant-select-selector,
        .tag-select-wrap .ant-select-open .ant-select-selector {
          border-color:var(--tiq-primary) !important; box-shadow:0 0 0 3px rgba(13,110,253,.12) !important;
        }
        .tag-select-wrap .ant-select-disabled .ant-select-selector { background:#fff !important; opacity:.7; }

        /* Table */
        .table-wrapper { overflow-x:auto; }
        .results-table { width:100%; border-collapse:collapse; font-size:13px; }
        .results-table thead tr { background:var(--tiq-soft); }
        .results-table th { padding:10px 14px; text-align:left; font-size:12px; font-weight:600; color:var(--tiq-muted); white-space:nowrap; border-bottom:1px solid var(--tiq-border); }
        .results-table td { padding:11px 14px; border-bottom:1px solid #f2f4f7; color:var(--tiq-text); vertical-align:middle; }
        .result-row:last-child td { border-bottom:none; }
        .result-row:hover { background:var(--tiq-soft); }
        .result-row.is-selected { background:rgba(13,110,253,.05); }
        .patient-name-cell { display:flex; align-items:center; gap:10px; }
        .patient-avatar { width:30px; height:30px; border-radius:50%; background:#eff4ff; color:#3538cd; font-size:11px; font-weight:600; display:flex; align-items:center; justify-content:center; flex-shrink:0; text-transform:uppercase; }
        .patient-name { font-weight:500; color:var(--tiq-primary); cursor:pointer; }
        .patient-name:hover { text-decoration:underline; }
        .date-cell { color:var(--tiq-muted); white-space:nowrap; }
        .services-cell { color:var(--tiq-text); }
        .amount-cell { font-weight:600; text-align:right; font-variant-numeric:tabular-nums; }
        .state-cell { text-align:center; padding:40px 16px; color:#98a2b3; font-size:14px; }
        .spinner { display:inline-block; width:18px; height:18px; border:2px solid var(--tiq-border); border-top-color:var(--tiq-primary); border-radius:50%; animation:spin .7s linear infinite; vertical-align:middle; margin-right:8px; }
        @keyframes spin { to { transform:rotate(360deg); } }

        /* Pagination */
        .pagination-bar { display:flex; align-items:center; justify-content:space-between; padding:12px 16px; border-top:1px solid var(--tiq-border); flex-wrap:wrap; gap:10px; }
        .pagination-info { font-size:12px; color:var(--tiq-muted); }
        .pagination-controls { display:flex; align-items:center; gap:4px; }
        .page-btn { min-width:32px; height:32px; padding:0 8px; border:1px solid var(--tiq-border); border-radius:8px; background:#fff; color:var(--tiq-muted); font-size:13px; cursor:pointer; transition:all .15s; display:flex; align-items:center; justify-content:center; }
        .page-btn:hover:not(:disabled) { background:var(--tiq-soft); color:var(--tiq-text); }
        .page-btn.active { background:var(--tiq-primary); color:#fff; border-color:var(--tiq-primary); font-weight:600; }
        .page-btn:disabled { opacity:.4; cursor:not-allowed; }
        .page-ellipsis { color:#98a2b3; font-size:13px; padding:0 4px; }

        @media (max-width:640px) {
          .date-range-wrapper { flex-wrap:wrap; height:auto; padding:8px 12px; }
          .search-footer { flex-direction:column-reverse; align-items:stretch; gap:12px; }
          .search-btn { width:100%; }
        }
      `}</style>

      {/* SEARCH CARD */}
      <div className="search-card">
        <div className="search-card-header">
          <div>
            <h2 className="search-card-title">TreatmentIQ</h2>
            <p className="search-card-sub">
              Find patients with unfinished treatment plans.
            </p>
          </div>
          <div
            className="help-btn"
            title="Help"
            role="button"
            tabIndex={0}
            onClick={() => helpMsg(treatmentIQHelpText)}
          >
            ?
          </div>
        </div>
        <div className="search-card-body">
          <div className="filter-row">
            <div className="filter-block">
              <span className="filter-block-label">Patient Status</span>
              <PatientStatusDropdown selected={patStatus} onChange={setPatStatus} />
            </div>
            <div className="filter-block">
              <span className="filter-block-label">Date Range</span>
              <DateRangeFilter
                startDate={startDate}
                endDate={endDate}
                enabled={dateEnabled}
                onToggle={setDateEnabled}
                onStartChange={setStartDate}
                onEndChange={setEndDate}
                onShortcutSelect={(start, end) => {
                  setDateEnabled(true);
                  setStartDate(start);
                  setEndDate(end);
                  handleSearch(start, end);
                }}
              />
            </div>
            <div className="filter-block">
              <span className="filter-block-label">Services</span>
              <ProcCodesDropdown
                options={ProcCodeData}
                selected={selectedProcCodes}
                onChange={setSelectedProcCodes}
              />
            </div>
          </div>
          <div className="filter-block">
            <span className="filter-block-label">Unfinished Treatment</span>
            <TpStatusGroup value={tpStatus} onChange={setTpStatus} />
          </div>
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
              onClick={() => handleSearch()}
              disabled={isLoading}
            >
              {isLoading ? "Searching…" : "Search"}
            </button>
          </div>
        </div>
      </div>

      {isErrorTreatMentIQData && (
        <div className="error-banner">⚠ {isErrorTreatMentIQData}</div>
      )}

      {searched && (
        <ResultsTable
          addTagData={addTagData}
          data={rows}
          loading={isLoading}
          isLoading={isLoadingTreatMentIQData}
          onRowAction={(row) => {
            setPatientInputFields(row.id);
            setSearchPatientOverviewModal(true);
          }}
          clinicId={clinicId}
        />
      )}

      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        isOpd={false}
      />
      <HelpMessage
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        msg={msg}
      />
    </div>
  );
};

export default TreatmentIQSearch;