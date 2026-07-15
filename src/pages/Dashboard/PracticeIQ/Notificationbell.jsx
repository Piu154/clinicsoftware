import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const typeColors = {
  "Appt Request": "#f97316",
  Form: "#8b5cf6",
  Communication: "#f97316",
  Appointment: "#3b82f6",
};

const getTypeColor = (type) => typeColors[type] || "#6b7280";

const getInitials = (name = "") =>
  name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase())
    .join("");

const formatTime = (dateStr) => {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
};

// TABS shown in the dropdown, in order. "All" always shows everything.
const TABS = ["Pending", "Ignored", "Completed", "All"];

const BellSVG = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const CheckSVG = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

const CrossSVG = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

// Tick = mark Completed, Cross = mark Ignored.
// Disabled once the item has already left "pending" status, or while a
// request for this row is in flight (busy).
const ActionButtons = ({ notif, status, onComplete, onIgnore, busy }) => {
  const [hover, setHover] = useState(null); // 'accept' | 'reject' | null
  const isPending = status === "Pending";
  const enabled = isPending && !busy;

  return (
    <div style={s.actionRow} onClick={(e) => e.stopPropagation()}>
      <button
        style={{
          ...s.actionBtn,
          ...(status === "Completed" ? s.actionBtnAcceptActive : {}),
          ...(enabled && hover === "accept" ? s.actionBtnAcceptHover : {}),
          ...(enabled ? {} : s.actionBtnDisabled),
        }}
        disabled={!enabled}
        onMouseEnter={() => enabled && setHover("accept")}
        onMouseLeave={() => setHover(null)}
        onClick={() => enabled && onComplete?.(notif.id, notif)}
        aria-label="Mark completed"
        title="Mark completed"
      >
        <CheckSVG />
      </button>
      <button
        style={{
          ...s.actionBtn,
          ...(status === "Ignored" ? s.actionBtnRejectActive : {}),
          ...(enabled && hover === "reject" ? s.actionBtnRejectHover : {}),
          ...(enabled ? {} : s.actionBtnDisabled),
        }}
        disabled={!enabled}
        onMouseEnter={() => enabled && setHover("reject")}
        onMouseLeave={() => setHover(null)}
        onClick={() => enabled && onIgnore?.(notif.id, notif)}
        aria-label="Ignore"
        title="Ignore"
      >
        <CrossSVG />
      </button>
    </div>
  );
};

const NotificationBell = ({
  notifications = [],
  isLoading = false,
  onMarkRead,
  onMarkAllRead,
  onComplete,
  onIgnore,
}) => {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const [isMarkingAll, setIsMarkingAll] = useState(false);
  // Optimistic local overrides: { [notifId]: 'Pending' | 'Completed' | 'Ignored' }
  const [statusOverrides, setStatusOverrides] = useState({});
  // id of the row currently mid-request for a Complete/Ignore action
  const [actioningId, setActioningId] = useState(null);
  const modalRef = useRef(null);
  const btnRef = useRef(null);
  const navigate = useNavigate();

  const getStatus = (notif) => {
    if (statusOverrides[notif.id]) return statusOverrides[notif.id];
    if (notif.status) return notif.status;
    return notif.isRead ? "Completed" : "Pending";
  };

  const pendingCount = notifications.filter(
    (n) => getStatus(n) === "Pending",
  ).length;
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const displayed = notifications.filter((n) => {
    if (activeTab === "All") return true;
    const status = getStatus(n);
    if (activeTab === "Pending") return status === "Pending";
    if (activeTab === "Ignored") return status === "Ignored";
    if (activeTab === "Completed") return status === "Completed";
    return true;
  });

  useEffect(() => {
    const handler = (e) => {
      if (
        open &&
        modalRef.current &&
        !modalRef.current.contains(e.target) &&
        btnRef.current &&
        !btnRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const handleMarkAllRead = async () => {
    if (!onMarkAllRead || isMarkingAll) return;
    setIsMarkingAll(true);
    try {
      await onMarkAllRead();
    } finally {
      setIsMarkingAll(false);
    }
  };

  const clearOverride = (id) => {
    setStatusOverrides((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  // Tick → Status=Completed + IsRead=true (handled by the parent's onComplete)
  const handleComplete = async (id, notif) => {
    if (actioningId) return;
    setActioningId(id);
    setStatusOverrides((prev) => ({ ...prev, [id]: "Completed" }));
    try {
      await onComplete?.(id, notif);
    } catch {
      clearOverride(id);
    } finally {
      setActioningId(null);
    }
  };

  // Cross → Status=Ignored + IsRead=true (handled by the parent's onIgnore)
  const handleIgnore = async (id, notif) => {
    if (actioningId) return;
    setActioningId(id);
    setStatusOverrides((prev) => ({ ...prev, [id]: "Ignored" }));
    try {
      await onIgnore?.(id, notif);
    } catch {
      clearOverride(id);
    } finally {
      setActioningId(null);
    }
  };

  return (
    <div style={s.wrapper}>
      {/* Bell button */}
      <button
        ref={btnRef}
        onClick={() => setOpen((v) => !v)}
        style={s.bellBtn}
        aria-label="Notifications"
      >
        <BellSVG />
        {unreadCount > 0 && (
          <span style={s.badge}>{unreadCount > 99 ? "99+" : unreadCount}</span>
        )}
      </button>

      {/* Dropdown modal */}
      {open && (
        <div ref={modalRef} style={s.modal}>
          {/* Header */}
          <div style={s.modalHeader}>
            <div style={s.titleRow}>
              <span style={s.titleText}>Action Needed</span>
              {pendingCount > 0 && (
                <span style={s.unreadBadge}>{pendingCount}</span>
              )}
            </div>
            <div style={s.headerActions}>
              {unreadCount > 0 && (
                <button
                  style={{
                    ...s.markAllBtn,
                    opacity: isMarkingAll ? 0.5 : 1,
                    cursor: isMarkingAll ? "not-allowed" : "pointer",
                  }}
                  onClick={handleMarkAllRead}
                  disabled={isMarkingAll}
                >
                  {isMarkingAll ? "Marking…" : "Mark all read"}
                </button>
              )}
              <button
                style={s.closeBtn}
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div style={s.tabs}>
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  ...s.tabBtn,
                  ...(activeTab === tab ? s.tabBtnActive : {}),
                }}
              >
                {tab}
                {tab === "Pending" && pendingCount > 0 && (
                  <span style={s.tabCount}>{pendingCount}</span>
                )}
              </button>
            ))}
          </div>

          {/* Notification list */}
          <div style={s.list}>
            {isLoading ? (
              <div style={s.emptyState}>
                <span style={s.emptyText}>Loading…</span>
              </div>
            ) : displayed.length === 0 ? (
              <div style={s.emptyState}>
                <span style={{ fontSize: 26, opacity: 0.3 }}>🔔</span>
                <span style={s.emptyText}>
                  {activeTab === "Pending"
                    ? "You're all caught up!"
                    : `No ${activeTab.toLowerCase()} notifications.`}
                </span>
              </div>
            ) : (
              displayed.map((notif) => {
                const color = getTypeColor(notif.type);
                const status = getStatus(notif);
                return (
                  <div
                    key={notif.id}
                    onClick={() => !notif.isRead && onMarkRead?.(notif.id)}
                    style={{
                      ...s.item,
                      background: notif.isRead
                        ? "#fff"
                        : "rgba(37,99,235,0.04)",
                      borderLeft: `3px solid ${notif.isRead ? "transparent" : color}`,
                      cursor: notif.isRead ? "default" : "pointer",
                    }}
                  >
                    <div
                      style={{
                        ...s.avatar,
                        background: notif.avatarColor || color,
                      }}
                    >
                      {getInitials(notif.name)}
                    </div>

                    <div style={s.body}>
                      <span
                        style={{
                          ...s.typePill,
                          background: `${color}18`,
                          color,
                        }}
                      >
                        {notif.type}
                      </span>
                      <p style={s.msgText}>
                        {notif.name && (
                          <span style={{ fontWeight: 700, color: "#111827" }}>
                            {notif.name}{" "}
                          </span>
                        )}
                        <span style={{ color: "#6b7280" }}>
                          {notif.message}
                        </span>
                      </p>
                    </div>

                    <div style={s.meta}>
                      <span style={s.timeText}>
                        {formatTime(notif.createdOn)}
                      </span>
                      <ActionButtons
                        notif={notif}
                        status={status}
                        onComplete={handleComplete}
                        onIgnore={handleIgnore}
                        busy={actioningId === notif.id}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div style={s.footer}>
            <button
              style={s.viewAllBtn}
              onClick={() => {
                setOpen(false);
                navigate("/dashboard/Activity");
              }}
            >
              View all notifications →
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const s = {
  wrapper: {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
  },
  bellBtn: {
    position: "relative",
    background: "none",
    border: "none",
    padding: "4px 6px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    color: "inherit",
    lineHeight: 1,
  },
  badge: {
    position: "absolute",
    top: 0,
    right: 0,
    minWidth: 16,
    height: 16,
    background: "#ef4444",
    color: "#fff",
    borderRadius: 20,
    fontSize: 9,
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "0 3px",
    lineHeight: 1,
    border: "1.5px solid #fff",
  },
  modal: {
    position: "absolute",
    top: "calc(100% + 10px)",
    right: 0,
    width: 400,
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    boxShadow: "0 8px 32px rgba(0,0,0,0.13)",
    zIndex: 9999,
    overflow: "hidden",
    fontFamily: "'DM Sans','Segoe UI',sans-serif",
  },
  modalHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 16px 10px",
    borderBottom: "1px solid #f1f5f9",
  },
  titleRow: { display: "flex", alignItems: "center", gap: 7 },
  titleText: { fontSize: 15, fontWeight: 800, color: "#111827" },
  unreadBadge: {
    background: "#2563eb",
    color: "#fff",
    fontSize: 10,
    fontWeight: 700,
    borderRadius: 20,
    padding: "1px 7px",
  },
  headerActions: { display: "flex", alignItems: "center", gap: 6 },
  markAllBtn: {
    background: "none",
    border: "none",
    color: "#2563eb",
    fontSize: 11.5,
    fontWeight: 600,
    cursor: "pointer",
    padding: "2px 4px",
    transition: "opacity 0.15s",
  },
  closeBtn: {
    background: "none",
    border: "none",
    color: "#9ca3af",
    fontSize: 15,
    cursor: "pointer",
    padding: "2px 6px",
    lineHeight: 1,
  },
  tabs: { display: "flex", borderBottom: "1px solid #f1f5f9" },
  tabBtn: {
    flex: 1,
    background: "none",
    border: "none",
    borderBottom: "2px solid transparent",
    padding: "9px 0",
    fontSize: 12.5,
    fontWeight: 500,
    color: "#9ca3af",
    cursor: "pointer",
    transition: "all 0.15s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },
  tabBtnActive: {
    borderBottom: "2px solid #2563eb",
    color: "#111827",
    fontWeight: 700,
  },
  tabCount: {
    fontSize: 10,
    fontWeight: 700,
    borderRadius: 10,
    padding: "1px 6px",
    background: "#2563eb15",
    color: "#2563eb",
  },
  list: { maxHeight: 380, overflowY: "auto" },
  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: "36px 24px",
  },
  emptyText: { fontSize: 13, color: "#9ca3af" },
  item: {
    display: "flex",
    alignItems: "flex-start",
    gap: 10,
    padding: "11px 16px",
    borderBottom: "1px solid #f8fafc",
    transition: "background 0.15s",
  },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: 700,
    fontSize: 11,
    flexShrink: 0,
    letterSpacing: "0.5px",
  },
  body: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: 3,
  },
  typePill: {
    display: "inline-block",
    fontSize: 10,
    fontWeight: 700,
    borderRadius: 4,
    padding: "1px 7px",
    alignSelf: "flex-start",
    letterSpacing: "0.3px",
  },
  msgText: { margin: 0, fontSize: 12.5, color: "#374151", lineHeight: 1.4 },
  meta: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 6,
    flexShrink: 0,
    paddingTop: 2,
  },
  timeText: { fontSize: 10.5, color: "#9ca3af", whiteSpace: "nowrap" },
  actionRow: {
    display: "flex",
    gap: 6,
  },
  actionBtn: {
    width: 24,
    height: 24,
    borderRadius: 6,
    border: "1px solid #e5e7eb",
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#6b7280",
    padding: 0,
    transition: "all 0.15s",
  },
  actionBtnAcceptHover: {
    borderColor: "#22c55e",
    background: "#f0fdf4",
    color: "#16a34a",
  },
  actionBtnRejectHover: {
    borderColor: "#ef4444",
    background: "#fef2f2",
    color: "#dc2626",
  },
  actionBtnAcceptActive: {
    borderColor: "#22c55e",
    background: "#22c55e",
    color: "#fff",
  },
  actionBtnRejectActive: {
    borderColor: "#ef4444",
    background: "#ef4444",
    color: "#fff",
  },
  actionBtnDisabled: {
    cursor: "default",
    opacity: 0.5,
  },
  footer: {
    padding: "10px 16px",
    borderTop: "1px solid #f1f5f9",
    textAlign: "center",
  },
  viewAllBtn: {
    background: "none",
    border: "none",
    color: "#2563eb",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
  },
};

export default NotificationBell;
