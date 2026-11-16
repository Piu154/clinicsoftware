import React, { useContext, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import StandardDataModal from "../../../../components/common/StandardDataModal";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";
import SelectedPatientOverview from "../../../../components/PatientOverviews/SelectedPatientOverview";

const Restoration = ({ setRestoration, restoration }) => {
  const dispatch = useDispatch();
  const {
    inputFieldsValue,
    inputFields,
    startDate,
    endDate,
    setPatientInputFields,
  } = useContext(Context);

  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  const { RestorationData, isLoadingRestoration } = useSelector(
    (state) => state.doctorDashboardtSlices,
  );

  // audit trail when the modal opens
  useEffect(() => {
    if (restoration) {
      dispatch(
        audittrial({
          clinicId: inputFields,
          comment: `Details of Restoration on Doctor page for ${startDate} to ${endDate}`,
        }),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDate, endDate, inputFields, restoration]);

  const openPatientOverView = (row) => {
    setPatientOverViewData(row?.id);
    setPatientInputFields(row?.id);
    setPatientOverViewModal(true);
  };

  const rows = useMemo(
    () => (Array.isArray(RestorationData) ? RestorationData : []),
    [RestorationData],
  );

  const columns = useMemo(
    () => [
      {
        key: "name",
        label: "Patient",
        type: "text",
        width: "28%",
        footer: "Total",
        onClick: openPatientOverView,
      },
      {
        key: "totalFee",
        label: "Total Fee ($)",
        type: "currency",
        width: "18%",
        footer: "sum",
      },
      { key: "services", label: "Services", type: "text", width: "22%" },
      { key: "provider", label: "Provider", type: "text", width: "20%" },
      { key: "newPatient", label: "New Patient", type: "text", width: "12%" },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return (
    <>
      <StandardDataModal
        show={restoration}
        onHide={() => setRestoration(false)}
        title="Restoration/Crown Ratio"
        columns={columns}
        rows={rows}
        loading={isLoadingRestoration}
        countLabel={["record", "records"]}
        emptyText="No records found"
        exportFileName={`${inputFieldsValue} Restoration.csv`}
        onExport={() =>
          dispatch(
            audittrial({
              clinicId: inputFields,
              comment: `Restoration Excel exported: ${startDate} to ${endDate}`,
            }),
          )
        }
        rowKey={(row, i) => `${row.id ?? row.name}-${i}`}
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

export default Restoration;