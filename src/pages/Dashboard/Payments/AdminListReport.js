import React, { useContext, useEffect, useState, useMemo } from "react";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { Form, Button, Modal } from "react-bootstrap";
import { Select, Table } from "antd";
import {
  fetchAdminListReport,
  fetchAdminListReportDetail,
} from "../../../redux/AdminReportSlice/AdminReportSlice";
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

// Maps a row key -> the API's type segment
const TYPE_API_MAP = {
  new: "new",
  existing: "existing",
};

const STATUS_LABEL_MAP = {
  totalPatients: "Total",
  scheduled: "Scheduled",
  completed: "Completed",
  cancelledBroken: "Cancelled",
};

const AdminListReport = () => {
  const dispatch = useDispatch();
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const {
    setPatientInputFields,
    clinicId,
    setClinicId,
    inputFields,
    startDate,
    endDate,
  } = useContext(Context);
  const {
    adminListReportData,
    isLoadingadminListReport,
    adminListReportDetailsData,
    isLoadingadminListReportDetails,
  } = useSelector((state) => state.AdminReport);
  const { clinics } = useSelector((state) => state.clinics);
  const [activeTab, setActiveTab] = useState("Tab2");
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [modalTitle, setModalTitle] = useState("");

  const options = [
    { value: 0, label: "All Clinics" },
    ...clinics?.map((el) => ({
      value: el?.id,
      label: el?.clinicName,
    })),
  ];

  const handleChange = (value) => {
    setClinicId(value);
  };

  useEffect(() => {
    setClinicId(0);
  }, []);
  useEffect(() => {
    dispatch(
      fetchAdminListReport({
        // inputFields,
        startDate,
        endDate,
        inputFields: clinicId,
      }),
    );
  }, [dispatch, clinicId]);
  // console.log("clinicId", clinicId);
  // console.log("inputFields", inputFields);
  const stats = useMemo(() => {
    if (!adminListReportData || adminListReportData.length === 0) {
      return {
        total: { ...EMPTY_BUCKET },
        newPatients: { ...EMPTY_BUCKET },
        existingPatients: { ...EMPTY_BUCKET },
      };
    }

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
        {
          total: { ...EMPTY_BUCKET },
          newPatients: { ...EMPTY_BUCKET },
          existingPatients: { ...EMPTY_BUCKET },
        },
      );
    }

    const clinic = adminListReportData.find((item) => item.id === clinicId);
    return {
      total: clinic?.total || { ...EMPTY_BUCKET },
      newPatients: clinic?.newPatients || { ...EMPTY_BUCKET },
      existingPatients: clinic?.existingPatients || { ...EMPTY_BUCKET },
    };
  }, [adminListReportData, clinicId]);

  const fmtMoney = (v) =>
    `$${Number(v || 0).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const fmtDate = (v) =>
    v
      ? new Date(v).toLocaleString(undefined, {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        })
      : "";

  const openDetailModal = (rowKey, statusKey, label, count) => {
    if (!count) return; // nothing to show for zero counts

    const type = TYPE_API_MAP[rowKey];
    const status = STATUS_API_MAP[statusKey];

    setModalTitle(`${label} — ${STATUS_LABEL_MAP[statusKey]}`);
    setShowDetailModal(true);
    // console.log("clinicId", clinicId);
    dispatch(
      fetchAdminListReportDetail({
        inputFields: clinicId,
        type,
        status,
        startDate,
        endDate,
      }),
    );
  };

  const ClickableCount = ({ rowKey, statusKey, label, count, procFee }) => (
    <div>
      <div
        onClick={() => openDetailModal(rowKey, statusKey, label, count)}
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
  const SummaryCount = ({ count, procFee }) => (
    <div>
      <div
        style={{
          fontWeight: 700,
          color: "#21252c",
          cursor: "default",
        }}
      >
        {count || 0}
      </div>

      <div
        style={{
          fontSize: 11,
          color: "#9ca3af",
        }}
      >
        {fmtMoney(procFee)}
      </div>
    </div>
  );
  const breakdownColumns = [
    {
      title: "Patient Type",
      dataIndex: "label",
      key: "label",
      render: (label, row) => (
        <span>
          {row.icon} <strong>{label}</strong>
        </span>
      ),
    },
    {
      title: "Scheduled",
      dataIndex: "scheduled",
      key: "scheduled",
      align: "center",
      render: (_, row) => (
        <ClickableCount
          rowKey={row.key}
          statusKey="scheduled"
          label={row.label}
          count={row.bucket.scheduled}
          procFee={row.bucket.scheduledProcFee}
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
          rowKey={row.key}
          statusKey="completed"
          label={row.label}
          count={row.bucket.completed}
          procFee={row.bucket.completedProcFee}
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
          rowKey={row.key}
          statusKey="cancelledBroken"
          label={row.label}
          count={row.bucket.cancelledBroken}
          procFee={row.bucket.cancelledBrokenProcFee}
        />
      ),
    },
    {
      title: "Total",
      dataIndex: "totalPatients",
      key: "totalPatients",
      align: "center",
      render: (_, row) => (
        <SummaryCount
          count={row.bucket.totalPatients}
          procFee={row.bucket.totalProcFee}
        />
      ),
    },
  ];

  const breakdownRows = [
    {
      key: "new",
      // icon: "🟢",
      label: "New Patients",
      bucket: stats.newPatients,
    },
    {
      key: "existing",
      // icon: "🔵",
      label: "Existing Patients",
      bucket: stats.existingPatients,
    },
  ];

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

        <div className="d-flex align-items-center">
          <Form.Group
            className="d-flex align-items-center filter-item"
            style={{ marginRight: "px" }}
          >
            <Form.Label
              style={{ marginRight: "10px", marginBottom: "2px" }}
              className="form_select"
            >
              Select Clinic
            </Form.Label>

            <Select
              value={clinicId}
              style={{ width: "217px", marginRight: "30px" }}
              onChange={handleChange}
              options={options}
              dropdownClassName="custom-dropdown-style"
              dropdownStyle={{ width: "290px" }}
              popupMatchSelectWidth={false}
              className="custom_dropdown"
            />
          </Form.Group>
        </div>
      </div>

      {/* Stats pill row */}

      {/* Patient Breakdown grid */}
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
            fontSize: "13px",
            marginBottom: "10px",
            color: "#374151",
          }}
        >
          PATIENT BREAKDOWN
        </div>

        <Table
          columns={breakdownColumns}
          dataSource={breakdownRows}
          pagination={false}
          size="small"
          bordered
          loading={isLoadingadminListReport}
        />
      </div>
      <div
        className="d-flex align-items-center my-2"
        style={{
          justifyContent: "space-between",
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "10px 16px",
        }}
      >
        <div
          className="d-flex align-items-center"
          style={{ gap: "10px", marginLeft: "300px" }}
        >
          <StatPill
            label="Total Scheduled"
            value={stats.total.scheduled}
            subValue={fmtMoney(stats.total.scheduledProcFee)}
          />
          <StatPill
            label="Total Completed"
            value={stats.total.completed}
            subValue={fmtMoney(stats.total.completedProcFee)}
          />
          <StatPill
            label="Total Cancelled"
            value={stats.total.cancelledBroken}
            subValue={fmtMoney(stats.total.cancelledBrokenProcFee)}
          />
          <StatPill
            label="Total"
            value={stats.total.totalPatients}
            subValue={fmtMoney(stats.total.totalProcFee)}
            padding="13px 14px"
          />
        </div>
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
            pagination={{
              pageSize: 10,
              showSizeChanger: false, // hides 10/20/50 page-size dropdown
            }}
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
export default AdminListReport;
