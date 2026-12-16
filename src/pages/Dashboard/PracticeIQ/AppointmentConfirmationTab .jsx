import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useDispatch } from "react-redux";
import { Alert, Button, Modal, Pagination, Skeleton, Tooltip } from "antd";
import {
  InfoCircleOutlined,
  QuestionCircleOutlined,
  ReloadOutlined,
} from "@ant-design/icons";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { AppointmentConfirmationData } from "./PatientFormsSlice";
import { useColumnFilters, FilterRow } from "./ColumnFilters";
import {
  AP_CSS,
  PatientNameLink,
  bookedText,
  confirmDefault,
  downloadCsv,
  errText,
  fmtAppt,
  fmtDayHead,
  fmtLong,
  fmtMD,
  rangeError,
  smsHref,
  telHref,
  toBody,
} from "./AppointmentShared";
import moment from "moment";

const PAGE_SIZES = [10, 25, 50];
const NO_ROWS = [];
const FILTER_COLS = [
  { key: "name", label: "Patient", get: (p) => p.patientName },
  { key: "phone", label: "Phone", get: (p) => p.phone },
  { key: "time", label: "Time", type: "date", get: (p) => p.appointmentDate },
  { key: "provider", label: "Provider", get: (p) => p.providerName },
  { key: "status", label: "Status", get: (p) => p.confirmationStatus },
  {
    key: "new",
    label: "New patient",
    type: "select",
    options: ["Yes", "No"],
    get: (p) => (p.isNewPatient ? "Yes" : "No"),
  },
  { key: "booked", label: "Booked", get: (p) => bookedText(p.daysBookedAhead) },
];
// columns returned by the API that this tab does not show
const HIDDEN_COLUMNS = ["past", "later"];

const ROW_TIPS = {
  notContacted: "Not reached yet. Call or text the patient.",
  contacted: "Message left or sent, but no confirmation yet. Try again.",
  contactFailed: "The message did not go through. Check the phone number.",
  confirmed: "The patient confirmed or has arrived.",
};

const pillCls = (rowKey, colKey) => {
  if (rowKey === "notContacted")
    return colKey === "today" || colKey === "tomorrow" ? "red" : "amber";
  if (rowKey === "contacted") return "blue";
  if (rowKey === "contactFailed") return "red";
  return "green";
};

const HELP_KPIS = [
  [
    "Not Contacted",
    'the status in Open Dental is "Not Called", "Unconfirmed" or empty. The patient has not been reached.',
  ],
  [
    "Contacted, Not Confirmed",
    "a message was left, a text or email was sent, or an eConfirm was sent, but the patient has not confirmed yet.",
  ],
  [
    "Contact Failed",
    "the eConfirm failed or the number is disconnected. Check the phone number.",
  ],
  ["Confirmed", "the patient confirmed, or has already arrived."],
  ["Columns", "Today, Tomorrow, This Week and Next Week."],
];

const HelpModal = ({ open, onClose }) => (
  <Modal
    open={open}
    onCancel={onClose}
    centered
    width={720}
    className="pf-modal"
    zIndex={2200}
    title="Appointment Confirmation: Help Guide"
    footer={
      <Button type="primary" onClick={onClose}>
        Got it
      </Button>
    }
  >
    <div className="pf-help">
      <p>
        This tab shows scheduled appointments from today to the end of next
        week, within the selected dates (up to 31 days), and whether the patient
        has confirmed. Unconfirmed patients break far more often, so use it as
        the daily confirmation call list.
      </p>

      <h6>KPI Calculation Explanation</h6>
      <ul>
        {HELP_KPIS.map(([k, t]) => (
          <li key={k}>
            <strong>{k}</strong>: {t}
          </li>
        ))}
      </ul>

      <h6>Formula</h6>
      <p>
        Confirmed % = Confirmed appointments ÷ All scheduled appointments × 100
      </p>

      <h6>Example</h6>
      <p className="mb-1">Tomorrow's appointments = 106</p>
      <p className="mb-1">Confirmed = 26</p>
      <p className="mb-1">
        Confirmed % = 26 ÷ 106 × 100 = <strong>24.5%</strong>, so 80 patients
        still need a call or text.
      </p>

      <h6>Purpose</h6>
      <p>
        Calling or texting unconfirmed patients the day before fills the
        schedule, cuts no-shows and gives time to offer open slots to other
        patients.
      </p>

      <h6>Good to know</h6>
      <ul>
        <li>
          Status names come from each clinic's Open Dental setup. Unknown names
          count as Not Contacted.
        </li>
        <li>
          An appointment deleted in Open Dental can still show (known sync
          limit).
        </li>
        <li>Times are the clinic's local time; "today" is US Central time.</li>
        <li>
          After calling, update the status in Open Dental (or the scheduler):
          the sync moves the patient to Contacted / Confirmed within minutes.
        </li>
      </ul>
    </div>
  </Modal>
);

const AppointmentConfirmationTab = ({ onBadge }) => {
  const dispatch = useDispatch();
  const { inputFields: clinicId, setPatientInputFields } = useContext(Context);

  const [range, setRange] = useState(confirmDefault);
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [patientModal, setPatientModal] = useState(false);

  // drill-down modal
  const [drill, setDrill] = useState(null); // { rowKey, colKey }

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const reqId = useRef(0);
  const rangeErr = rangeError(range.start, range.end);

  const load = useCallback(async () => {
    if (!clinicId || rangeErr) return;

    reqId.current += 1;
    const id = reqId.current;

    setIsLoading(true);
    setLoadError(null);

    try {
      const res = await dispatch(
        AppointmentConfirmationData({
          clinicId,
          startDate: range.start,
          endDate: range.end,
        }),
      ).unwrap();

      if (id !== reqId.current) return;

      const body = toBody(res);

      if (body.status && body.status.isSuccess === false) {
        setData(null);
        setLoadError(body.status.errorMessage || "Something went wrong");
        return;
      }

      setData(body.data || null);
    } catch (e) {
      if (id === reqId.current) setLoadError(errText(e));
    } finally {
      if (id === reqId.current) setIsLoading(false);
    }
  }, [dispatch, clinicId, range.start, range.end, rangeErr]);

  useEffect(() => {
    load();
  }, [load]);

  // tab badge = tomorrow's appointments not confirmed
  useEffect(() => {
    if (data && onBadge) {
      onBadge(data.summary?.tomorrowNotConfirmed ?? 0);
    }
  }, [data, onBadge]);

  // the drill-down modal stays open underneath the patient view
  const showPatient = (p) => {
    setPatientInputFields(p?.patientId || p?.id);
    setPatientModal(true);
  };

  const columns = useMemo(
    () => (data?.columns || []).filter((c) => !HIDDEN_COLUMNS.includes(c.key)),
    [data],
  );
  const rows = useMemo(() => data?.rows || [], [data]);
  const colMeta = useMemo(() => {
    const m = {};
    columns.forEach((c) => {
      m[c.key] = c;
    });
    return m;
  }, [columns]);

  const totalCells = useMemo(() => {
    const m = {};
    (data?.total?.cells || []).forEach((c) => {
      m[c.columnKey] = c;
    });
    return m;
  }, [data]);

  // totals cover only the visible columns, so they match the table
  const rowTotal = useCallback(
    (row) =>
      (row?.cells || []).reduce(
        (sum, c) => (colMeta[c.columnKey] ? sum + (c.count || 0) : sum),
        0,
      ),
    [colMeta],
  );
  const grandTotal = columns.reduce(
    (sum, c) => sum + (totalCells[c.key]?.count || 0),
    0,
  );
  const confirmedTotal = rowTotal(rows.find((r) => r.key === "confirmed"));
  const confirmedPct = grandTotal
    ? Math.round((confirmedTotal / grandTotal) * 1000) / 10
    : 0;

  // a column with no day in the range shows "–"
  const noDay = (key) => !colMeta[key]?.startDate;

  const colTip = (c) => {
    if (!c.startDate) return "No day of the selected range falls here.";
    const a = fmtMD(c.startDate);
    const b = fmtMD(c.endDate);
    return a === b ? a : `${a} – ${b}`;
  };

  /* ----- drill-down ----- */
  const drillRow = drill ? rows.find((r) => r.key === drill.rowKey) : null;
  const drillCell = drillRow
    ? drillRow.cells.find((c) => c.columnKey === drill.colKey)
    : null;
  const drillCol = drill ? colMeta[drill.colKey] : null;
  const {
    filters,
    setFilter,
    reset,
    filtered: drillPatients,
  } = useColumnFilters(drillCell?.patients || NO_ROWS, FILTER_COLS);
  useEffect(() => {
    const max = Math.max(1, Math.ceil(drillPatients.length / pageSize));
    if (page > max) setPage(max);
  }, [drillPatients.length, page, pageSize]);

  const pageRows = drillPatients.slice((page - 1) * pageSize, page * pageSize);

  const openDrill = (rowKey, colKey) => {
    setDrill({ rowKey, colKey });
    // setSearch("");
    setPage(1);
  };

  const drillSub = () => {
    if (!drillCol?.startDate) return "";

    const start = moment(drillCol.startDate).format("MM/DD/YYYY");

    return drillCol.startDate === drillCol.endDate
      ? start
      : `${start} – ${moment(drillCol.endDate).format("MM/DD/YYYY")}`;
  };

  const exportCsv = () =>
    downloadCsv(
      `appointment-confirmation-${drill.rowKey}-${drill.colKey}.csv`,
      [
        "Patient",
        "Phone",
        "Time",
        "Provider",
        "Status in Open Dental",
        "New patient",
        "Booked",
      ],
      drillPatients.map((p) => [
        p.patientName,
        p.phone,
        fmtAppt(p.appointmentDate),
        p.providerName,
        p.confirmationStatus,
        p.isNewPatient ? "Yes" : "No",
        bookedText(p.daysBookedAhead),
      ]),
    );

  const s = data?.summary;

  return (
    <div className="pf-card">
      <style>{AP_CSS}</style>

      <div className="pf-card-head">
        <div>
          <div className="pf-card-title">Appointment Confirmation</div>
          <div className="pf-card-sub">
            {data && s
              ? `${moment(data.startDate).format("MM/DD/YYYY")} – ${moment(data.endDate).format("MM/DD/YYYY")} · ${confirmedTotal.toLocaleString()} of ${grandTotal.toLocaleString()} confirmed (${confirmedPct}%) · tomorrow: ${(s.tomorrowNotConfirmed ?? 0).toLocaleString()} not confirmed`
              : "Which patients still need a confirmation call or text?"}
          </div>
        </div>

        <div className="pf-card-actions">
          <Tooltip title="Help">
            <Button
              icon={<QuestionCircleOutlined />}
              aria-label="Help"
              onClick={() => setHelpOpen(true)}
            />
          </Tooltip>
          <Tooltip title="Refresh">
            <Button
              icon={<ReloadOutlined />}
              aria-label="Refresh"
              onClick={load}
              disabled={isLoading || !!rangeErr}
            />
          </Tooltip>
        </div>
      </div>

      {loadError && (
        <Alert
          className="m-3"
          type="error"
          showIcon
          message={loadError}
          action={
            <Button size="small" onClick={load}>
              Retry
            </Button>
          }
        />
      )}

      <div className="ap-body">
        {isLoading && !data ? (
          <Skeleton active paragraph={{ rows: 6 }} />
        ) : !data ? (
          !loadError &&
          !rangeErr && <div className="ap-note">No data for this range.</div>
        ) : (
          <>
            <div className="ap-tw" style={{ opacity: isLoading ? 0.6 : 1 }}>
              <table className="ap-matrix">
                <thead>
                  <tr>
                    <th>Description</th>
                    {columns.map((c) => (
                      <th key={c.key}>
                        <Tooltip title={colTip(c)}>
                          <span
                            style={{
                              fontSize: "9px",
                            }}
                          >
                            {c.label}
                          </span>
                        </Tooltip>
                      </th>
                    ))}
                    <th>Total</th>
                  </tr>
                </thead>

                <tbody>
                  {rows.map((r) => (
                    <tr key={r.key}>
                      <td>
                        {r.description}
                        <Tooltip title={ROW_TIPS[r.key]}>
                          <InfoCircleOutlined className="ap-info" />
                        </Tooltip>
                      </td>

                      {columns.map((c) => {
                        const cell = r.cells.find((x) => x.columnKey === c.key);
                        const n = cell?.count || 0;

                        return (
                          <td key={c.key}>
                            {n > 0 ? (
                              <button
                                type="button"
                                className={`ap-pill ${pillCls(r.key, c.key)}`}
                                onClick={() => openDrill(r.key, c.key)}
                              >
                                {n.toLocaleString()}
                              </button>
                            ) : noDay(c.key) ? (
                              <span className="ap-zero">–</span>
                            ) : (
                              <span className="ap-zero">0</span>
                            )}
                          </td>
                        );
                      })}

                      <td className="ap-tot">{rowTotal(r).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>

                <tfoot>
                  <tr>
                    <td>Total (confirmed %)</td>
                    {columns.map((c) => {
                      const t = totalCells[c.key];

                      return (
                        <td key={c.key}>
                          {noDay(c.key) ? (
                            <span className="ap-zero">–</span>
                          ) : t?.count > 0 ? (
                            `${t.count.toLocaleString()} (${Math.round(t.confirmedPercentage || 0)}%)`
                          ) : (
                            <span className="ap-zero">0</span>
                          )}
                        </td>
                      );
                    })}
                    <td>{grandTotal.toLocaleString()}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </>
        )}
      </div>

      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />

      {/* drill-down: lowered while the patient view is open so that opens on top */}
      <Modal
        open={!!drill}
        onCancel={() => setDrill(null)}
        width={980}
        centered
        destroyOnClose
        zIndex={patientModal ? 1000 : 2000}
        footer={null}
        className="pf-modal"
        title={
          drill && drillRow && drillCol
            ? `${drillRow.description} · ${drillCol.label} (${(drillCell?.count || 0).toLocaleString()})`
            : ""
        }
      >
        {/* <div className="ap-sum">{drillSub()}</div> */}

        <div className="ap-bar">
          {/* <span className="ap-note" style={{ margin: 0 }}>
            {drillPatients.length.toLocaleString()} rows
          </span> */}
          <button
            type="button"
            className="pf-btn-outline"
            onClick={exportCsv}
            disabled={drillPatients.length === 0}
            style={{
              justifyContent: "flex-end !important",
            }}
          >
            Export
          </button>
        </div>

        <div className="ap-tw">
          <table className="ap-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Phone</th>
                <th>Time</th>
                <th>Provider</th>
                <th>Status in Open Dental</th>
                <th>New patient</th>
                <th>Booked</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.length === 0 ? (
                <tr>
                  <td colSpan={7} className="ap-empty">
                    No patients in this cell.
                  </td>
                </tr>
              ) : (
                pageRows.map((p) => (
                  <tr key={p.appointmentId}>
                    <td>
                      <PatientNameLink
                        name={p.patientName}
                        onOpen={() => showPatient(p)}
                      />
                    </td>
                    <td>{p.phone ? p.phone : "—"}</td>
                    <td>
                      {moment(p.appointmentDate).format("MM/DD/YYYY HH:mm")}
                    </td>
                    <td>{p.providerName || "—"}</td>
                    <td>{p.confirmationStatus || "—"}</td>
                    <td>{p.isNewPatient ? "Yes" : "No"}</td>
                    <td title={p.bookedOn || ""}>
                      {bookedText(p.daysBookedAhead)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {drillPatients.length > PAGE_SIZES[0] && (
          <div className="ap-pager">
            <Pagination
              current={page}
              pageSize={pageSize}
              total={drillPatients.length}
              pageSizeOptions={PAGE_SIZES}
              showSizeChanger
              onChange={(pg, ps) => {
                setPage(pg);
                setPageSize(ps);
              }}
              showTotal={(t, [a, b]) => `Showing ${a}–${b} of ${t}`}
            />
          </div>
        )}
      </Modal>

      <SearchPatientOverview
        searchPatientOverviewModal={patientModal}
        setSearchPatientOverviewModal={setPatientModal}
        isOpd={false}
      />
    </div>
  );
};

export default AppointmentConfirmationTab;
