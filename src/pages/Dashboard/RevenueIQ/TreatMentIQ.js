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
import { FaFileDownload } from "react-icons/fa";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import * as XLSX from "xlsx";
import { fetchAddTag } from "../../../redux/tagSlice/AddTagSlice";
import NPSeenTag from "../../../components/Popup_Modals/NPSeenTag";

import { toast } from "react-toastify";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";
import { DateShortcutDropdown } from "./DateShortcutDropdown";
import moment from "moment";
import HelpMessage from "../../../components/common/HelpMessage";
import { Menu, Dropdown } from "antd";
import { BsThreeDots } from "react-icons/bs";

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
          {/* Search */}
          <div className="ps-search-row">
            <svg
              viewBox="0 0 16 16"
              width="14"
              height="14"
              style={{ flexShrink: 0 }}
            >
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

          {/* Select all — only when not searching */}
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
                {selected.length === options.length
                  ? "Deselect all"
                  : "Select all"}
              </span>
              <span
                style={{
                  marginLeft: "auto",
                  fontSize: 11,
                  color: "#9ca3af",
                }}
              >
                {options.length} codes
              </span>
            </div>
          )}

          {/* Options list */}
          <div ref={listRef} style={{ maxHeight: 240, overflowY: "auto" }}>
            {filtered.length === 0 ? (
              <div
                style={{
                  padding: "12px 14px",
                  fontSize: 12,
                  color: "#9ca3af",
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
                      color: selected.includes(opt.procCode)
                        ? "#1d4ed8"
                        : "#6b7280",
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

          {/* Footer */}
          <div
            style={{
              padding: "7px 12px",
              borderTop: "1px solid #f3f4f6",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 11,
              color: "#6b7280",
            }}
          >
            <span>
              {selected.length > 0 ? (
                <>
                  <strong style={{ color: "#1d4ed8" }}>
                    {selected.length}
                  </strong>{" "}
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
                  color: "#ef4444",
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
        <label key={opt.value} className="tp-radio-label">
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

  return (
    <div className={`date-range-wrapper ${!enabled ? "disabled" : ""}`}>
      {/* <input
        type="checkbox"
        checked={enabled}
        onChange={(e) => onToggle(e.target.checked)}
        className="date-range-checkbox"
      /> */}

      {/* ── Start Date ── */}
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
        }}
      >
        {/* Visible MM-DD-YYYY label */}
        <span
          className="date-input"
          style={{ cursor: enabled ? "pointer" : "default", minWidth: 90 }}
          onClick={() => enabled && startPickerRef.current?.showPicker?.()}
        >
          {toDisplay(startDate) || "MM-DD-YYYY"}
        </span>
        {/* Hidden native picker — only the calendar icon shows */}
        <input
          ref={startPickerRef}
          type="date"
          value={toInputValue(startDate)}
          onChange={(e) => handleStartChange(e.target.value)}
          disabled={!enabled}
          style={{
            position: "absolute",
            right: 0,
            width: 22,
            opacity: 0,
            pointerEvents: enabled ? "all" : "none",
            cursor: "pointer",
            border: "none", // ← add this
            outline: "none",
          }}
        />
      </div>

      <span className="date-to">to</span>

      {/* ── End Date ── */}
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
        }}
      >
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
          style={{
            position: "absolute",
            right: 0,
            width: 22,
            opacity: 0,
            pointerEvents: enabled ? "all" : "none",
            cursor: "pointer",
            border: "none", // ← add this
            outline: "none",
          }}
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
  const [hasSelection, setHasSelection] = useState(false); // ← ADD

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
        setHasSelection(false); // ← RESET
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

  // ── row checkbox toggle — also updates hasSelection ───────────────────────
  const toggleRow = (row) => {
    setSelectedRows((prev) => {
      const next = prev.find((r) => r.id === row.id)
        ? prev.filter((r) => r.id !== row.id)
        : [...prev, row];
      setHasSelection(next.length > 0); // ← SYNC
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
        : [
            ...prev,
            ...pageRows.filter((r) => !prev.find((s) => s.id === r.id)),
          ];
      setHasSelection(next.length > 0); // ← SYNC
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
          <span className="results-search-label">Search:</span>
          <input
            className="results-search-input"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter results…"
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Always visible, disabled prop controls interactivity — mirrors BrokenAppmtModal */}
          <NPSeenTag
            selectedTags={tags}
            setSelectedTags={setTags}
            clinicId={clinicId}
            mergeTag={globalTags}
            customStyle={{ marginTop: "0px" }}
            disabled={!hasSelection} // ← same as BrokenApptTag
          />
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleAssignData}
            disabled={isLoadingLocal || !hasSelection} // ← same as BrokenAppmtModal
            style={{ height: "40px" }}
          >
            {isLoadingLocal ? (
              <span className="spinner-border spinner-border-sm" />
            ) : (
              "Assign Tag"
            )}
          </button>

          <Button
            onClick={onBtnExport}
            className="d-flex exportBtn align-items-center"
          >
            Export <FaFileDownload className="mx-1" />
          </Button>
        </div>
      </div>

      {/* table, pagination — unchanged */}
      <div className="table-wrapper">
        <table className="results-table">
          <thead>
            <tr>
              <th style={{ width: 36 }}>
                <input
                  type="checkbox"
                  checked={
                    pageRows.length > 0 &&
                    pageRows.every((r) =>
                      selectedRows.some((s) => s.id === r.id),
                    )
                  }
                  onChange={() => toggleAll(pageRows)}
                />
              </th>
              <th>NAME</th>
              <th>DATE</th>
              <th>SERVICE: TOOTH / SURFACE</th>
              <th style={{ textAlign: "right" }}>AMOUNT</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={8} className="state-cell">
                  <div className="spinner" />
                  <span>Searching patients…</span>
                </td>
              </tr>
            ) : pageRows.length === 0 ? (
              <tr>
                <td colSpan={8} className="state-cell">
                  No results found.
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
                return (
                  <tr key={row.id ?? startIdx + idx} className="result-row">
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedRows.some((r) => r.id === row.id)}
                        onChange={() => toggleRow(row)}
                      />
                    </td>
                    <td style={{ maxWidth: 130 }}>
                      <div className="patient-name-cell">
                        <div className="patient-avatar">{initials}</div>
                        <span
                          className="patient-name"
                          style={{ cursor: "pointer", color: "#007bff" }}
                          onClick={() => onRowAction(row)}
                        >
                          {name}
                        </span>
                      </div>
                    </td>
                    <td className="date-cell">{date}</td>
                    <td className="services-cell" style={{ maxWidth: 180 }}>
                      {services}
                    </td>
                    <td className="amount-cell">
                      ${Number(amount).toLocaleString()}
                    </td>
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
  const isLoadingTreatMentIQData =
    sliceState?.isLoadingTreatMentIQData ?? false;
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
      dispatch(
        fetchAddTag({
          clinicId,
          Inactive: false,
        }),
      );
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
        const m = moment(
          date,
          ["MM-DD-YYYY", "YYYY-MM-DD", moment.ISO_8601],
          true,
        );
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
          font-family: 'Segoe UI', -apple-system, sans-serif;
          font-size: 13px; color: #007bff; background: #f4f6fb;
          min-height: 100vh; padding: 20px; box-sizing: border-box;
        }
        .search-card {
          background: #fff; border-radius: 10px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.08); margin-bottom: 16px;
        }
        .search-card-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 14px 20px 12px; border-bottom: 1px solid #eef0f5;
        }
        .search-card-title { font-size: 16px; font-weight: 700; margin: 0; }
        .help-btn {
          background: #007bff; border: none; border-radius: 50%;
          width: 28px; height: 28px; color: white; font-weight: bold;
          font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center;
        }
        .search-card-body { padding: 16px 20px 20px; }
        .section-label {
          font-size: 11px; font-weight: 700; color: #6b7280; text-transform: uppercase;
          letter-spacing: 0.06em; margin-bottom: 12px; padding-bottom: 4px;
          border-bottom: 1px solid #f0f2f7;
        }
        .filter-row { display: flex; gap: 20px; flex-wrap: wrap; margin-bottom: 16px; align-items: flex-start; }
        .filter-block { display: flex; flex-direction: column; gap: 6px; }
        .filter-block-label { font-size: 12px; font-weight: 600; color: #374151; }

        /* Patient Status / Proc Codes shared dropdown styles */
        .ps-dropdown-wrapper { position: relative; }
        .ps-pill-row { display: flex; align-items: center; gap: 6px; }
        .ps-pill {
          display: flex; align-items: center; gap: 8px;
          border: 1.5px solid #d1d5db; border-radius: 20px; padding: 5px 14px;
          cursor: pointer; background: #fff; font-size: 13px; color: #374151;
          user-select: none; transition: border-color 0.15s; min-width: 150px;
        }
        .ps-pill.active { border-color: #007bff; }
        .ps-pill-label { flex: 1; }
        .ps-chevron { transition: transform 0.2s; flex-shrink: 0; }
        .ps-chevron.up { transform: rotate(180deg); }
        .ps-clear-btn { border: none; background: none; color: #9ca3af; cursor: pointer; font-size: 12px; }
        .ps-dropdown-panel {
          position: absolute; top: calc(100% + 6px); left: 0; z-index: 999;
          background: #fff; border: 1.5px solid #e5e7eb; border-radius: 8px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.12); min-width: 210px;
          animation: dropIn 0.15s ease;
        }
        @keyframes dropIn { from{opacity:0;transform:translateY(-5px)} to{opacity:1;transform:translateY(0)} }
        .ps-search-row { display:flex; align-items:center; gap:6px; padding:8px 10px; border-bottom:1px solid #f3f4f6; }
        .ps-search-input { border:none; outline:none; font-size:13px; flex:1; background:transparent; color:#374151; }
        .ps-search-clear { border:none; background:none; color:#9ca3af; cursor:pointer; font-size:11px; }
        .ps-option { display:flex; align-items:center; gap:8px; padding:8px 12px; cursor:pointer; font-size:13px; color:#374151; transition:background 0.1s; }
        .ps-option:hover { background:#f9fafb; }
        .ps-option.selected { background:#eff6ff; color:#1d4ed8; font-weight:500; }
        .ps-checkbox { accent-color:#2563eb; width:14px; height:14px; cursor:pointer; }

        /* Date Range */
        .date-range-wrapper {
          display:flex; align-items:center; gap:8px;
          border:1.5px solid #d1d5db; border-radius:8px;
          padding:7px 12px; background:#fff; flex-wrap:wrap;
        }
        .date-range-wrapper.disabled { background:#f9fafb; }
        .date-range-checkbox { accent-color:#2563eb; cursor:pointer; }
        .date-input { border:none; outline:none; font-size:13px; color:#374151; background:transparent; cursor:pointer; }
        .date-input:disabled { color:#9ca3af; cursor:default; }
        .date-to { color:#9ca3af; font-size:12px; }

        /* TP Status */
        .tp-group { display:flex; flex-direction:column; gap:7px; border:1.5px solid #e5e7eb; border-radius:8px; padding:12px 16px; background:#fafbff; }
        .tp-radio-label { display:flex; align-items:flex-start; gap:8px; cursor:pointer; font-size:13px; color:#374151; }
        .tp-radio { accent-color:#2563eb; margin-top:2px; cursor:pointer; }
        .tp-radio-text { display:flex; flex-direction:column; gap:2px; }
        .tp-sub-text { font-size:11px; color:#9ca3af; }
        .tp-gear { cursor:pointer; }

        /* Footer */
        .search-footer { display:flex; justify-content:space-between; align-items:center; margin-top:16px; padding-top:12px; border-top:1px solid #f0f2f7; }
        .patients-found { font-size:13px; color:#6b7280; }
        .patients-found strong { color:#1a1a2e; font-weight:700; }
        .search-btn {
          background:#007bff; color:#fff; border:none; border-radius:6px;
          padding:9px 32px; font-size:14px; font-weight:600; cursor:pointer;
          transition:background 0.15s, transform 0.1s;
        }
        .search-btn:hover:not(:disabled) { background:#0056cc; }
        .search-btn:active:not(:disabled) { transform:scale(0.98); }
        .search-btn:disabled { background:#9ca3af; cursor:not-allowed; }

        /* Error */
        .error-banner { background:#fef2f2; border:1px solid #fecaca; border-radius:6px; padding:10px 14px; margin-bottom:12px; color:#dc2626; font-size:13px; }

        /* Results */
        .results-section { background:#fff; border-radius:10px; box-shadow:0 2px 12px rgba(0,0,0,0.08); overflow:hidden; }
        .results-actions-bar { display:flex; justify-content:space-between; align-items:center; padding:12px 16px; border-bottom:1px solid #eef0f5; flex-wrap:wrap; gap:10px; }
        .results-count { font-size:12px; color:#6b7280; font-weight:500; }
        .results-search-row { display:flex; align-items:center; gap:8px; }
        .results-search-label { font-size:13px; color:#6b7280; }
        .results-search-input { border:1.5px solid #e5e7eb; border-radius:6px; padding:5px 10px; font-size:13px; outline:none; transition:border-color 0.15s; width:160px; }
        .results-search-input:focus { border-color:#2563eb; }

        /* Table */
        .table-wrapper { overflow-x:auto; }
        .results-table { width:100%; border-collapse:collapse; font-size:13px; }
        .results-table thead tr { background:#f8f9fc; }
        .results-table th { padding:10px 14px; text-align:left; font-size:11px; font-weight:700; color:#6b7280; text-transform:uppercase; letter-spacing:0.05em; white-space:nowrap; border-bottom:2px solid #eef0f5; }
        .results-table td { padding:11px 14px; border-bottom:1px solid #f3f4f6; color:#374151; vertical-align:middle; }
        .result-row:last-child td { border-bottom:none; }
        .result-row:hover { background:#f9fafb; }
        .patient-name-cell { display:flex; align-items:center; gap:9px; }
        .patient-avatar { width:30px; height:30px; border-radius:50%; background:#dbeafe; color:#1d4ed8; font-size:11px; font-weight:700; display:flex; align-items:center; justify-content:center; flex-shrink:0; text-transform:uppercase; }
        .patient-name { font-weight:500; color:#1a1a2e; }
        .date-cell { color:#6b7280; white-space:nowrap; }
        .services-cell { color:#374151; }
        .amount-cell { font-weight:600; color:#1a1a2e; text-align:right; }
        .undo-btn { border:none; background:#f3f4f6; border-radius:50%; width:28px; height:28px; cursor:pointer; font-size:14px; display:flex; align-items:center; justify-content:center; transition:background 0.15s; }
        .undo-btn:hover { background:#e5e7eb; }
        .state-cell { text-align:center; padding:40px 0; color:#9ca3af; font-size:14px; }
        .spinner { display:inline-block; width:18px; height:18px; border:2px solid #e5e7eb; border-top-color:#2563eb; border-radius:50%; animation:spin 0.7s linear infinite; vertical-align:middle; margin-right:8px; }
        @keyframes spin { to { transform:rotate(360deg); } }

        /* Pagination */
        .pagination-bar {
          display: flex; align-items: center; justify-content: space-between;
          padding: 12px 16px; border-top: 1px solid #eef0f5;
          flex-wrap: wrap; gap: 10px;
        }
        .pagination-info { font-size: 12px; color: #6b7280; }
        .pagination-controls { display: flex; align-items: center; gap: 4px; }
        .page-btn {
          min-width: 30px; height: 30px; padding: 0 6px;
          border: 1.5px solid #e5e7eb; border-radius: 6px;
          background: #fff; color: #374151; font-size: 13px;
          cursor: pointer; transition: all 0.15s; display: flex;
          align-items: center; justify-content: center;
        }
        .page-btn:hover:not(:disabled) { border-color: #007bff; color: #007bff; background: #eff6ff; }
        .page-btn.active { background: #007bff; color: #fff; border-color: #007bff; font-weight: 700; }
        .page-btn:disabled { opacity: 0.35; cursor: not-allowed; }
        .page-ellipsis { color: #9ca3af; font-size: 13px; padding: 0 4px; }
      `}</style>

      {/* SEARCH CARD */}
      <div className="search-card">
        <div className="search-card-header">
          <h2 className="search-card-title">Search</h2>
          <Dropdown
            placement="topRight"
            arrow
            trigger={["click"]}
            overlay={() => (
              <Menu
                items={[
                  {
                    label: <div>Set Goal</div>,
                    key: "0",
                  },
                  { label: <span>Add to Home Page</span>, key: "1" },
                  { label: <span>Show Detail Panel</span>, key: "3" },
                  {
                    label: (
                      <div onClick={() => helpMsg(treatmentIQHelpText)}>
                        Help
                      </div>
                    ),
                    key: "4",
                  },
                ]}
              />
            )}
          >
            <div className="help-btn" title="Help">
              ?
            </div>
          </Dropdown>
        </div>
        <div className="search-card-body">
          <div className="section-label">Treatment</div>
          <div className="filter-row">
            <div className="filter-block">
              <span className="filter-block-label">Patient Status</span>
              <PatientStatusDropdown
                selected={patStatus}
                onChange={setPatStatus}
              />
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
                  handleSearch(start, end); // ← fires API immediately with new dates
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
            <span className="filter-block-label" style={{ marginBottom: 6 }}>
              Unfinished Treatment
            </span>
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

      {/* ERROR BANNER */}
      {isErrorTreatMentIQData && (
        <div className="error-banner">⚠ {isErrorTreatMentIQData}</div>
      )}

      {/* RESULTS TABLE */}
      {searched && (
        <ResultsTable
          addTagData={addTagData}
          data={rows}
          loading={isLoading}
          isLoading={isLoadingTreatMentIQData} // ADD THIS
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
