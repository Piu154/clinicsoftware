import React, { useContext, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import StandardDataModal from "../../../components/common/StandardDataModal";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import { fetchPatientDetailstagUser } from "../../../redux/enterPriseslice/EnterPriseSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const TagPerformancePatientdetailsUser = ({
  userTagDetails,
  setuserTagDetails,
  filteredClinicData,
}) => {
  const dispatch = useDispatch();
  const { inputFields, setPatientInputFields, startDate, endDate } =
    useContext(Context);

  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  const { UserlevelPatientDetailstagData, isLoadingUserlevelPatientDetailstag } =
    useSelector((state) => state.enterPriseReportSlices);

  useEffect(() => {
    if (userTagDetails && filteredClinicData?.createdBy) {
      dispatch(
        fetchPatientDetailstagUser({
          userId: filteredClinicData.createdBy,
          startDate,
          endDate,
        }),
      );
    }
  }, [
    userTagDetails,
    filteredClinicData?.createdBy,
    startDate,
    endDate,
    dispatch,
  ]);

  // only this clinic's rows
  const rows = useMemo(() => {
    if (
      !Array.isArray(UserlevelPatientDetailstagData) ||
      !filteredClinicData?.clinicId
    )
      return [];
    return UserlevelPatientDetailstagData.filter(
      (item) => item.clinicId === filteredClinicData.clinicId,
    );
  }, [UserlevelPatientDetailstagData, filteredClinicData]);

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

  const userName = rows?.[0]?.userName || "";
  const clinicName = filteredClinicData?.clinicName || "";

  return (
    <StandardDataModal
      show={userTagDetails}
      onHide={() => setuserTagDetails(false)}
      title={`Tag performance details - ${userName}`}
      subtitle={clinicName}
      columns={columns}
      rows={rows}
      loading={isLoadingUserlevelPatientDetailstag}
      dateFormat="MM-DD-YYYY"
      countLabel={["tag", "tags"]}
      emptyText="No tags found"
      exportFileName={`tag_perform_details_for_${(userName || "User").replace(
        /\s+/g,
        "_",
      )}.csv`}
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

export default TagPerformancePatientdetailsUser;