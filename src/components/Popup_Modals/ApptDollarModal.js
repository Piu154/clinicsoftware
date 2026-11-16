import React, { useContext, useEffect, useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Context } from "../common/AppCentralisedDataStore";
import StandardDataModal from "../common/StandardDataModal";
import SelectedPatientOverview from "../PatientOverviews/SelectedPatientOverview";
import { fetchpracticeIQSchedule } from "../../redux/PracticeIQSlice/PracticeIQSlice";
import { audittrial } from "../../redux/AudittrailSlice/AudittrailSlice";

const ApptDollarModal = ({ apptDollerShow, setApptDollarShow }) => {
  const dispatch = useDispatch();
  const { practiceIQBasiconSchedule, isLoadingPracticeIQBasiconSchedule } =
    useSelector((state) => state.practiceIQList);

  const {
    inputFieldsValue,
    setPatientInputFields,
    inputFields,
    startDate,
    endDate,
  } = useContext(Context);

  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  // fetch + audit trail when the modal opens
  useEffect(() => {
    if (apptDollerShow) {
      dispatch(fetchpracticeIQSchedule({ inputFields, startDate, endDate }));
      dispatch(
        audittrial({
          clinicId: inputFields,
          comment: `Details of Appmts Dollars Added on PracticeIQ page for ${startDate} to ${endDate}`,
        }),
      );
    }
  }, [inputFields, startDate, endDate, apptDollerShow, dispatch]);

  const rows = useMemo(
    () =>
      Array.isArray(practiceIQBasiconSchedule)
        ? practiceIQBasiconSchedule.filter(
            (item) => item.source === "Appmts Added",
          )
        : [],
    [practiceIQBasiconSchedule],
  );

  const openPatientOverView = (row) => {
    const patientId = row?.patientId;
    setPatientOverViewData(patientId);
    setPatientInputFields(patientId);
    setPatientOverViewModal(true);
  };

  const columns = useMemo(
    () => [
      {
        key: "name",
        label: "Patient",
        type: "text",
        width: "18%",
        footer: "Total",
        onClick: openPatientOverView,
      },
      {
        key: "startTime",
        label: "Appointment Datetime",
        type: "date",
        width: "14%",
      },
      { key: "procCodes", label: "Services", type: "text", width: "22%" },
      {
        key: "totalProcFee",
        label: "$ Amount",
        type: "currency",
        width: "12%",
        footer: "sum",
      },
      { key: "howHeard", label: "Notes", type: "text", width: "22%" },
      { key: "addedOn", label: "Added On", type: "date", width: "12%" },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return (
    <>
      <StandardDataModal
        show={apptDollerShow}
        onHide={() => setApptDollarShow(false)}
        title="Appmts Dollars Added"
        columns={columns}
        rows={rows}
        loading={isLoadingPracticeIQBasiconSchedule}
        countLabel={["record", "records"]}
        emptyText="No records found"
        exportFileName={`${inputFieldsValue} Appmts Dollars Added.csv`}
        onExport={() =>
          dispatch(
            audittrial({
              clinicId: inputFields,
              comment: `Appointment Dollar Excel exported: ${startDate} to ${endDate}`,
            }),
          )
        }
        rowKey={(row, i) => `${row.patientId ?? row.name}-${i}`}
      />

      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />
    </>
  );
};

export default ApptDollarModal;