import React, { useContext, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import StandardReportTable from "../../../components/common/StandardReportTable";
import NewPatientAddedModal from "../../../components/Popup_Modals/NewPatientAdded";
import ApptAddedModal from "../../../components/Popup_Modals/ApptAddedModal";
import BrokenAppmtModal from "../../../components/Popup_Modals/BrokenAppointments";
import CollectionModal from "../../../components/Popup_Modals/Collections";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const pct = (b, a) => (a > 0 ? (b / a) * 100 : 0);

const BrokenPill = ({ value }) => {
  let cls = "ar-pill ar-pill--plain";
  if (value >= 40) cls = "ar-pill ar-pill--red";
  else if (value >= 30) cls = "ar-pill ar-pill--amber";
  return <span className={cls}>{Math.round(value)}%</span>;
};

const AdminReport = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [modal, setModal] = useState(null); // "appt" | "newPatient" | "broken" | "collection"
  const [clinicRow, setClinicRow] = useState("");

  const {
    setClinicReport,
    setInputFieldsValue,
    setInputFields,
    inputFields,
    startDate,
    endDate,
  } = useContext(Context);
  const { adminReportData, isLoadingAdminReport } = useSelector(
    (s) => s.AdminReport,
  );

  const openModal = (type, row) => {
    setClinicReport((prev) => ({ ...prev, id: row.id, name: row.clinicName }));
    setClinicRow(row);
    setModal(type);
  };

  const columns = useMemo(
    () => [
      {
        key: "clinicName",
        label: "Clinic",
        type: "text",
        width: "27%",
        footer: "Total",
        onClick: (row) => {
          setInputFieldsValue(row.clinicName);
          setInputFields(row.id);
          navigate("/dashboard/PracticeIQ");
        },
      },
      {
        key: "appmtsAdded",
        label: "Appt Added",
        type: "number",
        width: "12%",
        footer: "sum",
        onClick: (r) => openModal("appt", r),
        tip: "Appointments booked during selected date range by the clinic",
      },
      {
        key: "newPatientsAdded",
        label: "New Patients",
        type: "number",
        width: "12%",
        footer: "sum",
        onClick: (r) => openModal("newPatient", r),
        tip: "New patients booked during selected date range by the clinic",
      },
      {
        key: "brokenAppmtsAdded",
        label: "Broken Appts",
        type: "number",
        width: "12%",
        footer: "sum",
        onClick: (r) => openModal("broken", r),
        tip: "Broken appointments during selected date range by the clinic",
      },
      {
        key: "brokenPct",
        label: "Broken %",
        type: "percent",
        width: "12%",
        accessor: (r) => pct(r.brokenAppmtsAdded || 0, r.appmtsAdded || 0),
        render: (v) => <BrokenPill value={v} />,
        footer: (list, sum) =>
          pct(sum(list, "brokenAppmtsAdded"), sum(list, "appmtsAdded")),
        footerFormat: (v) => `${Math.round(v)}%`,
        tip: "Broken appointments as a percentage of appointments added",
      },
      {
        key: "totalProcFee",
        label: "Production",
        type: "currency",
        width: "13%",
        footer: "sum",
        tip: "Production value during selected date range by the clinic",
      },
      {
        key: "collections",
        label: "Collections",
        type: "currency",
        width: "12%",
        footer: "sum",
        onClick: (r) => openModal("collection", r),
        tip: "Collection value during selected date range by the clinic",
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const kpis = [
    {
      label: "Total production",
      type: "currency",
      value: (r, s) => s(r, "totalProcFee"),
    },
    {
      label: "Total collections",
      type: "currency",
      value: (r, s) => s(r, "collections"),
    },
    {
      label: "New patients",
      type: "number",
      value: (r, s) => s(r, "newPatientsAdded"),
    },
    {
      label: "Broken appt rate",
      type: "percent",
      value: (r, s) => pct(s(r, "brokenAppmtsAdded"), s(r, "appmtsAdded")),
    },
  ];

  const lastSync = adminReportData?.[0]?.lastSyncOn;

  return (
    <>
      <StandardReportTable
        columns={columns}
        rows={adminReportData || []}
        loading={isLoadingAdminReport}
        kpis={kpis}
        leftAlign
        defaultSort={{ key: "totalProcFee", dir: "desc" }}
        countLabel={["clinic", "clinics"]}
        emptyText="No clinics found"
        exportFileName="AdminReport.csv"
        onExport={() =>
          dispatch(
            audittrial({
              clinicId: inputFields,
              comment: `Admin Report Excel exported: ${startDate} to ${endDate}`,
            }),
          )
        }
        toolbar={<FilterDashboard />}
        chips={
          <>
            {lastSync && (
              <span className="ar-chip">
                <i className="ar-chip__dot" />
                Last data update {moment(lastSync).format("MM-DD-YYYY h:mm A")}
              </span>
            )}
            <span className="ar-chip">
              Data from Dental Booking System and OPD
            </span>
          </>
        }
      />

      <NewPatientAddedModal
        newPatientsAddedShow={modal === "newPatient"}
        setNewPatientsAddedShow={() => setModal(null)}
        clinicName={clinicRow}
      />
      <ApptAddedModal
        apptAddedShow={modal === "appt"}
        setApptAddedShow={() => setModal(null)}
        clinicName={clinicRow}
      />
      <BrokenAppmtModal
        brokenAppmtShow={modal === "broken"}
        setBrokenAppmtShow={() => setModal(null)}
        clinicName={clinicRow}
      />
      <CollectionModal
        showCollectionModal={modal === "collection"}
        setShowCollectionModal={() => setModal(null)}
        clinicName={clinicRow}
      />
    </>
  );
};

export default AdminReport;
