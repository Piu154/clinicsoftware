import React,{ useState } from "react";

const tabs = ["Pending", "Ignored", "Completed", "All"];

const initialItems = [
  {
    id: 1,
    initials: "MR",
    color: "#9ca3af",
    name: "Maria Romero",
    action: "requested a call back for her appointment",
    tag: "Appointment",
    time: "13 hours ago",
    status: "pending",
  },
  {
    id: 2,
    initials: "MR",
    color: "#9ca3af",
    name: "Maria Romero",
    action: "requested a call back for her appointment",
    tag: "Appointment",
    time: "14 hours ago",
    status: "pending",
  },
  {
    id: 3,
    initials: "MR",
    color: "#9ca3af",
    name: "Maria Romero",
    action: "requested a call back for her appointment",
    tag: "Appointment",
    time: "14 hours ago",
    status: "pending",
  },
  {
    id: 4,
    initials: "KK",
    color: "#f97316",
    name: "Katie Kiffer",
    action: "responded with a text message that we need your help with",
    tag: "Appointment",
    time: "15 hours ago",
    status: "pending",
  },
  {
    id: 5,
    initials: "AA",
    color: "#22c55e",
    name: "Alisa Akaliza",
    action: "responded with a text message that we need your help with",
    tag: "Appointment",
    time: "21 hours ago",
    status: "pending",
  },
];

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M3 8l3.5 3.5L13 4.5"
      stroke="#22c55e"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const XIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <path
      d="M4.5 4.5l7 7M11.5 4.5l-7 7"
      stroke="#ef4444"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export default function Activity() {
  const [activeTab, setActiveTab] = useState("Pending");
  const [items, setItems] = useState(initialItems);
  const [animatingId, setAnimatingId] = useState(null);

  const handleAction = (id, action) => {
    setAnimatingId(id);
    setTimeout(() => {
      setItems((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, status: action === "check" ? "completed" : "ignored" }
            : item
        )
      );
      setAnimatingId(null);
    }, 300);
  };

  const filtered = items.filter((item) => {
    if (activeTab === "All") return true;
    if (activeTab === "Pending") return item.status === "pending";
    if (activeTab === "Completed") return item.status === "completed";
    if (activeTab === "Ignored") return item.status === "ignored";
    return true;
  });

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <h2 style={styles.title}>Action Needed</h2>
          <div style={styles.tabs}>
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  ...styles.tab,
                  ...(activeTab === tab ? styles.tabActive : {}),
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Items */}
        <div style={styles.list}>
          {filtered.length === 0 && (
            <div style={styles.empty}>No items here.</div>
          )}
          {filtered.map((item) => (
            <div
              key={item.id}
              style={{
                ...styles.item,
                opacity: animatingId === item.id ? 0 : 1,
                transform:
                  animatingId === item.id ? "translateX(12px)" : "none",
                transition: "opacity 0.28s ease, transform 0.28s ease",
              }}
            >
              {/* Avatar */}
              <div
                style={{
                  ...styles.avatar,
                  background: item.color,
                }}
              >
                {item.initials}
              </div>

              {/* Content */}
              <div style={styles.content}>
                <span style={styles.tag}>{item.tag}</span>
                <p style={styles.text}>
                  <span style={styles.name}>{item.name}</span>{" "}
                  {item.action}
                </p>
              </div>

              {/* Right side */}
              <div style={styles.right}>
                <span style={styles.time}>{item.time}</span>
                <div style={styles.actions}>
                  <button
                    style={styles.actionBtn}
                    onClick={() => handleAction(item.id, "check")}
                    title="Complete"
                  >
                    <CheckIcon />
                  </button>
                  <button
                    style={styles.actionBtn}
                    onClick={() => handleAction(item.id, "x")}
                    title="Ignore"
                  >
                    <XIcon />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100%",
    background: "#f3f4f6",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    padding: "40px 16px",
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
  },
  card: {
    background: "#ffffff",
    borderRadius: "16px",
    boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
    width: "100%",
    // maxWidth: "560px",
    overflow: "hidden",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "20px 24px 16px",
    borderBottom: "1px solid #f1f1f1",
    flexWrap: "wrap",
    gap: "12px",
  },
  title: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#111827",
    margin: 0,
    letterSpacing: "-0.3px",
  },
  tabs: {
    display: "flex",
    gap: "2px",
    background: "#f3f4f6",
    borderRadius: "8px",
    padding: "3px",
  },
  tab: {
    background: "transparent",
    border: "none",
    borderRadius: "6px",
    padding: "5px 13px",
    fontSize: "13px",
    fontWeight: "500",
    color: "#6b7280",
    cursor: "pointer",
    transition: "all 0.18s ease",
    whiteSpace: "nowrap",
  },
  tabActive: {
    background: "#ffffff",
    color: "#111827",
    boxShadow: "0 1px 4px rgba(0,0,0,0.10)",
    fontWeight: "600",
  },
  list: {
    display: "flex",
    flexDirection: "column",
  },
  empty: {
    padding: "40px 24px",
    textAlign: "center",
    color: "#9ca3af",
    fontSize: "14px",
  },
  item: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "16px 20px",
    borderBottom: "1px solid #f3f4f6",
    background: "#fff",
  },
  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontWeight: "700",
    fontSize: "13px",
    flexShrink: 0,
    letterSpacing: "0.5px",
  },
  content: {
    flex: 1,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  tag: {
    display: "inline-block",
    background: "#dcfce7",
    color: "#16a34a",
    fontSize: "11px",
    fontWeight: "600",
    borderRadius: "5px",
    padding: "2px 8px",
    alignSelf: "flex-start",
    letterSpacing: "0.2px",
  },
  text: {
    margin: 0,
    fontSize: "13.5px",
    color: "#374151",
    lineHeight: "1.45",
  },
  name: {
    fontWeight: "700",
    color: "#111827",
  },
  right: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: "8px",
    flexShrink: 0,
  },
  time: {
    fontSize: "11.5px",
    color: "#9ca3af",
    whiteSpace: "nowrap",
  },
  actions: {
    display: "flex",
    gap: "6px",
  },
  actionBtn: {
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    border: "1.5px solid #e5e7eb",
    background: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "border-color 0.15s, background 0.15s, transform 0.12s",
    padding: 0,
  },
};