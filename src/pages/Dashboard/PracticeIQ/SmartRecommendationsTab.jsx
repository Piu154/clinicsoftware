import React, { useState } from "react";
import { Empty, Spin } from "antd";

const SEVERITY_CLASS = { High: "high", Medium: "medium", Low: "low" };

// Report name from the API -> tab key in PatientFollowUp.
export const REPORT_TO_TAB = {
  AppointmentConfirmation: {
    tab: "confirm",
    label: "Appointment Confirmation",
  },
  NoShowRisk: { tab: "noshow", label: "No-Show Risk" },
  NoNextAppointment: { tab: "nonext", label: "No Next Appointment" },
  AppointmentFormsSummary: { tab: "forms", label: "Patient Forms" },
  BusinessInsights: { tab: "insights", label: "Business Insights" },
  ClinicComparison: { tab: "clinics", label: "Clinic Comparison" },
  AppointmentAnalysis: { tab: "analysis", label: "Appointment Analysis" },
  // ArAging has no tab here, so no link is shown.
};

const first = (v) => (Array.isArray(v) ? v[0] : v);
const unwrap = (raw) =>
  raw?.data && typeof raw.data === "object" && !raw.recommendations
    ? raw.data
    : raw;

export const getSmartData = (raw) => unwrap(first(raw));

const formatValue = (value, unit) => {
  if (value == null) return "-";
  const n = Number(value);
  if (unit === "Currency")
    return `$${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
  if (unit === "Percent") return `${n.toFixed(1)}%`;
  return n.toLocaleString();
};

const formatChip = (d) => {
  const showDate =
    d.date && !/today|tomorrow/i.test(d.label) && !/\d/.test(d.label);
  const date = showDate
    ? ` (${new Date(d.date.slice(0, 10) + "T00:00:00").toLocaleDateString(
        undefined,
        { month: "short", day: "numeric" },
      )})`
    : "";
  return `${d.label}${date}: ${formatValue(d.value, d.unit)}`;
};

const SOURCE_CLASS = {
  ok: "ok",
  skipped: "skipped",
  timedOut: "bad",
  failed: "bad",
};

const SmartRecommendationsTab = ({ data: raw, loading, onOpenReport }) => {
  const [showSources, setShowSources] = useState(false);
  const data = getSmartData(raw);

  if (loading && !data) {
    return (
      <Spin spinning size="large" tip="Checking the clinic's reports...">
        <div style={{ minHeight: 250 }} />
      </Spin>
    );
  }

  if (!data || !Array.isArray(data.recommendations)) {
    return <Empty description="No recommendations loaded yet" />;
  }

  const { summary = {}, recommendations, sources = [], generatedOn } = data;
  const sourceProblem = sources.some(
    (s) => s.status === "timedOut" || s.status === "failed",
  );
  const allOk = sources.every(
    (s) => s.status === "ok" || s.status === "skipped",
  );

  return (
    <Spin spinning={!!loading} tip="Refreshing...">
      {/* Summary tiles */}
      <div className="sr-summary">
        {[
          ["High", summary.high, "high"],
          ["Medium", summary.medium, "medium"],
          ["Low", summary.low, "low"],
          ["Total", summary.total, "total"],
        ].map(([label, value, cls]) => (
          <div key={label} className={`sr-tile ${cls}`}>
            <div className="sr-tile-value">{(value ?? 0).toLocaleString()}</div>
            <div className="sr-tile-label">{label}</div>
          </div>
        ))}
      </div>

      {sourceProblem && (
        <div className="sr-note">
          Some reports did not answer in time, so the list may be incomplete.
          Refresh in a few minutes.
        </div>
      )}

      {/* Cards (already sorted by the API, do not re-sort) */}
      {recommendations.length === 0 && allOk ? (
        <Empty description="Nothing needs attention right now." />
      ) : (
        <div className="sr-list">
          {recommendations.map((item) => {
            const cls = SEVERITY_CLASS[item.severity] || "low";
            const link = REPORT_TO_TAB[item.reportKey];
            return (
              <div key={item.key} className={`sr-card ${cls}`}>
                <div className="sr-left">
                  <span className={`sr-pill ${cls}`}>{item.severity}</span>
                </div>

                <div className="sr-middle">
                  <div className="sr-title">{item.title}</div>
                  <div className="sr-message">{item.message}</div>

                  {item.details?.length > 0 && (
                    <div className="sr-chips">
                      {item.details.slice(0, 5).map((d, i) => (
                        <span key={i} className="sr-chip">
                          {formatChip(d)}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="sr-rule">
                    Rule: {item.threshold}
                    {item.comparison?.label && (
                      <>
                        {" "}
                        · previously{" "}
                        {formatValue(
                          item.comparison.previous,
                          item.metric?.unit,
                        )}{" "}
                        ({item.comparison.label})
                      </>
                    )}
                  </div>
                </div>

                <div className="sr-right">
                  <div className="sr-metric">
                    {formatValue(item.metric?.value, item.metric?.unit)}
                  </div>
                  <div className="sr-metric-label">{item.metric?.label}</div>
                  {link && (
                    <button
                      type="button"
                      className="sr-link"
                      onClick={() => onOpenReport(link.tab)}
                    >
                      Open {link.label} →
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Footer */}
      <div className="sr-footer">
        {generatedOn && (
          <span>
            Updated{" "}
            {new Date(generatedOn).toLocaleTimeString("en-US", {
              timeZone: "America/Chicago",
              hour: "2-digit",
              minute: "2-digit",
            })}{" "}
            (US Central)
          </span>
        )}
        <button
          type="button"
          className="sr-link"
          onClick={() => setShowSources((v) => !v)}
        >
          {showSources ? "Hide" : "Show"} data sources
        </button>
      </div>

      {showSources && (
        <div className="sr-chips">
          {sources.map((s) => (
            <span
              key={s.name}
              className={`sr-source ${SOURCE_CLASS[s.status] || "ok"}`}
              title={s.note || s.window || ""}
            >
              {s.name}: {s.status}
            </span>
          ))}
        </div>
      )}
    </Spin>
  );
};

export default SmartRecommendationsTab;
