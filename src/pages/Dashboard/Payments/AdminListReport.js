import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Select } from "antd";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import StandardDataModal from "../../../components/common/StandardDataModal";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import {
  fetchAdminListReport,
  fetchAdminListReportDetail,
} from "../../../redux/AdminReportSlice/AdminReportSlice";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";


const HOVER_DELAY = 250; // ms before the modal opens on hover

const EMPTY_BUCKET = {
  totalPatients: 0,
  totalProcFee: 0,
  scheduled: 0,
  scheduledProcFee: 0,
  completed: 0,
  completedProcFee: 0,
  cancelledBroken: 0,
  cancelledBrokenProcFee: 0,
};

const sumBuckets = (a = {}, b = {}) => ({
  totalPatients: (a.totalPatients || 0) + (b.totalPatients || 0),
  totalProcFee: (a.totalProcFee || 0) + (b.totalProcFee || 0),
  scheduled: (a.scheduled || 0) + (b.scheduled || 0),
  scheduledProcFee: (a.scheduledProcFee || 0) + (b.scheduledProcFee || 0),
  completed: (a.completed || 0) + (b.completed || 0),
  completedProcFee: (a.completedProcFee || 0) + (b.completedProcFee || 0),
  cancelledBroken: (a.cancelledBroken || 0) + (b.cancelledBroken || 0),
  cancelledBrokenProcFee:
    (a.cancelledBrokenProcFee || 0) + (b.cancelledBrokenProcFee || 0),
});

// status key -> API status segment
const STATUS_API_MAP = {
  totalPatients: "total",
  scheduled: "scheduled",
  completed: "completed",
  cancelledBroken: "cancelled",
};
// row key -> API type segment
const TYPE_API_MAP = { new: "new", existing: "existing" };
const STATUS_LABEL_MAP = {
  totalPatients: "Total",
  scheduled: "Scheduled",
  completed: "Completed",
  cancelledBroken: "Cancelled",
};

const fmtMoney = (v) =>
  `$${Number(v || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

/* count + fee cell. Opens on hover (with a short delay) or on click */
const CountCell = ({ count, fee, onOpen }) => {
  const timer = useRef(null);

  const startHover = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(onOpen, HOVER_DELAY);
  };
  const cancelHover = () => clearTimeout(timer.current);

  const openNow = () => {
    cancelHover();
    onOpen();
  };

  return (
    <div className="alr-cell">
      {onOpen && count ? (
        <button
          type="button"
          className="alr-count"
          onMouseEnter={startHover}
          onMouseLeave={cancelHover}
          onClick={openNow}
        >
          {count}
        </button>
      ) : (
        <span
          className={`alr-count ${onOpen ? "alr-count--zero" : "alr-count--static"}`}
        >
          {count || 0}
        </span>
      )}
      <span className="alr-fee">{fmtMoney(fee)}</span>
    </div>
  );
};

const StatusBadge = ({ value }) => (
  <span className={`alr-badge alr-badge--${String(value || "").toLowerCase()}`}>
    {value}
  </span>
);

const AdminListReport = () => {
  const dispatch = useDispatch();

  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const [activeTab, setActiveTab] = useState("Tab2");
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [modalTitle, setModalTitle] = useState("");

  const { setPatientInputFields, clinicId, setClinicId, startDate, endDate } =
    useContext(Context);
  const {
    adminListReportData,
    isLoadingadminListReport,
    adminListReportDetailsData,
    isLoadingadminListReportDetails,
  } = useSelector((state) => state.AdminReport);
  const { clinics } = useSelector((state) => state.clinics);

  const options = useMemo(
    () => [
      { value: 0, label: "All Clinics" },
      ...(clinics || []).map((el) => ({
        value: el?.id,
        label: el?.clinicName,
      })),
    ],
    [clinics],
  );

  useEffect(() => {
    setClinicId(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    dispatch(
      fetchAdminListReport({ startDate, endDate, inputFields: clinicId }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, clinicId]);

  const stats = useMemo(() => {
    const empty = () => ({
      total: { ...EMPTY_BUCKET },
      newPatients: { ...EMPTY_BUCKET },
      existingPatients: { ...EMPTY_BUCKET },
    });
    if (!adminListReportData || adminListReportData.length === 0)
      return empty();

    if (clinicId === 0) {
      return adminListReportData.reduce(
        (acc, item) => ({
          total: sumBuckets(acc.total, item.total),
          newPatients: sumBuckets(acc.newPatients, item.newPatients),
          existingPatients: sumBuckets(
            acc.existingPatients,
            item.existingPatients,
          ),
        }),
        empty(),
      );
    }

    const clinic = adminListReportData.find((item) => item.id === clinicId);
    return {
      total: clinic?.total || { ...EMPTY_BUCKET },
      newPatients: clinic?.newPatients || { ...EMPTY_BUCKET },
      existingPatients: clinic?.existingPatients || { ...EMPTY_BUCKET },
    };
  }, [adminListReportData, clinicId]);

  const openDetailModal = (rowKey, statusKey, label, count) => {
    if (!count || showDetailModal) return;
    setModalTitle(`${label} — ${STATUS_LABEL_MAP[statusKey]}`);
    setShowDetailModal(true);
    dispatch(
      fetchAdminListReportDetail({
        inputFields: clinicId,
        type: TYPE_API_MAP[rowKey],
        status: STATUS_API_MAP[statusKey],
        startDate,
        endDate,
      }),
    );
  };

  const showPatient = (data) => {
    setSearchPatientOverviewModal(true);
    setPatientInputFields(data?.patientId || data?.id);
    setActiveTab("Tab2");
  };

  /* ---------- breakdown ---------- */
  const statusCols = [
    {
      key: "scheduled",
      fee: "scheduledProcFee",
      label: "Scheduled",
      statusKey: "scheduled",
    },
    {
      key: "completed",
      fee: "completedProcFee",
      label: "Completed",
      statusKey: "completed",
    },
    {
      key: "cancelledBroken",
      fee: "cancelledBrokenProcFee",
      label: "Cancelled",
      statusKey: "cancelledBroken",
    },
  ];

  const breakdownRows = [
    {
      key: "new",
      label: "New Patients",
      color: "#12b76a",
      bucket: stats.newPatients,
    },
    {
      key: "existing",
      label: "Existing Patients",
      color: "#0d6efd",
      bucket: stats.existingPatients,
    },
  ];

  const cards = [
    {
      label: "Total scheduled",
      value: stats.total.scheduled,
      fee: stats.total.scheduledProcFee,
      accent: "#0d6efd",
    },
    {
      label: "Total completed",
      value: stats.total.completed,
      fee: stats.total.completedProcFee,
      accent: "#12b76a",
    },
    {
      label: "Total cancelled",
      value: stats.total.cancelledBroken,
      fee: stats.total.cancelledBrokenProcFee,
      accent: "#f04438",
    },
    {
      label: "Total patients",
      value: stats.total.totalPatients,
      fee: stats.total.totalProcFee,
      accent: "#0f2a3d",
    },
  ];

  /* ---------- detail modal columns (StandardDataModal) ---------- */
  const detailColumns = useMemo(
    () => [
      {
        key: "patientName",
        label: "Patient Name",
        type: "text",
        width: "35%",
        onClick: showPatient,
      },
      {
        key: "startTime",
        label: "Appointment Date",
        type: "date",
        width: "22%",
      },
      {
        key: "status",
        label: "Status",
        type: "text",
        width: "23%",
        render: (v) => <StatusBadge value={v} />,
      },
      {
        key: "totalProcFee",
        label: "Procedure Fee",
        type: "currency",
        width: "20%",
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const clinicLabel = options.find((o) => o.value === clinicId)?.label;

  return (
    <div className="alr-page">
      {/* toolbar */}
      <div className="alr-toolbar">
        <FilterDashboard />
        <div className="alr-clinic">
          <label className="alr-clinic__label">Clinic</label>
          <Select
            value={clinicId}
            style={{ width: 240 }}
            onChange={setClinicId}
            options={options}
            popupMatchSelectWidth={false}
            dropdownStyle={{ width: 290 }}
            showSearch
            optionFilterProp="label"
          />
        </div>
      </div>

      {/* summary cards */}
      <div className="alr-cards">
        {cards.map((c) => (
          <div
            key={c.label}
            className="alr-card-stat"
            style={{ "--accent": c.accent }}
          >
            <div className="alr-card-stat__label">{c.label}</div>
            <div className="alr-card-stat__value">
              {isLoadingadminListReport ? "…" : c.value}
            </div>
            <div className="alr-card-stat__fee">{fmtMoney(c.fee)}</div>
          </div>
        ))}
      </div>

      {/* breakdown */}
      <div className="alr-panel">
        <div className="alr-panel__head">Patient breakdown</div>
        <div className="alr-scroll">
          <table className="alr-table">
            <colgroup>
              <col style={{ width: "26%" }} />
              <col style={{ width: "18.5%" }} />
              <col style={{ width: "18.5%" }} />
              <col style={{ width: "18.5%" }} />
              <col style={{ width: "18.5%" }} />
            </colgroup>
            <thead>
              <tr>
                <th>Patient type</th>
                {statusCols.map((c) => (
                  <th key={c.key}>{c.label}</th>
                ))}
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {isLoadingadminListReport ? (
                <tr>
                  <td colSpan={5} className="alr-empty">
                    Loading...
                  </td>
                </tr>
              ) : (
                breakdownRows.map((row) => (
                  <tr key={row.key}>
                    <td>
                      <span className="alr-type">
                        <i className="alr-dot" style={{ "--dot": row.color }} />
                        {row.label}
                      </span>
                    </td>
                    {statusCols.map((c) => (
                      <td key={c.key}>
                        <CountCell
                          count={row.bucket[c.key]}
                          fee={row.bucket[c.fee]}
                          onOpen={() =>
                            openDetailModal(
                              row.key,
                              c.statusKey,
                              row.label,
                              row.bucket[c.key],
                            )
                          }
                        />
                      </td>
                    ))}
                    <td>
                      <CountCell
                        count={row.bucket.totalPatients}
                        fee={row.bucket.totalProcFee}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
            {!isLoadingadminListReport && (
              <tfoot>
                <tr>
                  <td>Total</td>
                  {statusCols.map((c) => (
                    <td key={c.key}>
                      <CountCell
                        count={stats.total[c.key]}
                        fee={stats.total[c.fee]}
                      />
                    </td>
                  ))}
                  <td>
                    <CountCell
                      count={stats.total.totalPatients}
                      fee={stats.total.totalProcFee}
                    />
                  </td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>

      {/* detail modal: reusable component */}
      <StandardDataModal
        show={showDetailModal}
        onHide={() => setShowDetailModal(false)}
        title={modalTitle}
        subtitle={clinicLabel}
        columns={detailColumns}
        rows={adminListReportDetailsData || []}
        loading={isLoadingadminListReportDetails}
        dateFormat="MM/DD/YYYY"
        countLabel={["patient", "patients"]}
        emptyText="No patients found"
        exportFileName={`${modalTitle}.csv`}
        rowKey={(row, i) => row.id ?? i}
      >
        <SearchPatientOverview
          searchPatientOverviewModal={searchPatientOverviewModal}
          setSearchPatientOverviewModal={setSearchPatientOverviewModal}
          isOpd={false}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </StandardDataModal>
    </div>
  );
};

export default AdminListReport;
