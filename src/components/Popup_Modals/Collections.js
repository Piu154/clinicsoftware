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
import { Context } from "../common/AppCentralisedDataStore";
import { fetchPracticeIQCollection } from "../../redux/PracticeIQSlice/PracticeIQGridSlice";
import SearchPatientOverview from "../PatientOverviews/SearchPatientOverview";
import { audittrial } from "../../redux/AudittrailSlice/AudittrailSlice";

const fmtDate = (v) => (v ? moment(v).format("MM-DD-YYYY") : "");

const usd = (n) =>
  (Number(n) || 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

// ">100", ">=100", "<50", "=20", "20"
const parseNumFilter = (str) => {
  const m = String(str || "")
    .trim()
    .match(/^(>=|<=|>|<|=)?\s*\$?(-?[\d,]*\.?\d+)\s*$/);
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
    key: "patientName",
    label: "Patient",
    type: "text",
    link: true,
    placeholder: "Search...",
  },
  { key: "date", label: "Date", type: "date", placeholder: "Search..." },
  {
    key: "amount",
    label: "Total Amount",
    type: "currency",
    placeholder: ">100",
  },
];

const CollectionModal = ({
  showCollectionModal,
  setShowCollectionModal,
  clinicName,
}) => {
  const location = useLocation();
  const dispatch = useDispatch();

  const [activeTab, setActiveTab] = useState("Tab1");
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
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

  const { PracticeIQCollection, isLoadingPracticeIQCollection } = useSelector(
    (state) => state.TxAccpGridList,
  );

  const isAdminReport =
    location.pathname.toLowerCase() === "/dashboard/admin-report";

  const displayName = isAdminReport ? clinicName?.clinicName : inputFieldsValue;

  const rows = useMemo(
    () => (Array.isArray(PracticeIQCollection) ? PracticeIQCollection : []),
    [PracticeIQCollection],
  );

  /* fetch */
  useEffect(() => {
    if (showCollectionModal) {
      const payload = isAdminReport
        ? { startDate, endDate, inputFields: clinicName?.id }
        : { startDate, endDate, inputFields: inputFields };
      dispatch(fetchPracticeIQCollection(payload));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    startDate,
    endDate,
    showCollectionModal,
    inputFields,
    dispatch,
    location.pathname,
    clinicReport.id,
  ]);

  /* filter + sort */
  const visibleRows = useMemo(() => {
    const q = search.trim().toLowerCase();

    const cellText = (col, r) => {
      if (col.type === "date") return fmtDate(r[col.key]);
      if (col.type === "currency") return usd(r[col.key]);
      return String(r[col.key] ?? "");
    };

    let out = rows.filter((r) => {
      if (q && !COLUMNS.some((c) => cellText(c, r).toLowerCase().includes(q)))
        return false;

      for (const col of COLUMNS) {
        const f = (filters[col.key] || "").trim();
        if (!f) continue;

        if (col.type === "currency") {
          const test = parseNumFilter(f);
          if (test) {
            if (!test(Number(r[col.key]) || 0)) return false;
          } else if (!cellText(col, r).toLowerCase().includes(f.toLowerCase())) {
            return false;
          }
        } else if (!cellText(col, r).toLowerCase().includes(f.toLowerCase())) {
          return false;
        }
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
        if (col.type === "currency") {
          return ((Number(a[col.key]) || 0) - (Number(b[col.key]) || 0)) * dir;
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

  const showModalPlan = (patientId) => {
    setSearchPatientOverviewModal(true);
    setPatientInputFields(patientId);
    setActiveTab("Tab5");
  };

  /* export (filtered + sorted rows) */
  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Collection Excel exported :  ${startDate} to ${endDate}`,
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
    } Collections.csv`;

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
    setShowCollectionModal(false);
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
        show={showCollectionModal}
        onHide={handleClose}
        dialogClassName="ar-modal"
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <div>
            <Modal.Title>Collections</Modal.Title>
            {displayName && <div className="arm-subtitle">{displayName}</div>}
          </div>
        </Modal.Header>

        <Modal.Body>
          <div className="arm-card">
            <div className="arm-bar">
              {/* <input
                type="text"
                className="arm-input arm-search"
                placeholder="Search collections..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              /> */}
            <div></div>
              <div className="arm-actions">
                <span className="arm-count">
                  {visibleRows.length}{" "}
                  {visibleRows.length === 1 ? "collection" : "collections"}
                </span>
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
              <table className="arm-table arm-table--narrow">
                <colgroup>
                  <col style={{ width: "50%" }} />
                  <col style={{ width: "25%" }} />
                  <col style={{ width: "25%" }} />
                </colgroup>
                <thead>
                  <tr className="arm-head-row">
                    {COLUMNS.map((col) => {
                      const active = sort.key === col.key;
                      return (
                        <th
                          key={col.key}
                          className={`${
                            col.type === "currency" ? "is-num" : ""
                          } ${active ? "is-active" : ""}`}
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
                  {isLoadingPracticeIQCollection ? (
                    <tr>
                      <td colSpan={COLUMNS.length} className="arm-empty">
                        Loading...
                      </td>
                    </tr>
                  ) : visibleRows.length === 0 ? (
                    <tr>
                      <td colSpan={COLUMNS.length} className="arm-empty">
                        No collections found
                      </td>
                    </tr>
                  ) : (
                    visibleRows.map((row, i) => (
                      <tr key={`${row.patientId ?? "p"}-${i}`}>
                        <td>
                          <button
                            type="button"
                            className="arm-link"
                            onClick={() => showModalPlan(row.patientId)}
                          >
                            {row.patientName}
                          </button>
                        </td>
                        <td>{fmtDate(row.date)}</td>
                        <td className="is-num">{usd(row.amount)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpd={false}
      />
    </>
  );
};

export default CollectionModal;