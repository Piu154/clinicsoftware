import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Modal } from "react-bootstrap";
import moment from "moment";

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

const getPatientSearchText = (row) => {
  const patient =
    row?.patient ??
    row?.patientName ??
    row?.PatientName ??
    row?.name ??
    row?.Name ??
    row?.patientDetails ??
    row?.PatientDetails;

  if (typeof patient === "string" || typeof patient === "number") {
    return String(patient);
  }

  if (patient && typeof patient === "object") {
    return [
      patient.patientName,
      patient.PatientName,
      patient.name,
      patient.Name,
      patient.firstName,
      patient.lastName,
      patient.FirstName,
      patient.LastName,
    ]
      .filter(Boolean)
      .join(" ");
  }

  return "";
};
const PAGE_SIZES = [10, 25, 50, 100];

const StandardDataModal = ({
  show = false,
  onHide,
  title = "",
  topContent = null,
  size = "xl",
  columns: columnsProp = [],
  rows: rowsProp = [],
  loading = false,
  dateFormat = "MM-DD-YYYY",
  countLabel = ["record", "records"],
  emptyText = "No records found",
  loadingText = "Loading...",
  exportFileName = "Export.csv",
  onExport,
  showExport = true,
  extraActions,
  rowKey,
  defaultPageSize = 10,
  children,
}) => {
  const rows = Array.isArray(rowsProp) ? rowsProp : [];
  const columns = Array.isArray(columnsProp) ? columnsProp : [];

  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ key: null, dir: "asc" });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(defaultPageSize);
  const [columnWidths, setColumnWidths] = useState(() =>
    Object.fromEntries(
      columns.map((col) => [col.key, Number.parseFloat(col.width) || 180]),
    ),
  );

  const resizeRef = React.useRef(null);
  // reset everything when the modal closes
  useEffect(() => {
    if (!show) {
      setFilters({});
      setSort({ key: null, dir: "asc" });
      setPage(1);
      setPageSize(defaultPageSize);
    }
  }, [show, defaultPageSize]);

  // back to page 1 when filters / sort / page size change
  useEffect(() => {
    setPage(1);
  }, [filters, sort, pageSize]);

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

  const visibleRows = useMemo(() => {
    let out = rows.filter((r) => {
      for (const col of columns) {
        const f = (filters[col.key] || "").trim().toLowerCase();

        if (!f) continue;

        const text = cellText(col, r).trim().toLowerCase();

        const plain = text.replace(/[$,%\s,]/g, "");
        const fPlain = f.replace(/[$,%\s,]/g, "");

        const match = isNumeric(col)
          ? text.includes(f) || (fPlain !== "" && plain.includes(fPlain))
          : text.includes(f);

        if (!match) return false;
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

          if (col.type === "date") {
            return (moment(av).valueOf() - moment(bv).valueOf()) * dir;
          }

          if (isNumeric(col)) {
            return ((Number(av) || 0) - (Number(bv) || 0)) * dir;
          }

          return String(av ?? "").localeCompare(String(bv ?? "")) * dir;
        });
      }
    }

    return out;
  }, [rows, columns, filters, sort, cellText]);
  /* ---------- pagination ---------- */
  const totalRows = visibleRows.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const pagedRows = visibleRows.slice(startIdx, startIdx + pageSize);

  const pageNumbers = useMemo(() => {
    const maxBtns = 5;
    let start = Math.max(1, safePage - Math.floor(maxBtns / 2));
    let end = Math.min(totalPages, start + maxBtns - 1);
    start = Math.max(1, end - maxBtns + 1);
    const list = [];
    for (let i = start; i <= end; i++) list.push(i);
    return list;
  }, [safePage, totalPages]);

  const toggleSort = (key) =>
    setSort((prev) =>
      prev.key === key
        ? { key, dir: prev.dir === "asc" ? "desc" : "asc" }
        : { key, dir: "asc" },
    );

  const hasFooter = columns.some((c) => c.footer !== undefined);
  const footerCell = (col) => {
    if (col.footer === undefined) return "";
    if (col.footer === "sum") {
      // total covers ALL filtered rows, not just the current page
      const v = visibleRows.reduce(
        (s, r) => s + (Number(getVal(col, r)) || 0),
        0,
      );
      return col.type === "currency" ? usd(v) : num(v);
    }
    return col.footer;
  };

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

  const renderCell = (col, row) => {
    const value = getVal(col, row);

    if (col.render) return col.render(value, row);

    const text = cellText(col, row);

    if (col.onClick || col.link) {
      return (
        <button
          type="button"
          className="arm-link"
          onClick={() => col.onClick?.(row)}
        >
          {text}
        </button>
      );
    }

    return text;
  };

  const numCls = (col) => (isNumeric(col) ? "is-num" : "");
  // Start resizing a column
  const startResize = (e, key) => {
    e.preventDefault();
    e.stopPropagation();

    resizeRef.current = {
      key,
      startX: e.clientX,
      startWidth: columnWidths[key] || 180,
    };
  };

  // Handle column resizing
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
  return (
    <Modal show={show} onHide={onHide} size={size} centered scrollable>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {topContent}

        {children}

        <div className="arm-card">
          <div className="arm-bar">
            <div>{extraActions}</div>
            <div className="arm-actions">
              <span className="arm-count">
                {totalRows} {totalRows === 1 ? countLabel[0] : countLabel[1]}
              </span>
              {showExport && rows.length > 0 && (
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
                    style={{
                      width: `${columnWidths[col.key] || 180}px`,
                    }}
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
                        className={`${active ? "is-active" : ""} ${numCls(col)}`}
                        onClick={() => toggleSort(col.key)}
                        style={{
                          width: `${columnWidths[col.key] || 180}px`,
                          position: "relative",
                        }}
                      >
                        {col.label}

                        {active && (
                          <span className="arm-sort">
                            {sort.dir === "asc" ? "▲" : "▼"}
                          </span>
                        )}

                        {/* Column resize handle */}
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
                  {columns.map((col) => (
                    <th key={col.key} className={numCls(col)}>
                      <input
                        type="text"
                        className="arm-input arm-filter"
                        placeholder={col.placeholder || "Search..."}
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
                ) : pagedRows.length === 0 ? (
                  <tr>
                    <td colSpan={columns.length} className="arm-empty">
                      {emptyText}
                    </td>
                  </tr>
                ) : (
                  pagedRows.map((row, i) => (
                    <tr
                      key={
                        rowKey
                          ? rowKey(row, startIdx + i)
                          : (row.id ?? startIdx + i)
                      }
                    >
                      {columns.map((col) => (
                        <td
                          key={col.key}
                          className={`${numCls(col)} ${col.className || ""}`}
                        >
                          {renderCell(col, row)}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>

              {hasFooter && !loading && totalRows > 0 && (
                <tfoot>
                  <tr>
                    {columns.map((col) => (
                      <td key={col.key} className={numCls(col)}>
                        {footerCell(col)}
                      </td>
                    ))}
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        </div>

        {/* pagination */}
        {!loading && totalRows > 0 && (
          <div className="arm-pager">
            <span className="arm-pager-info">
              Showing {startIdx + 1}–{Math.min(startIdx + pageSize, totalRows)}{" "}
              of {totalRows}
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
  );
};

export default StandardDataModal;
