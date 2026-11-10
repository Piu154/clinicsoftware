import React, { useCallback, useMemo, useState } from "react";
import { Modal } from "react-bootstrap";
import moment from "moment";

/* ---------- helpers ---------- */
const usd = (n) =>
  (Number(n) || 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
const num = (n) => (Number(n) || 0).toLocaleString("en-US");

const isNumeric = (col) => ["number", "currency", "percent"].includes(col.type);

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

const getVal = (col, row) => (col.accessor ? col.accessor(row) : row[col.key]);

/**
 * columns: [{
 *   key, label, type: "text"|"date"|"number"|"currency"|"percent",
 *   width: "28%", placeholder, className,
 *   accessor: (row) => value,
 *   onClick: (row) => void,          // renders as link button (arm-link)
 *   render: (value, row) => node
 * }]
 */
const StandardDataModal = ({
  show,
  onHide,
  title,
  subtitle,
  columns = [],
  rows = [],
  loading = false,
  size = "xl",
  dialogClassName = "ar-modal",
  dateFormat = "MM-DD-YYYY",
  countLabel = ["record", "records"],
  emptyText = "No records found",
  loadingText = "Loading...",
  exportFileName = "Export.csv",
  onExport, // () => void  (audit trail)
  rowKey,
  children, // extra nodes rendered after modal (e.g. nested modals)
}) => {
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ key: null, dir: "asc" });

  const fmtDate = useCallback(
    (v) => (v ? moment(v).format(dateFormat) : ""),
    [dateFormat],
  );

  const cellText = useCallback(
    (col, r) => {
      const v = getVal(col, r);
      if (col.type === "date") return fmtDate(v);
      if (col.type === "currency") return usd(v);
      if (col.type === "number") return num(v);
      if (col.type === "percent") return `${(Number(v) || 0).toFixed(1)}%`;
      return String(v ?? "");
    },
    [fmtDate],
  );

  /* filter + sort */
  const visibleRows = useMemo(() => {
    let out = rows.filter((r) => {
      for (const col of columns) {
        const f = (filters[col.key] || "").trim();
        if (!f) continue;
        if (isNumeric(col)) {
          const test = parseNumFilter(f);
          if (test && !test(Number(getVal(col, r)) || 0)) return false;
        } else if (!cellText(col, r).toLowerCase().includes(f.toLowerCase())) {
          return false;
        }
      }
      return true;
    });

    if (sort.key) {
      const col = columns.find((c) => c.key === sort.key);
      if (col) {
        const dir = sort.dir === "asc" ? 1 : -1;
        out = [...out].sort((a, b) => {
          const av = getVal(col, a);
          const bv = getVal(col, b);
          if (col.type === "date")
            return (moment(av).valueOf() - moment(bv).valueOf()) * dir;
          if (isNumeric(col))
            return ((Number(av) || 0) - (Number(bv) || 0)) * dir;
          return String(av ?? "").localeCompare(String(bv ?? "")) * dir;
        });
      }
    }
    return out;
  }, [rows, columns, filters, sort, cellText]);

  const toggleSort = (key) =>
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" },
    );

  /* export (filtered + sorted rows) */
  const handleExport = useCallback(() => {
    onExport && onExport();

    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = columns.map((c) => esc(c.label)).join(",");
    const body = visibleRows.map((r) =>
      columns
        .map((c) =>
          esc(
            c.type === "date" || c.type === "percent"
              ? cellText(c, r)
              : getVal(c, r),
          ),
        )
        .join(","),
    );

    const blob = new Blob([[header, ...body].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = exportFileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [onExport, columns, visibleRows, cellText, exportFileName]);

  const handleClose = () => {
    setFilters({});
    setSort({ key: null, dir: "asc" });
    onHide && onHide();
  };

  const renderCell = (col, row) => {
    const value = getVal(col, row);
    if (col.render) return col.render(value, row);
    const text = cellText(col, row);
    if (col.onClick) {
      return (
        <button
          type="button"
          className="arm-link"
          onClick={() => col.onClick(row)}
        >
          {text}
        </button>
      );
    }
    return text;
  };

  return (
    <>
      <Modal
        size={size}
        show={show}
        onHide={handleClose}
        dialogClassName={dialogClassName}
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <div>
            <Modal.Title>{title}</Modal.Title>
            {subtitle && <div className="arm-subtitle">{subtitle}</div>}
          </div>
        </Modal.Header>

        <Modal.Body>
          <div className="arm-card">
            <div className="arm-bar">
              <div></div>
              <div className="arm-actions">
                <span className="arm-count">
                  {visibleRows.length}{" "}
                  {visibleRows.length === 1 ? countLabel[0] : countLabel[1]}
                </span>
                {rows.length > 0 && (
                  <button
                    type="button"
                    className="arm-export"
                    onClick={handleExport}
                  >
                    Export
                  </button>
                )}
              </div>
            </div>

            <div className="arm-scroll">
              <table className="arm-table">
                <colgroup>
                  {columns.map((col) => (
                    <col
                      key={col.key}
                      style={col.width ? { width: col.width } : undefined}
                    />
                  ))}
                </colgroup>
                <thead>
                  <tr className="arm-head-row">
                    {columns.map((col) => {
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
                    {columns.map((col) => (
                      <th key={col.key}>
                        <input
                          type="text"
                          className="arm-input arm-filter"
                          placeholder={
                            col.placeholder ||
                            (isNumeric(col) ? ">100" : "Search...")
                          }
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
                  {loading ? (
                    <tr>
                      <td colSpan={columns.length} className="arm-empty">
                        {loadingText}
                      </td>
                    </tr>
                  ) : visibleRows.length === 0 ? (
                    <tr>
                      <td colSpan={columns.length} className="arm-empty">
                        {emptyText}
                      </td>
                    </tr>
                  ) : (
                    visibleRows.map((row, i) => (
                      <tr key={rowKey ? rowKey(row, i) : (row.id ?? i)}>
                        {columns.map((col) => (
                          <td key={col.key} className={col.className || ""}>
                            {renderCell(col, row)}
                          </td>
                        ))}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      {children}
    </>
  );
};

export default StandardDataModal;
