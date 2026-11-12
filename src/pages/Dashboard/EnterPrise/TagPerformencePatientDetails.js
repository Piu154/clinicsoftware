import React, { useContext, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import StandardDataModal from "../../../components/common/StandardDataModal";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import { fetchPatientDetailstag } from "../../../redux/enterPriseslice/EnterPriseSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const TagPerformancePatientdetails = ({
  newPatientsAddedShow,
  setNewPatientsAddedShow,
  clinicData,
  selectedClinicName,
}) => {
  const dispatch = useDispatch();
  const { inputFields, setPatientInputFields, startDate, endDate } =
    useContext(Context);

  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  const { PatientDetailstagData, isLoadingPatientDetailstag } = useSelector(
    (state) => state.enterPriseReportSlices,
  );

  // fetch only when the modal opens and a clinic is selected
  useEffect(() => {
    if (newPatientsAddedShow && clinicData && startDate && endDate) {
      dispatch(fetchPatientDetailstag({ clinicData, startDate, endDate }));
    }
  }, [newPatientsAddedShow, clinicData, startDate, endDate, dispatch]);

  const rows = Array.isArray(PatientDetailstagData)
    ? PatientDetailstagData
    : [];

  const columns = useMemo(
    () => [
      {
        key: "name",
        label: "Patient Name",
        type: "text",
        width: "30%",
        onClick: (row) => {
          setPatientInputFields(row?.patientId);
          setPatientOverViewModal(true);
        },
      },
      { key: "userName", label: "Added by", type: "text", width: "25%" },
      { key: "tagName", label: "Tag Name", type: "text", width: "25%" },
      { key: "createdOn", label: "Added on", type: "date", width: "20%" },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const clinicName = selectedClinicName?.clinicName || "";
  const userName = selectedClinicName?.userName || "";
  const fileBase = (clinicName || userName || "Tag Performance").replace(
    /\s+/g,
    "_",
  );

  return (
    <StandardDataModal
      show={newPatientsAddedShow}
      onHide={() => setNewPatientsAddedShow(false)}
      title={`Tag performance details - ${clinicName}`}
      subtitle={userName}
      columns={columns}
      rows={rows}
      loading={isLoadingPatientDetailstag}
      dateFormat="MM-DD-YYYY"
      countLabel={["tag", "tags"]}
      emptyText="No tags found"
      exportFileName={`tag_perform_details_for_${fileBase}.csv`}
      onExport={() =>
        dispatch(
          audittrial({
            clinicId: inputFields,
            comment: `Tag Performance Patient Details Excel exported : ${startDate} to ${endDate}`,
          }),
        )
      }
      rowKey={(row, i) => row.id ?? i}
    >
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        isOpd={false}
      />
    </StandardDataModal>
  );
};

export default TagPerformancePatientdetails;
