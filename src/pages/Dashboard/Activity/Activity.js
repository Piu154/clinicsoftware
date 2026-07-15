import React, { useState, useEffect, useMemo, useContext } from "react";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";

// ─── ICONS ──────────────────────────────────────────────────────────────────
const BellIcon = () => (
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

const FilterIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </svg>
);

const SpinnerIcon = () => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#6366f1"
    strokeWidth="2.5"
  >
    <path
      d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"
      strokeLinecap="round"
    >
      <animateTransform
        attributeName="transform"
        type="rotate"
        from="0 12 12"
        to="360 12 12"
        dur="0.75s"
        repeatCount="indefinite"
      />
    </path>
  </svg>
);

// Checkmark icon for selected filter items (sidebar checkboxes)
const CheckIcon = () => (
  <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
    <path
      d="M2 6l3 3 5-5"
      stroke="#fff"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Tick/cross icons for the per-row action buttons
const ActionCheckIcon = () => (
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

const ActionCrossIcon = () => (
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

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const TYPE_COLORS = {
  "Appt Request": "#f97316",
  Appointment: "#3b82f6",
  Form: "#8b5cf6",
  Payment: "#10b981",
  Refund: "#ef4444",
  Dispute: "#f59e0b",
  "Payment Plan": "#06b6d4",
  Feedback: "#ec4899",
  Review: "#84cc16",
  "Missed Call & Voice Mail": "#6366f1",
  "Top-up Balance": "#14b8a6",
  Communication: "#f43f5e",
  default: "#94a3b8",
};

const getTypeColor = (type) => TYPE_COLORS[type] || TYPE_COLORS.default;
const getInitials = (name = "") =>
  name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0] ?? "")
    .join("")
    .toUpperCase();
const getAvatarColor = (name = "") => {
  const palette = [
    "#6366f1",
    "#0ea5e9",
    "#10b981",
    "#f59e0b",
    "#ec4899",
    "#8b5cf6",
    "#ef4444",
    "#14b8a6",
  ];
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return palette[Math.abs(h) % palette.length];
};

const formatTime = (dateStr) => {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  const hrs = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  if (hrs < 24) return `${hrs}h ago`;
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
};

// Tabs shown across the top of the notification list.
// "All" always shows everything regardless of status.
const TABS = ["Pending", "Ignored", "Completed", "All"];

// ─── ACTION BUTTONS (tick = Completed, cross = Ignored) ─────────────────────
const ActionButtons = ({ notif, status, onComplete, onIgnore, busy }) => {
  const [hover, setHover] = useState(null); // 'accept' | 'reject' | null
  const isPending = status === "pending";
  const enabled = isPending && !busy;

  return (
    <div style={s.actionRow} onClick={(e) => e.stopPropagation()}>
      <button
        style={{
          ...s.actionBtn,
          ...(status === "completed" ? s.actionBtnAcceptActive : {}),
          ...(enabled && hover === "accept" ? s.actionBtnAcceptHover : {}),
          ...(enabled ? {} : s.actionBtnDisabled),
        }}
        disabled={!enabled}
        onMouseEnter={() => enabled && setHover("accept")}
        onMouseLeave={() => setHover(null)}
        onClick={() => enabled && onComplete(notif)}
        aria-label="Mark completed"
        title="Mark completed"
      >
        <ActionCheckIcon />
      </button>
      <button
        style={{
          ...s.actionBtn,
          ...(status === "ignored" ? s.actionBtnRejectActive : {}),
          ...(enabled && hover === "reject" ? s.actionBtnRejectHover : {}),
          ...(enabled ? {} : s.actionBtnDisabled),
        }}
        disabled={!enabled}
        onMouseEnter={() => enabled && setHover("reject")}
        onMouseLeave={() => setHover(null)}
        onClick={() => enabled && onIgnore(notif)}
        aria-label="Ignore"
        title="Ignore"
      >
        <ActionCrossIcon />
      </button>
    </div>
  );
};

// ─── COMPONENT ───────────────────────────────────────────────────────────────
export default function Activity() {
  const {
    inputFields,
    startDate,
    endDate,
    setPatientInputFields,
    notifications,
    setNotifications,
  } = useContext(Context);

  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);

  const [isLoading, setIsLoading] = useState(false);

  // ── Multi-select: Set of selected types ──────────────────
  const [selectedTypes, setSelectedTypes] = useState(new Set());

  const [activeTab, setActiveTab] = useState("All");
  const [markingId, setMarkingId] = useState(null);
  const [isMarkingAll, setIsMarkingAll] = useState(false);

  // Optimistic local status overrides: { [notifId]: 'completed' | 'ignored' }
  // "pending" is never stored here — it's just the default when nothing else applies.
  const [statusOverrides, setStatusOverrides] = useState({});

  // id of the row currently mid-request for a Complete/Ignore action
  const [actioningId, setActioningId] = useState(null);

  // ── GET notifications ─────────────────────────────────────
  const loadNotifications = async () => {
    if (!inputFields) return;
    setIsLoading(true);
    try {
      const { data } = await axiosInstance.get(
        `/api/Notification/GetNotifications/${inputFields}`,
        { params: { startDate, endDate } },
      );
      setNotifications(
        data?.status?.isSuccess === true
          ? data.data
          : Array.isArray(data)
            ? data
            : [],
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

  // ── Status derivation ─────────────────────────────────────
  // Unread → pending, read → completed, unless overridden (e.g. Ignored)
  // or the backend already sends a `status` field. Backend status casing
  // ("Completed"/"Ignored"/"Pending") is normalized to lowercase here so it
  // lines up with the tab/status strings used throughout this component.
  const getStatus = (notif) => {
    if (statusOverrides[notif.id]) return statusOverrides[notif.id];
    if (notif.status) return String(notif.status).toLowerCase();
    return notif.isRead ? "completed" : "pending";
  };

  // ── Distinct types ────────────────────────────────────────
  const distinctTypes = useMemo(
    () => [...new Set(notifications.map((n) => n.type).filter(Boolean))],
    [notifications],
  );

  // ── Toggle one type in/out of selection ───────────────────
  const toggleType = (type) => {
    setSelectedTypes((prev) => {
      const next = new Set(prev);
      next.has(type) ? next.delete(type) : next.add(type);
      return next;
    });
  };

  // If all types are selected → deselect all; otherwise → select all
  const selectAll = () => {
    if (
      selectedTypes.size === distinctTypes.length &&
      distinctTypes.length > 0
    ) {
      setSelectedTypes(new Set()); // deselect all
    } else {
      setSelectedTypes(new Set(distinctTypes)); // select all
    }
  };

  const allSelected =
    distinctTypes.length > 0 && selectedTypes.size === distinctTypes.length;

  // ── Filter: if none selected → show all; else show matches ─
  const typeFiltered = useMemo(
    () =>
      selectedTypes.size === 0 || allSelected
        ? notifications
        : notifications.filter((n) => selectedTypes.has(n.type)),
    [notifications, selectedTypes],
  );

  const displayed = useMemo(() => {
    if (activeTab === "All") return typeFiltered;
    return typeFiltered.filter((n) => getStatus(n) === activeTab.toLowerCase());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typeFiltered, activeTab, statusOverrides]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.isRead).length,
    [notifications],
  );

  const pendingCount = useMemo(
    () => notifications.filter((n) => getStatus(n) === "pending").length,
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [notifications, statusOverrides],
  );

  // ── Mark single notification read ────────────────────────
  const handleMarkRead = async (notif, e) => {
    if (e) e.stopPropagation();
    if (notif.isRead || markingId) return;
    setMarkingId(notif.id);
    try {
      await axiosInstance.put(
        `/api/Notification/${inputFields}/IsRead/${notif.id}`,
      );
      setNotifications((prev) =>
        prev.map((n) => (n.id === notif.id ? { ...n, isRead: true } : n)),
      );
    } catch {
      // silent
    } finally {
      setMarkingId(null);
    }
  };

  // ── Mark ALL unread notifications as read ─────────────────
  const handleMarkAllRead = async () => {
    const unread = notifications.filter((n) => !n.isRead);
    if (!unread.length || isMarkingAll) return;

    setIsMarkingAll(true);

    // Optimistically update UI immediately
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));

    try {
      // Fire all PUT requests in parallel
      await Promise.all(
        unread.map((n) =>
          axiosInstance.put(`/api/Notification/${inputFields}/IsRead/${n.id}`),
        ),
      );
    } catch {
      // If any fail, re-fetch to get accurate state
      await loadNotifications();
    } finally {
      setIsMarkingAll(false);
    }
  };

  // ── Persist a Completed/Ignored status ────────────────────
  // The Status endpoint sets IsRead=true server-side as part of the same
  // operation, so we don't also call the separate IsRead endpoint here —
  // doing both in parallel was causing a 404 on IsRead that reverted the
  // optimistic update even though Status had succeeded.
  const updateNotificationStatus = async (notif, status) => {
    await axiosInstance.put(
      `/api/Notification/${inputFields}/Status/${notif.id}`,
      null,
      { params: { status } },
    );
  };

  const clearOverride = (id) => {
    setStatusOverrides((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  // ── Tick: Status=Completed + IsRead=true ──────────────────
  const handleComplete = async (notif) => {
    if (actioningId) return;
    setActioningId(notif.id);
    setStatusOverrides((prev) => ({ ...prev, [notif.id]: "completed" }));
    try {
      await updateNotificationStatus(notif, "Completed");
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === notif.id ? { ...n, isRead: true, status: "Completed" } : n,
        ),
      );
    } catch {
      clearOverride(notif.id);
    } finally {
      setActioningId(null);
    }
  };

  // ── Cross: Status=Ignored + IsRead=true ───────────────────
  const handleIgnore = async (notif) => {
    if (actioningId) return;
    setActioningId(notif.id);
    setStatusOverrides((prev) => ({ ...prev, [notif.id]: "ignored" }));
    try {
      await updateNotificationStatus(notif, "Ignored");
      setNotifications((prev) =>
        prev.map((n) =>
          n.id === notif.id ? { ...n, isRead: true, status: "Ignored" } : n,
        ),
      );
    } catch {
      clearOverride(notif.id);
    } finally {
      setActioningId(null);
    }
  };

  // ── Open patient profile — opening/seeing a notification only marks it read ──
  const handleOpenPatient = (notif, e) => {
    e.stopPropagation();
    if (!notif.isRead) {
      handleMarkRead(notif);
    }
    setPatientInputFields(notif.patientId);
    setSearchPatientOverviewModal(true);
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

        {/* Select All / Deselect All */}
        <div style={s.selectAllRow}>
          <button style={s.selectAll} onClick={selectAll}>
            {allSelected ? "Deselect All" : "Select All"}
          </button>
          {selectedTypes.size > 0 && (
            <span style={s.activeCount}>
              {selectedTypes.size}/{distinctTypes.length}
            </span>
          )}
        </div>

        <div style={s.typeList}>
          {distinctTypes.map((type) => {
            const color = getTypeColor(type);
            const active = selectedTypes.has(type);
            const count =
              activeTab === "All"
                ? notifications.filter((n) => n.type === type).length
                : notifications.filter(
                    (n) =>
                      n.type === type &&
                      getStatus(n) === activeTab.toLowerCase(),
                  ).length;
            return (
              <button
                key={type}
                onClick={() => toggleType(type)}
                style={{
                  ...s.typeItem,
                  background: active ? `${color}12` : "transparent",
                  borderColor: active ? color : "transparent",
                }}
              >
                {/* Checkbox indicator */}
                <span
                  style={{
                    ...s.checkbox,
                    background: active ? color : "#fff",
                    borderColor: active ? color : "#d1d5db",
                  }}
                >
                  {active && <CheckIcon />}
                </span>

                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: color,
                    flexShrink: 0,
                  }}
                />

                <span
                  style={{
                    ...s.typeLabel,
                    color: active ? color : "#374151",
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {type}
                </span>

                {/* count badge — always visible */}
                {count > 0 && (
                  <span
                    style={{
                      ...s.typeBadge,
                      background: active ? color : "#e5e7eb",
                      color: active ? "#fff" : "#6b7280",
                    }}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active filter chips summary at bottom of sidebar */}
        {selectedTypes.size > 0 && (
          <div style={s.chipArea}>
            {[...selectedTypes].map((type) => {
              const color = getTypeColor(type);
              return (
                <span
                  key={type}
                  style={{
                    ...s.miniChip,
                    background: `${color}15`,
                    color,
                    borderColor: `${color}40`,
                  }}
                >
                  {type}
                  <button style={s.miniChipX} onClick={() => toggleType(type)}>
                    ×
                  </button>
                </span>
              );
            })}
          </div>
        )}
      </aside>

      {/* ════ RIGHT — Notifications ═════════════════════════ */}
      <main style={s.main}>
        {/* Header */}
        <div style={s.header}>
          <div style={s.headerTop}>
            <div style={s.titleGroup}>
              <BellIcon />
              <h2 style={s.title}>Notifications</h2>
              {pendingCount > 0 && (
                <span style={s.unreadBadge}>{pendingCount}</span>
              )}
            </div>

            <div style={s.headerRight}>
              <div style={s.tabGroup}>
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
            </div>
          </div>

          {/* Active filter chips in header */}
          {selectedTypes.size > 0 && (
            <div style={s.subRow}>
              {[...selectedTypes].map((type) => {
                const color = getTypeColor(type);
                return (
                  <span
                    key={type}
                    style={{
                      ...s.chip,
                      background: `${color}15`,
                      color,
                      borderColor: `${color}40`,
                    }}
                  >
                    {type}
                    <button style={s.chipX} onClick={() => toggleType(type)}>
                      ×
                    </button>
                  </span>
                );
              })}
              <button
                style={s.clearAll}
                onClick={() => setSelectedTypes(new Set())}
              >
                Clear all
              </button>
            </div>
          )}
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
                {activeTab === "Pending"
                  ? "You're all caught up!"
                  : `No ${activeTab.toLowerCase()} notifications.`}
              </span>
            </div>
          ) : (
            displayed.map((notif) => {
              const typeColor = getTypeColor(notif.type);
              const isMarking = markingId === notif.id;
              const isActioning = actioningId === notif.id;
              const status = getStatus(notif);
              return (
                <div
                  key={notif.id}
                  onClick={(e) => handleMarkRead(notif, e)}
                  title={notif.isRead ? undefined : "Click to mark as read"}
                  style={{
                    ...s.item,
                    cursor: notif.isRead ? "default" : "pointer",
                    background: notif.isRead ? "#fff" : "#f8faff",
                    borderLeft: `3px solid ${notif.isRead ? "transparent" : typeColor}`,
                    opacity: isMarking ? 0.55 : 1,
                  }}
                >
                  {/* Avatar — click opens patient profile */}
                  <div
                    onClick={(e) => handleOpenPatient(notif, e)}
                    title={`View ${notif.name}'s profile`}
                    style={{
                      ...s.avatar,
                      background: getAvatarColor(notif.name),
                      cursor: "pointer",
                      boxShadow: "0 0 0 2px transparent",
                      transition: "box-shadow 0.15s, transform 0.15s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.boxShadow = `0 0 0 2.5px ${typeColor}`;
                      e.currentTarget.style.transform = "scale(1.08)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.boxShadow = "0 0 0 2px transparent";
                      e.currentTarget.style.transform = "scale(1)";
                    }}
                  >
                    {getInitials(notif.name)}
                  </div>

                  {/* Body */}
                  <div style={s.body}>
                    <span
                      style={{
                        ...s.typePill,
                        background: `${typeColor}18`,
                        color: typeColor,
                      }}
                    >
                      {notif.type}
                    </span>
                    <p style={s.msgText}>
                      <strong
                        style={{
                          ...s.msgName,
                          cursor: "pointer",
                          textDecoration: "underline dotted",
                        }}
                        onClick={(e) => handleOpenPatient(notif, e)}
                        title={`View ${notif.name}'s profile`}
                      >
                        {/* {notif.name} */}
                      </strong>{" "}
                      <span style={{ color: "#6b7280" }}>{notif.message}</span>
                    </p>
                  </div>

                  {/* Meta */}
                  <div style={s.meta}>
                    <span style={s.timeText}>
                      {formatTime(notif.createdOn)}
                    </span>
                    <ActionButtons
                      notif={notif}
                      status={status}
                      onComplete={handleComplete}
                      onIgnore={handleIgnore}
                      busy={isMarking || isActioning}
                    />
                  </div>
                </div>
              );
            })
          )}

          {!isLoading && displayed.length > 0 && (
            <div style={s.endRow}>You've reached the end!</div>
          )}
        </div>
      </main>

      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        isOpd={false}
      />
    </div>
  );
}

// ─── STYLES ──────────────────────────────────────────────────────────────────
const s = {
  root: {
    display: "flex",
    height: "100%",
    fontFamily: "'DM Sans','Segoe UI',sans-serif",
    background: "#f1f5f9",
    overflow: "hidden",
  },

  // Sidebar
  sidebar: {
    width: 230,
    minWidth: 210,
    background: "#fff",
    borderRight: "1px solid #e5e7eb",
    display: "flex",
    flexDirection: "column",
    padding: "18px 10px 18px 12px",
    overflowY: "auto",
  },
  sidebarHeading: {
    display: "flex",
    alignItems: "center",
    gap: 7,
    color: "#374151",
    marginBottom: 4,
    paddingLeft: 2,
  },
  sidebarTitle: {
    fontSize: 12.5,
    fontWeight: 700,
    letterSpacing: "0.3px",
    color: "#111827",
  },
  selectAllRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  selectAll: {
    background: "none",
    border: "none",
    color: "#2563eb",
    fontSize: 11.5,
    fontWeight: 600,
    cursor: "pointer",
    padding: "2px 2px",
    textAlign: "left",
  },
  activeCount: {
    fontSize: 10.5,
    fontWeight: 700,
    background: "#2563eb",
    color: "#fff",
    borderRadius: 10,
    padding: "1px 7px",
  },
  typeList: { display: "flex", flexDirection: "column", gap: 1 },
  typeItem: {
    display: "flex",
    alignItems: "center",
    gap: 7,
    padding: "7px 8px",
    borderRadius: 8,
    border: "1.5px solid transparent",
    cursor: "pointer",
    textAlign: "left",
    transition: "all 0.15s ease",
    width: "100%",
  },
  checkbox: {
    width: 14,
    height: 14,
    borderRadius: 4,
    border: "1.5px solid",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    transition: "all 0.15s",
  },
  typeLabel: {
    fontSize: 12.5,
    flex: 1,
    lineHeight: 1.3,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  typeBadge: {
    fontSize: 10,
    fontWeight: 700,
    borderRadius: 10,
    padding: "1px 6px",
    minWidth: 18,
    textAlign: "center",
    flexShrink: 0,
  },
  chipArea: {
    marginTop: 12,
    display: "flex",
    flexWrap: "wrap",
    gap: 4,
    paddingTop: 10,
    borderTop: "1px dashed #e5e7eb",
  },
  miniChip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 3,
    fontSize: 10.5,
    fontWeight: 600,
    padding: "2px 7px",
    borderRadius: 20,
    border: "1px solid",
  },
  miniChipX: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: 12,
    lineHeight: 1,
    padding: 0,
    color: "inherit",
  },

  // Main
  main: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    overflow: "hidden",
    background: "#fff",
  },
  header: {
    borderBottom: "1px solid #e5e7eb",
    padding: "16px 22px 11px",
    flexShrink: 0,
  },
  headerTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
    flexWrap: "wrap",
    gap: 10,
  },
  titleGroup: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    color: "#111827",
  },
  title: {
    fontSize: 17,
    fontWeight: 700,
    margin: 0,
    letterSpacing: "-0.3px",
    color: "#111827",
  },
  unreadBadge: {
    background: "#2563eb",
    color: "#fff",
    fontSize: 11,
    fontWeight: 700,
    borderRadius: 20,
    padding: "1px 7px",
  },
  // Groups the "Mark all read" button + tabs together on the right
  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  markAllBtn: {
    background: "none",
    border: "1px solid #2563eb",
    color: "#2563eb",
    fontSize: 11.5,
    fontWeight: 600,
    borderRadius: 6,
    padding: "5px 11px",
    cursor: "pointer",
    transition: "all 0.15s",
    whiteSpace: "nowrap",
  },
  tabGroup: {
    display: "flex",
    background: "#f3f4f6",
    borderRadius: 8,
    padding: 3,
    gap: 2,
  },
  tabBtn: {
    background: "transparent",
    border: "none",
    borderRadius: 6,
    padding: "5px 13px",
    fontSize: 12.5,
    fontWeight: 500,
    color: "#6b7280",
    cursor: "pointer",
    transition: "all 0.15s",
    display: "flex",
    alignItems: "center",
    gap: 5,
  },
  tabBtnActive: {
    background: "#fff",
    color: "#111827",
    fontWeight: 700,
    boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
  },
  tabCount: {
    fontSize: 10,
    fontWeight: 700,
    borderRadius: 10,
    padding: "1px 6px",
    background: "#2563eb15",
    color: "#2563eb",
  },
  subRow: {
    display: "flex",
    alignItems: "center",
    gap: 5,
    fontSize: 11.5,
    color: "#9ca3af",
    flexWrap: "wrap",
    paddingTop: 6,
  },
  chip: {
    display: "inline-flex",
    alignItems: "center",
    gap: 4,
    fontSize: 11,
    fontWeight: 600,
    padding: "2px 8px",
    borderRadius: 20,
    border: "1px solid",
  },
  chipX: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: 14,
    lineHeight: 1,
    padding: 0,
    color: "inherit",
  },
  clearAll: {
    background: "none",
    border: "none",
    color: "#ef4444",
    fontSize: 11,
    fontWeight: 600,
    cursor: "pointer",
    padding: "2px 4px",
    marginLeft: 2,
  },

  // List
  list: {
    flex: 1,
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
  },
  center: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: "60px 24px",
  },
  centerText: { fontSize: 13, color: "#9ca3af" },
  item: {
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    padding: "13px 18px",
    borderBottom: "1px solid #f1f5f9",
    transition: "opacity 0.2s, background 0.2s",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: 700,
    fontSize: 13,
    flexShrink: 0,
    letterSpacing: "0.5px",
  },
  body: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },
  typePill: {
    display: "inline-block",
    fontSize: 10.5,
    fontWeight: 700,
    borderRadius: 5,
    padding: "2px 8px",
    alignSelf: "flex-start",
    letterSpacing: "0.3px",
  },
  msgText: { margin: 0, fontSize: 13, color: "#374151", lineHeight: 1.45 },
  msgName: { fontWeight: 700, color: "#111827" },
  meta: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 8,
    flexShrink: 0,
    paddingTop: 2,
  },
  timeText: { fontSize: 11, color: "#9ca3af", whiteSpace: "nowrap" },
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
  endRow: {
    textAlign: "center",
    padding: "18px 24px",
    fontSize: 12.5,
    color: "#9ca3af",
    borderTop: "1px dashed #e5e7eb",
  },
};
