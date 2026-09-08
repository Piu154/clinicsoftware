import React, { useContext, useEffect, useState, useMemo } from "react";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { Form, Button } from "react-bootstrap";
import { Select, Table } from "antd";
import { fetchAdminListReport } from "../../../redux/AdminReportSlice/AdminReportSlice";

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

const AdminListReport = () => {
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState();
  const [showFilters, setShowFilters] = useState(false);
  const { clinicId, setClinicId, inputFields, startDate, endDate } =
    useContext(Context);
  const { adminListReportData, isLoadingadminListReport } = useSelector(
    (state) => state.AdminReport,
  );
  const { clinics } = useSelector((state) => state.clinics);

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
        inputFields,
        startDate,
        endDate,
        inputFields: clinicId,
      }),
    );
  }, [dispatch, inputFields, startDate, endDate, clinicId]);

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
        <div>
          <div>{row.bucket.scheduled}</div>
          <div style={{ fontSize: 11, color: "#9ca3af" }}>
            {fmtMoney(row.bucket.scheduledProcFee)}
          </div>
        </div>
      ),
    },
    {
      title: "Completed",
      dataIndex: "completed",
      key: "completed",
      align: "center",
      render: (_, row) => (
        <div>
          <div>{row.bucket.completed}</div>
          <div style={{ fontSize: 11, color: "#9ca3af" }}>
            {fmtMoney(row.bucket.completedProcFee)}
          </div>
        </div>
      ),
    },
    {
      title: "Cancelled",
      dataIndex: "cancelledBroken",
      key: "cancelledBroken",
      align: "center",
      render: (_, row) => (
        <div>
          <div>{row.bucket.cancelledBroken}</div>
          <div style={{ fontSize: 11, color: "#9ca3af" }}>
            {fmtMoney(row.bucket.cancelledBrokenProcFee)}
          </div>
        </div>
      ),
    },
    {
      title: "Total",
      dataIndex: "totalPatients",
      key: "totalPatients",
      align: "center",
      render: (_, row) => (
        <div>
          <div>
            <strong>{row.bucket.totalPatients}</strong>
          </div>
          <div style={{ fontSize: 11, color: "#9ca3af" }}>
            {fmtMoney(row.bucket.totalProcFee)}
          </div>
        </div>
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
        <div className="d-flex align-items-center" style={{ gap: "10px" }}>
          <StatPill label="Total" value={stats.total.totalPatients} />
          {/* <StatPill
            label="Scheduled"
            value={stats.total.scheduled}
            dotColor="#3b82f6"
          />
          <StatPill
            label="Completed"
            value={stats.total.completed}
            dotColor="#22c55e"
          />
          <StatPill
            label="Cancelled"
            value={stats.total.cancelledBroken}
            dotColor="#f59e0b"
          />
          <StatPill
            label="Value"
            value={fmtMoney(stats.total.totalProcFee)}
            dotColor="#10b981"
          />
        </div>

        <div className="d-flex align-items-center" style={{ gap: "16px" }}>
          <span style={{ color: "#6b7280", fontSize: "13px" }}>
            👤 New: {stats.newPatients.totalPatients}
          </span>
          <span style={{ color: "#6b7280", fontSize: "13px" }}>
            👥 Existing: {stats.existingPatients.totalPatients}
          </span> */}
        </div>
      </div>
    </>
  );
};

const StatPill = ({ label, value, dotColor }) => (
  <div
    style={{
      background: "#f3f4f6",
      borderRadius: "20px",
      padding: "6px 14px",
      fontSize: "13px",
      color: "#374151",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      width: "125px",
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
    <span style={{ fontWeight: 500, fontSize: "17px" }}>{label}:</span>
    <span style={{ fontWeight: 500, fontSize: "17px" }}>{value}</span>
  </div>
);

export default AdminListReport;
