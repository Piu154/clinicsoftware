import React, { useState, useEffect, useMemo, useContext } from "react";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";

// ─── ICONS ──────────────────────────────────────────────────────────────────
const BellIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
    <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
  </svg>
);

const FilterIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>
  </svg>
);

// const CalendarIcon = () => (
//   <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
//     <line x1="16" y1="2" x2="16" y2="6"/>
//     <line x1="8" y1="2" x2="8" y2="6"/>
//     <line x1="3" y1="10" x2="21" y2="10"/>
//   </svg>
// );

const SpinnerIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2.5">
    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round">
      <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="0.75s" repeatCount="indefinite"/>
    </path>
  </svg>
);

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const TYPE_COLORS = {
  "Appt Request":             "#f97316",
  "Appointment":              "#3b82f6",
  "Form":                     "#8b5cf6",
  "Payment":                  "#10b981",
  "Refund":                   "#ef4444",
  "Dispute":                  "#f59e0b",
  "Payment Plan":             "#06b6d4",
  "Feedback":                 "#ec4899",
  "Review":                   "#84cc16",
  "Missed Call & Voice Mail": "#6366f1",
  "Top-up Balance":           "#14b8a6",
  "Communication":            "#f43f5e",
  default:                    "#94a3b8",
};

const getTypeColor   = (type) => TYPE_COLORS[type] || TYPE_COLORS.default;
const getInitials    = (name = "") => name.split(" ").slice(0, 2).map((w) => w[0] ?? "").join("").toUpperCase();
const getAvatarColor = (name = "") => {
  const palette = ["#6366f1","#0ea5e9","#10b981","#f59e0b","#ec4899","#8b5cf6","#ef4444","#14b8a6"];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return palette[Math.abs(h) % palette.length];
};

const formatTime = (dateStr) => {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  const hrs  = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1)  return "just now";
  if (mins < 60) return `${mins}m ago`;
  if (hrs  < 24) return `${hrs}h ago`;
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString("en-US", { month: "short", day: "numeric" });
};

// ─── COMPONENT ───────────────────────────────────────────────────────────────
// API response shape (all lowercase):
// { id, patientId, name, message, type, isRead, clinicId, createdOn }

export default function Activity() {
  const { inputFields, startDate, endDate } = useContext(Context);

  const [notifications, setNotifications] = useState([]);
  const [isLoading,     setIsLoading]     = useState(false);
  const [selectedType,  setSelectedType]  = useState(null);
  const [activeTab,     setActiveTab]     = useState("Unread");
  const [markingId,     setMarkingId]     = useState(null);

  // ── GET /api/Notification/GetNotifications/{clinicId}?startDate=&endDate= ──
  const loadNotifications = async () => {
    if (!inputFields) return;
    setIsLoading(true);
    try {
      const { data } = await axiosInstance.get(
        `/api/Notification/GetNotifications/${inputFields}`,
        { params: { startDate, endDate } }
      );
      // real response: { data: [...], status: { isSuccess: true } }
      setNotifications(
        data?.status?.isSuccess === true
          ? data.data
          : Array.isArray(data)
          ? data
          : []
      );
    } catch {
      setNotifications([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, [inputFields, startDate, endDate]);

  // ── Distinct types for filter sidebar ────────────────────
  // API field: "type" (lowercase)
  const distinctTypes = useMemo(
    () => [...new Set(notifications.map((n) => n.type).filter(Boolean))],
    [notifications]
  );

  const typeFiltered = useMemo(
    () => selectedType ? notifications.filter((n) => n.type === selectedType) : notifications,
    [notifications, selectedType]
  );

  // Unread tab → isRead === false | All tab → everything
  // API field: "isRead" (lowercase)
  const displayed = useMemo(
    () => activeTab === "Unread" ? typeFiltered.filter((n) => !n.isRead) : typeFiltered,
    [typeFiltered, activeTab]
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.isRead).length,
    [notifications]
  );

  // ── PUT /api/Notification/{clinicId}/IsRead/{id} ──────────
  // API field: "id" (lowercase)
  const handleMarkRead = async (notif) => {
    if (notif.isRead || markingId) return;
    setMarkingId(notif.id);
    try {
      await axiosInstance.put(
        `/api/Notification/${inputFields}/IsRead/${notif.id}`
      );
      // optimistic update
      setNotifications((prev) =>
        prev.map((n) => (n.id === notif.id ? { ...n, isRead: true } : n))
      );
    } catch {
      // silently ignore — state unchanged, user can retry
    } finally {
      setMarkingId(null);
    }
  };

  // ─── RENDER ──────────────────────────────────────────────
  return (
    <div style={s.root}>

      {/* ════ LEFT — Filter Activity ════════════════════════ */}
      <aside style={s.sidebar}>
        <div style={s.sidebarHeading}>
          <FilterIcon />
          <span style={s.sidebarTitle}>Filter Activity</span>
        </div>

        <button style={s.selectAll} onClick={() => setSelectedType(null)}>
          Select All
        </button>

        <div style={s.typeList}>
          {distinctTypes.map((type) => {
            const color  = getTypeColor(type);
            const active = selectedType === type;
            const count  = notifications.filter((n) => n.type === type).length;
            return (
              <button
                key={type}
                onClick={() => setSelectedType(active ? null : type)}
                style={{
                  ...s.typeItem,
                  background:  active ? `${color}12` : "transparent",
                  borderColor: active ? color          : "transparent",
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: color, flexShrink: 0 }} />
                <span style={{ ...s.typeLabel, color: active ? color : "#374151", fontWeight: active ? 600 : 400 }}>
                  {type}
                </span>
                {active && (
                  <span style={{ ...s.typeBadge, background: color }}>{count}</span>
                )}
              </button>
            );
          })}
        </div>
      </aside>

      {/* ════ RIGHT — Notifications ═════════════════════════ */}
      <main style={s.main}>

        {/* Header */}
        <div style={s.header}>
          <div style={s.headerTop}>
            <div style={s.titleGroup}>
              <BellIcon />
              <h2 style={s.title}>Notifications</h2>
              {unreadCount > 0 && (
                <span style={s.unreadBadge}>{unreadCount}</span>
              )}
            </div>

            <div style={s.tabGroup}>
              {["Unread", "All"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{ ...s.tabBtn, ...(activeTab === tab ? s.tabBtnActive : {}) }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div style={s.subRow}>
            {/* <CalendarIcon />
            <span style={s.dateText}>{startDate} → {endDate}</span>?\ */}
            {selectedType && (
              <span style={{
                ...s.chip,
                background:  `${getTypeColor(selectedType)}15`,
                color:        getTypeColor(selectedType),
                borderColor: `${getTypeColor(selectedType)}40`,
              }}>
                {selectedType}
                <button style={s.chipX} onClick={() => setSelectedType(null)}>×</button>
              </span>
            )}
          </div>
        </div>

        {/* List */}
        <div style={s.list}>
          {isLoading ? (
            <div style={s.center}>
              <SpinnerIcon />
              <span style={s.centerText}>Loading notifications…</span>
            </div>

          ) : displayed.length === 0 ? (
            <div style={s.center}>
              <span style={{ fontSize: 30, opacity: 0.35 }}>🔔</span>
              <span style={s.centerText}>
                {activeTab === "Unread" ? "You're all caught up!" : "No notifications found."}
              </span>
            </div>

          ) : displayed.map((notif) => {
            // all fields lowercase: notif.id, notif.name, notif.type, notif.message, notif.isRead, notif.createdOn
            const typeColor = getTypeColor(notif.type);
            const isMarking = markingId === notif.id;
            return (
              <div
                key={notif.id}
                onClick={() => handleMarkRead(notif)}
                title={notif.isRead ? undefined : "Click to mark as read"}
                style={{
                  ...s.item,
                  cursor:     notif.isRead ? "default" : "pointer",
                  background: notif.isRead ? "#fff"    : "#f8faff",
                  borderLeft: `3px solid ${notif.isRead ? "transparent" : typeColor}`,
                  opacity:    isMarking ? 0.55 : 1,
                }}
              >
                {/* Avatar */}
                <div style={{ ...s.avatar, background: getAvatarColor(notif.name) }}>
                  {getInitials(notif.name)}
                </div>

                {/* Body */}
                <div style={s.body}>
                  <span style={{ ...s.typePill, background: `${typeColor}18`, color: typeColor }}>
                    {notif.type}
                  </span>
                  <p style={s.msgText}>
                    <strong style={s.msgName}>{notif.name}</strong>{" "}
                    <span style={{ color: "#6b7280" }}>{notif.message}</span>
                  </p>
                </div>

                {/* Meta */}
                <div style={s.meta}>
                  <span style={s.timeText}>{formatTime(notif.createdOn)}</span>
                  {!notif.isRead && (
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: typeColor, display: "block" }} />
                  )}
                </div>
              </div>
            );
          })}

          {!isLoading && displayed.length > 0 && (
            <div style={s.endRow}>You've reached the end!</div>
          )}
        </div>
      </main>
    </div>
  );
}

// ─── STYLES ──────────────────────────────────────────────────────────────────
const s = {
  root:           { display: "flex", height: "100%", fontFamily: "'DM Sans','Segoe UI',sans-serif", background: "#f1f5f9", overflow: "hidden" },

  sidebar:        { width: 220, minWidth: 200, background: "#fff", borderRight: "1px solid #e5e7eb", display: "flex", flexDirection: "column", padding: "18px 10px 18px 12px", overflowY: "auto" },
  sidebarHeading: { display: "flex", alignItems: "center", gap: 7, color: "#374151", marginBottom: 4, paddingLeft: 2 },
  sidebarTitle:   { fontSize: 12.5, fontWeight: 700, letterSpacing: "0.3px", color: "#111827" },
  selectAll:      { background: "none", border: "none", color: "#2563eb", fontSize: 11.5, fontWeight: 600, cursor: "pointer", padding: "2px 2px", textAlign: "left", marginBottom: 8 },
  typeList:       { display: "flex", flexDirection: "column", gap: 1 },
  typeItem:       { display: "flex", alignItems: "center", gap: 9, padding: "7px 8px", borderRadius: 8, border: "1.5px solid transparent", cursor: "pointer", textAlign: "left", transition: "all 0.15s ease", width: "100%" },
  typeLabel:      { fontSize: 12.5, flex: 1, lineHeight: 1.3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  typeBadge:      { color: "#fff", fontSize: 10, fontWeight: 700, borderRadius: 10, padding: "1px 6px", minWidth: 18, textAlign: "center" },

  main:           { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden", background: "#fff" },
  header:         { borderBottom: "1px solid #e5e7eb", padding: "16px 22px 11px", flexShrink: 0 },
  headerTop:      { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 },
  titleGroup:     { display: "flex", alignItems: "center", gap: 8, color: "#111827" },
  title:          { fontSize: 17, fontWeight: 700, margin: 0, letterSpacing: "-0.3px", color: "#111827" },
  unreadBadge:    { background: "#2563eb", color: "#fff", fontSize: 11, fontWeight: 700, borderRadius: 20, padding: "1px 7px" },
  tabGroup:       { display: "flex", background: "#f3f4f6", borderRadius: 8, padding: 3, gap: 2 },
  tabBtn:         { background: "transparent", border: "none", borderRadius: 6, padding: "5px 13px", fontSize: 12.5, fontWeight: 500, color: "#6b7280", cursor: "pointer", transition: "all 0.15s" },
  tabBtnActive:   { background: "#fff", color: "#111827", fontWeight: 700, boxShadow: "0 1px 4px rgba(0,0,0,0.1)" },
  subRow:         { display: "flex", alignItems: "center", gap: 5, fontSize: 11.5, color: "#9ca3af", flexWrap: "wrap" },
  dateText:       { fontSize: 11.5, color: "#9ca3af" },
  chip:           { display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 20, border: "1px solid", marginLeft: 4 },
  chipX:          { background: "none", border: "none", cursor: "pointer", fontSize: 14, lineHeight: 1, padding: 0, color: "inherit" },

  list:           { flex: 1, overflowY: "auto", display: "flex", flexDirection: "column" },
  center:         { flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, padding: "60px 24px" },
  centerText:     { fontSize: 13, color: "#9ca3af" },
  item:           { display: "flex", alignItems: "flex-start", gap: 12, padding: "13px 18px", borderBottom: "1px solid #f1f5f9", transition: "opacity 0.2s, background 0.2s" },
  avatar:         { width: 40, height: 40, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13, flexShrink: 0, letterSpacing: "0.5px" },
  body:           { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 },
  typePill:       { display: "inline-block", fontSize: 10.5, fontWeight: 700, borderRadius: 5, padding: "2px 8px", alignSelf: "flex-start", letterSpacing: "0.3px" },
  msgText:        { margin: 0, fontSize: 13, color: "#374151", lineHeight: 1.45 },
  msgName:        { fontWeight: 700, color: "#111827" },
  meta:           { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0, paddingTop: 2 },
  timeText:       { fontSize: 11, color: "#9ca3af", whiteSpace: "nowrap" },
  endRow:         { textAlign: "center", padding: "18px 24px", fontSize: 12.5, color: "#9ca3af", borderTop: "1px dashed #e5e7eb" },
};