import React, { useContext, useEffect, useState, useMemo } from "react";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { Form, Modal } from "react-bootstrap";
import { Table } from "antd";
import { fetchAdminListReportDetail } from "../../../redux/AdminReportSlice/AdminReportSlice";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import moment from "moment";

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

// Maps a bucket's status key -> the API's status segment
const STATUS_API_MAP = {
  totalPatients: "total",
  scheduled: "scheduled",
  completed: "completed",
  cancelledBroken: "cancelled",
};

const STATUS_LABEL_MAP = {
  totalPatients: "Total",
  scheduled: "Scheduled",
  completed: "Completed",
  cancelledBroken: "Cancelled",
};

const EnterPriseViewReport = () => {
  const dispatch = useDispatch();
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const { setPatientInputFields, startDate, endDate } = useContext(Context);
  const { enterpriseViewData, isLoadingenterpriseView } = useSelector(
    (state) => state.enterpriseViewSlices,
  );
  const { adminListReportDetailsData, isLoadingadminListReportDetails } =
    useSelector((state) => state.AdminReport);

  const [activeTab, setActiveTab] = useState("Tab2");
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [modalTitle, setModalTitle] = useState("");

  const grandTotal = useMemo(() => {
    if (!enterpriseViewData || enterpriseViewData.length === 0) {
      return { ...EMPTY_BUCKET };
    }
    return enterpriseViewData.reduce(
      (acc, clinic) => sumBuckets(acc, clinic.total),
      { ...EMPTY_BUCKET },
    );
  }, [enterpriseViewData]);

  const fmtMoney = (v) =>
    `$${Number(v || 0).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const openDetailModal = (clinicId, clinicName, statusKey, count) => {
    if (!count) return; // nothing to show for zero counts

    const status = STATUS_API_MAP[statusKey];

    setModalTitle(`${clinicName} — ${STATUS_LABEL_MAP[statusKey]}`);
    setShowDetailModal(true);

    dispatch(
      fetchAdminListReportDetail({
        inputFields: clinicId,
        type: "total",
        status,
        startDate,
        endDate,
      }),
    );
  };

  const ClickableCount = ({
    clinicId,
    clinicName,
    statusKey,
    count,
    procFee,
  }) => (
    <div>
      <div
        onClick={() => openDetailModal(clinicId, clinicName, statusKey, count)}
        style={{
          cursor: count ? "pointer" : "default",
          color: count ? "#00cbe6" : "inherit",
          fontWeight: 700,
        }}
      >
        {count}
      </div>
      <div style={{ fontSize: 11, color: "#9ca3af" }}>{fmtMoney(procFee)}</div>
    </div>
  );

  // --- Redesigned expanded-row breakdown: card-per-patient-type with stat chips ---

  const StatChip = ({ label, count, fee, color, clickable, onClick }) => (
    <div
      onClick={clickable ? onClick : undefined}
      style={{
        flex: 1,
        minWidth: 90,
        background: "#fff",
        border: `1px solid ${color}33`,
        borderRadius: 8,
        padding: "8px 10px",
        cursor: clickable ? "pointer" : "default",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: "#6b7280",
          fontWeight: 500,
          marginBottom: 2,
        }}
      >
        {label}
      </div>
      <div style={{ fontSize: 16, fontWeight: 700, color }}>{count}</div>
      <div style={{ fontSize: 10, color: "#9ca3af" }}>{fmtMoney(fee)}</div>
    </div>
  );

  const PatientTypeCard = ({
    title,
    bucket,
    clinicId,
    clinicName,
    accentColor,
  }) => (
    <div
      style={{
        flex: 1,
        background: "#f9fafb",
        border: "1px solid #e5e7eb",
        borderRadius: 10,
        padding: 14,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 10,
        }}
      >
        <span style={{ fontWeight: 600, fontSize: 13, color: "#374151" }}>
          {title}
        </span>
        <span style={{ fontWeight: 700, fontSize: 13, color: accentColor }}>
          {bucket.totalPatients}{" "}
          <span style={{ fontWeight: 400, fontSize: 11, color: "#9ca3af" }}>
            ({fmtMoney(bucket.totalProcFee)})
          </span>
        </span>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <StatChip
          label="Scheduled"
          count={bucket.scheduled}
          fee={bucket.scheduledProcFee}
          color="#00cbe6"
          clickable={!!bucket.scheduled}
          onClick={() =>
            openDetailModal(
              clinicId,
              `${clinicName} — ${title}`,
              "scheduled",
              bucket.scheduled,
            )
          }
        />
        <StatChip
          label="Completed"
          count={bucket.completed}
          fee={bucket.completedProcFee}
          color="#22c55e"
          clickable={!!bucket.completed}
          onClick={() =>
            openDetailModal(
              clinicId,
              `${clinicName} — ${title}`,
              "completed",
              bucket.completed,
            )
          }
        />
        <StatChip
          label="Cancelled"
          count={bucket.cancelledBroken}
          fee={bucket.cancelledBrokenProcFee}
          color="#ef4444"
          clickable={!!bucket.cancelledBroken}
          onClick={() =>
            openDetailModal(
              clinicId,
              `${clinicName} — ${title}`,
              "cancelledBroken",
              bucket.cancelledBroken,
            )
          }
        />
      </div>
    </div>
  );

  // const expandedRowRender = (row) => (
  //   <div style={{ display: "flex", gap: 14, padding: "6px 4px" }}>
  //     <PatientTypeCard
  //       title="New Patients"
  //       bucket={row.newPatients || EMPTY_BUCKET}
  //       clinicId={row.id}
  //       clinicName={row.clinicName}
  //       accentColor="#2563eb"
  //     />
  //     <PatientTypeCard
  //       title="Existing Patients"
  //       bucket={row.existingPatients || EMPTY_BUCKET}
  //       clinicId={row.id}
  //       clinicName={row.clinicName}
  //       accentColor="#7c3aed"
  //     />
  //   </div>
  // );

  const clinicColumns = [
      {
    title: "Clinic",
    dataIndex: "clinicName",
    key: "clinicName",
    align: "center",
    render: (name) => <strong>{name}</strong>,
  },
  {
    title: "New Patients",
    key: "newPatientsGroup",
    align: "center",
    children: [
      {
        title: "Scheduled",
        key: "newScheduled",
        align: "center",
        render: (_, row) => (
          <ClickableCount
            clinicId={row.id}
            clinicName={`${row.clinicName} — New Patients`}
            statusKey="scheduled"
            count={row.newPatients?.scheduled}
            procFee={row.newPatients?.scheduledProcFee}
          />
        ),
      },
      {
        title: "Completed",
        key: "newCompleted",
        align: "center",
        render: (_, row) => (
          <ClickableCount
            clinicId={row.id}
            clinicName={`${row.clinicName} — New Patients`}
            statusKey="completed"
            count={row.newPatients?.completed}
            procFee={row.newPatients?.completedProcFee}
          />
        ),
      },
      {
        title: "Cancelled",
        key: "newCancelled",
        align: "center",
        render: (_, row) => (
          <ClickableCount
            clinicId={row.id}
            clinicName={`${row.clinicName} — New Patients`}
            statusKey="cancelledBroken"
            count={row.newPatients?.cancelledBroken}
            procFee={row.newPatients?.cancelledBrokenProcFee}
          />
        ),
      },
    ],
  },
  {
    title: "Existing Patients",
    key: "existingPatientsGroup",
    align: "center",
    children: [
      {
        title: "Scheduled",
        key: "existingScheduled",
        align: "center",
        render: (_, row) => (
          <ClickableCount
            clinicId={row.id}
            clinicName={`${row.clinicName} — Existing Patients`}
            statusKey="scheduled"
            count={row.existingPatients?.scheduled}
            procFee={row.existingPatients?.scheduledProcFee}
          />
        ),
      },
      {
        title: "Completed",
        key: "existingCompleted",
        align: "center",
        render: (_, row) => (
          <ClickableCount
            clinicId={row.id}
            clinicName={`${row.clinicName} — Existing Patients`}
            statusKey="completed"
            count={row.existingPatients?.completed}
            procFee={row.existingPatients?.completedProcFee}
          />
        ),
      },
      {
        title: "Cancelled",
        key: "existingCancelled",
        align: "center",
        render: (_, row) => (
          <ClickableCount
            clinicId={row.id}
            clinicName={`${row.clinicName} — Existing Patients`}
            statusKey="cancelledBroken"
            count={row.existingPatients?.cancelledBroken}
            procFee={row.existingPatients?.cancelledBrokenProcFee}
          />
        ),
      },
    ],
  },
    {
      title: "Grand Total",
      key: "grandTotalGroup",
      align: "center",
      children: [
        {
          title: "Scheduled",
          dataIndex: "scheduled",
          key: "scheduled",
          align: "center",
          render: (_, row) => (
            <ClickableCount
              clinicId={row.id}
              clinicName={row.clinicName}
              statusKey="scheduled"
              count={row.total?.scheduled}
              procFee={row.total?.scheduledProcFee}
            />
          ),
        },
        {
          title: "Completed",
          dataIndex: "completed",
          key: "completed",
          align: "center",
          render: (_, row) => (
            <ClickableCount
              clinicId={row.id}
              clinicName={row.clinicName}
              statusKey="completed"
              count={row.total?.completed}
              procFee={row.total?.completedProcFee}
            />
          ),
        },
        {
          title: "Cancelled",
          dataIndex: "cancelledBroken",
          key: "cancelledBroken",
          align: "center",
          render: (_, row) => (
            <ClickableCount
              clinicId={row.id}
              clinicName={row.clinicName}
              statusKey="cancelledBroken"
              count={row.total?.cancelledBroken}
              procFee={row.total?.cancelledBrokenProcFee}
            />
          ),
        },
        {
          title: "Total",
          dataIndex: "totalPatients",
          key: "totalPatients",
          align: "center",
          render: (_, row) => (
            <ClickableCount
              clinicId={row.id}
              clinicName={row.clinicName}
              statusKey="totalPatients"
              count={row.total?.totalPatients}
              procFee={row.total?.totalProcFee}
            />
          ),
        },
      ],
    },
  ];
  // opens the patient overview modal for a row clicked in the detail table
  const showModal = (data) => {
    setSearchPatientOverviewModal(true);
    setPatientInputFields(data?.patientId || data?.id);
    setActiveTab("Tab2");
  };

  const detailColumns = [
    {
      title: "Patient Name",
      dataIndex: "patientName",
      key: "patientName",
      render: (name, record) => (
        <span
          className="cursors head_td"
          style={{ color: "#00cbe6", fontWeight: 500, cursor: "pointer" }}
          onClick={() => showModal(record)}
        >
          {name}
        </span>
      ),
    },
    {
      title: "Appointment Date",
      dataIndex: "startTime",
      key: "startTime",
      render: (v) => moment(v).format("MM/DD/YYYY"),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
    },
    {
      title: "Procedure Fee",
      dataIndex: "totalProcFee",
      key: "totalProcFee",
      align: "right",
      render: (v) => fmtMoney(v),
    },
  ];

  return (
    <>
      <div
        className="my-2 d-flex align-items-center"
        style={{ justifyContent: "space-between" }}
      >
        <FilterDashboard />
      </div>

      {/* Clinic breakdown grid */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "16px",
        }}
      >
        <div
          style={{
            fontWeight: 600,
            fontSize: "15px",
            marginBottom: "10px",
            color: "#21252c",
          }}
        >
          Individual Practice Breakdown
        </div>

        <Table
          columns={clinicColumns}
          dataSource={enterpriseViewData}
          rowKey={(row) => row.id}
          pagination={false}
          size="small"
          bordered
          loading={isLoadingenterpriseView}
          // expandable={{ expandedRowRender }}
        />
      </div>

      <div
        className="d-flex align-items-center my-2"
        style={{
          justifyContent: "flex-end",
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "10px 16px",
        }}
      >
        {/* <div className="d-flex align-items-center" style={{ gap: "10px" }}>
          <StatPill
            label="Total Scheduled"
            value={grandTotal.scheduled}
            subValue={fmtMoney(grandTotal.scheduledProcFee)}
          />
          <StatPill
            label="Total Completed"
            value={grandTotal.completed}
            subValue={fmtMoney(grandTotal.completedProcFee)}
          />
          <StatPill
            label="Total Cancelled"
            value={grandTotal.cancelledBroken}
            subValue={fmtMoney(grandTotal.cancelledBrokenProcFee)}
          />
          <StatPill
            label="Total"
            value={grandTotal.totalPatients}
            subValue={fmtMoney(grandTotal.totalProcFee)}
            padding="13px 14px"
          />
        </div> */}
      </div>

      <Modal
        show={showDetailModal}
        onHide={() => setShowDetailModal(false)}
        size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title style={{ fontSize: "16px" }}>{modalTitle}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Table
            columns={detailColumns}
            dataSource={adminListReportDetailsData}
            rowKey={(row, idx) => row.id ?? idx}
            pagination={{ pageSize: 10 }}
            size="small"
            bordered
            loading={isLoadingadminListReportDetails}
          />
        </Modal.Body>
      </Modal>
      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        isOpd={false}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
    </>
  );
};

const StatPill = ({
  label,
  value,
  subValue,
  dotColor,
  padding = "6px 14px",
}) => (
  <div
    style={{
      background: "#f3f4f6",
      borderRadius: "20px",
      padding,
      fontSize: "13px",
      color: "#374151",
      display: "flex",
      alignItems: "center",
      gap: "20px",
      width: subValue ? "auto" : "125px",
    }}
  >
    {dotColor && (
      <span
        style={{
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          background: dotColor,
          display: "inline-block",
        }}
      />
    )}
    <span style={{ fontWeight: 500, fontSize: "14px" }}>{label}:</span>
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
      <span style={{ fontWeight: 500, fontSize: "14px" }}>{value}</span>
      {subValue && (
        <span style={{ fontWeight: 500, fontSize: "11px", color: "#6b7280" }}>
          {subValue}
        </span>
      )}
    </div>
  </div>
);

export default EnterPriseViewReport;
