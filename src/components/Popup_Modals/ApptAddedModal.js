import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import moment from "moment";
import { fetchAppmtAdded } from "../../redux/PracticeIQSlice/DashboardDataSlice";
import { Context } from "../common/AppCentralisedDataStore";
import SelectedPatientOverview from "../PatientOverviews/SelectedPatientOverview";
import { audittrial } from "../../redux/AudittrailSlice/AudittrailSlice";


const fmtDate = (v) => (v ? moment(v).format("MM-DD-YYYY") : "");

const COLUMNS = [
  { key: "patient", label: "Patient", type: "text", placeholder: "Search..." },
  { key: "addedOn", label: "Added On", type: "date", placeholder: "Search..." },
  { key: "appmtdate", label: "Appt Date", type: "date", placeholder: "Search..." },
  { key: "howheard", label: "Notes", type: "text", placeholder: "Search..." },
];

const ApptAddedModal = ({ apptAddedShow, setApptAddedShow, clinicName }) => {
  const location = useLocation();
  const dispatch = useDispatch();

  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ key: null, dir: "asc" });

  const {
    startDate,
    endDate,
    inputFields,
    clinicReport,
    setClinicReport,
    inputFieldsValue,
    setPatientInputFields,
  } = useContext(Context);

  const { AppmtAdded, isLoadingAppmtAdded } = useSelector(
    (state) => state.practiceIQData,
  );

  const isAdminReport =
    location.pathname.toLowerCase() === "/dashboard/admin-report";

  const displayName = isAdminReport ? clinicName?.clinicName : inputFieldsValue;

  /* fetch */
  useEffect(() => {
    if (apptAddedShow) {
      const payload = isAdminReport
        ? { startDate, endDate, inputFields: clinicName?.id }
        : { startDate, endDate, inputFields: inputFields };

      dispatch(fetchAppmtAdded(payload));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    startDate,
    endDate,
    apptAddedShow,
    inputFields,
    location.pathname,
    clinicReport,
  ]);

  const rows = useMemo(() => AppmtAdded || [], [AppmtAdded]);

  /* filter + sort */
  const visibleRows = useMemo(() => {
    const q = search.trim().toLowerCase();

    const cellText = (col, r) =>
      col.type === "date" ? fmtDate(r[col.key]) : String(r[col.key] ?? "");

    let out = rows.filter((r) => {
      if (q) {
        const hit = COLUMNS.some((c) =>
          cellText(c, r).toLowerCase().includes(q),
        );
        if (!hit) return false;
      }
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
          return (moment(a[col.key]).valueOf() - moment(b[col.key]).valueOf()) * dir;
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

  const openPatientOverView = (row) => {
    setPatientOverViewData(row?.id);
    setPatientInputFields(row?.id);
    setPatientOverViewModal(true);
  };

  /* export (filtered + sorted rows) */
  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Appointment Added Excel exported :  ${startDate} to ${endDate}`,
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
    const fileName = `${isAdminReport ? clinicReport.name : inputFieldsValue} ApptAdded.csv`;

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
    setApptAddedShow(false);
    setClinicReport({
      id: 0,
      name: "",
    });
    setSearch("");
    setFilters({});
    setSort({ key: null, dir: "asc" });
  };

  return (
    <>
      <Modal
        size="xl"
        show={apptAddedShow}
        onHide={handleClose}
        dialogClassName="ar-modal"
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <div>
            <Modal.Title>Appt Added</Modal.Title>
            {displayName && <div className="arm-subtitle">{displayName}</div>}
          </div>
        </Modal.Header>

        <Modal.Body>
          <div className="arm-card">
 <div className="arm-bar">
  {/* <input
    type="text"
    className="arm-input arm-search"
    placeholder="Search appointments..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  /> */}
  <div></div>
  <div className="arm-actions">
    <span className="arm-count">
      {visibleRows.length}{" "}
      {visibleRows.length === 1 ? "appointment" : "appointments"}
    </span>
    {rows.length > 0 && (
      <button type="button" className="arm-export" onClick={onBtnExport}>
        Export
      </button>
    )}
  </div>
</div>
            <div className="arm-scroll">
              <table className="arm-table">
                <colgroup>
                  <col style={{ width: "28%" }} />
                  <col style={{ width: "14%" }} />
                  <col style={{ width: "14%" }} />
                  <col style={{ width: "44%" }} />
                </colgroup>
                <thead>
                  <tr className="arm-head-row">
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
                    {COLUMNS.map((col) => (
                      <th key={col.key}>
                        <input
                          type="text"
                          className="arm-input arm-filter"
                          placeholder={col.placeholder}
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
                  {isLoadingAppmtAdded ? (
                    <tr>
                      <td colSpan={COLUMNS.length} className="arm-empty">
                        Loading...
                      </td>
                    </tr>
                  ) : visibleRows.length === 0 ? (
                    <tr>
                      <td colSpan={COLUMNS.length} className="arm-empty">
                        No appointments found
                      </td>
                    </tr>
                  ) : (
                    visibleRows.map((row, i) => (
                      <tr key={row.id ?? i}>
                        <td>
                          <button
                            type="button"
                            className="arm-link"
                            onClick={() => openPatientOverView(row)}
                          >
                            {row.patient}
                          </button>
                        </td>
                        <td>{fmtDate(row.addedOn)}</td>
                        <td>{fmtDate(row.appmtdate)}</td>
                        <td className="arm-notes">{row.howheard}</td>
                      </tr>
                    ))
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

export default ApptAddedModal;