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
import { useLocation } from "react-router-dom";
import moment from "moment";
import { toast } from "react-toastify";
import { fetchPatientAdded } from "../../redux/PracticeIQSlice/DashboardDataSlice";
import { Context } from "../common/AppCentralisedDataStore";
import SelectedPatientOverview from "../PatientOverviews/SelectedPatientOverview";
import { audittrial } from "../../redux/AudittrailSlice/AudittrailSlice";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";
import BrokenApptTag from "../../../src/pages/Dashboard/dashboardHome/BrokenApptTag";

const fmtDate = (v) => (v ? moment(v).format("MM-DD-YYYY") : "");

const COLUMNS = [
  { key: "patient", label: "Patient", type: "text", link: true },
  { key: "phonenumber", label: "Phone No.", type: "text", link: true },
  { key: "dateEntered", label: "Date Entered", type: "date" },
  { key: "nextRegular", label: "Next Regular", type: "date" },
  { key: "dateFirstVisit", label: "First Date Visit", type: "date" },
];

const NewPatientAddedModal = ({
  newPatientsAddedShow,
  setNewPatientsAddedShow,
  clinicName,
  clinicId,
  addTagData,
}) => {
  const location = useLocation();
  const dispatch = useDispatch();

  const [patientOverViewData] = useState();
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [globalTags, setGlobalTags] = useState([]);
  const [tags, setTags] = useState([]);

  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ key: null, dir: "asc" });
  const [selectedIds, setSelectedIds] = useState(() => new Set());

  const {
    startDate,
    endDate,
    inputFields,
    clinicReport,
    setClinicReport,
    inputFieldsValue,
    setPatientInputFields,
  } = useContext(Context);

  const { PatientAdded, isLoadingPatientAdded } = useSelector(
    (state) => state.practiceIQData,
  );

  const isAdminReport =
    location.pathname.toLowerCase() === "/dashboard/admin-report";

  const displayName = isAdminReport ? clinicName?.clinicName : inputFieldsValue;

  const rows = useMemo(
    () => (Array.isArray(PatientAdded) ? PatientAdded : []),
    [PatientAdded],
  );

  /* ---------- tags ---------- */
  const filterValidTags = (tagData, cId) => {
    const seenTagNames = new Set();
    const uniqueTags = [];

    for (const tag of tagData) {
      const isValidTag =
        tag.isActive && (tag.clinicId === cId || tag.clinicId === 0);
      if (isValidTag && !seenTagNames.has(tag.tagName)) {
        seenTagNames.add(tag.tagName);
        uniqueTags.push(tag);
      }
    }
    return uniqueTags;
  };

  useEffect(() => {
    if (addTagData && clinicId) {
      setGlobalTags(filterValidTags(addTagData, clinicId));
    }
  }, [addTagData, clinicId]);

  /* ---------- fetch ---------- */
  useEffect(() => {
    if (newPatientsAddedShow) {
      const payload = isAdminReport
        ? { startDate, endDate, inputFields: clinicName?.id }
        : { startDate, endDate, inputFields: inputFields };

      dispatch(fetchPatientAdded(payload));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    startDate,
    endDate,
    newPatientsAddedShow,
    inputFields,
    dispatch,
    location.pathname,
    clinicReport,
  ]);

  /* ---------- filter + sort ---------- */
  const visibleRows = useMemo(() => {
    const q = search.trim().toLowerCase();

    const cellText = (col, r) =>
      col.type === "date" ? fmtDate(r[col.key]) : String(r[col.key] ?? "");

    let out = rows.filter((r) => {
      if (q && !COLUMNS.some((c) => cellText(c, r).toLowerCase().includes(q)))
        return false;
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
        return (
          String(a[col.key] ?? "").localeCompare(String(b[col.key] ?? "")) * dir
        );
      });
    }
    return out;
  }, [rows, search, filters, sort]);

  const toggleSort = (key) =>
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" },
    );

  /* ---------- selection ---------- */
  const hasSelection = selectedIds.size > 0;
  const allVisibleSelected =
    visibleRows.length > 0 && visibleRows.every((r) => selectedIds.has(r.id));
  const someVisibleSelected =
    visibleRows.some((r) => selectedIds.has(r.id)) && !allVisibleSelected;

  const toggleRow = (id) =>
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleAllVisible = () =>
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allVisibleSelected) visibleRows.forEach((r) => next.delete(r.id));
      else visibleRows.forEach((r) => next.add(r.id));
      return next;
    });

  const selectedRows = useMemo(
    () => rows.filter((r) => selectedIds.has(r.id)),
    [rows, selectedIds],
  );

  /* Small AG-Grid-like shim so BrokenApptTag (which receives gridRef) keeps working */
  const gridRef = useRef({ api: {} });
  useEffect(() => {
    gridRef.current = {
      api: {
        getSelectedRows: () => selectedRows,
        getSelectedNodes: () => selectedRows.map((data) => ({ data })),
        deselectAll: () => setSelectedIds(new Set()),
        paginationGoToPage: () => {},
        refreshCells: () => {},
      },
    };
  }, [selectedRows]);

  /* ---------- actions ---------- */
  const openPatientOverView = (row) => {
    setPatientInputFields(row?.id);
    setPatientOverViewModal(true);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `New Patient Added Excel exported :  ${startDate} to ${endDate}`,
      }),
    );

    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = COLUMNS.map((c) => esc(c.label)).join(",");
    const body = visibleRows.map((r) =>
      COLUMNS.map((c) =>
        esc(c.type === "date" ? fmtDate(r[c.key]) : r[c.key]),
      ).join(","),
    );

    const csv = [header, ...body].join("\n");
    const fileName = `${
      isAdminReport ? clinicReport.name : inputFieldsValue
    } New Patient Added.csv`;

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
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
    isAdminReport,
    clinicReport.name,
    inputFieldsValue,
  ]);

  const handleClose = () => {
    setNewPatientsAddedShow(false);
    setClinicReport({
      id: 0,
      name: "",
    });
    setTags([]);
    setSelectedIds(new Set());
    setIsLoading(false);
    setSearch("");
    setFilters({});
    setSort({ key: null, dir: "asc" });
  };

  const handleAssignData = async () => {
    const patId = [...new Set(selectedRows.map((row) => row.id))];

    if (tags.length === 0) {
      toast.error("Please select at least one tag.", {
        position: "top-right",
      });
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
        toast.success("Tag Added Successfully for selected patient", {
          position: "top-right",
        });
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

  /* ---------- render ---------- */
  return (
    <>
      <Modal
        size="xl"
        show={newPatientsAddedShow}
        onHide={handleClose}
        dialogClassName="ar-modal"
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <div>
            <Modal.Title>New Patients Added</Modal.Title>
            {displayName && <div className="arm-subtitle">{displayName}</div>}
          </div>
        </Modal.Header>

        <Modal.Body>
          <div className="arm-card">
            <div className="arm-bar arm-bar--wrap">
              <div></div>
              {/* <input
                type="text"
                className="arm-input arm-search"
                placeholder="Search patients..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              /> */}

              <div className="arm-actions arm-actions--wrap">
                <span className="arm-count">
                    {visibleRows.length}{" "}
                  {visibleRows.length === 1 ? "patient" : "patients"}
                  {hasSelection && (
                    <span className="arm-selected">
                      {selectedIds.size} selected
                    </span>
                  )}
                
                </span>

                <div className="arm-tag">
                  <BrokenApptTag
                    selectedTags={tags}
                    setSelectedTags={setTags}
                    clinicId={clinicId}
                    mergeTag={globalTags}
                    customStyle={{ marginTop: "25px" }}
                    gridRef={gridRef}
                    setRowData={() => {}}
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
              <table className="arm-table arm-table--select">
                <colgroup>
                  <col style={{ width: "44px" }} />
                  <col style={{ width: "26%" }} />
                  <col style={{ width: "16%" }} />
                  <col style={{ width: "18%" }} />
                  <col style={{ width: "18%" }} />
                  <col style={{ width: "22%" }} />
                </colgroup>
                <thead>
                  <tr className="arm-head-row">
                    <th className="arm-check-cell">
                      <input
                        type="checkbox"
                        className="arm-check"
                        checked={allVisibleSelected}
                        ref={(el) => {
                          if (el) el.indeterminate = someVisibleSelected;
                        }}
                        onChange={toggleAllVisible}
                        disabled={visibleRows.length === 0}
                        aria-label="Select all patients"
                      />
                    </th>
                    {COLUMNS.map((col) => {
                      const active = sort.key === col.key;
                      return (
                        <th
                          key={col.key}
                          className={active ? "is-active" : ""}
                          onClick={() => toggleSort(col.key)}
                        >
                          {col.label}
                          {active && (
                            <span className="arm-sort">
                              {sort.dir === "asc" ? "▲" : "▼"}
                            </span>
                          )}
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
                  {isLoadingPatientAdded ? (
                    <tr>
                      <td colSpan={COLUMNS.length + 1} className="arm-empty">
                        Loading...
                      </td>
                    </tr>
                  ) : visibleRows.length === 0 ? (
                    <tr>
                      <td colSpan={COLUMNS.length + 1} className="arm-empty">
                        No patients found
                      </td>
                    </tr>
                  ) : (
                    visibleRows.map((row, i) => {
                      const checked = selectedIds.has(row.id);
                      return (
                        <tr
                          key={row.id ?? i}
                          className={checked ? "is-selected" : ""}
                        >
                          <td className="arm-check-cell">
                            <input
                              type="checkbox"
                              className="arm-check"
                              checked={checked}
                              onChange={() => toggleRow(row.id)}
                              aria-label={`Select ${row.patient}`}
                            />
                          </td>
                          {COLUMNS.map((col) => (
                            <td key={col.key}>
                              {col.link ? (
                                <button
                                  type="button"
                                  className="arm-link"
                                  onClick={() => openPatientOverView(row)}
                                >
                                  {row[col.key]}
                                </button>
                              ) : (
                                fmtDate(row[col.key])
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
          </div>
        </Modal.Body>
      </Modal>

      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />
    </>
  );
};

export default NewPatientAddedModal;