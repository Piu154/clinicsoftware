import React, { useCallback, useMemo, useState } from "react";
import moment from "moment";

/* ---------- helpers ---------- */
const usd = (n) =>
  (Number(n) || 0).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
const num = (n) => (Number(n) || 0).toLocaleString("en-US");

const fmtDate = (d, dateFormat) => {
  if (!d) return "";
  const m = moment(d, ["MM-DD-YYYY", "YYYY-MM-DD", moment.ISO_8601], true);
  const parsed = m.isValid() ? m : moment(d);
  return parsed.isValid() ? parsed.format(dateFormat) : String(d);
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

const sumOf = (list, key) =>
  list.reduce((acc, r) => acc + (Number(r[key]) || 0), 0);

const getVal = (col, row) => (col.accessor ? col.accessor(row) : row[col.key]);

const format = (col, v, dateFormat) => {
  switch (col.type) {
    case "currency":
      return usd(v);
    case "number":
      return num(v);
    case "percent":
      return `${(Number(v) || 0).toFixed(col.decimals ?? 1)}%`;
    case "date":
      return fmtDate(v, dateFormat);
    default:
      return v ?? "";
  }
};

const isNumeric = (col) => ["number", "currency", "percent"].includes(col.type);

/**
 * columns: [{
 *   key, label, type: "text"|"number"|"currency"|"percent"|"date",
 *   width: "12%", tip, placeholder,
 *   accessor: (row) => value            // computed column
 *   onClick: (row) => void              // renders value as link button
 *   linkClassName: "ar-num-link"        // default ar-clinic-link (text) / ar-num-link
 *   render: (value, row) => node        // custom cell
 *   sortable: false                     // disable header sort
 *   filterable: false                   // hide filter input
 *   footer: "Total" | "sum" | (visibleRows, sumOf) => value
 *   footerFormat: (value) => string
 * }]
 * kpis: [{ label, type, decimals, value: number | (allRows, sumOf) => number }]
 * leftAlign: true -> numbers are left aligned like text columns
 */
const StandardReportTable = ({
  columns = [],
  rows = [],
  loading = false,
  kpis = [],
  defaultSort = null, // { key, dir }
  dateFormat = "MMM D, YYYY",
  exportFileName = "Report.csv",
  onExport, // () => void  (e.g. audit trail dispatch)
  showExport = true,
  leftAlign = false,
  countLabel = ["record", "records"],
  emptyText = "No records found",
  loadingText = "Loading...",
  rowKey,
  title, // string/node, page heading
  headerActions, // node, buttons on the right of the heading
  toolbar, // node, e.g. <FilterDashboard />
  chips, // node, info chips under toolbar
  showFooter = true,
}) => {
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState(defaultSort || { key: null, dir: "asc" });

  const numClass = (col) => (isNumeric(col) && !leftAlign ? "is-num" : "");

  /* filter + sort */
  const visibleRows = useMemo(() => {
    let out = rows.filter((r) => {
      for (const col of columns) {
        const f = (filters[col.key] || "").trim();
        if (!f) continue;
        const v = getVal(col, r);
        if (isNumeric(col)) {
          const test = parseNumFilter(f);
          if (test && !test(Number(v) || 0)) return false;
        } else {
          const txt =
            col.type === "date" ? fmtDate(v, dateFormat) : String(v ?? "");
          if (!txt.toLowerCase().includes(f.toLowerCase())) return false;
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
  }, [rows, columns, filters, sort, dateFormat]);

  const toggleSort = (col) =>
    setSort((prev) => {
      if (prev.key !== col.key)
        return { key: col.key, dir: isNumeric(col) ? "desc" : "asc" };
      return { key: col.key, dir: prev.dir === "asc" ? "desc" : "asc" };
    });

  /* KPI + footer */
  const kpiValues = useMemo(
    () =>
      kpis.map((k) => ({
        ...k,
        v: typeof k.value === "function" ? k.value(rows, sumOf) : k.value,
      })),
    [kpis, rows],
  );

  const hasFooter = columns.some((c) => c.footer !== undefined);

  const footerCells = useMemo(
    () =>
      columns.map((col) => {
        if (col.footer === undefined) return "";
        if (typeof col.footer === "function") {
          const v = col.footer(visibleRows, sumOf);
          return col.footerFormat
            ? col.footerFormat(v)
            : format(col, v, dateFormat);
        }
        if (col.footer === "sum") {
          const v = visibleRows.reduce(
            (a, r) => a + (Number(getVal(col, r)) || 0),
            0,
          );
          return col.footerFormat
            ? col.footerFormat(v)
            : format(col, v, dateFormat);
        }
        return col.footer; // static label e.g. "Total"
      }),
    [columns, visibleRows, dateFormat],
  );

  /* CSV export (filtered + sorted rows, with footer) */
  const handleExport = useCallback(() => {
    onExport && onExport();

    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const cell = (col, r) => {
      const v = getVal(col, r);
      if (col.type === "percent") return esc(`${(Number(v) || 0).toFixed(1)}%`);
      if (col.type === "date") return esc(fmtDate(v, dateFormat));
      return esc(v);
    };

    const exportCols = columns.filter(
      (c) => !(c.sortable === false && c.filterable === false),
    );
    const header = exportCols.map((c) => esc(c.label)).join(",");
    const body = visibleRows.map((r) =>
      exportCols.map((c) => cell(c, r)).join(","),
    );
    const lines = [header, ...body];
    if (showFooter && hasFooter) {
      lines.push(
        exportCols
          .map((c) => {
            const i = columns.indexOf(c);
            return esc(c.footer === "Total" ? "TOTAL" : footerCells[i]);
          })
          .join(","),
      );
    }

    const blob = new Blob([lines.join("\n")], {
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
  }, [
    onExport,
    columns,
    visibleRows,
    footerCells,
    showFooter,
    hasFooter,
    exportFileName,
    dateFormat,
  ]);

  /* cell */
  const renderCell = (col, row) => {
    const value = getVal(col, row);
    if (col.render) return col.render(value, row);
    const text = format(col, value, dateFormat);
    if (col.onClick) {
      return (
        <button
          type="button"
          className={
            col.linkClassName ||
            (isNumeric(col) ? "ar-num-link" : "ar-clinic-link")
          }
          onClick={() => col.onClick(row)}
        >
          {text}
        </button>
      );
    }
    return text;
  };

  return (
    <div className="ar-page">
      {(title || headerActions) && (
        <div
          className="ar-header"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
            flexWrap: "wrap",
            marginBottom: 14,
          }}
        >
          <h6
            className="ar-header__title"
            style={{ margin: 0, fontWeight: 600, color: "#475467" }}
          >
            {title}
          </h6>
          {headerActions && (
            <div
              className="ar-header__actions"
              style={{ display: "flex", alignItems: "center", gap: 8 }}
            >
              {headerActions}
            </div>
          )}
        </div>
      )}

      {toolbar && (
        <div className="ar-toolbar">
          <div className="ar-toolbar__filter">{toolbar}</div>
        </div>
      )}

      {chips && (
        <div className="ar-showing">
          <div className="ar-chips">{chips}</div>
        </div>
      )}

      {kpiValues.length > 0 && (
        <div className="ar-kpis">
          {kpiValues.map((k) => (
            <div className="ar-kpi" key={k.label}>
              <div className="ar-kpi__label">{k.label}</div>
              <div className="ar-kpi__value">
                {format(
                  { type: k.type, decimals: k.decimals },
                  k.v,
                  dateFormat,
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="ar-card">
        <div className="ar-card__bar">
          <div></div>
          <div className="ar-card__actions">
            <span className="ar-count">
              {visibleRows.length}{" "}
              {visibleRows.length === 1 ? countLabel[0] : countLabel[1]}
            </span>
            {showExport && rows.length > 0 && (
              <button
                type="button"
                className="ar-export"
                onClick={handleExport}
              >
                Export
              </button>
            )}
          </div>
        </div>

        <div className="ar-scroll">
          <table className="ar-table">
            <colgroup>
              {columns.map((col) => (
                <col
                  key={col.key}
                  style={col.width ? { width: col.width } : undefined}
                />
              ))}
            </colgroup>
            <thead>
              <tr className="ar-head-row">
                {columns.map((col) => {
                  const active = sort.key === col.key;
                  return (
                    <th
                      key={col.key}
                      title={col.tip}
                      className={`${numClass(col)} ${
                        active ? "is-active" : ""
                      }`}
                      onClick={() => col.sortable !== false && toggleSort(col)}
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
                {columns.map((col) => (
                  <th key={col.key}>
                    {col.filterable === false ? null : (
                      <input
                        type="text"
                        className="ar-input ar-filter"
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
                    )}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={columns.length} className="ar-empty">
                    {loadingText}
                  </td>
                </tr>
              ) : visibleRows.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} className="ar-empty">
                    {emptyText}
                  </td>
                </tr>
              ) : (
                visibleRows.map((row, i) => (
                  <tr key={rowKey ? rowKey(row, i) : row.id ?? i}>
                    {columns.map((col) => (
                      <td key={col.key} className={numClass(col)}>
                        {renderCell(col, row)}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>

            {showFooter && hasFooter && visibleRows.length > 0 && !loading && (
              <tfoot>
                <tr>
                  {columns.map((col, i) => (
                    <td key={col.key} className={numClass(col)}>
                      {footerCells[i]}
                    </td>
                  ))}
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  );
};

export default StandardReportTable;