import React, { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { fetchAppmtAdded } from "../../redux/PracticeIQSlice/DashboardDataSlice";
import { Context } from "../common/AppCentralisedDataStore";
import StandardDataModal from "../common/StandardDataModal";
import SelectedPatientOverview from "../PatientOverviews/SelectedPatientOverview";
import { audittrial } from "../../redux/AudittrailSlice/AudittrailSlice";

const ApptAddedModal = ({ apptAddedShow, setApptAddedShow, clinicName }) => {
  const location = useLocation();
  const dispatch = useDispatch();

  const [patientOverViewId, setPatientOverViewId] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  const {
    startDate,
    endDate,
    inputFields,
    clinicReport,
    setClinicReport,
    inputFieldsValue,
    setPatientInputFields,
  } = useContext(Context);
  const { AppmtAdded, isLoadingAppmtAdded } = useSelector(
    (s) => s.practiceIQData,
  );

  const isAdminReport =
    location.pathname.toLowerCase() === "/dashboard/admin-report";
  const displayName = isAdminReport ? clinicName?.clinicName : inputFieldsValue;

  useEffect(() => {
    if (apptAddedShow) {
      dispatch(
        fetchAppmtAdded({
          startDate,
          endDate,
          inputFields: isAdminReport ? clinicName?.id : inputFields,
        }),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    startDate,
    endDate,
    apptAddedShow,
    inputFields,
    location.pathname,
    clinicReport,
  ]);

  const columns = [
    {
      key: "patient",
      label: "Patient",
      type: "text",
      width: "28%",
      onClick: (row) => {
        setPatientOverViewId(row?.id);
        setPatientInputFields(row?.id);
        setPatientOverViewModal(true);
      },
    },
    { key: "addedOn", label: "Added On", type: "date", width: "14%" },
    { key: "appmtdate", label: "Appt Date", type: "date", width: "14%" },
    {
      key: "howheard",
      label: "Notes",
      type: "text",
      width: "44%",
      className: "arm-notes",
    },
  ];

  return (
    <StandardDataModal
      show={apptAddedShow}
      onHide={() => {
        setApptAddedShow(false);
        setClinicReport({ id: 0, name: "" });
      }}
      title="Appt Added"
      subtitle={displayName}
      columns={columns}
      rows={AppmtAdded || []}
      loading={isLoadingAppmtAdded}
      countLabel={["appointment", "appointments"]}
      emptyText="No appointments found"
      exportFileName={`${isAdminReport ? clinicReport.name : inputFieldsValue} ApptAdded.csv`}
      onExport={() =>
        dispatch(
          audittrial({
            clinicId: inputFields,
            comment: `Appointment Added Excel exported :  ${startDate} to ${endDate}`,
          }),
        )
      }
    >
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewId}
        isOpd={false}
      />
    </StandardDataModal>
  );
};

export default ApptAddedModal;
