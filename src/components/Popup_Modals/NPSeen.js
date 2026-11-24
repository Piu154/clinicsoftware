import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { toast } from "react-toastify";
import { SiGoogleforms } from "react-icons/si";
import { Context } from "../common/AppCentralisedDataStore";
import SelectedPatientOverview from "../PatientOverviews/SelectedPatientOverview";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";
import { fetchNPSeen } from "../../redux/PracticeIQSlice/DashboardDataSlice";
import { audittrial } from "../../redux/AudittrailSlice/AudittrailSlice";
import NPSeenTag from "./NPSeenTag";
import NpSeenClinicFormsModalSchedule from "../../pages/Dashboard/AppointmentList/NpSeenClinicFormsModalSchedule";

const fmtDate = (v) => (v ? moment(v).format("MM-DD-YYYY") : "");
const fmtServices = (v) => (v ? String(v).replace(/,/g, ", ") : "");
const PAGE_SIZES = [10, 25, 50, 100];
const COLUMNS = [
  { key: "patient", label: "Patient", width: 250, link: true },
  { key: "phonenumber", label: "Phone No.", width: 170, link: true },
  { key: "firstseen", label: "First Seen", width: 150, type: "date" },
  {
    key: "services",
    label: "Service",
    width: 390,
    wrap: true,
    format: fmtServices,
  },
  { key: "procfee", label: "$ Amount", width: 130 },
  { key: "provAbbr", label: "Provider", width: 350 },
  { key: "formsSent", label: "Forms Sent", width: 150 },
  { key: "formsFilled", label: "Forms Filled", width: 155 },
];
const cellText = (col, r) => {
  if (col.type === "date") return fmtDate(r[col.key]);
  if (col.format) return String(col.format(r[col.key]) ?? "");
  return String(r[col.key] ?? "");
};

const NPSeen = ({
  showModal,
  setShowModal,
  addTagData,
  clinicId,
  isopd = false,
}) => {
  const dispatch = useDispatch();

  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [showFormsModal, setShowFormsModal] = useState(false);
  const [paramsData, setParamsdata] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [globalTags, setGlobalTags] = useState([]);
  const [tags, setTags] = useState([]);

  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ key: null, dir: "asc" });
  const [selectedIds, setSelectedIds] = useState(() => new Set());
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [columnWidths, setColumnWidths] = useState(() =>
    Object.fromEntries(COLUMNS.map((col) => [col.key, col.width])),
  );

  const resizeRef = useRef(null);
  const {
    inputFieldsValue,
    setPatientInputFields,
    startDate,
    endDate,
    inputFields,
  } = useContext(Context);

  const { NPSeenList, isLoadingNPSeen } = useSelector(
    (state) => state.practiceIQData,
  );

  const rows = useMemo(
    () =>
      Array.isArray(NPSeenList) ? NPSeenList.filter((r) => r?.id !== 0) : [],
    [NPSeenList],
  );

  /* ---------- tags ---------- */
  const filterValidTags = (tagData, cId) => {
    if (!Array.isArray(tagData)) return [];
    const seen = new Set();
    const unique = [];
    for (const tag of tagData) {
      const ok = tag.isActive && (tag.clinicId === cId || tag.clinicId === 0);
      if (ok && !seen.has(tag.tagName)) {
        seen.add(tag.tagName);
        unique.push(tag);
      }
    }
    return unique;
  };

  useEffect(() => {
    if (addTagData && clinicId) {
      setGlobalTags(filterValidTags(addTagData, clinicId));
    }
  }, [addTagData, clinicId]);

  /* ---------- fetch ---------- */
  useEffect(() => {
    if (showModal) {
      dispatch(fetchNPSeen({ startDate, endDate, inputFields }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDate, endDate, inputFields, showModal]);

  /* ---------- filter + sort ---------- */
  const visibleRows = useMemo(() => {
    let out = rows.filter((r) => {
      for (const col of COLUMNS) {
        const f = (filters[col.key] || "").trim().toLowerCase();
        if (f && !cellText(col, r).toLowerCase().includes(f)) return false;
      }
      return true;
    });

    if (sort.key) {
      const col = COLUMNS.find((c) => c.key === sort.key);
      const dir = sort.dir === "asc" ? 1 : -1;
      out = [...out].sort((a, b) => {
        if (col.type === "date") {
          return (
            (moment(a[col.key]).valueOf() - moment(b[col.key]).valueOf()) * dir
          );
        }
        return cellText(col, a).localeCompare(cellText(col, b)) * dir;
      });
    }
    return out;
  }, [rows, filters, sort]);

  const toggleSort = (key) =>
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" },
    );

  /* ---------- pagination ---------- */
  useEffect(() => {
    setPage(1);
  }, [filters, sort, pageSize]);

  const totalRows = visibleRows.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const pagedRows = visibleRows.slice(startIdx, startIdx + pageSize);

  const pageNumbers = useMemo(() => {
    const maxBtns = 5;
    let start = Math.max(1, safePage - Math.floor(maxBtns / 2));
    const end = Math.min(totalPages, start + maxBtns - 1);
    start = Math.max(1, end - maxBtns + 1);
    const list = [];
    for (let i = start; i <= end; i++) list.push(i);
    return list;
  }, [safePage, totalPages]);

  /* ---------- selection (select-all = current page) ---------- */
  const hasSelection = selectedIds.size > 0;
  const allPageSelected =
    pagedRows.length > 0 &&
    pagedRows.every((r) => selectedIds.has(r.patientId));
  const somePageSelected =
    pagedRows.some((r) => selectedIds.has(r.patientId)) && !allPageSelected;

  const toggleRow = (id) =>
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleAllPage = () =>
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allPageSelected) pagedRows.forEach((r) => next.delete(r.patientId));
      else pagedRows.forEach((r) => next.add(r.patientId));
      return next;
    });

  const selectedRows = useMemo(
    () => rows.filter((r) => selectedIds.has(r.patientId)),
    [rows, selectedIds],
  );

  /* AG-Grid-like shim so NPSeenTag / NpSeenClinicFormsModalSchedule (which receive gridRef) keep working */
  const gridRef = useRef({ api: {} });
  useEffect(() => {
    gridRef.current = {
      api: {
        getSelectedRows: () => selectedRows,
        getSelectedNodes: () => selectedRows.map((data) => ({ data })),
        deselectAll: () => setSelectedIds(new Set()),
        paginationGoToPage: () => setPage(1),
        refreshCells: () => {},
      },
    };
  }, [selectedRows]);

  /* ---------- actions ---------- */
  const openPatientOverView = (row) => {
    const patientId = row?.patientId;
    setPatientOverViewData(patientId);
    setPatientInputFields(patientId);
    setPatientOverViewModal(true);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `NP Seen Excel exported : ${startDate} to ${endDate}`,
      }),
    );

    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = COLUMNS.map((c) => esc(c.label)).join(",");
    // exports ALL filtered rows, not just the current page
    const body = visibleRows.map((r) =>
      COLUMNS.map((c) => esc(cellText(c, r))).join(","),
    );

    const blob = new Blob([[header, ...body].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${inputFieldsValue} NP Seen.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [
    dispatch,
    inputFields,
    startDate,
    endDate,
    visibleRows,
    inputFieldsValue,
  ]);

  const handleClose = () => {
    setShowModal(false);
    setTags([]);
    setSelectedIds(new Set());
    setIsLoading(false);
    setFilters({});
    setSort({ key: null, dir: "asc" });
    setPage(1);
    setPageSize(10);
  };

  const handleAssignData = async () => {
    const patId = [...new Set(selectedRows.map((row) => row.patientId))];

    if (tags.length === 0) {
      toast.error("Please select at least one tag.", { position: "top-right" });
      return;
    }
    if (patId.length === 0) {
      toast.error("Please select at least one patient.", {
        position: "top-right",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await axiosInstance.post(
        `/api/Patient/postassigntag/${clinicId}/tag/${tags[0]?.id}/${tags[0]?.name}`,
        patId,
      );

      if (response?.data?.status?.isSuccess) {
        toast.success("Tag Added Successfully for all patient", {
          position: "top-right",
        });
        setSelectedIds(new Set());
        setTags([]);
        if (addTagData) {
          setGlobalTags(filterValidTags(addTagData, clinicId));
        }
      } else {
        toast.error("Failed to Add Tag", { position: "top-right" });
      }
    } catch (error) {
      console.error("API Error:", error);
      toast.error("Something went wrong. Please try again.", {
        position: "top-right",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const openFormsModal = () => {
    if (selectedRows.length === 0) {
      toast.error("Please select at least one patient", {
        position: "top-right",
      });
      return;
    }

    const withEmail = selectedRows.filter(
      (r) => r.email && r.email.trim() !== "",
    );
    const withoutEmail = selectedRows.filter(
      (r) => !r.email || r.email.trim() === "",
    );

    if (withoutEmail.length > 0) {
      toast.error(
        `The following patients have no email and will be excluded: ${withoutEmail
          .map((r) => r.patient)
          .join(", ")}`,
        { position: "top-right", autoClose: 3000 },
      );
    }

    if (withEmail.length === 0) {
      toast.error("No selected patients have an email address.", {
        position: "top-right",
      });
      return;
    }

    setParamsdata(withEmail.map((r) => r.patientId));
    setShowFormsModal(true);
  };
  /* ---------- column resizing ---------- */

  const startResize = (e, key) => {
    e.preventDefault();
    e.stopPropagation();

    resizeRef.current = {
      key,
      startX: e.clientX,
      startWidth: columnWidths[key],
    };
  };

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (!resizeRef.current) return;

      const { key, startX, startWidth } = resizeRef.current;

      const newWidth = Math.max(
        100,
        Math.min(700, startWidth + (e.clientX - startX)),
      );

      setColumnWidths((prev) => ({
        ...prev,
        [key]: newWidth,
      }));
    };

    const handlePointerUp = () => {
      resizeRef.current = null;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
    };
  }, []);
  /* ---------- render ---------- */
  return (
    <>
      <Modal
        size="xl"
        show={showModal}
        onHide={handleClose}
        dialogClassName="ar-modal"
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <div>
            <Modal.Title>NP Seen</Modal.Title>
            {inputFieldsValue && (
              <div className="arm-subtitle">{inputFieldsValue}</div>
            )}
          </div>
        </Modal.Header>

        <Modal.Body>
          <div className="arm-card">
            <div className="arm-bar arm-bar--wrap">
              <div></div>

              <div className="arm-actions arm-actions--wrap">
                <span className="arm-count">
                  {totalRows} {totalRows === 1 ? "patient" : "patients"}
                  {hasSelection && (
                    <span className="arm-selected">
                      {selectedIds.size} selected
                    </span>
                  )}
                </span>

                <div className="arm-tag">
                  <NPSeenTag
                    selectedTags={tags}
                    setSelectedTags={setTags}
                    clinicId={clinicId}
                    mergeTag={globalTags}
                    customStyle={{ marginTop: "25px" }}
                    gridRef={gridRef}
                    setRowData={() => {}}
                    NPSeenList={NPSeenList}
                    disabled={!hasSelection}
                  />
                </div>

                <button
                  type="button"
                  className="arm-btn-primary"
                  onClick={handleAssignData}
                  disabled={isLoading || !hasSelection}
                >
                  {isLoading ? (
                    <span className="spinner-border spinner-border-sm" />
                  ) : (
                    "Assign Tag"
                  )}
                </button>

                <button
                  type="button"
                  className="arm-btn-primary"
                  onClick={openFormsModal}
                >
                  Forms <SiGoogleforms style={{ marginLeft: 6 }} />
                </button>

                {rows.length > 0 && (
                  <button
                    type="button"
                    className="arm-export"
                    onClick={onBtnExport}
                  >
                    Export
                  </button>
                )}
              </div>
            </div>

            <div className="arm-scroll">
              <table className="arm-table arm-table--select arm-table--wide">
                <colgroup>
                  <col style={{ width: "44px" }} />

                  {COLUMNS.map((c) => (
                    <col
                      key={c.key}
                      style={{ width: `${columnWidths[c.key]}px` }}
                    />
                  ))}
                </colgroup>
                <thead>
                  <tr className="arm-head-row">
                    <th className="arm-check-cell">
                      <input
                        type="checkbox"
                        className="arm-check"
                        checked={allPageSelected}
                        ref={(el) => {
                          if (el) el.indeterminate = somePageSelected;
                        }}
                        onChange={toggleAllPage}
                        disabled={pagedRows.length === 0}
                        aria-label="Select all patients on this page"
                      />
                    </th>
                    {COLUMNS.map((col) => {
                      const active = sort.key === col.key;

                      return (
                        <th
                          key={col.key}
                          className={active ? "is-active" : ""}
                          onClick={() => toggleSort(col.key)}
                          style={{
                            width: `${columnWidths[col.key]}px`,
                            position: "relative",
                          }}
                        >
                          {col.label}

                          {active && (
                            <span className="arm-sort">
                              {sort.dir === "asc" ? "▲" : "▼"}
                            </span>
                          )}

                          <div
                            className="arm-resize-handle"
                            onPointerDown={(e) => startResize(e, col.key)}
                            onClick={(e) => e.stopPropagation()}
                            title="Drag to resize column"
                          />
                        </th>
                      );
                    })}
                  </tr>
                  <tr className="arm-filter-row">
                    <th />
                    {COLUMNS.map((col) => (
                      <th key={col.key}>
                        <input
                          type="text"
                          className="arm-input arm-filter"
                          placeholder="Search..."
                          value={filters[col.key] || ""}
                          onChange={(e) =>
                            setFilters((prev) => ({
                              ...prev,
                              [col.key]: e.target.value,
                            }))
                          }
                        />
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody>
                  {isLoadingNPSeen ? (
                    <tr>
                      <td colSpan={COLUMNS.length + 1} className="arm-empty">
                        Loading...
                      </td>
                    </tr>
                  ) : pagedRows.length === 0 ? (
                    <tr>
                      <td colSpan={COLUMNS.length + 1} className="arm-empty">
                        No patients found
                      </td>
                    </tr>
                  ) : (
                    pagedRows.map((row, i) => {
                      const checked = selectedIds.has(row.patientId);
                      return (
                        <tr
                          key={row.patientId ?? startIdx + i}
                          className={checked ? "is-selected" : ""}
                        >
                          <td className="arm-check-cell">
                            <input
                              type="checkbox"
                              className="arm-check"
                              checked={checked}
                              onChange={() => toggleRow(row.patientId)}
                              aria-label={`Select ${row.patient}`}
                            />
                          </td>
                          {COLUMNS.map((col) => {
                            const text = cellText(col, row);
                            return (
                              <td
                                key={col.key}
                                className={col.wrap ? "arm-notes" : ""}
                                title={col.wrap ? undefined : text}
                              >
                                {col.link ? (
                                  <button
                                    type="button"
                                    className="arm-link"
                                    onClick={() => openPatientOverView(row)}
                                  >
                                    {text}
                                  </button>
                                ) : (
                                  text
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* pagination */}
          {!isLoadingNPSeen && totalRows > 0 && (
            <div className="arm-pager">
              <span className="arm-pager-info">
                Showing {startIdx + 1}–
                {Math.min(startIdx + pageSize, totalRows)} of {totalRows}
              </span>

              <div className="arm-pager-right">
                <select
                  className="arm-page-size"
                  value={pageSize}
                  onChange={(e) => setPageSize(Number(e.target.value))}
                >
                  {PAGE_SIZES.map((s) => (
                    <option key={s} value={s}>
                      {s} / page
                    </option>
                  ))}
                </select>

                <div className="arm-pages">
                  <button
                    type="button"
                    disabled={safePage === 1}
                    onClick={() => setPage(safePage - 1)}
                  >
                    Prev
                  </button>
                  {pageNumbers.map((p) => (
                    <button
                      key={p}
                      type="button"
                      className={p === safePage ? "is-active" : ""}
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    type="button"
                    disabled={safePage === totalPages}
                    onClick={() => setPage(safePage + 1)}
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </Modal.Body>
      </Modal>

      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />

      <NpSeenClinicFormsModalSchedule
        setShowFormsModal={setShowFormsModal}
        showFormsModal={showFormsModal}
        paramsData={paramsData}
        patientOverViewData={patientOverViewData}
        isopd={isopd}
        clinicId={clinicId}
        gridRef={gridRef}
      />
    </>
  );
};

export default NPSeen;
