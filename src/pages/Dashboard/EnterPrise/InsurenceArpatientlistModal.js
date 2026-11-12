import React, { useContext, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import StandardDataModal from "../../../components/common/StandardDataModal";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import { fetchARReportDataforEnterPrise } from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const SLAB_LABEL = "Bal 0-30";

const parseValue = (val) => {
  if (val == null) return 0;
  if (typeof val === "number") return val;
  return Number(String(val).replace(/,/g, "")) || 0;
};

const fmt = (v) =>
  Number(v || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const InsurenceArpatientlistModal = ({ isOpen, onClose, selectedCell }) => {
  const dispatch = useDispatch();
  const { inputFields, setPatientInputFields, startDate, endDate } =
    useContext(Context);

  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  const {
    InsurenceArReportEnterpriseData,
    isLoadingInsurenceArReportEnterprise,
  } = useSelector((state) => state.practiceIQData);

  useEffect(() => {
    if (isOpen) {
      dispatch(
        fetchARReportDataforEnterPrise({
          clinicId: selectedCell.clinicId,
          slab: selectedCell?.headerName,
        }),
      );
    }
  }, [inputFields, startDate, endDate, isOpen, selectedCell, dispatch]);

  const allRows = Array.isArray(InsurenceArReportEnterpriseData?.data)
    ? InsurenceArReportEnterpriseData.data
    : [];

  // same rule as before: only rows with a balance
  const rows = useMemo(
    () => allRows.filter((row) => parseValue(row.slab) > 0),
    [allRows],
  );

  // totals come straight from the API (same on every row)
  const totalValue = parseValue(allRows[0]?.totalvalue);
  const avgValue = parseValue(allRows[0]?.totalAvg);

  const columns = useMemo(
    () => [
      {
        key: "patientName",
        label: "Patient Name",
        type: "text",
        width: "60%",
        onClick: (row) => {
          setPatientInputFields(row?.patientId);
          setPatientOverViewModal(true);
        },
      },
      {
        key: "slab",
        label: SLAB_LABEL,
        type: "number",
        width: "40%",
        accessor: (r) => parseValue(r.slab),
        render: (v) => fmt(v),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  return (
    <StandardDataModal
      show={isOpen}
      onHide={() => onClose(false)}
      title={`Enterprise Dashboard (Insurance AR) ${SLAB_LABEL}: ${
        selectedCell?.clinicName || ""
      }`}
      subtitle={
        allRows.length > 0
          ? `Total: ${fmt(totalValue)}  `
          : undefined
      }
      columns={columns}
      rows={rows}
      loading={isLoadingInsurenceArReportEnterprise}
      countLabel={["patient", "patients"]}
      emptyText="No patients found"
      exportFileName={`Enterprise Dashboard (Insurance AR) ${SLAB_LABEL}.csv`}
      onExport={() =>
        dispatch(
          audittrial({
            clinicId: inputFields,
            comment: `Insurence Ar Excel exported : ${startDate} to ${endDate}`,
          }),
        )
      }
      rowKey={(row, i) => row.patientId ?? i}
    >
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        isOpd={false}
      />
    </StandardDataModal>
  );
};

export default InsurenceArpatientlistModal;
