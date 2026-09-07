import React, { useContext, useEffect, useState, useMemo } from "react";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { Form, Button } from "react-bootstrap";
import { Select } from "antd";
import { fetchAdminListReport } from "../../../redux/AdminReportSlice/AdminReportSlice";

const AdminListReport = () => {
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState();
  const [showFilters, setShowFilters] = useState(false);
  const { clinicId, setClinicId, inputFields, startDate, endDate } =
    useContext(Context);
  // console.log("clinicId", clinicId);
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
        total: 0,
        scheduled: 0,
        completed: 0,
        cancelledBroken: 0,
        totalCost: 0,
        newPatients: 0,
        newPatientsCost: 0,
        existingPatients: 0,
        existingPatientsCost: 0,
      };
    }

    if (clinicId === 0) {
      return adminListReportData.reduce(
        (acc, item) => ({
          total: acc.total + (item.total || 0),
          scheduled: acc.scheduled + (item.scheduled || 0),
          completed: acc.completed + (item.completed || 0),
          cancelledBroken: acc.cancelledBroken + (item.cancelledBroken || 0),
          totalCost: acc.totalCost + (item.totalCost || 0),
          newPatients: acc.newPatients + (item.newPatients || 0),
          newPatientsCost: acc.newPatientsCost + (item.newPatientsCost || 0),
          existingPatients: acc.existingPatients + (item.existingPatients || 0),
          existingPatientsCost:
            acc.existingPatientsCost + (item.existingPatientsCost || 0),
        }),
        {
          total: 0,
          scheduled: 0,
          completed: 0,
          cancelledBroken: 0,
          totalCost: 0,
          newPatients: 0,
          newPatientsCost: 0,
          existingPatients: 0,
          existingPatientsCost: 0,
        },
      );
    }

    return (
      adminListReportData.find((item) => item.id === clinicId) ||
      adminListReportData[0]
    );
  }, [adminListReportData, clinicId]);

  const fmtMoney = (v) =>
    `$${Number(v || 0).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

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
              style={{ width: "217px", marginRight: "10px" }}
              onChange={handleChange}
              options={options}
              dropdownClassName="custom-dropdown-style"
              dropdownStyle={{ width: "290px" }}
              popupMatchSelectWidth={false}
              className="custom_dropdown"
            />
          </Form.Group>

          {/* <Button
            variant="dark"
            size="sm"
            onClick={() => setShowFilters((prev) => !prev)}
            style={{ borderRadius: "6px" }}
          >
            {showFilters ? "▲ Hide Filters" : "▼ Show Filters"}
          </Button> */}
        </div>
      </div>

      {/* Stats pill row */}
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
          <StatPill label="Total" value={stats.total} />
          <StatPill
            label="Scheduled"
            value={stats.scheduled}
            dotColor="#3b82f6"
          />
          <StatPill
            label="Completed"
            value={stats.completed}
            dotColor="#22c55e"
          />
          <StatPill
            label="Cancelled"
            value={stats.cancelledBroken}
            dotColor="#f59e0b"
          />
          <StatPill
            label="Value"
            value={fmtMoney(stats.totalCost)}
            dotColor="#10b981"
          />
        </div>

        <div className="d-flex align-items-center" style={{ gap: "16px" }}>
          <span style={{ color: "#6b7280", fontSize: "13px" }}>
            👤 New: {stats.newPatients}
          </span>
          <span style={{ color: "#6b7280", fontSize: "13px" }}>
            👥 Existing: {stats.existingPatients}
          </span>
        </div>
      </div>

      {/* Patient Breakdown card */}
      <div
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          padding: "16px",
          maxWidth: "320px",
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
          📊 PATIENT BREAKDOWN
        </div>

        <PatientRow
          icon="🟢"
          label="New Patients"
          count={stats.newPatients}
          cost={fmtMoney(stats.newPatientsCost)}
        />
        <PatientRow
          icon="🔵"
          label="Existing Patients"
          count={stats.existingPatients}
          cost={fmtMoney(stats.existingPatientsCost)}
        />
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
    <span style={{ fontWeight: 500 }}>{label}:</span>
    <span>{value}</span>
  </div>
);

const PatientRow = ({ icon, label, count, cost }) => (
  <div
    className="d-flex align-items-center"
    style={{
      justifyContent: "space-between",
      padding: "8px 10px",
      background: "#f9fafb",
      borderRadius: "6px",
      marginBottom: "8px",
    }}
  >
    <span style={{ fontSize: "13px", color: "#374151" }}>
      {icon} {label}:
    </span>
    <span style={{ fontSize: "13px", fontWeight: 500, color: "#111827" }}>
      {count} ({cost})
    </span>
  </div>
);

export default AdminListReport;
