import React, { useState, useEffect, useRef, useContext } from "react";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";
import { toast } from "react-toastify";
import moment from "moment";
import { useDispatch } from "react-redux";
import { fetchSchedularData } from "../../../redux/schedularSlice/schedularSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";

const AppointmentNoteModal = ({
  visible,
  onClose,
  event,
  onOpenPatient,
  currentDate,
}) => {
  const [note, setNote] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const textareaRef = useRef(null);

  const dispatch = useDispatch();
  const { inputFields } = useContext(Context);

  // Sync note whenever the event changes
  useEffect(() => {
    setNote(event?.note ?? "");
  }, [event]);

  // Auto-focus textarea when modal opens
  useEffect(() => {
    if (visible && textareaRef.current) {
      setTimeout(() => textareaRef.current?.focus(), 80);
    }
  }, [visible]);

  // ── ADD THIS BLOCK ──
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        e.stopImmediatePropagation();
        if (!isSaving) {
          onClose();
        }
      }
    };

    if (visible) {
      document.addEventListener("keydown", handleEsc, true); // capture phase
    }

    return () => {
      document.removeEventListener("keydown", handleEsc, true);
    };
  }, [visible, onClose, isSaving]);

  if (!visible || !event) return null;

  const formattedDate = event?.start
    ? `${moment(event.start).format("MM/DD/YYYY, hh:mm A")} – ${moment(event.end).format("hh:mm A")}`
    : "—";
  // console.log("event?.totalProcFee",event?.totalProcFee)
  const formattedProcFee =
    event?.totalProcFee != null
      ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(event.totalProcFee)
      : `$0.00`;

  const handleSave = async () => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      const res = await axiosInstance.post(
        `/api/Appointment/PostApptNote/${event.id}`,
        { Note: note },
      );
      if (res?.data?.status?.isSuccess) {
        toast.success("Note saved successfully", { position: "top-right" });
        await dispatch(
          fetchSchedularData({
            inputFields,
            currentDate: moment(currentDate).format("YYYY-MM-DD"),
          }),
        );
        onClose();
      } else {
        toast.error("Failed to save note", { position: "top-right" });
      }
    } catch (err) {
      console.error("Error saving note:", err);
      toast.error("Error saving note", { position: "top-right" });
    } finally {
      setIsSaving(false);
    }
  };

  const handleOpenPatient = () => {
    onClose();
    onOpenPatient?.(event);
  };

  return (
    <>
      {/* ── Backdrop ── */}
      <div style={styles.backdrop} onClick={onClose} />

      {/* ── Modal card ── */}
      <div style={styles.card}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.avatar}>
            {(event.title ?? "?")[0].toUpperCase()}
          </div>

          <div style={styles.headerInfo}>
            {/* Total Proc Fee badge — shown above the name */}
            {formattedProcFee && (
              <span style={styles.procFeeBadge}>{formattedProcFee}</span>
            )}

            {/* Clickable name → opens patient overview */}
            <button
              style={styles.nameBtn}
              onClick={handleOpenPatient}
              title="Open patient overview"
            >
              {event.title ?? "Unknown Patient"}
              <svg
                style={{ marginLeft: 5, verticalAlign: "middle" }}
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </button>
            <span style={styles.dateText}>{formattedDate}</span>
          </div>

          <button style={styles.closeBtn} onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div style={styles.divider} />

        <label style={styles.label} htmlFor="appt-note">
          Note
        </label>

        <textarea
          id="appt-note"
          ref={textareaRef}
          style={styles.textarea}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add a note for this appointment…"
          rows={5}
        />

        <div style={styles.footer}>
          <button
            style={styles.cancelBtn}
            onClick={onClose}
            disabled={isSaving}
          >
            Cancel
          </button>
          <button
            style={{
              ...styles.saveBtn,
              opacity: isSaving ? 0.7 : 1,
              cursor: isSaving ? "not-allowed" : "pointer",
            }}
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? "Saving…" : "Save Note"}
          </button>
        </div>
      </div>
    </>
  );
};

const styles = {
  backdrop: {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.35)",
    zIndex: 1050,
  },
  card: {
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: 1051,
    width: 420,
    maxWidth: "92vw",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: "20px 22px 18px",
    boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
    fontFamily: "'Segoe UI', sans-serif",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 12,
  },
  avatar: {
    flexShrink: 0,
    width: 42,
    height: 42,
    borderRadius: "50%",
    backgroundColor: "rgb(19 104 245)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 18,
    fontWeight: 700,
  },
  headerInfo: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: 2,
  },
  procFeeBadge: {
    display: "inline-block",
    fontSize: "0.7rem",
    fontWeight: 700,
    color: "#15803d",
    backgroundColor: "#dcfce7",
    border: "1px solid #bbf7d0",
    borderRadius: 6,
    padding: "2px 8px",
    width: "fit-content",
    letterSpacing: "0.02em",
  },
  nameBtn: {
    background: "none",
    border: "none",
    padding: 0,
    cursor: "pointer",
    color: "rgb(35 94 190)",
    fontWeight: 700,
    fontSize: "1rem",
    textAlign: "left",
    display: "flex",
    alignItems: "center",
  },
  dateText: {
    fontSize: "0.75rem",
    color: "#64748b",
  },
  closeBtn: {
    background: "none",
    border: "none",
    fontSize: 22,
    lineHeight: 1,
    cursor: "pointer",
    color: "#94a3b8",
    padding: "0 2px",
    alignSelf: "flex-start",
  },
  divider: {
    height: 1,
    backgroundColor: "#e2e8f0",
    margin: "0 0 14px",
  },
  label: {
    display: "block",
    fontSize: "0.78rem",
    fontWeight: 600,
    color: "#475569",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  textarea: {
    width: "100%",
    resize: "vertical",
    border: "1.5px solid #cbd5e1",
    borderRadius: 8,
    padding: "10px 12px",
    fontSize: "0.88rem",
    color: "#1e293b",
    outline: "none",
    lineHeight: 1.6,
    boxSizing: "border-box",
    fontFamily: "inherit",
    backgroundColor: "#f8fafc",
  },
  footer: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 16,
  },
  cancelBtn: {
    padding: "8px 18px",
    borderRadius: 8,
    border: "1.5px solid #e2e8f0",
    background: "#f1f5f9",
    color: "#475569",
    fontWeight: 600,
    fontSize: "0.85rem",
    cursor: "pointer",
  },
  saveBtn: {
    padding: "8px 20px",
    borderRadius: 8,
    border: "none",
    background: "rgb(19 104 245)",
    color: "#fff",
    fontWeight: 600,
    fontSize: "0.85rem",
    transition: "background 0.15s",
  },
};

export default AppointmentNoteModal;
