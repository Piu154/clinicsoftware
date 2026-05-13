import React, {
  useState,
  useRef,
  useEffect,
  useContext,
  useCallback,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { CancelledIQ } from "../../../redux/TreatMentRevenIqSlice/TreatMentRevenIqSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import { fetchAddTag } from "../../../redux/tagSlice/AddTagSlice";
import * as XLSX from "xlsx";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";
import NPSeenTag from "../../../components/Popup_Modals/NPSeenTag";
import { Button } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import { toast } from "react-toastify";
import { DateShortcutDropdown } from "./DateShortcutDropdown";
import moment from "moment";
import HelpMessage from "../../../components/common/HelpMessage";
import { Dropdown, Menu } from "antd";

// ─── Patient Status Single-Select Dropdown ────────────────────────────────────
const PATIENT_STATUS_OPTIONS = [
  { label: "Active", value: 0 },
  { label: "Inactive", value: 2 },
  { label: "NonPatient", value: 1 },
];

function PatientStatusDropdown({ selected, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const selectedOption = PATIENT_STATUS_OPTIONS.find(
    (o) => o.value === selected,
  );
  const displayLabel = selectedOption ? selectedOption.label : "Select Status";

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
        {selected !== null && selected !== undefined && (
          <button className="ps-clear-btn" onClick={() => onChange(null)}>
            ✕
          </button>
        )}
      </div>
      {open && (
        <div className="ps-dropdown-panel">
          {PATIENT_STATUS_OPTIONS.map((opt) => (
            <div
              key={opt.value}
              className={`ps-option ${selected === opt.value ? "selected" : ""}`}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
            >
              <span>{opt.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Cancelled Appointment Status Multi-Select Dropdown ───────────────────────
const CANCELLED_STATUS_OPTIONS = [
  { label: "Cancelled", value: "Cancelled" },
  { label: "Failed", value: "Failed" },
  { label: "Open", value: "Open" },
];

function CancelledStatusDropdown({ selected, onChange }) {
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

  const filtered = CANCELLED_STATUS_OPTIONS.filter((o) =>
    o.label.toLowerCase().includes(search.toLowerCase()),
  );

  const toggleOption = (val) =>
    selected.includes(val)
      ? onChange(selected.filter((v) => v !== val))
      : onChange([...selected, val]);

  const toggleAll = () =>
    selected.length === CANCELLED_STATUS_OPTIONS.length
      ? onChange([])
      : onChange(CANCELLED_STATUS_OPTIONS.map((o) => o.value));

  const displayLabel =
    selected.length === 0
      ? "Select Status"
      : selected.length === CANCELLED_STATUS_OPTIONS.length
        ? "All"
        : `${selected.length} Selected`;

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
              checked={selected.length === CANCELLED_STATUS_OPTIONS.length}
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

function DateRangeFilter({
  startDate,
  endDate,
  enabled,
  onToggle,
  onStartChange,
  onEndChange,
  onShortcutSelect,
}) {
  const startPickerRef = useRef(); // ← create refs internally
  const endPickerRef = useRef();

  const toDisplay = (date) => {
    const m = moment(date, ["MM-DD-YYYY", "YYYY-MM-DD", moment.ISO_8601], true);
    return m.isValid() ? m.format("MM-DD-YYYY") : "";
  };

  const toInputValue = (date) => {
    const m = moment(date, ["MM-DD-YYYY", "YYYY-MM-DD", moment.ISO_8601], true);
    return m.isValid() ? m.format("YYYY-MM-DD") : "";
  };

  const handleStartChange = (val) => {
    const m = moment(val, "YYYY-MM-DD", true);
    if (m.isValid()) onStartChange(m.format("MM-DD-YYYY"));
  };

  const handleEndChange = (val) => {
    const m = moment(val, "YYYY-MM-DD", true);
    if (m.isValid()) onEndChange(m.format("MM-DD-YYYY"));
  };

  const hiddenInputStyle = {
    position: "absolute",
    width: 0,
    height: 0,
    opacity: 0,
    overflow: "hidden",
    pointerEvents: "none",
    border: "none",
    outline: "none",
  };

  return (
    <div className="date-range-filter-wrapper">
      <input
        type="checkbox"
        id="dateRangeToggle"
        checked={enabled}
        onChange={(e) => onToggle(e.target.checked)}
        className="date-range-checkbox"
      />

      <div className={`date-range-inputs ${!enabled ? "disabled" : ""}`}>
        {/* ── Start Date ── */}
        <div
          style={{
            position: "relative",
            display: "inline-flex",
            alignItems: "center",
            minWidth: 100,
          }}
        >
          <span
            className="date-input-styled"
            style={{ cursor: enabled ? "pointer" : "default", minWidth: 90 }}
            onClick={() => {
              if (!enabled) return;
              startPickerRef.current?.showPicker?.();
            }}
          >
            {toDisplay(startDate) || "MM-DD-YYYY"}
          </span>
          <input
            ref={startPickerRef}
            type="date"
            value={toInputValue(startDate)}
            onChange={(e) => handleStartChange(e.target.value)}
            disabled={!enabled}
            style={{
              position: "absolute",
              right: 10,
              width: 22,
              opacity: 0,
              pointerEvents: enabled ? "all" : "none",
              cursor: "pointer",
              border: "none", // ← add this
              outline: "none",
            }}
          />
        </div>

        <span className="date-separator">→</span>

        {/* ── End Date ── */}
        <div
          style={{
            position: "relative",
            display: "inline-flex",
            alignItems: "center",
            minWidth: 100,
          }}
        >
          <span
            className="date-input-styled"
            style={{ cursor: enabled ? "pointer" : "default", minWidth: 90 }}
            onClick={() => {
              if (!enabled) return;
              endPickerRef.current?.showPicker?.();
            }}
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
              right: 10,
              width: 22,
              opacity: 0,
              pointerEvents: enabled ? "all" : "none",
              cursor: "pointer",
              border: "none", // ← add this
              outline: "none",
            }}
          />
        </div>

        {onShortcutSelect && (
          <DateShortcutDropdown onSelect={onShortcutSelect} />
        )}
      </div>
    </div>
  );
}

function DateRangeInput({
  startDate,
  endDate,
  onStartChange,
  onEndChange,
  showClock,
}) {
  const startPickerRef = useRef(); // ← create refs internally
  const endPickerRef = useRef();

  const toDisplay = (date) => {
    const m = moment(date, ["MM-DD-YYYY", "YYYY-MM-DD", moment.ISO_8601], true);
    return m.isValid() ? m.format("MM-DD-YYYY") : "";
  };

  const toInputValue = (date) => {
    const m = moment(date, ["MM-DD-YYYY", "YYYY-MM-DD", moment.ISO_8601], true);
    return m.isValid() ? m.format("YYYY-MM-DD") : "";
  };

  const handleStartChange = (val) => {
    const m = moment(val, "YYYY-MM-DD", true);
    if (m.isValid()) onStartChange(m.format("MM-DD-YYYY"));
  };

  const handleEndChange = (val) => {
    const m = moment(val, "YYYY-MM-DD", true);
    if (m.isValid()) onEndChange(m.format("MM-DD-YYYY"));
  };

  const hiddenInputStyle = {
    position: "absolute",
    width: 0,
    height: 0,
    opacity: 0,
    overflow: "hidden",
    pointerEvents: "none",
    border: "none",
    outline: "none",
  };

  return (
    <div className="date-range-box">
      {/* ── Start Date ── */}
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          minWidth: 100,
        }}
      >
        <span
          className="date-input"
          style={{ cursor: "pointer", minWidth: 90 }}
          onClick={() => startPickerRef.current?.showPicker?.()}
        >
          {toDisplay(startDate) || "MM-DD-YYYY"}
        </span>
        <input
          ref={startPickerRef}
          type="date"
          value={toInputValue(startDate)}
          onChange={(e) => handleStartChange(e.target.value)}
          style={hiddenInputStyle}
        />
      </div>

      <span className="date-to">to</span>

      {/* ── End Date ── */}
      <div
        style={{
          position: "relative",
          display: "inline-flex",
          alignItems: "center",
          minWidth: 100,
        }}
      >
        <span
          className="date-input"
          style={{ cursor: "pointer", minWidth: 90 }}
          onClick={() => endPickerRef.current?.showPicker?.()}
        >
          {toDisplay(endDate) || "MM-DD-YYYY"}
        </span>
        <input
          ref={endPickerRef}
          type="date"
          value={toInputValue(endDate)}
          onChange={(e) => handleEndChange(e.target.value)}
          style={hiddenInputStyle}
        />
      </div>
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
  onRowAction,
  clinicId,
  addTagData,
  onExport,
  isLoading,
}) {
  const [isLoadingLocal, setIsLoadingLocal] = useState(false);
  const [filter, setFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState([]);
  const [tags, setTags] = useState([]);
  const [hasSelection, setHasSelection] = useState(false); // ← ADD
  const { inputFields, startDate, endDate } = useContext(Context);
  const dispatch = useDispatch();

  const filtered = data.filter((r) => {
    const q = filter.toLowerCase();
    return (
      (r.name || "").toLowerCase().includes(q) ||
      (r.date || "").toLowerCase().includes(q) ||
      (r.status || "").toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const startIdx = (currentPage - 1) * PAGE_SIZE;
  const pageRows = filtered.slice(startIdx, startIdx + PAGE_SIZE);
  const allPageSelected =
    pageRows.length > 0 &&
    pageRows.every((r) => selectedRows.find((s) => s.id === r.id));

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

    const patId = [...new Set(selectedRows.map((row) => row.patientId))];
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

  // ── row toggle — syncs hasSelection ──────────────────────────────────────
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
        : [
            ...prev,
            ...pageRows.filter((r) => !prev.find((s) => s.id === r.id)),
          ];
      setHasSelection(next.length > 0);
      return next;
    });
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `CancelledIQ Excel exported: ${startDate} to ${endDate}`,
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
    XLSX.utils.book_append_sheet(workbook, worksheet, "CancelledIQ");
    XLSX.writeFile(workbook, "CancelledIQReport.csv", { bookType: "csv" });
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
          {/* Always visible, disabled until a row is selected */}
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
            onClick={handleAssignData}
            disabled={isLoadingLocal || !hasSelection}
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

      <div className="table-wrapper">
        <table className="results-table">
          <thead>
            <tr>
              <th style={{ width: 36 }}>
                <input
                  type="checkbox"
                  checked={allPageSelected}
                  onChange={() => toggleAll(pageRows)}
                />
              </th>
              <th>NAME</th>
              <th>DATE</th>
              <th>SERVICE: TOOTH / SURFACE</th>
              <th>STATUS</th>
              <th>AMOUNT</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={9} className="state-cell">
                  <div className="spinner" />
                  <span>Searching patients…</span>
                </td>
              </tr>
            ) : pageRows.length === 0 ? (
              <tr>
                <td colSpan={9} className="state-cell">
                  No results found.
                </td>
              </tr>
            ) : (
              pageRows.map((row, idx) => {
                const name = row.name || "—";
                const isChecked = !!selectedRows.find((s) => s.id === row.id);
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
                        checked={isChecked}
                        onChange={() => toggleRow(row)}
                      />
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
                    <td className="date-cell">{formatDate(row.startTime)}</td>
                    <td className="service-cell">{row.procCodes || "—"}</td>
                    <td className="service-cell">
                      {row.appointmentStatus || "—"}
                    </td>
                    <td className="amount-cell">
                      {row.totalProcFee !== undefined &&
                      row.totalProcFee !== null
                        ? `$${row.totalProcFee.toFixed(2)}`
                        : "—"}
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
const CancelledAppointment = () => {
  const dispatch = useDispatch();

  const {
    inputFields: clinicId,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    inputFields,
    setPatientInputFields,
    isModalOpen,
    setIsModalOpen,
    msg,
    setMsg,
  } = useContext(Context);
  const [dateEnabled, setDateEnabled] = useState(true);
  const { addTagData } = useSelector((state) => state.addTagSlices);
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);

  const sliceState = useSelector((state) => state.treatMentRevenIQSlices);
  const CancelledIQData = sliceState?.CancelledIQData ?? [];
  const isLoadingCancelledIQData =
    sliceState?.isLoadingCancelledIQData ?? false;
  // console.log("CancelledIQData", CancelledIQData);
  // Filter state
  const [patStatus, setPatStatus] = useState(0); // single select — Active by default
  const [cancelledAppointmentStatus, setCancelledAppointmentStatus] = useState([
    "Cancelled",
    "Failed",
  ]);
  const [notReappointed, setNotReappointed] = useState(true);
  const [apptStartDate, setApptStartDate] = useState(startDate || "");
  const [apptEndDate, setApptEndDate] = useState(endDate || "");
  const [searched, setSearched] = useState(false);
  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };
  const cancelledAppointmentsHelpText = (
    <>
      <h5>Cancelled Appointments – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        The Cancelled Appointments screen helps identify patients with cancelled
        or failed appointments within a selected date range. You can filter by
        patient status, appointment status, and reappointment activity to
        support follow-up and recovery workflows.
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
        <li>NonPatient</li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        Only patients matching the selected status will appear in the results.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Cancelled Appointment Status:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        Use the Cancelled Appointment filter to select which appointment
        statuses to include.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Available statuses may include:</strong>
      </div>

      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>Cancelled</li>
        <li>Failed</li>
        <li>Open</li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>System Mapping:</strong>
      </div>

      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>UnschedList → Cancelled</li>
        <li>Broken → Failed</li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        Multiple statuses can be selected at the same time.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Not Reappointed:</strong>
      </div>

      <div style={{ marginTop: "8px" }}>
        Enable the Not Reappointed checkbox to display patients who do not have
        any future scheduled appointments after the cancelled or failed
        appointment.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Behavior:</strong>
      </div>

      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>
          <strong>Checked:</strong> Returns patients without future
          appointments.
        </li>

        <li>
          <strong>Unchecked:</strong> Returns patients who were reappointed
          after the cancelled or failed appointment.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Date Range:</strong>
      </div>

      <div style={{ marginTop: "8px" }}>
        Use the date range filter to search appointments occurring within the
        selected period.
      </div>

      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>
          The system returns appointments whose appointment dates fall between
          the selected start and end dates.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Results:</strong>
      </div>

      <div style={{ marginTop: "8px" }}>
        The results section displays all matching cancelled appointment records.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Columns:</strong>
      </div>

      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>
          <strong>Name:</strong> Displays the patient name.
        </li>

        <li>Click the patient name to open the patient details page.</li>

        <li>
          <strong>Date:</strong> Displays the cancelled or failed appointment
          date.
        </li>

        <li>
          <strong>Service: Tooth / Surface:</strong> Displays associated
          procedure codes linked to the appointment.
        </li>

        <li>
          <strong>Examples:</strong>
          <ul style={{ marginTop: "6px", marginLeft: "16px" }}>
            <li>D5410</li>
            <li>D7210</li>
            <li>D7220</li>
          </ul>
        </li>

        <li>
          <strong>Status:</strong> Displays the mapped appointment status shown
          in the UI.
        </li>

        <li>
          <strong>Examples:</strong>
          <ul style={{ marginTop: "6px", marginLeft: "16px" }}>
            <li>Cancelled</li>
            <li>Failed</li>
          </ul>
        </li>

        <li>
          <strong>Amount:</strong> Displays the total production amount
          associated with the appointment procedures.
        </li>
      </ul>
    </>
  );
  useEffect(() => {
    dispatch(fetchAddTag({ clinicId, Inactive: false }));
  }, []);

  const handleSearch = (overrideStart, overrideEnd) => {
    setSearched(true);

    const toApiDate = (date) => {
      const m = moment(
        date,
        ["MM-DD-YYYY", "YYYY-MM-DD", moment.ISO_8601],
        true,
      );
      return m.isValid() ? m.format("YYYY-MM-DD") : "";
    };

    const resolvedStart = toApiDate(
      overrideStart !== undefined ? overrideStart : apptStartDate,
    );
    const resolvedEnd = toApiDate(
      overrideEnd !== undefined ? overrideEnd : apptEndDate,
    );

    dispatch(
      CancelledIQ({
        ClinicId: clinicId,
        patStatus:
          patStatus !== null && patStatus !== undefined
            ? [patStatus]
            : [0, 1, 2],
        startDate: resolvedStart,
        endDate: resolvedEnd,
        notReappointed,
        cancelledAppointmentStatus,
      }),
    );
  };

  const rows = Array.isArray(CancelledIQData) ? CancelledIQData : [];
  const totalFound = rows.length;
  const isLoading = isLoadingCancelledIQData === true;

  const handleExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId,
        comment: `CancelledIQ CSV exported: ${apptStartDate} to ${apptEndDate}`,
      }),
    );
    const exportRows = rows.map((row) => ({
      Name: row.name || "—",
      Date: formatDate(row.date || row.dateDue),
      "Service: Tooth / Surface": row.serviceToothSurface || "—",
      Amount: row.amount ?? "—",
      Status: row.status || "—",
      "Last Task Contact": row.lastTaskContact
        ? formatDate(row.lastTaskContact)
        : "—",
      Outcome: row.outcome || "—",
    }));
    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "CancelledIQ");
    XLSX.writeFile(workbook, "CancelledIQReport.csv", { bookType: "csv" });
  }, [rows, clinicId, apptStartDate, apptEndDate, dispatch]);

  return (
    <div className="tiq-root">
      <style>{`
        .tiq-root {
          font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif;
          font-size: 13px;
          color: #374151;
          background: #f1f5f9;
          min-height: 100vh;
          padding: 20px;
          box-sizing: border-box;
        }
        .search-card {
          background: #fff;
          border-radius: 10px;
          box-shadow: 0 1px 4px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04);
          margin-bottom: 16px;
          border: 1px solid #e2e8f0;
        }
        .search-card-header {
          display: flex; align-items: center; justify-content: space-between;
          padding: 14px 20px; border-bottom: 1px solid #e2e8f0;
        }
        .search-card-title { font-size: 15px; font-weight: 700; margin: 0; color: #0f172a; }
        .help-btn {
          background: #007bff; border: none; border-radius: 50%;
          width: 26px; height: 26px; color: white; font-weight: 700;
          font-size: 12px; cursor: pointer; display: flex; align-items: center; justify-content: center;
        }
        .search-card-body { padding: 16px 20px 20px; }

        /* Section labels (e.g. "Service Details") */
        .section-label {
          font-size: 12px; font-weight: 700; color: #6b7280;
          text-transform: uppercase; letter-spacing: 0.05em;
          margin: 0 0 10px; padding-bottom: 6px;
          border-bottom: 1px solid #f1f5f9;
        }

        .filter-row { display: flex; gap: 20px; flex-wrap: wrap; align-items: flex-end; margin-bottom: 14px; }
        .filter-block { display: flex; flex-direction: column; gap: 5px; }
        .filter-block-label { font-size: 11.5px; font-weight: 600; color: #4c4e50; white-space: nowrap; }
        .inline-check-block { display: flex; align-items: center; gap: 7px; }
        .inline-check-block input[type="checkbox"] { accent-color: #007bff; width: 14px; height: 14px; cursor: pointer; margin: 0; }
        .inline-check-block label { font-size: 13px; color: #374151; cursor: pointer; user-select: none; }

        /* Patient Status / Cancelled Status Dropdown */
        .ps-dropdown-wrapper { position: relative; }
        .ps-pill-row { display: flex; align-items: center; gap: 6px; }
        .ps-pill {
          display: flex; align-items: center; gap: 8px;
          border: 1.5px solid #cbd5e1; border-radius: 6px; padding: 6px 12px;
          cursor: pointer; background: #fff; font-size: 13px; color: #374151;
          user-select: none; transition: border-color 0.15s; min-width: 150px;
        }
        .ps-pill:hover { border-color: #94a3b8; }
        .ps-pill.active { border-color: #007bff; }
        .ps-pill-label { flex: 1; }
        .ps-chevron { transition: transform 0.2s; flex-shrink: 0; color: #64748b; }
        .ps-chevron.up { transform: rotate(180deg); }
        .ps-clear-btn { border: none; background: none; color: #9ca3af; cursor: pointer; font-size: 12px; }
        .ps-dropdown-panel {
          position: absolute; top: calc(100% + 4px); left: 0; z-index: 999;
          background: #fff; border: 1.5px solid #e2e8f0; border-radius: 8px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.12); min-width: 210px;
          animation: dropIn 0.15s ease;
        }
        @keyframes dropIn { from{opacity:0;transform:translateY(-4px)} to{opacity:1;transform:translateY(0)} }
        .ps-search-row { display:flex; align-items:center; gap:6px; padding:8px 10px; border-bottom:1px solid #f1f5f9; }
        .ps-search-input { border:none; outline:none; font-size:13px; flex:1; background:transparent; color:#374151; }
        .ps-search-clear { border:none; background:none; color:#9ca3af; cursor:pointer; font-size:11px; }
        .ps-option { display:flex; align-items:center; gap:8px; padding:8px 12px; cursor:pointer; font-size:13px; color:#374151; transition:background 0.1s; }
        .ps-option:hover { background:#f8fafc; }
        .ps-option.selected { background:#eff6ff; color:#007bff; font-weight:500; }
        .ps-checkbox { accent-color:#007bff; width:14px; height:14px; cursor:pointer; }

        /* Date Range */
        .date-range-box {
          display:flex; align-items:center; gap:8px;
          border:1.5px solid #cbd5e1; border-radius:6px;
          padding:6px 10px; background:#fff; transition:border-color 0.15s;
        }
        .date-range-box:focus-within { border-color:#007bff; }
        .date-input { border:none; outline:none; font-size:13px; color:#374151; background:transparent; cursor:pointer; min-width:110px; }
        .date-to { color:#94a3b8; font-size:12px; }
        .clock-btn { border:none; background:none; cursor:pointer; padding:0; display:flex; align-items:center; opacity:0.7; transition:opacity 0.15s; color: #3b82f6,  }
        .clock-btn:hover { opacity:1; }

        /* Footer */
        .search-footer { display:flex; justify-content:space-between; align-items:center; margin-top:16px; padding-top:14px; border-top:1px solid #f1f5f9; }
        .patients-found { font-size:13px; color:#64748b; }
        .patients-found strong { color:#0f172a; font-weight:700; }
        .search-btn {
          background:#007bff; color:#fff; border:none; border-radius:6px;
          padding:9px 32px; font-size:13.5px; font-weight:600; cursor:pointer;
          transition:background 0.15s, transform 0.1s;
        }
        .search-btn:hover:not(:disabled) { background:#162e4d; }
        .search-btn:active:not(:disabled) { transform:scale(0.98); }
        .search-btn:disabled { background:#94a3b8; cursor:not-allowed; }

        /* Results */
        .results-section {
          background:#fff; border-radius:10px;
          box-shadow:0 1px 4px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04);
          overflow:hidden; border:1px solid #e2e8f0;
        }
        .results-actions-bar {
          display:flex; justify-content:space-between; align-items:center;
          padding:10px 16px; border-bottom:1px solid #e2e8f0; background:#f8fafc;
          flex-wrap: wrap; gap: 8px;
        }
        .action-buttons-group { display:flex; gap:8px; flex-wrap:wrap; }
        .action-btn {
          border-radius:6px; padding:7px 16px; font-size:13px; font-weight:500;
          cursor:pointer; transition:all 0.15s;
        }
        .action-btn.primary-dark {
          background:#007bff; color:#fff; border:none;
        }
        .action-btn.primary-dark:hover { background:#162e4d; }
        .action-btn.outline-dark {
          background:#fff; color:#007bff; border:1.5px solid #007bff;
        }
        .action-btn.outline-dark:hover { background:#eff6ff; }

        .results-search-row { display:flex; align-items:center; gap:8px; }
        .results-search-label { font-size:13px; color:#64748b; }
        .results-search-input {
          border:1.5px solid #e2e8f0; border-radius:6px; padding:5px 10px;
          font-size:13px; outline:none; transition:border-color 0.15s; width:180px;
        }
        .results-search-input:focus { border-color:#007bff; }

        /* Table */
        .table-wrapper { overflow-x:auto; }
        .results-table { width:100%; border-collapse:collapse; font-size:13px; }
        .results-table thead tr { background:#f8fafc; }
        .results-table th {
          padding:10px 14px; text-align:left; font-size:11px; font-weight:700;
          color:#64748b; text-transform:uppercase; letter-spacing:0.06em;
          white-space:nowrap; border-bottom:1.5px solid #e2e8f0;
        }
        .results-table td { padding:11px 14px; border-bottom:1px solid #f1f5f9; color:#374151; vertical-align:middle; }
        .result-row:last-child td { border-bottom:none; }
        .result-row:hover { background:#f8fafc; }
        .patient-name-cell { display:flex; align-items:center; gap:9px; }
        .patient-avatar {
          width:30px; height:30px; border-radius:50%; background:#dbeafe;
          color:#007bff; font-size:11px; font-weight:700;
          display:flex; align-items:center; justify-content:center;
          flex-shrink:0; text-transform:uppercase;
        }
        .patient-name-link { font-weight:500; color:#007bff; cursor:pointer; }
        .patient-name-link:hover { text-decoration:underline; }
        .date-cell { color:#64748b; white-space:nowrap; }
        .service-cell { color:#374151; }
        .amount-cell { color:#374151; }
        .outcome-cell { color:#374151; font-size:12px; }

        /* Status badge */
        .status-badge {
          display:inline-block; padding:3px 8px; border-radius:4px;
          font-size:11.5px; font-weight:600;
        }
        .status-failed { background:#fee2e2; color:#991b1b; }
        .status-cancelled { background:#fef3c7; color:#92400e; }
        .status-open { background:#d1fae5; color:#065f46; }

        .undo-btn {
          border:none; background:#007bff; border-radius:50%;
          width:28px; height:28px; cursor:pointer; font-size:14px; color:#fff;
          display:flex; align-items:center; justify-content:center; transition:background 0.15s;
        }
        .undo-btn:hover { background:#162e4d; }
        .state-cell { text-align:center; padding:40px 0; color:#94a3b8; font-size:14px; }
        .spinner {
          display:inline-block; width:18px; height:18px;
          border:2px solid #e2e8f0; border-top-color:#007bff;
          border-radius:50%; animation:spin 0.7s linear infinite;
          vertical-align:middle; margin-right:8px;
        }
        @keyframes spin { to { transform:rotate(360deg); } }

        /* Pagination */
        .pagination-bar {
          display:flex; align-items:center; justify-content:space-between;
          padding:12px 16px; border-top:1px solid #e2e8f0;
          flex-wrap:wrap; gap:10px;
        }
        .pagination-info { font-size:12px; color:#64748b; }
        .pagination-controls { display:flex; align-items:center; gap:4px; }
        .page-btn {
          min-width:30px; height:30px; padding:0 6px;
          border:1.5px solid #e2e8f0; border-radius:6px;
          background:#fff; color:#374151; font-size:13px;
          cursor:pointer; transition:all 0.15s;
          display:flex; align-items:center; justify-content:center;
        }
        .page-btn:hover:not(:disabled) { border-color:#007bff; color:#007bff; background:#eff6ff; }
        .page-btn.active { background:#007bff; color:#fff; border-color:#007bff; font-weight:700; }
        .page-btn:disabled { opacity:0.35; cursor:not-allowed; }
        .page-ellipsis { color:#9ca3af; font-size:13px; padding:0 4px; }

        /* Show Filters pill */
        .filters-pill-bar { display:flex; align-items:center; gap:8px; margin-bottom:12px; flex-wrap:wrap; }
        .filters-pill {
          display:flex; align-items:center; gap:6px;
          border:1.5px solid #cbd5e1; border-radius:20px; padding:4px 12px;
          font-size:12.5px; color:#374151; background:#fff; cursor:pointer;
          user-select:none;
        }
 /* Date Range Filter — single row */
.date-range-filter-wrapper {
  display: flex;
  flex-direction: row;        /* ← was column, now row */
  align-items: center;
  gap: 8px;
}

.date-range-toggle-label {
  font-size: 12px;
  color: #64748b;
  cursor: pointer;
  user-select: none;
  margin: 0;
  white-space: nowrap;        /* ← prevents label wrapping */
}

.date-range-checkbox {
  accent-color: #007bff;
  width: 14px;
  height: 14px;
  cursor: pointer;
  margin: 0;
  flex-shrink: 0;
}

.date-range-inputs {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #fff;
  border: 1.5px solid #cbd5e1;
  border-radius: 6px;
  padding: 5px 10px;
  transition: border-color 0.15s, opacity 0.15s;
}

.date-range-inputs:focus-within { border-color: #007bff; }

.date-range-inputs.disabled {
  opacity: 0.45;
  pointer-events: none;
  background: #f8fafc;
}

.date-input-styled {
  border: none;
  outline: none;
  font-size: 13px;
  color: #374151;
  background: transparent;
  cursor: pointer;
  width: 120px;
  min-width: 0;
}

.date-input-styled:disabled { cursor: not-allowed; color: #94a3b8; }

.date-separator {
  color: #94a3b8;
  font-size: 13px;
  flex-shrink: 0;
  padding: 0 2px;
}
.date-input-styled {
  border: none;
  outline: none;
  font-size: 13px;
  color: #374151;
  background: transparent;
  cursor: pointer;
  /* Normalize browser date picker width */
  width: 120px;
  min-width: 0;
}

.date-input-styled:disabled {
  cursor: not-allowed;
  color: #94a3b8;
}

.date-separator {
  color: #94a3b8;
  font-size: 13px;
  flex-shrink: 0;
  padding: 0 2px;
}
        .filters-pill svg { opacity:0.6; }
        .filters-remove { border:none; background:none; cursor:pointer; color:#9ca3af; font-size:12px; padding:0; }
      `}</style>

      {/* ── SEARCH CARD ─────────────────────────────────────────────────── */}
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
                      <div
                        onClick={() => helpMsg(cancelledAppointmentsHelpText)}
                      >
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
          {/* Patient Status row */}
          <div className="filter-row" style={{ marginBottom: 16 }}>
            <div className="filter-block">
              <span className="filter-block-label">Patient Status</span>
              <PatientStatusDropdown
                selected={patStatus}
                onChange={setPatStatus}
              />
            </div>
          </div>

          {/* Service Details section */}
          <p className="section-label">Service Details</p>
          <div className="filter-row">
            <div className="filter-block">
              <span className="filter-block-label">Cancelled Appointment</span>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <CancelledStatusDropdown
                  selected={cancelledAppointmentStatus}
                  onChange={setCancelledAppointmentStatus}
                />
                <div className="inline-check-block" style={{ marginLeft: 4 }}>
                  {/* <input
                    type="checkbox"
                    id="notReappointed"
                    checked={notReappointed}
                    onChange={(e) => setNotReappointed(e.target.checked)}
                  /> */}
                  <label htmlFor="notReappointed">Not Reappointed</label>
                </div>
                <div className="filter-block">
                  {notReappointed && (
                    <DateRangeFilter
                      startDate={apptStartDate}
                      endDate={apptEndDate}
                      onStartChange={setApptStartDate}
                      enabled={dateEnabled}
                      onToggle={setDateEnabled}
                      onEndChange={setApptEndDate}
                      onShortcutSelect={(start, end) => {
                        setDateEnabled(true);
                        setApptStartDate(start);
                        setApptEndDate(end);
                        handleSearch(start, end); // ← fires API immediately with new dates
                      }}
                    />
                  )}
                  {!notReappointed && (
                    <DateRangeInput
                      startDate={apptStartDate}
                      endDate={apptEndDate}
                      onStartChange={setApptStartDate}
                      onEndChange={setApptEndDate}
                      showClock
                    />
                  )}
                </div>
              </div>
            </div>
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

      {searched && (
        <ResultsTable
          data={rows}
          clinicId={clinicId}
          addTagData={addTagData}
          loading={isLoading}
          isLoading={isLoadingCancelledIQData}
          onExport={handleExport}
          onRowAction={(row) => {
            setPatientInputFields(row.patientId);
            setSearchPatientOverviewModal(true);
          }}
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

export default CancelledAppointment;
