import React, { useMemo, useState } from "react";

const norm = (v) =>
  String(v ?? "")
    .trim()
    .toLowerCase();

const matches = (col, row, f) => {
  const v = col.get(row);
  if (col.type === "date") return String(v || "").slice(0, 10) === f;
  if (col.type === "select") return norm(v) === norm(f);
  if (col.type === "min") return v != null && Number(v) >= Number(f);
  return norm(v).includes(norm(f));
};

export const useColumnFilters = (rows, columns) => {
  const [filters, setFilters] = useState({});

  const filtered = useMemo(
    () =>
      rows.filter((row) =>
        columns.every(
          (col) => !filters[col.key] || matches(col, row, filters[col.key]),
        ),
      ),
    [rows, columns, filters],
  );

  const setFilter = (key, value) => setFilters((f) => ({ ...f, [key]: value }));
  const reset = () => setFilters({});

  return { filters, filtered, setFilter, reset };
};

const inputStyle = {
  width: "100%",
  minWidth: 70,
  border: "1px solid #d1d5db",
  borderRadius: 6,
  padding: "2px 6px",
  fontSize: 12,
  fontWeight: 400,
  background: "#fff",
};

const INPUT_TYPE = { date: "date", min: "number" };

export const FilterRow = ({ columns, filters, onChange }) => (
  <tr>
    {columns.map((col) => (
      <th key={col.key}>
        {col.type === "select" ? (
          <select
            style={inputStyle}
            aria-label={`Filter ${col.label}`}
            value={filters[col.key] || ""}
            onChange={(e) => onChange(col.key, e.target.value)}
          >
            <option value="">All</option>
            {col.options.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        ) : (
          <input
            style={inputStyle}
            type={INPUT_TYPE[col.type] || "text"}
            aria-label={`Filter ${col.label}`}
            placeholder={col.type === "min" ? "Min %" : col.label}
            value={filters[col.key] || ""}
            onClick={(e) =>
              col.type === "date" && e.currentTarget.showPicker?.()
            }
            onChange={(e) => onChange(col.key, e.target.value)}
          />
        )}
      </th>
    ))}
  </tr>
);
