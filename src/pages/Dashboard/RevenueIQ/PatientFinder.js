import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Card, Button, Form, Modal, Row, Col } from "react-bootstrap";
import Grid from "../../../components/common/ModalGrid";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchInsuranceList,
  fetchInsuranceListPatientFinder,
} from "../../../redux/othersSlice/insurancePageSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { FaCalendarAlt, FaFileDownload } from "react-icons/fa";
import { Calendar } from "react-calendar";
import moment from "moment";
import { toast } from "react-toastify";
import {
  fetchPatientFinder,
  // fetchPatientFinder,
  fetchSearchCancelledApptData,
  fetchSearchPreApptsData,
  fetchSearchReactivationData,
  fetchSearchRecallData,
  fetchSearchTreatmentData,
  resetData,
} from "../../../redux/RevenueIQSlice/PatientFinderSlice";
import { Loader } from "../../../UI/Loader/Loader";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import {
  fetchAddTag,
  fetchAddTagPatentFinder,
} from "../../../redux/tagSlice/AddTagSlice";
import { MdHelp } from "react-icons/md";
import PatientFinderHelpModal from "./PatientFilnderHelpModal ";
import AgeRangeSlider from "./AgeRangeSlider";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import NPSeenTag from "../../../components/Popup_Modals/NPSeenTag";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";
import * as XLSX from "xlsx";
import {
  RecallIQ,
  treatMentRevenIQ,
  ReactivationIQ,
  CancelledIQ,
  PreappointmentsIQ,
  fetchProcCode,
  resetTreatMentIQData,
} from "../../../redux/TreatMentRevenIqSlice/TreatMentRevenIqSlice";
import { DateShortcutDropdown } from "./DateShortcutDropdown";

// ─── helpers ─────────────────────────────────────────────────────────────────
const toApiDate = (date) => {
  const m = moment(date, ["MM-DD-YYYY", "YYYY-MM-DD", moment.ISO_8601], true);
  return m.isValid() ? m.format("YYYY-MM-DD") : "";
};

const toDisplay = (date) => {
  const m = moment(date, ["MM-DD-YYYY", "YYYY-MM-DD", moment.ISO_8601], true);
  return m.isValid() ? m.format("MM-DD-YYYY") : "";
};

const toInputValue = (date) => {
  const m = moment(date, ["MM-DD-YYYY", "YYYY-MM-DD", moment.ISO_8601], true);
  return m.isValid() ? m.format("YYYY-MM-DD") : "";
};

const fmtDate = (iso) => {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
};

const PAGE_SIZE = 10;

const MODULES = [
  { value: "recall", label: "Recall" },
  { value: "treatment", label: "Treatment" },
  { value: "reactivation", label: "Reactivation" },
  { value: "cancelled", label: "Cancelled Appt" },
  { value: "preappts", label: "Pre-Appts" },
];

const PS_OPTIONS = [
  { label: "Active", value: 0 },
  { label: "Inactive", value: 2 },
  { label: "NonPatient", value: 1 },
];

const CANC_STATUS_OPTIONS = [
  { label: "Cancelled", value: "Cancelled" },
  { label: "Failed", value: "Failed" },
  { label: "Open", value: "Open" },
];

const selectGender = [
  { value: "", title: "Choose" },
  { value: "Male", title: "Male" },
  { value: "Female", title: "Female" },
  { value: "Other", title: "Other" },
  { value: "Unknown", title: "Unknown" },
];

// ─── Multi-select patient status dropdown ────────────────────────────────────
function PatientStatusMulti({ selected, onChange }) {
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

  const filtered = PS_OPTIONS.filter((o) =>
    o.label.toLowerCase().includes(search.toLowerCase()),
  );
  const toggle = (val) =>
    selected.includes(val)
      ? onChange(selected.filter((v) => v !== val))
      : onChange([...selected, val]);
  const toggleAll = () =>
    selected?.length === PS_OPTIONS?.length
      ? onChange([])
      : onChange(PS_OPTIONS.map((o) => o.value));
  const label =
    selected?.length === 0
      ? "Select status"
      : selected?.length === PS_OPTIONS?.length
        ? "All"
        : PS_OPTIONS.filter((o) => selected.includes(o.value))
            .map((o) => o.label)
            .join(", ");

  return (
    <div className="iq-dd-wrapper" ref={ref}>
      <div
        className={`iq-pill${open ? " active" : ""}`}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="iq-pill-label">{label}</span>
        <svg
          className={`iq-chevron${open ? " up" : ""}`}
          viewBox="0 0 10 6"
          width="10"
          height="6"
          fill="none"
        >
          <path d="M0 0L5 6L10 0" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
      {selected?.length > 0 && (
        <button className="iq-clear-btn" onClick={() => onChange([])}>
          ✕
        </button>
      )}
      {open && (
        <div className="iq-dd-panel" onClick={(e) => e.stopPropagation()}>
          <div className="iq-dd-search">
            <input
              autoFocus
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="iq-dd-opt" onClick={toggleAll}>
            <input
              type="checkbox"
              readOnly
              checked={selected?.length === PS_OPTIONS?.length}
            />
            <span>Select all</span>
          </div>
          {filtered.map((opt) => (
            <div
              key={opt.value}
              className={`iq-dd-opt${selected.includes(opt.value) ? " sel" : ""}`}
              onClick={() => toggle(opt.value)}
            >
              <input
                type="checkbox"
                readOnly
                checked={selected.includes(opt.value)}
              />
              <span>{opt.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Single-select patient status dropdown ───────────────────────────────────
function PatientStatusSingle({ selected, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const opt = PS_OPTIONS.find((o) => o.value === selected);

  return (
    <div className="iq-dd-wrapper" ref={ref}>
      <div
        className={`iq-pill${open ? " active" : ""}`}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="iq-pill-label">
          {opt ? opt.label : "Select status"}
        </span>
        <svg
          className={`iq-chevron${open ? " up" : ""}`}
          viewBox="0 0 10 6"
          width="10"
          height="6"
          fill="none"
        >
          <path d="M0 0L5 6L10 0" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
      {selected !== null && selected !== undefined && (
        <button className="iq-clear-btn" onClick={() => onChange(null)}>
          ✕
        </button>
      )}
      {open && (
        <div className="iq-dd-panel" onClick={(e) => e.stopPropagation()}>
          {PS_OPTIONS.map((o) => (
            <div
              key={o.value}
              className={`iq-dd-opt${selected === o.value ? " sel" : ""}`}
              onClick={() => {
                onChange(o.value);
                setOpen(false);
              }}
            >
              <span>{o.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Cancelled status multi-select ───────────────────────────────────────────
function CancelledStatusMulti({ selected, onChange }) {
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

  const filtered = CANC_STATUS_OPTIONS.filter((o) =>
    o.label.toLowerCase().includes(search.toLowerCase()),
  );
  const toggle = (val) =>
    selected.includes(val)
      ? onChange(selected.filter((v) => v !== val))
      : onChange([...selected, val]);
  const toggleAll = () =>
    selected?.length === CANC_STATUS_OPTIONS?.length
      ? onChange([])
      : onChange(CANC_STATUS_OPTIONS.map((o) => o.value));
  const label =
    selected?.length === 0
      ? "Select status"
      : selected?.length === CANC_STATUS_OPTIONS?.length
        ? "All"
        : `${selected?.length} selected`;

  return (
    <div className="iq-dd-wrapper" ref={ref}>
      <div
        className={`iq-pill${open ? " active" : ""}`}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="iq-pill-label">{label}</span>
        <svg
          className={`iq-chevron${open ? " up" : ""}`}
          viewBox="0 0 10 6"
          width="10"
          height="6"
          fill="none"
        >
          <path d="M0 0L5 6L10 0" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
      {selected?.length > 0 && (
        <button className="iq-clear-btn" onClick={() => onChange([])}>
          ✕
        </button>
      )}
      {open && (
        <div className="iq-dd-panel" onClick={(e) => e.stopPropagation()}>
          <div className="iq-dd-search">
            <input
              autoFocus
              placeholder="Search…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="iq-dd-opt" onClick={toggleAll}>
            <input
              type="checkbox"
              readOnly
              checked={selected?.length === CANC_STATUS_OPTIONS?.length}
            />
            <span>Select all</span>
          </div>
          {filtered.map((opt) => (
            <div
              key={opt.value}
              className={`iq-dd-opt${selected.includes(opt.value) ? " sel" : ""}`}
              onClick={() => toggle(opt.value)}
            >
              <input
                type="checkbox"
                readOnly
                checked={selected.includes(opt.value)}
              />
              <span>{opt.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Proc codes multi-select ─────────────────────────────────────────────────
function ProcCodesMulti({ options, selected, onChange }) {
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

  const toggle = (code) =>
    selected.includes(code)
      ? onChange(selected.filter((v) => v !== code))
      : onChange([...selected, code]);

  const toggleAll = () =>
    selected.length === options.length
      ? onChange([])
      : onChange(options.map((o) => o.procCode));

  const label =
    selected.length === 0
      ? "Any service"
      : selected.length <= 2
        ? selected.join(", ")
        : `${selected.slice(0, 2).join(", ")} +${selected.length - 2}`;

  return (
    <div className="iq-dd-wrapper" ref={ref}>
      <div
        className={`iq-pill${open ? " active" : ""}`}
        onClick={() => setOpen((v) => !v)}
        style={{ minWidth: 160 }}
      >
        <span className="iq-pill-label">{label}</span>
        <svg
          className={`iq-chevron${open ? " up" : ""}`}
          viewBox="0 0 10 6"
          width="10"
          height="6"
          fill="none"
        >
          <path d="M0 0L5 6L10 0" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
      {selected.length > 0 && (
        <button
          className="iq-clear-btn"
          onClick={(e) => {
            e.stopPropagation();
            onChange([]);
          }}
        >
          ✕
        </button>
      )}
      {open && (
        <div className="iq-dd-panel  wide" onClick={(e) => e.stopPropagation()}>
          {/* Search */}
          <div className="iq-dd-search">
            <svg viewBox="0 0 16 16" width="13" height="13">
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
              autoFocus
              placeholder="Search code or description…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button className="iq-clear-btn" onClick={() => setSearch("")}>
                ✕
              </button>
            )}
          </div>

          {/* Select all — only when not filtering */}
          {!search && (
            <div className="iq-dd-opt" onClick={toggleAll}>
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
                style={{ marginLeft: "auto", fontSize: 11, color: "#9ca3af" }}
              >
                {options.length} codes
              </span>
            </div>
          )}

          {/* Options */}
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
                  className={`iq-dd-opt${selected.includes(opt.procCode) ? " sel" : ""}`}
                  onClick={() => toggle(opt.procCode)}
                >
                  <input
                    type="checkbox"
                    readOnly
                    checked={selected.includes(opt.procCode)}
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
                      color: "#6b7280",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {opt.descript}
                  </span>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {selected.length > 0 && (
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
                <strong style={{ color: "#007bff" }}>{selected.length}</strong>{" "}
                selected
              </span>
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
            </div>
          )}
        </div>
      )}
    </div>
  );
}
// ─── Date range box ──────────────────────────────────────────────────────────
function DateRangeBox({
  startDate,
  endDate,
  onStartChange,
  onEndChange,
  withCheckbox,
  checked,
  onCheck,
  onShortcut,
  disabled,
}) {
  const startRef = useRef();
  const endRef = useRef();

  const handleStart = (val) => {
    const m = moment(val, "YYYY-MM-DD", true);
    if (m.isValid()) onStartChange(m.format("MM-DD-YYYY"));
  };
  const handleEnd = (val) => {
    const m = moment(val, "YYYY-MM-DD", true);
    if (m.isValid()) onEndChange(m.format("MM-DD-YYYY"));
  };

  const isDisabled = withCheckbox && !checked;

  return (
    <div className={`iq-date-box${isDisabled ? " disabled" : ""}`}>
      {withCheckbox && (
        <input
          type="checkbox"
          checked={!!checked}
          onChange={(e) => onCheck?.(e.target.checked)}
          style={{ accentColor: "#007bff", cursor: "pointer" }}
        />
      )}
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          minWidth: 94,
        }}
      >
        <span
          className="iq-date-span"
          onClick={() => !isDisabled && startRef.current?.showPicker?.()}
        >
          {toDisplay(startDate) || "MM-DD-YYYY"}
        </span>
        <input
          ref={startRef}
          type="date"
          value={toInputValue(startDate)}
          onChange={(e) => handleStart(e.target.value)}
          disabled={isDisabled}
          style={{
            position: "absolute",
            right: 8,
            width: 20,
            opacity: 0,
            pointerEvents: isDisabled ? "none" : "all",
            cursor: "pointer",
            border: "none",
            outline: "none",
          }}
        />
      </div>
      <span className="iq-date-to">to</span>
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          minWidth: 94,
        }}
      >
        <span
          className="iq-date-span"
          onClick={() => !isDisabled && endRef.current?.showPicker?.()}
        >
          {toDisplay(endDate) || "MM-DD-YYYY"}
        </span>
        <input
          ref={endRef}
          type="date"
          value={toInputValue(endDate)}
          onChange={(e) => handleEnd(e.target.value)}
          disabled={isDisabled}
          style={{
            position: "absolute",
            right: 8,
            width: 20,
            opacity: 0,
            pointerEvents: isDisabled ? "none" : "all",
            cursor: "pointer",
            border: "none",
            outline: "none",
          }}
        />
      </div>
      {onShortcut && <DateShortcutDropdown onSelect={onShortcut} />}
    </div>
  );
}

// ─── TP status radio group ────────────────────────────────────────────────────
function TpStatusGroup({ value, onChange }) {
  const opts = [
    {
      label: "Active treatment plan",
      value: 1,
      sub: "Make sure treatment plan ignore service codes are up-to-date",
    },
    { label: "Saved treatment plans", value: 0 },
    { label: "Both active and saved treatment plans", value: 9 },
  ];
  return (
    <div className="iq-tp-group">
      {opts.map((opt) => (
        <label key={opt.value} className="iq-tp-label">
          <input
            type="radio"
            name="tpStatus"
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
            style={{ accentColor: "#007bff", marginTop: 2, cursor: "pointer" }}
          />
          <span>
            {opt.label}
            {opt.sub && <span className="iq-tp-sub">{opt.sub}</span>}
          </span>
        </label>
      ))}
    </div>
  );
}

// ─── Pagination ───────────────────────────────────────────────────────────────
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
    <div className="iq-pagination">
      <span className="iq-pag-info">
        Showing {Math.min((currentPage - 1) * PAGE_SIZE + 1, total)}–
        {Math.min(currentPage * PAGE_SIZE, total)} of {total}
      </span>
      <div className="iq-pag-controls">
        <button
          className="iq-page-btn"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
        >
          «
        </button>
        <button
          className="iq-page-btn"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          ‹
        </button>
        {getPages().map((p, i) =>
          p === "..." ? (
            <span key={`e${i}`} className="iq-pag-ellipsis">
              …
            </span>
          ) : (
            <button
              key={p}
              className={`iq-page-btn${p === currentPage ? " active" : ""}`}
              onClick={() => onPageChange(p)}
            >
              {p}
            </button>
          ),
        )}
        <button
          className="iq-page-btn"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          ›
        </button>
        <button
          className="iq-page-btn"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
        >
          »
        </button>
      </div>
    </div>
  );
}

// ─── Generic results table shared by Recall / Reactivation / PreAppts / Cancelled / Treatment ──
function ResultsTable({
  rows,
  loading,
  columns,
  filterFields,
  onRowClick,
  clinicId,
  addTagData,
  onExport,
  idField = "id",
  patIdField = "id",
}) {
  const [filter, setFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState([]);
  const [tags, setTags] = useState([]);
  const [assigning, setAssigning] = useState(false);
  const [hasSelection, setHasSelection] = useState(false);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);
  useEffect(() => {
    setSelectedRows([]);
    setHasSelection(false);
  }, [rows]);
  // console.log("rows", rows);
  const filtered = (rows?.data ?? []).filter((r) => {
    const q = filter.toLowerCase();
    return filterFields.some((f) => (r[f] || "").toLowerCase().includes(q));
  });
  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const pageRows = filtered.slice(startIdx, startIdx + PAGE_SIZE);
  const allPageSel =
    pageRows?.length > 0 &&
    pageRows.every((r) => selectedRows.find((s) => s[idField] === r[idField]));

  const filterValidTags = (tagData) => {
    if (!Array.isArray(tagData)) return [];
    const seen = new Set();
    return tagData.filter((t) => {
      if (!t.isActive || (t.clinicId !== clinicId && t.clinicId !== 0))
        return false;
      if (seen.has(t.tagName)) return false;
      seen.add(t.tagName);
      return true;
    });
  };
  const globalTags = filterValidTags(addTagData);

  const toggleRow = (row) => {
    setSelectedRows((prev) => {
      const next = prev.find((r) => r[idField] === row[idField])
        ? prev.filter((r) => r[idField] !== row[idField])
        : [...prev, row];
      setHasSelection(next?.length > 0);
      return next;
    });
  };
  const toggleAll = (pRows) => {
    const allSel = pRows.every((r) =>
      selectedRows.find((s) => s[idField] === r[idField]),
    );
    setSelectedRows((prev) => {
      const next = allSel
        ? prev.filter((r) => !pRows.find((p) => p[idField] === r[idField]))
        : [
            ...prev,
            ...pRows.filter(
              (r) => !prev.find((s) => s[idField] === r[idField]),
            ),
          ];
      setHasSelection(next?.length > 0);
      return next;
    });
  };

  const handleAssign = async () => {
    if (!tags?.length) {
      toast.error("Please select at least one tag.", { position: "top-right" });
      return;
    }
    if (!selectedRows?.length) {
      toast.error("Please select at least one patient.", {
        position: "top-right",
      });
      return;
    }
    const patIds = [...new Set(selectedRows.map((r) => r[patIdField]))];
    setAssigning(true);
    try {
      const res = await axiosInstance.post(
        `/api/Patient/postassigntag/${clinicId}/tag/${tags[0]?.id}/${tags[0]?.name}`,
        patIds,
      );
      if (res?.data?.status?.isSuccess) {
        toast.success("Tag added successfully for all patients", {
          position: "top-right",
        });
        setSelectedRows([]);
        setTags([]);
        setHasSelection(false);
      } else {
        toast.error("Failed to add tag", { position: "top-right" });
      }
    } catch {
      toast.error("Something went wrong. Please try again.", {
        position: "top-right",
      });
    } finally {
      setAssigning(false);
    }
  };

  return (
    <div className="iq-results">
      <div className="iq-results-bar">
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 13, color: "#64748b" }}>Search:</span>
          <input
            className="iq-filter-input"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="Filter results…"
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <NPSeenTag
            selectedTags={tags}
            setSelectedTags={setTags}
            clinicId={clinicId}
            mergeTag={globalTags}
            customStyle={{ marginTop: "0px" }}
            disabled={!hasSelection}
          />
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleAssign}
            disabled={assigning || !hasSelection}
            style={{ height: 36, fontSize: 13 }}
          >
            {assigning ? (
              <span className="spinner-border spinner-border-sm" />
            ) : (
              "Assign tag"
            )}
          </button>
          <Button
            onClick={onExport}
            className="d-flex exportBtn align-items-center"
            style={{ height: 36, fontSize: 13 }}
          >
            Export <FaFileDownload className="mx-1" />
          </Button>
        </div>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table className="iq-table">
          <thead>
            <tr>
              <th style={{ width: 36 }}>
                <input
                  type="checkbox"
                  checked={allPageSel}
                  onChange={() => toggleAll(pageRows)}
                />
              </th>
              {columns.map((c) => (
                <th key={c.key}>{c.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns?.length + 1} className="iq-state-cell">
                  <div className="iq-spinner" /> Searching patients…
                </td>
              </tr>
            ) : pageRows?.length === 0 ? (
              <tr>
                <td colSpan={columns?.length + 1} className="iq-state-cell">
                  No results found.
                </td>
              </tr>
            ) : (
              pageRows.map((row, idx) => {
                const name = row.name || row.patientName || "—";
                const initials = name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase();
                const isChecked = !!selectedRows.find(
                  (s) => s[idField] === row[idField],
                );
                return (
                  <tr key={row[idField] ?? startIdx + idx} className="iq-tr">
                    <td>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleRow(row)}
                      />
                    </td>
                    {columns.map((c, ci) => (
                      <td key={c.key}>
                        {ci === 0 ? (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                            }}
                          >
                            <div className="iq-avatar">{initials}</div>
                            <span
                              className="iq-name-link"
                              onClick={() => onRowClick(row)}
                            >
                              {name}
                            </span>
                          </div>
                        ) : c.render ? (
                          c.render(row)
                        ) : (
                          (row[c.key] ?? "—")
                        )}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      {!loading && (
        <Pagination
          total={filtered?.length}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />
      )}
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
const PatientFinder = () => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [selectedate, setSelectedDate] = useState(null);
  const {
    inputFields,
    inputFieldsValue,
    setPatientInputFields,
    clinicId,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
  } = useContext(Context);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const Status = [
    { value: "Active", title: "Active" },
    { value: "Inactive", title: "Inactive" },
  ];
  // ── shared ──
  const [activeModule, setActiveModule] = useState("");
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const [searched, setSearched] = useState(false);

  const { addTagData } = useSelector((state) => state.addTagSlices);
  const { insuranceList } = useSelector((state) => state.insurancePageSlice);

  // ── Recall state ──
  const [recallPS, setRecallPS] = useState([0]);
  const [recallStart, setRecallStart] = useState(startDate || "");
  const [recallEnd, setRecallEnd] = useState(endDate || "");
  const [recallDateEnabled, setRecallDateEnabled] = useState(true);
  const [notOnRecall, setNotOnRecall] = useState(false);

  // ── Treatment state ──
  const [treatPS, setTreatPS] = useState([0]);
  const [treatTpStatus, setTreatTpStatus] = useState(9);
  const [treatDateEnabled, setTreatDateEnabled] = useState(true);
  const [treatProcCodes, setTreatProcCodes] = useState([]);

  // ── Reactivation state ──
  const [reactPS, setReactPS] = useState([0]);
  const getDefaultReactDates = () => {
    const end = moment().subtract(18, "months");
    const start = end.clone().subtract(1, "year");
    return { start: start.format("MM-DD-YYYY"), end: end.format("MM-DD-YYYY") };
  };
  const { start: defReactStart, end: defReactEnd } = getDefaultReactDates();
  const [reactStart, setReactStart] = useState(defReactStart);
  const [reactEnd, setReactEnd] = useState(defReactEnd);

  // ── Cancelled state ──
  const [cancPS, setCancPS] = useState(0);
  const [cancStatus, setCancStatus] = useState(["Cancelled", "Failed"]);
  const [notReappointed, setNotReappointed] = useState(true);
  const [cancStart, setCancStart] = useState(startDate || "");
  const [cancEnd, setCancEnd] = useState(endDate || "");
  const [cancDateEnabled, setCancDateEnabled] = useState(true);

  // ── PreAppts state ──
  const [prePS, setPrePS] = useState([0]);
  const getDefaultPreDates = () => {
    const end = moment().subtract(18, "months");
    const start = end.clone().subtract(1, "year");
    return { start: start.format("MM-DD-YYYY"), end: end.format("MM-DD-YYYY") };
  };
  const { start: defPreStart, end: defPreEnd } = getDefaultPreDates();
  const [preStart, setPreStart] = useState(defPreStart);
  const [preEnd, setPreEnd] = useState(defPreEnd);

  const [pfCalendarOpen, setPfCalendarOpen] = useState(false);
  const [pfSelectedDate, setPfSelectedDate] = useState(null);
  const handleDateSelect = (date) => {
    setSelectedDate(date);
    handleInputChange("lastVisit", date);
  };
  useEffect(() => {
    dispatch(fetchInsuranceList(inputFields));
  }, [inputFields]);
  // ── Redux selectors ──
  const {
    PatientFinder,
    isLoadingPatientFinder,
    SearchRecallData,
    isLoadingSearchRecallData,
    SearchTreatmentData,
    isLoadingSearchTreatmentData,
    SearchReactivationData,
    isLoadingSearchReactivationData,
    SearchCancelledApptData,
    isLoadingSearchCancelledApptData,
    SearchPreApptsData,
    isLoadingSearchPreApptsData,
  } = useSelector((state) => state.PatientFinderData);
  // console.log("PatientFinder", PatientFinder);
  const sliceState = useSelector((state) => state.treatMentRevenIQSlices);
  // console.log("sliceState", sliceState);
  const ProcCodeData = Array.isArray(sliceState?.ProcCodeData)
    ? sliceState.ProcCodeData
    : [];
  // console.log("SearchPreApptsData", SearchPreApptsData);
  const isLoadingRecall = isLoadingSearchRecallData;
  const isLoadingTreat = isLoadingSearchTreatmentData;
  const isLoadingReact = isLoadingSearchReactivationData;
  const isLoadingCanc = isLoadingSearchCancelledApptData;
  const isLoadingPre = isLoadingSearchPreApptsData;
  const [pfRowData, setPfRowData] = useState([]);

  const [data, setData] = useState({
    status: "",
    lastVisit: "",
    insurance: 0,
    employer: "",
    gender: "",
    minAge: 0,
    maxAge: 100,
    tags: "",
    insurenceName: "NoInsurance",
  });
  useEffect(() => {
    if (inputFields && inputFields !== 0) {
      dispatch(fetchInsuranceListPatientFinder(inputFields));
      dispatch(resetData());
      dispatch(fetchAddTagPatentFinder({ clinicId, Inactive: false }));
      dispatch(fetchAddTag({ clinicId, Inactive: false }));
      dispatch(fetchProcCode(clinicId));
    }
  }, [inputFields]);

  useEffect(() => {
    setPfRowData(PatientFinder);
  }, [PatientFinder]);

  useEffect(() => {
    return () => {
      dispatch(resetTreatMentIQData());
    };
  }, []);

  // ── Module switch ──
  const handleModuleChange = (mod) => {
    setActiveModule(mod);
    setSearched(false);
  };
  useEffect(() => {
    // console.log("call api redux *************");
    if (inputFields !== 0 && inputFields !== "") {
      dispatch(fetchInsuranceListPatientFinder(inputFields));
      dispatch(resetData());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputFields]);

  const handleInputChange = (field, value) => {
    // console.log("value", value);
    if (field === "age") {
      setData((prev) => ({
        ...prev,
        minAge: value[0],
        maxAge: value[1],
      }));
    } else {
      setData((prev) => ({ ...prev, [field]: value }));
    }
  };

  const handleSearch = useCallback(
    (overrideStart, overrideEnd) => {
      if (!clinicId) return;

      // ── Validate: at least one patient status must be selected ────────────
      const needsPatStatus = [
        "recall",
        "treatment",
        "reactivation",
        "preappts",
      ];
      if (needsPatStatus.includes(activeModule)) {
        const ps =
          activeModule === "recall"
            ? recallPS
            : activeModule === "treatment"
              ? treatPS
              : activeModule === "reactivation"
                ? reactPS
                : prePS;
        if (!ps || ps?.length === 0) {
          toast.warning("Please select at least one patient status.", {
            position: "top-right",
          });
          return;
        }
      }
      // if (!data.insurance && data.insurenceName === "") {
      //   toast.error("The insurance field is required.", {
      //     position: "top-right",
      //   });
      //   return;
      // }
      setSearched(true);

      // ── Shared query-string filter params from the filter row ─────────────
      const filterParams = {
        insurance: data.insurance ?? 0,
        lastVisit: data.lastVisit
          ? moment(data.lastVisit).format("MM-DD-YYYY")
          : "",
        gender: data.gender || "",
        minAge: data.minAge ?? 0,
        maxAge: data.maxAge ?? 100,
        tags: data.tags || "",
        insurenceName: data.insurenceName || "",
      };

      const resolvedStart = toApiDate(
        overrideStart ??
          (activeModule === "treatment"
            ? startDate
            : activeModule === "cancelled"
              ? cancStart
              : activeModule === "reactivation"
                ? reactStart
                : activeModule === "preappts"
                  ? preStart
                  : recallStart),
      );
      const resolvedEnd = toApiDate(
        overrideEnd ??
          (activeModule === "treatment"
            ? endDate
            : activeModule === "cancelled"
              ? cancEnd
              : activeModule === "reactivation"
                ? reactEnd
                : activeModule === "preappts"
                  ? preEnd
                  : recallEnd),
      );

      if (activeModule === "recall") {
        dispatch(
          fetchSearchRecallData({
            ...filterParams,
            ClinicId: clinicId,
            patStatus: recallPS,
            startDate: recallDateEnabled ? resolvedStart : "",
            endDate: recallDateEnabled ? resolvedEnd : "",
            NotOnRecall: notOnRecall,
          }),
        );
      } else if (activeModule === "treatment") {
        dispatch(
          fetchSearchTreatmentData({
            ...filterParams,
            ClinicId: clinicId,
            patStatus: treatPS,
            tpStatus: treatTpStatus,
            startDate: treatDateEnabled ? resolvedStart : "",
            endDate: treatDateEnabled ? resolvedEnd : "",
            services: treatProcCodes?.length > 0 ? treatProcCodes : [],
          }),
        );
      } else if (activeModule === "reactivation") {
        dispatch(
          fetchSearchReactivationData({
            ...filterParams,
            ClinicId: clinicId,
            patStatus: reactPS,
            startDate: resolvedStart,
            endDate: resolvedEnd,
          }),
        );
      } else if (activeModule === "cancelled") {
        dispatch(
          fetchSearchCancelledApptData({
            ...filterParams,
            ClinicId: clinicId,
            patStatus:
              cancPS !== null && cancPS !== undefined ? [cancPS] : [0, 1, 2],
            startDate: resolvedStart,
            endDate: resolvedEnd,
            notReappointed: notReappointed,
            cancelledAppointmentStatus: cancStatus,
          }),
        );
      } else if (activeModule === "preappts") {
        dispatch(
          fetchSearchPreApptsData({
            ...filterParams,
            ClinicId: clinicId,
            patStatus: prePS,
            startDate: resolvedStart,
            endDate: resolvedEnd,
          }),
        );
      } else {
        dispatch(
          fetchPatientFinder({
            inputFields, // → used as clinicid in slice URL
            status: data?.status || "Active",
            insurance: data.insurance ?? 0,
            lastVisit: data.lastVisit
              ? moment(data.lastVisit).format("MM-DD-YYYY")
              : "",
            gender: data.gender || "",
            minAge: data.minAge ?? 0,
            maxAge: data.maxAge ?? 100,
            tags: data.tags || "",
            insurenceName: data.insurenceName || "",
          }),
        );
      }
    },
    [
      activeModule,
      clinicId,
      inputFields,
      data,
      recallPS,
      recallStart,
      recallEnd,
      recallDateEnabled,
      notOnRecall,
      treatPS,
      treatTpStatus,
      treatDateEnabled,
      treatProcCodes,
      startDate,
      endDate,
      reactPS,
      reactStart,
      reactEnd,
      cancPS,
      cancStatus,
      notReappointed,
      cancStart,
      cancEnd,
      cancDateEnabled,
      prePS,
      preStart,
      preEnd,
    ],
  );
  const handleExport = useCallback(() => {
    const mod = activeModule;
    let rows = [];
    let sheetName = mod;
    let fileName = `${mod}Report.csv`;

    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `${mod} exported: ${startDate} to ${endDate}`,
      }),
    );

    if (mod === "recall") {
      rows = SearchRecallData?.data?.map((r) => ({
        Name: r.name || "—",
        "Due date": fmtDate(r.dateDue),
        "Last visit": fmtDate(r.lastVisit),
      }));
    } else if (mod === "treatment") {
      rows = SearchTreatmentData.map((r) => ({
        Name: r.patientName || r.name || "—",
        Date: r.date || r.treatDate || "",
        "Service / tooth / surface": r.procCodes || r.services || "—",
        Amount: r.amount ?? r.total ?? 0,
      }));
    } else if (mod === "reactivation") {
      rows = SearchReactivationData.map((r) => ({
        Name: r.name || "—",
        "Last visit": fmtDate(r.lastVisit),
      }));
    } else if (mod === "cancelled") {
      rows = SearchCancelledApptData.map((r) => ({
        Name: r.name || "—",
        Date: fmtDate(r.startTime),
        "Proc codes": r.procCodes || "—",
        Status: r.appointmentStatus || "—",
        Amount: r.totalProcFee != null ? `$${r.totalProcFee.toFixed(2)}` : "—",
      }));
    } else if (mod === "preappts") {
      rows = SearchPreApptsData.map((r) => ({
        Name: r.name || "—",
        Date: fmtDate(r.date),
        Services: r.procCodes || "—",
      }));
    } else if (mod === "patientfinder") {
      const params = { fileName: `${inputFieldsValue} Patient Finder.csv` };
      gridRef.current?.api?.exportDataAsCsv(params);
      return;
    }

    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, sheetName);
    XLSX.writeFile(wb, fileName, { bookType: "csv" });
  }, [
    activeModule,
    SearchRecallData,
    SearchTreatmentData,
    SearchReactivationData,
    SearchCancelledApptData,
    SearchPreApptsData,
    clinicId,
    inputFields,
    inputFieldsValue,
    startDate,
    endDate,
    dispatch,
  ]);

  // ── Row click ──
  const handleRowClick = useCallback(
    (row) => {
      const id = row.id ?? row.patientId;
      setPatientInputFields(id);
      setSearchPatientOverviewModal(true);
    },
    [setPatientInputFields],
  );

  // ── PF columns ──
  const [pfColumnDefs] = useState([
    {
      headerName: "Patient",
      field: "name",
      floatingFilter: true,
      width: 220,
      minWidth: 250,
      cellRenderer: (params) => (
        <p
          className="ag_grid_caps cursors head_td"
          onClick={() => {
            setPatientInputFields(params?.data?.id);
            setSearchPatientOverviewModal(true);
          }}
        >
          {params.value}
        </p>
      ),
    },
    {
      headerName: "Date of Birth",
      field: "birthdate",
      width: 180,
      minWidth: 130,
      cellRenderer: (params) => (
        <p>
          {params.value === null
            ? "...."
            : moment(params.value).format("MM-DD-YYYY")}
        </p>
      ),
    },
    {
      headerName: "First Visit Date",
      field: "firstVisit",
      width: 120,
      minWidth: 120,
      cellRenderer: (params) => (
        <p>
          {params.value === null
            ? "..."
            : moment(params.value).format("MM-DD-YYYY")}
        </p>
      ),
    },
    {
      headerName: "Last Visit Date",
      field: "lastVisit",
      width: 120,
      minWidth: 120,
      cellRenderer: (params) => (
        <p>
          {params.value === null
            ? "...."
            : moment(params.value).format("MM-DD-YYYY")}
        </p>
      ),
    },
    {
      headerName: "Next Visit Date",
      field: "nextRegular",
      width: 180,
      minWidth: 130,
      cellRenderer: (params) => (
        <p>
          {params.value === null
            ? "...."
            : moment(params.value).format("MM-DD-YYYY")}
        </p>
      ),
    },
  ]);
  const pfDefaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
  };

  const recallCols = [
    { key: "name", header: "Name" },
    {
      key: "firstVisit",
      header: "First Visit",
      render: (r) => fmtDate(r.firstVisit),
    },
    {
      key: "lastVisit",
      header: "Last Visit",
      render: (r) => fmtDate(r.lastVisit),
    },
    {
      key: "birthdate",
      header: "Date of Birth",
      render: (r) => fmtDate(r.birthdate),
    },
    {
      key: "nextRegular",
      header: "Next Visit",
      render: (r) => fmtDate(r.nextRegular),
    },
  ];
  const treatCols = [
    { key: "name", header: "Name" },
    {
      key: "firstVisit",
      header: "First Visit",
      render: (r) => fmtDate(r.firstVisit),
    },
    {
      key: "lastVisit",
      header: "Last Visit",
      render: (r) => fmtDate(r.lastVisit),
    },
    {
      key: "birthdate",
      header: "Date of Birth",
      render: (r) => fmtDate(r.birthdate),
    },
    {
      key: "nextRegular",
      header: "Next Visit",
      render: (r) => fmtDate(r.nextRegular),
    },
  ];
  const reactCols = [
    { key: "name", header: "Name" },
    {
      key: "firstVisit",
      header: "First Visit",
      render: (r) => fmtDate(r.firstVisit),
    },
    {
      key: "lastVisit",
      header: "Last Visit",
      render: (r) => fmtDate(r.lastVisit),
    },
    {
      key: "birthdate",
      header: "Date of Birth",
      render: (r) => fmtDate(r.birthdate),
    },
    {
      key: "nextRegular",
      header: "Next Visit",
      render: (r) => fmtDate(r.nextRegular),
    },
  ];
  const cancCols = [
    { key: "name", header: "Name" },
    {
      key: "firstVisit",
      header: "First Visit",
      render: (r) => fmtDate(r.firstVisit),
    },
    {
      key: "lastVisit",
      header: "Last Visit",
      render: (r) => fmtDate(r.lastVisit),
    },
    {
      key: "birthdate",
      header: "Date of Birth",
      render: (r) => fmtDate(r.birthdate),
    },
    {
      key: "nextRegular",
      header: "Next Visit",
      render: (r) => fmtDate(r.nextRegular),
    },
  ];
  const preCols = [
    { key: "name", header: "Name" },
    {
      key: "firstVisit",
      header: "First Visit",
      render: (r) => fmtDate(r.firstVisit),
    },
    {
      key: "lastVisit",
      header: "Last Visit",
      render: (r) => fmtDate(r.lastVisit),
    },
    {
      key: "birthdate",
      header: "Date of Birth",
      render: (r) => fmtDate(r.birthdate),
    },
    {
      key: "nextRegular",
      header: "Next Visit",
      render: (r) => fmtDate(r.nextRegular),
    },
  ];

  // ── current module loading / rows ──
  const currentLoading = {
    recall: isLoadingRecall,
    treatment: isLoadingTreat,
    reactivation: isLoadingReact,
    cancelled: isLoadingCanc,
    preappts: isLoadingPre,
    patientfinder: isLoadingPatientFinder,
    "": isLoadingPatientFinder,
  }[activeModule];

  const totalFound = {
    recall: SearchRecallData?.length,
    treatment: SearchTreatmentData?.length,
    reactivation: SearchReactivationData?.length,
    cancelled: SearchCancelledApptData?.length,
    preappts: SearchPreApptsData?.length,
    patientfinder: pfRowData?.length ?? 0,
  }[activeModule];
  const LastVisitCalender = ({ value, onSelect, onClose }) => {
    return (
      <Modal
        size="sm"
        show={true}
        onHide={onClose}
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Body className="p-0">
          <Calendar
            onChange={(date) => {
              onSelect(date);
              onClose();
            }}
            value={value === null ? undefined : value}
          />
        </Modal.Body>
      </Modal>
    );
  };
  return (
    <>
      <style>{`
          .ps-dropdown-panel {
          position: absolute; top: calc(100% + 6px); left: 0; z-index: 999;
          background: #fff; border: 1.5px solid #e5e7eb; border-radius: 8px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.12); min-width: 210px;
          animation: dropIn 0.15s ease;
          padding:10px;
          cursor:pointer
        }
        .iq-root { font-family: 'Segoe UI', -apple-system, sans-serif; font-size: 13px; color: #374151; }
        .iq-card { background: #fff; border-radius: 10px; border: 1px solid #e2e8f0; box-shadow: 0 1px 4px rgba(0,0,0,.06), 0 4px 16px rgba(0,0,0,.04); margin-top: 12px; padding: 18px 20px 20px; position: relative; }
        .iq-top-row { display: flex; align-items: flex-end; gap: 16px; flex-wrap: wrap; margin-bottom: 16px; padding-bottom: 14px; border-bottom: 1px solid #f1f5f9; }
        .iq-module-select { height: 36px; border: 1.5px solid #dad6d6; border-radius: 6px; padding: 0 10px; font-size: 13px; font-weight: 500; color: #5e5959; background: #fff; outline: none; cursor: pointer; min-width: 160px; }
        .iq-filter-row { display: flex; gap: 16px; flex-wrap: wrap; align-items: flex-end; margin-bottom: 14px; }
        .iq-filter-block { display: flex; flex-direction: column; gap: 5px; }
        .iq-filter-label { font-size: 14px; font-weight: 600; color: rgb(39, 39, 39) ; text-transform: uppercase; letter-spacing: .04em; white-space: nowrap; }.iq-dd-wrapper { position: relative; display: inline-flex; align-items: center; gap: 5px; z-index: 100; } .iq-dd-wrapper { position: relative; display: inline-flex; align-items: center; gap: 5px; }
        .iq-pill { display: flex; align-items: center; gap: 8px; border: 1.5px solid #cbd5e1; border-radius: 6px; padding: 5px 12px; cursor: pointer; background: #fff; font-size: 13px; color: #374151; user-select: none; height: 36px; min-width: 150px; }
        .iq-pill:hover { border-color: #94a3b8; }
        .iq-dd-wrapper:focus-within { z-index: 1000; }
        .iq-pill.active { border-color: #007bff; }
        .iq-pill-label { flex: 1; }
        .iq-chevron { transition: transform .2s; flex-shrink: 0; color: #64748b; }
        .iq-chevron.up { transform: rotate(180deg); }
        .iq-clear-btn { border: none; background: none; color: #9ca3af; cursor: pointer; font-size: 12px; padding: 0; line-height: 1; }
        .iq-dd-panel { position: absolute; top: calc(100% + 4px); left: 0; z-index: 9999; background: #fff; border: 1.5px solid #e2e8f0; border-radius: 8px; box-shadow: 0 8px 24px rgba(0,0,0,.12); min-width: 210px; animation: iqDropIn .15s ease; }
        .iq-filter-row { overflow: visible !important; }
        .iq-dd-panel.wide { width: 300px; }
.iq-card        { overflow: visible !important; }
        @keyframes iqDropIn { from{opacity:0;transform:translateY(-4px)} to{opacity:1;transform:translateY(0)} }
        .iq-dd-search { display: flex; align-items: center; gap: 6px; padding: 7px 10px; border-bottom: 1px solid #f1f5f9; }
        .iq-dd-search input { border: none; outline: none; font-size: 13px; flex: 1; background: transparent; color: #374151; }
        .iq-dd-opt { display: flex; align-items: center; gap: 8px; padding: 8px 12px; cursor: pointer; font-size: 13px; color: #374151; }
        .iq-dd-opt:hover { background: #f8fafc; }
        .iq-dd-opt.sel { background: #eff6ff; color: #007bff; font-weight: 500; }
        .iq-dd-opt input[type="checkbox"] { accent-color: #007bff; width: 13px; height: 13px; cursor: pointer; flex-shrink: 0; }
        .iq-date-box { display: flex; align-items: center; gap: 7px; border: 1.5px solid #cbd5e1; border-radius: 6px; padding: 5px 10px; background: #fff; height: 36px; white-space: nowrap; }
        .iq-date-box.disabled { opacity: .45; pointer-events: none; background: #f8fafc; }
        .iq-date-span { font-size: 13px; color: #374151; cursor: pointer; min-width: 86px; position: relative; }
        .iq-date-to { font-size: 12px; color: #94a3b8; }
        .iq-tp-group { display: flex; flex-direction: column; gap: 6px; border: 1.5px solid #e5e7eb; border-radius: 8px; padding: 10px 14px; background: #fafbff; }
        .iq-tp-label { display: flex; align-items: flex-start; gap: 7px; cursor: pointer; font-size: 13px; color: #374151; }
        .iq-tp-sub { display: block; font-size: 11px; color: #9ca3af; margin-top: 2px; }
        .iq-inline-chk { display: flex; align-items: center; gap: 6px; font-size: 13px; color: #374151; cursor: pointer; }
        .iq-inline-chk input { accent-color: #007bff; width: 13px; height: 13px; cursor: pointer; }
        .iq-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 14px; padding-top: 12px; border-top: 1px solid #f1f5f9; }
        .iq-found { font-size: 13px; color: #64748b; }
        .iq-found strong { color: #0f172a; font-weight: 600; }
        .iq-search-btn { background: #007bff; color: #fff; border: none; border-radius: 6px; padding: 8px 28px; font-size: 13px; font-weight: 500; cursor: pointer; transition: background .15s; }
        .iq-search-btn:hover:not(:disabled) { background: #0056cc; }
        .iq-search-btn:disabled { background: #94a3b8; cursor: not-allowed; }
        .iq-results { background: #fff; border-radius: 10px; border: 1px solid #e2e8f0; box-shadow: 0 1px 4px rgba(0,0,0,.06); overflow: hidden; margin-top: 12px; }
        .iq-results-bar { display: flex; justify-content: space-between; align-items: center; padding: 10px 14px; border-bottom: 1px solid #e2e8f0; background: #f8fafc; flex-wrap: wrap; gap: 8px; }
        .iq-filter-input { border: 1.5px solid #e2e8f0; border-radius: 6px; padding: 5px 10px; font-size: 13px; outline: none; width: 180px; }
        .iq-filter-input:focus { border-color: #007bff; }
        .iq-table { width: 100%; border-collapse: collapse; font-size: 13px; }
        .iq-table thead tr { background: #f8fafc; }
        .iq-table th { padding: 10px 14px; text-align: left; font-size: 11px; font-weight: 700; color: #64748b; text-transform: uppercase; letter-spacing: .06em; white-space: nowrap; border-bottom: 1.5px solid #e2e8f0; }
        .iq-table td { padding: 10px 14px; border-bottom: 1px solid #f1f5f9; color: #374151; vertical-align: middle; }
        .iq-tr:last-child td { border-bottom: none; }
        .iq-tr:hover { background: #f8fafc; }
        .iq-avatar { width: 30px; height: 30px; border-radius: 50%; background: #dbeafe; color: #007bff; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; text-transform: uppercase; }
        .iq-name-link { font-weight: 500; color: #007bff; cursor: pointer; }
        .iq-name-link:hover { text-decoration: underline; }
        .iq-state-cell { text-align: center; padding: 40px 0; color: #94a3b8; font-size: 14px; }
        .iq-spinner { display: inline-block; width: 16px; height: 16px; border: 2px solid #e2e8f0; border-top-color: #007bff; border-radius: 50%; animation: iqSpin .7s linear infinite; vertical-align: middle; margin-right: 8px; }
        @keyframes iqSpin { to { transform: rotate(360deg); } }
        .iq-pagination { display: flex; align-items: center; justify-content: space-between; padding: 10px 14px; border-top: 1px solid #e2e8f0; flex-wrap: wrap; gap: 8px; }
        .iq-pag-info { font-size: 12px; color: #64748b; }
        .iq-pag-controls { display: flex; align-items: center; gap: 3px; }
        .iq-page-btn { min-width: 28px; height: 28px; padding: 0 5px; border: 1.5px solid #e2e8f0; border-radius: 5px; background: #fff; color: #374151; font-size: 13px; cursor: pointer; display: flex; align-items: center; justify-content: center; }
        .iq-page-btn:hover:not(:disabled) { border-color: #007bff; color: #007bff; background: #eff6ff; }
        .iq-page-btn.active { background: #007bff; color: #fff; border-color: #007bff; font-weight: 700; }
        .iq-page-btn:disabled { opacity: .35; cursor: not-allowed; }
        .iq-pag-ellipsis { color: #9ca3af; font-size: 13px; padding: 0 3px; }
        .iq-help-icon { position: absolute; top: 12px; right: 14px; cursor: pointer; font-size: 22px; color: #64748b; }
        .iq-help-icon:hover { color: #007bff; }
      `}</style>

      <div className="iq-root">
        <div className="iq-card">
          {/* Help icon */}
          <span
            className="iq-help-icon"
            onClick={() => setShowHelpModal(true)}
            title="Help"
          >
            <MdHelp />
          </span>

          {/* Module selector row */}
          <div className="iq-top-row">
            <div className="iq-filter-block">
              <span className="iq-filter-label">Module</span>
              <select
                className="iq-module-select"
                value={activeModule}
                onChange={(e) => handleModuleChange(e.target.value)}
                disabled={currentLoading}
              >
                <option value="">— Select module —</option>
                {MODULES.map((m) => (
                  <option key={m.value} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          {activeModule !== "" && (
            <>
              {/* ═══ RECALL ═══ */}
              {activeModule === "recall" && (
                <>
                  <div className="iq-filter-row">
                    <div className="iq-filter-block">
                      <span className="iq-filter-label">Patient status</span>
                      <PatientStatusMulti
                        selected={recallPS}
                        onChange={setRecallPS}
                      />
                    </div>
                    <div className="iq-filter-block">
                      <span className="iq-filter-label">Recall due</span>
                      <DateRangeBox
                        startDate={recallStart}
                        endDate={recallEnd}
                        onStartChange={setRecallStart}
                        onEndChange={setRecallEnd}
                        withCheckbox
                        checked={recallDateEnabled}
                        onCheck={setRecallDateEnabled}
                        onShortcut={(s, e) => {
                          setRecallDateEnabled(true);
                          setRecallStart(s);
                          setRecallEnd(e);
                          handleSearch(s, e);
                        }}
                      />
                    </div>
                    <div
                      className="iq-filter-block"
                      style={{ justifyContent: "flex-end", paddingBottom: 4 }}
                    >
                      <label className="iq-inline-chk">
                        <input
                          type="checkbox"
                          checked={notOnRecall}
                          onChange={(e) => setNotOnRecall(e.target.checked)}
                        />
                        Not on recall
                      </label>
                    </div>
                  </div>
                </>
              )}

              {/* ═══ TREATMENT ═══ */}
              {activeModule === "treatment" && (
                <>
                  <div className="iq-section-sep">Treatment</div>
                  <div className="iq-filter-row" style={{ marginBottom: 12 }}>
                    <div className="iq-filter-block">
                      <span className="iq-filter-label">Patient status</span>
                      <PatientStatusMulti
                        selected={treatPS}
                        onChange={setTreatPS}
                      />
                    </div>
                    <div className="iq-filter-block">
                      <span className="iq-filter-label">Date range</span>
                      <DateRangeBox
                        startDate={startDate}
                        endDate={endDate}
                        onStartChange={setStartDate}
                        onEndChange={setEndDate}
                        withCheckbox
                        checked={treatDateEnabled}
                        onCheck={setTreatDateEnabled}
                        onShortcut={(s, e) => {
                          setTreatDateEnabled(true);
                          setStartDate(s);
                          setEndDate(e);
                          handleSearch(s, e);
                        }}
                      />
                    </div>
                    <div className="iq-filter-block">
                      <span className="iq-filter-label">Services</span>
                      <ProcCodesMulti
                        options={ProcCodeData}
                        selected={treatProcCodes}
                        onChange={setTreatProcCodes}
                      />
                    </div>
                  </div>
                  <div className="iq-filter-block">
                    <span
                      className="iq-filter-label"
                      style={{ marginBottom: 6, display: "block" }}
                    >
                      Unfinished treatment
                    </span>
                    <TpStatusGroup
                      value={treatTpStatus}
                      onChange={setTreatTpStatus}
                    />
                  </div>
                </>
              )}

              {/* ═══ REACTIVATION ═══ */}
              {activeModule === "reactivation" && (
                <div className="iq-filter-row">
                  <div className="iq-filter-block">
                    <span className="iq-filter-label">Patient status</span>
                    <PatientStatusMulti
                      selected={reactPS}
                      onChange={setReactPS}
                    />
                  </div>
                  <div className="iq-filter-block">
                    <span className="iq-filter-label">Last visit</span>
                    <DateRangeBox
                      startDate={reactStart}
                      endDate={reactEnd}
                      onStartChange={setReactStart}
                      onEndChange={setReactEnd}
                      onShortcut={(s, e) => {
                        setReactStart(s);
                        setReactEnd(e);
                        handleSearch(s, e);
                      }}
                    />
                  </div>
                </div>
              )}

              {/* ═══ CANCELLED APPT ═══ */}
              {activeModule === "cancelled" && (
                <>
                  <div className="iq-filter-row" style={{ marginBottom: 12 }}>
                    <div className="iq-filter-block">
                      <span className="iq-filter-label">Patient status</span>
                      <PatientStatusSingle
                        selected={cancPS}
                        onChange={setCancPS}
                      />
                    </div>
                  </div>
                  <div className="iq-section-sep">Service details</div>
                  <div className="iq-filter-row">
                    <div className="iq-filter-block">
                      <span className="iq-filter-label">
                        Cancelled appointment
                      </span>
                      <CancelledStatusMulti
                        selected={cancStatus}
                        onChange={setCancStatus}
                      />
                    </div>
                    <div
                      className="iq-filter-block"
                      style={{ justifyContent: "flex-end", paddingBottom: 4 }}
                    >
                      <label className="iq-inline-chk">
                        <input
                          type="checkbox"
                          checked={notReappointed}
                          onChange={(e) => setNotReappointed(e.target.checked)}
                        />
                        Not reappointed
                      </label>
                    </div>
                    {notReappointed && (
                      <div className="iq-filter-block">
                        <span className="iq-filter-label">Date range</span>
                        <DateRangeBox
                          startDate={cancStart}
                          endDate={cancEnd}
                          onStartChange={setCancStart}
                          onEndChange={setCancEnd}
                          withCheckbox
                          checked={cancDateEnabled}
                          onCheck={setCancDateEnabled}
                          onShortcut={(s, e) => {
                            setCancDateEnabled(true);
                            setCancStart(s);
                            setCancEnd(e);
                            handleSearch(s, e);
                          }}
                        />
                      </div>
                    )}
                    {!notReappointed && (
                      <div className="iq-filter-block">
                        <span className="iq-filter-label">Date range</span>
                        <DateRangeBox
                          startDate={cancStart}
                          endDate={cancEnd}
                          onStartChange={setCancStart}
                          onEndChange={setCancEnd}
                        />
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* ═══ PRE-APPTS ═══ */}
              {activeModule === "preappts" && (
                <div className="iq-filter-row">
                  <div className="iq-filter-block">
                    <span className="iq-filter-label">Patient status</span>
                    <PatientStatusMulti selected={prePS} onChange={setPrePS} />
                  </div>
                  <div className="iq-filter-block">
                    <span className="iq-filter-label">Date range</span>
                    <DateRangeBox
                      startDate={preStart}
                      endDate={preEnd}
                      onStartChange={setPreStart}
                      onEndChange={setPreEnd}
                      onShortcut={(s, e) => {
                        setPreStart(s);
                        setPreEnd(e);
                        handleSearch(s, e);
                      }}
                    />
                  </div>
                </div>
              )}
            </>
          )}

          {/* ═══ PATIENT FINDER ═══ */}
          <></>
          <Row className="mb-2">
            <Col lg={4} md={4} sm={6}>
              <Form.Label>
                <strong className="mb-0 text_color">Status</strong>
              </Form.Label>
              <Form.Select
                className=""
                style={{ fontSize: "medium" }}
                onChange={(e) => handleInputChange("status", e.target.value)}
              >
                {Status?.map((x, id) => (
                  <option
                    className="selectOptions"
                    style={{ color: "black" }}
                    key={id}
                    value={x.value}
                  >
                    {x.title}
                  </option>
                ))}
              </Form.Select>
            </Col>
            <Col lg={4} md={4} sm={6}>
              <Form.Label>
                <strong className="mb-0 text_color">Insurance</strong>{" "}
              </Form.Label>
              <Form.Select
                style={{ fontSize: "medium" }}
                value={
                  data.insurenceName === "NoInsurance"
                    ? "NO_INSURANCE"
                    : data.insurenceName === "SelectAll"
                      ? "SELECT_ALL"
                      : data.insurance.toString()
                }
                onChange={(e) => {
                  let insurance = 0;
                  let insurenceName = "";

                  const value = e.target.value;

                  if (value === "NO_INSURANCE") {
                    insurance = 0;
                    insurenceName = "NoInsurance";
                  } else if (value === "SELECT_ALL") {
                    insurance = 0;
                    insurenceName = "SelectAll";
                  } else {
                    insurance = Number(value);
                    const selectedInsurance = insuranceList.find(
                      (option) => option.carrierNum.toString() === value,
                    );
                    insurenceName = selectedInsurance?.carrierName || "";
                  }

                  handleInputChange("insurance", insurance);
                  handleInputChange("insurenceName", insurenceName);
                }}
              >
                <option value="NO_INSURANCE">No Insurance</option>
                <option value="SELECT_ALL">Select All</option>
                {insuranceList?.map((option, id) => (
                  <option key={id} value={option.carrierNum}>
                    {option.carrierName}
                  </option>
                ))}
              </Form.Select>
            </Col>

            <Col lg={4} md={4} sm={6}>
              <Form.Label>
                <strong className="mb-0  text_color">Last Visit</strong>
              </Form.Label>
              <br />
              <Button
                className="btn btn-light d-flex align-items-center"
                onClick={() => setIsModalOpen(true)}
                style={{ width: "137px" }}
              >
                {selectedate
                  ? moment(selectedate).format("MM-DD-YYYY")
                  : "Select Date"}
                <FaCalendarAlt style={{ marginLeft: "12px" }} />
              </Button>
              {/* 👇 Render the modal */}
              {isModalOpen && (
                <LastVisitCalender
                  value={selectedate}
                  onSelect={(date) => handleDateSelect(date)}
                  onClose={() => setIsModalOpen(false)}
                />
              )}
            </Col>
          </Row>

          <Row>
            <Col lg={4} md={4} sm={6}>
              <Form.Label>
                <h6 className="mb-0">Gender</h6>
              </Form.Label>
              <Form.Select
                className=""
                style={{ fontSize: "medium" }}
                onChange={(e) => handleInputChange("gender", e.target.value)}
              >
                {selectGender?.map((option, id) => (
                  <option key={id} value={option.value}>
                    {option.title}
                  </option>
                ))}
              </Form.Select>
            </Col>
            <Col lg={4} md={4} sm={6} style={{ marginTop: "12px" }}>
              <Form.Label className="px-1 w-100 d-flex justify-content-between">
                <h6 className="mb-0 ">Age </h6>
                <h6 className="mb-0 ">{data.age}</h6>
              </Form.Label>
              {/* <Form.Range
              className="form-range"
              style={{ fontSize: "medium" }}
              value={data.age}
              onChange={(e) => handleInputChange("age", e.target.value)}
            /> */}

              <AgeRangeSlider
                value={[data.minAge, data.maxAge]}
                onChange={(val) => handleInputChange("age", val)}
              />
            </Col>
            <Col lg={4} md={4} sm={6}>
              <Form.Label>
                <strong className="mb-0 text_color">Tags</strong>{" "}
              </Form.Label>
              <Form.Select
                className=""
                style={{ fontSize: "medium" }}
                onChange={(e) => handleInputChange("tags", e.target.value)}
              >
                <option
                  className="selectOptions"
                  style={{ color: "black" }}
                  value=""
                >
                  Select Tag
                </option>
                <option
                  className="selectOptions"
                  style={{ color: "black" }}
                  value=""
                >
                  No Tag
                </option>
                {addTagData?.map((option, id) => (
                  <option key={id} value={option.tagName}>
                    {option.tagName}
                  </option>
                ))}
              </Form.Select>
            </Col>
          </Row>
          {/* Footer: patients found + Search button */}
          <div className="iq-footer">
            <span className="iq-found">
              {searched && !currentLoading ? (
                <>
                  <strong>{(totalFound ?? 0).toLocaleString()}</strong> patients
                  found
                </>
              ) : (
                <span />
              )}
            </span>
            <button
              className="iq-search-btn"
              onClick={() => handleSearch()}
              disabled={currentLoading || isLoadingPatientFinder}
            >
              {currentLoading || isLoadingPatientFinder ? (
                <>
                  <span
                    style={{
                      display: "inline-block",
                      width: 12,
                      height: 12,
                      border: "2px solid rgba(255,255,255,0.4)",
                      borderTopColor: "#fff",
                      borderRadius: "50%",
                      animation: "iqSpin .7s linear infinite",
                      marginRight: 7,
                      verticalAlign: "middle",
                    }}
                  />
                  Searching…
                </>
              ) : (
                "Search"
              )}
            </button>
          </div>
        </div>
        {searched && activeModule && activeModule !== "" && (
          <ResultsTable
            rows={
              {
                recall: SearchRecallData || [],
                treatment: SearchTreatmentData || [],
                reactivation: SearchReactivationData || [],
                cancelled: SearchCancelledApptData || [],
                preappts: SearchPreApptsData || [],
              }[activeModule] || []
            }
            loading={currentLoading}
            columns={
              {
                recall: recallCols,
                treatment: treatCols,
                reactivation: reactCols,
                cancelled: cancCols,
                preappts: preCols,
              }[activeModule] || []
            }
            filterFields={
              {
                recall: ["name", "dateDue", "lastVisit"],
                treatment: ["patientName", "date", "procCodes"],
                reactivation: ["name", "lastVisit"],
                cancelled: ["name", "appointmentStatus", "startTime"],
                preappts: ["name", "date", "procCodes"],
              }[activeModule] || []
            }
            onRowClick={handleRowClick}
            clinicId={clinicId}
            addTagData={addTagData}
            onExport={handleExport}
            idField="id"
            patIdField={activeModule === "cancelled" ? "patientId" : "id"}
          />
        )}

        {searched && activeModule === "" && (
          <ResultsTable
            rows={{ data: Array.isArray(pfRowData) ? pfRowData : [] }}
            loading={isLoadingPatientFinder}
            columns={[
              { key: "name", header: "Name" },
              {
                key: "birthdate",
                header: "Date of Birth",
                render: (r) => fmtDate(r.birthdate),
              },
              {
                key: "firstVisit",
                header: "First Visit",
                render: (r) => fmtDate(r.firstVisit),
              },
              {
                key: "lastVisit",
                header: "Last Visit",
                render: (r) => fmtDate(r.lastVisit),
              },
              {
                key: "nextRegular",
                header: "Next Visit",
                render: (r) => fmtDate(r.nextRegular),
              },
            ]}
            filterFields={["name"]}
            onRowClick={handleRowClick}
            clinicId={clinicId}
            addTagData={addTagData}
            onExport={handleExport}
            idField="id"
            patIdField="id"
          />
        )}
      </div>

      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        isOpd={false}
      />
      <PatientFinderHelpModal
        show={showHelpModal}
        onClose={() => setShowHelpModal(false)}
      />
    </>
  );
};

export default PatientFinder;
