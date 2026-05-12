import React, { useState, useEffect, useRef } from "react";

const SHORTCUTS = [
  {
    label: "Due in up to 1 month",
    group: "Upcoming",
    type: "future",
    months: 1,
  },
  {
    label: "Due in up to 2 months",
    group: "Upcoming",
    type: "future",
    months: 2,
  },
  { label: "Overdue by 1 month", group: "Overdue", type: "past", months: 1 },
  { label: "Overdue by 2 months", group: "Overdue", type: "past", months: 2 },
  { label: "Overdue by 3 months", group: "Overdue", type: "past", months: 3 },
  {
    label: "Overdue by 0–6 months",
    group: "Overdue",
    type: "past-range",
    start: 0,
    end: 6,
  },
  {
    label: "Overdue by 6–12 months",
    group: "Overdue",
    type: "past-range",
    start: 6,
    end: 12,
  },
  {
    label: "Overdue by 12–18 months",
    group: "Overdue",
    type: "past-range",
    start: 12,
    end: 18,
  },
  {
    label: "Overdue by 18–24 months",
    group: "Overdue",
    type: "past-range",
    start: 18,
    end: 24,
  },
];

function addMonths(date, n) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + n);
  return d;
}
function subMonths(date, n) {
  const d = new Date(date);
  d.setMonth(d.getMonth() - n);
  return d;
}
function toDateStr(d) {
  return d.toISOString().split("T")[0]; // "YYYY-MM-DD"
}

export const DateShortcutDropdown = ({ onSelect }) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSelect = (shortcut) => {
    const today = new Date();
    let start, end;
    if (shortcut.type === "future") {
      start = toDateStr(today);
      end = toDateStr(addMonths(today, shortcut.months));
    } else if (shortcut.type === "past") {
      start = toDateStr(subMonths(today, shortcut.months));
      end = toDateStr(today);
    } else {
      // past-range: e.g. 6–12 months ago → start = 12mo ago, end = 6mo ago
      end = toDateStr(subMonths(today, shortcut.start));
      start = toDateStr(subMonths(today, shortcut.end));
    }
    setActive(shortcut.label);
    setOpen(false);
    onSelect(start, end);
  };

  const groups = [...new Set(SHORTCUTS.map((s) => s.group))];

  return (
    <div ref={ref} style={{ position: "relative" }}>
      <button
        className="clock-btn"
        onClick={() => setOpen((o) => !o)}
        type="button"
        style={{
          border: "none",
          outline: "none",
          background: "transparent",
          padding: 0,
          cursor: "pointer",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "none",
        }}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 16 16"
          fill="none"
          style={{ display: "block", color: "#307cf5" }}
        >
          <circle
            cx="8"
            cy="8"
            r="6.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M8 4.5V8l2.5 2"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {open && (
        <div
          className="ps-dropdown-panel"
          style={{ right: 0, left: "auto", minWidth: 210 }}
        >
          {groups.map((group) => (
            <div key={group}>
              <div
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  color: "#94a3b8",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                  padding: "8px 12px 4px",
                  borderBottom: "1px solid #f1f5f9",
                }}
              >
                {group}
              </div>
              {SHORTCUTS.filter((s) => s.group === group).map((s) => (
                <div
                  key={s.label}
                  className={`ps-option${active === s.label ? " selected" : ""}`}
                  onClick={() => handleSelect(s)}
                >
                  {s.label}
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
