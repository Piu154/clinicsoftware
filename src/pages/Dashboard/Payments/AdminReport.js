import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import NewPatientAddedModal from "../../../components/Popup_Modals/NewPatientAdded";
import ApptAddedModal from "../../../components/Popup_Modals/ApptAddedModal";
import BrokenAppmtModal from "../../../components/Popup_Modals/BrokenAppointments";
import CollectionModal from "../../../components/Popup_Modals/Collections";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const usd = (n) =>
  (Number(n) || 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

const num = (n) => (Number(n) || 0).toLocaleString("en-US");

const fmtDate = (d) => {
  if (!d) return "";
  const m = moment(d, ["MM-DD-YYYY", "YYYY-MM-DD", moment.ISO_8601], true);
  const parsed = m.isValid() ? m : moment(d);
  return parsed.isValid() ? parsed.format("MMM D, YYYY") : String(d);
};

// ">100", ">=100", "<50", "=20", "20"
const parseNumFilter = (str) => {
  const m = String(str || "")
    .trim()
    .match(/^(>=|<=|>|<|=)?\s*\$?(-?[\d,]*\.?\d+)\s*%?$/);
  if (!m) return null;
  const op = m[1] || "=";
  const n = parseFloat(m[2].replace(/,/g, ""));
  return (v) => {
    switch (op) {
      case ">":
        return v > n;
      case ">=":
        return v >= n;
      case "<":
        return v < n;
      case "<=":
        return v <= n;
      default:
        return v === n;
    }
  };
};

const COLUMNS = [
  {
    key: "clinicName",
    label: "Clinic",
    type: "text",
    placeholder: "Search...",
  },
  {
    key: "appmtsAdded",
    label: "Appt Added",
    type: "number",
    modal: "appt",
    tip: "Appointments booked during selected date range by the clinic",
  },
  {
    key: "newPatientsAdded",
    label: "New Patients",
    type: "number",
    modal: "newPatient",
    tip: "New patients booked during selected date range by the clinic",
  },
  {
    key: "brokenAppmtsAdded",
    label: "Broken Appts",
    type: "number",
    modal: "broken",
    tip: "Broken appointments during selected date range by the clinic",
  },
  {
    key: "brokenPct",
    label: "Broken %",
    type: "number",
    tip: "Broken appointments as a percentage of appointments added",
  },
  {
    key: "totalProcFee",
    label: "Production",
    type: "currency",
    tip: "Production value during selected date range by the clinic",
  },
  {
    key: "collections",
    label: "Collections",
    type: "currency",
    modal: "collection",
    tip: "Collection value during selected date range by the clinic",
  },
];

const pct = (broken, added) => (added > 0 ? (broken / added) * 100 : 0);

const BrokenPill = ({ value }) => {
  const rounded = Math.round(value);
  let cls = "ar-pill ar-pill--plain";
  if (value >= 40) cls = "ar-pill ar-pill--red";
  else if (value >= 30) cls = "ar-pill ar-pill--amber";
  return <span className={cls}>{rounded}%</span>;
};

/* ---------- component ---------- */
const AdminReport = () => {
  const dispatch = useDispatch();
  const navigation = useNavigate();

  const [newPatientsAddedShow, setNewPatientsAddedShow] = useState(false);
  const [apptAddedShow, setApptAddedShow] = useState(false);
  const [brokenAppmtShow, setBrokenAppmtShow] = useState(false);
  const [showCollectionModal, setShowCollectionModal] = useState(false);
  const [clinicName, setClinicName] = useState("");

  const [rowData, setRowData] = useState([]);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ key: "totalProcFee", dir: "desc" });

  const {
    setClinicReport,
    setInputFieldsValue,
    setInputFields,
    inputFields,
    startDate,
    endDate,
  } = useContext(Context);

  const { adminReportData, isLoadingAdminReport } = useSelector(
    (state) => state.AdminReport,
  );

  useEffect(() => {
    setRowData(adminReportData || []);
  }, [adminReportData]);

  const handleClinicSelected = (params) => {
    setClinicReport((prev) => ({
      ...prev,
      id: params.id,
      name: params.clinicName,
    }));
  };

  const openModal = (type, row) => {
    handleClinicSelected(row);
    setClinicName(row);
    if (type === "appt") setApptAddedShow(true);
    if (type === "newPatient") setNewPatientsAddedShow(true);
    if (type === "broken") setBrokenAppmtShow(true);
    if (type === "collection") setShowCollectionModal(true);
  };

  /* enrich rows with computed Broken % */
  const rows = useMemo(
    () =>
      (rowData || []).map((r) => ({
        ...r,
        brokenPct: pct(r.brokenAppmtsAdded || 0, r.appmtsAdded || 0),
      })),
    [rowData],
  );

  /* filter + sort */
  const visibleRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    let out = rows.filter((r) => {
      if (q && !(r.clinicName || "").toLowerCase().includes(q)) return false;
      for (const col of COLUMNS) {
        const f = (filters[col.key] || "").trim();
        if (!f) continue;
        if (col.type === "text") {
          if (!(r[col.key] || "").toLowerCase().includes(f.toLowerCase()))
            return false;
        } else {
          const test = parseNumFilter(f);
          if (test && !test(Number(r[col.key]) || 0)) return false;
        }
      }
      return true;
    });

    if (sort.key) {
      const dir = sort.dir === "asc" ? 1 : -1;
      out = [...out].sort((a, b) => {
        const av = a[sort.key];
        const bv = b[sort.key];
        if (typeof av === "string" || typeof bv === "string") {
          return String(av || "").localeCompare(String(bv || "")) * dir;
        }
        return ((Number(av) || 0) - (Number(bv) || 0)) * dir;
      });
    }
    return out;
  }, [rows, search, filters, sort]);

  /* KPI totals (all rows) and footer totals (visible rows) */
  const sumOf = (list, key) =>
    list.reduce((acc, r) => acc + (Number(r[key]) || 0), 0);

  const kpi = useMemo(() => {
    const appts = sumOf(rows, "appmtsAdded");
    const broken = sumOf(rows, "brokenAppmtsAdded");
    return {
      production: sumOf(rows, "totalProcFee"),
      collections: sumOf(rows, "collections"),
      newPatients: sumOf(rows, "newPatientsAdded"),
      brokenRate: pct(broken, appts),
    };
  }, [rows]);

  const totals = useMemo(() => {
    const appts = sumOf(visibleRows, "appmtsAdded");
    const broken = sumOf(visibleRows, "brokenAppmtsAdded");
    return {
      appmtsAdded: appts,
      newPatientsAdded: sumOf(visibleRows, "newPatientsAdded"),
      brokenAppmtsAdded: broken,
      brokenPct: pct(broken, appts),
      totalProcFee: sumOf(visibleRows, "totalProcFee"),
      collections: sumOf(visibleRows, "collections"),
    };
  }, [visibleRows]);

  const toggleSort = (col) => {
    setSort((prev) => {
      if (prev.key !== col.key)
        return { key: col.key, dir: col.type === "text" ? "asc" : "desc" };
      return { key: col.key, dir: prev.dir === "asc" ? "desc" : "asc" };
    });
  };

  /* CSV export (filtered + sorted rows, with total) */
  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Admin Report Excel exported: ${startDate} to ${endDate}`,
      }),
    );

    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = COLUMNS.map((c) => esc(c.label)).join(",");
    const body = visibleRows.map((r) =>
      COLUMNS.map((c) =>
        c.key === "brokenPct"
          ? esc(`${r.brokenPct.toFixed(1)}%`)
          : esc(r[c.key]),
      ).join(","),
    );
    const totalLine = COLUMNS.map((c) => {
      if (c.key === "clinicName") return esc("TOTAL");
      if (c.key === "brokenPct") return esc(`${totals.brokenPct.toFixed(1)}%`);
      return esc(totals[c.key]);
    }).join(",");

    const csv = [header, ...body, totalLine].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "AdminReport.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [dispatch, inputFields, startDate, endDate, visibleRows, totals]);

  /* cell renderer */
  const renderCell = (col, row) => {
    if (col.key === "clinicName") {
      return (
        <button
          type="button"
          className="ar-clinic-link"
          onClick={() => {
            setInputFieldsValue(row.clinicName);
            setInputFields(row.id);
            navigation("/dashboard/PracticeIQ");
          }}
        >
          {row.clinicName}
        </button>
      );
    }
    if (col.key === "brokenPct") return <BrokenPill value={row.brokenPct} />;

    const text =
      col.type === "currency" ? usd(row[col.key]) : num(row[col.key]);

    if (col.modal) {
      return (
        <button
          type="button"
          className="ar-num-link"
          onClick={() => openModal(col.modal, row)}
        >
          {text}
        </button>
      );
    }
    return text;
  };

  const footerValue = (col) => {
    if (col.key === "clinicName") return "Total";
    if (col.key === "brokenPct") return `${Math.round(totals.brokenPct)}%`;
    return col.type === "currency"
      ? usd(totals[col.key])
      : num(totals[col.key]);
  };

  const lastSync = adminReportData?.[0]?.lastSyncOn;

  return (
    <>
      <div className="ar-page">
        {/* Breadcrumb + title */}
        {/* <div className="ar-breadcrumb">
          Dashboard <span>›</span> Reports <span>›</span> Admin Report
        </div> */}
        {/* <h1 className="ar-title">Admin Report</h1> */}

        {/* Date filter (existing calendar) + info chips */}
        <div className="ar-toolbar">
          <div className="ar-toolbar__filter">
            <FilterDashboard />
          </div>
          
        </div>

      
          <div className="ar-showing">
           <div className="ar-chips">
            {lastSync && (
              <span className="ar-chip">
                <i className="ar-chip__dot" />
                Last data update {moment(lastSync).format("MM-DD-YYYY h:mm A")}
              </span>
            )}
            <span className="ar-chip">
              Data from Dental Booking System and OPD
            </span>
          </div>
          </div>
      

        {/* KPI cards */}
        <div className="ar-kpis">
          <div className="ar-kpi">
            <div className="ar-kpi__label">Total production</div>
            <div className="ar-kpi__value">{usd(kpi.production)}</div>
          </div>
          <div className="ar-kpi">
            <div className="ar-kpi__label">Total collections</div>
            <div className="ar-kpi__value">{usd(kpi.collections)}</div>
          </div>
          <div className="ar-kpi">
            <div className="ar-kpi__label">New patients</div>
            <div className="ar-kpi__value">{num(kpi.newPatients)}</div>
          </div>
          <div className="ar-kpi">
            <div className="ar-kpi__label">Broken appt rate</div>
            <div className="ar-kpi__value">{kpi.brokenRate.toFixed(1)}%</div>
          </div>
        </div>

        {/* Table card */}
        <div className="ar-card">
  <div className="ar-card__bar">
  {/* <input
    type="text"
    className="ar-input ar-search"
    placeholder="Search clinics..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  /> */}
  <div></div>
  <div className="ar-card__actions">
    <span className="ar-count">
      {visibleRows.length} {visibleRows.length === 1 ? "clinic" : "clinics"}
    </span>
    {rows.length > 0 && (
      <button type="button" className="ar-export" onClick={onBtnExport}>
        Export
      </button>
    )}
  </div>
</div>

          <div className="ar-scroll">
            <table className="ar-table">
              <colgroup>
                <col style={{ width: "27%" }} />
                <col style={{ width: "12%" }} />
                <col style={{ width: "12%" }} />
                <col style={{ width: "12%" }} />
                <col style={{ width: "12%" }} />
                <col style={{ width: "13%" }} />
                <col style={{ width: "12%" }} />
              </colgroup>
              <thead>
                <tr className="ar-head-row">
                  {COLUMNS.map((col) => {
                    const active = sort.key === col.key;
                    return (
                      <th
                        key={col.key}
                        title={col.tip}
                        className={`${col.type !== "text" ? "is-num" : ""} ${
                          active ? "is-active" : ""
                        }`}
                        onClick={() => toggleSort(col)}
                      >
                        {col.label}
                        {active && (
                          <span className="ar-sort">
                            {sort.dir === "asc" ? "▲" : "▼"}
                          </span>
                        )}
                      </th>
                    );
                  })}
                </tr>
                <tr className="ar-filter-row">
                  {COLUMNS.map((col) => (
                    <th key={col.key}>
                      <input
                        type="text"
                        className="ar-input ar-filter"
                        placeholder={col.placeholder || ">100"}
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
                {isLoadingAdminReport ? (
                  <tr>
                    <td colSpan={COLUMNS.length} className="ar-empty">
                      Loading...
                    </td>
                  </tr>
                ) : visibleRows.length === 0 ? (
                  <tr>
                    <td colSpan={COLUMNS.length} className="ar-empty">
                      No clinics found
                    </td>
                  </tr>
                ) : (
                  visibleRows.map((row, i) => (
                    <tr key={row.id ?? `${row.clinicName}-${i}`}>
                      {COLUMNS.map((col) => (
                        <td
                          key={col.key}
                          className={col.type !== "text" ? "is-num" : ""}
                        >
                          {renderCell(col, row)}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>

              {visibleRows.length > 0 && !isLoadingAdminReport && (
                <tfoot>
                  <tr>
                    {COLUMNS.map((col) => (
                      <td
                        key={col.key}
                        className={col.type !== "text" ? "is-num" : ""}
                      >
                        {footerValue(col)}
                      </td>
                    ))}
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>
      </div>

      <NewPatientAddedModal
        newPatientsAddedShow={newPatientsAddedShow}
        setNewPatientsAddedShow={setNewPatientsAddedShow}
        clinicName={clinicName}
      />
      <ApptAddedModal
        apptAddedShow={apptAddedShow}
        setApptAddedShow={setApptAddedShow}
        clinicName={clinicName}
      />
      <BrokenAppmtModal
        brokenAppmtShow={brokenAppmtShow}
        setBrokenAppmtShow={setBrokenAppmtShow}
        clinicName={clinicName}
      />
      <CollectionModal
        showCollectionModal={showCollectionModal}
        setShowCollectionModal={setShowCollectionModal}
        clinicName={clinicName}
      />
    </>
  );
};

export default AdminReport;
