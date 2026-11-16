import React, { useContext, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import StandardDataModal from "../../../../components/common/StandardDataModal";
import { fetchDoctorDashBoard } from "../../../../redux/DoctorSlice/doctorSlice";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";

const Adjusted = ({ adjustedOpen, setAdjustedOpen }) => {
  const dispatch = useDispatch();
  const { inputFields, inputFieldsValue, startDate, endDate } =
    useContext(Context);
  const { doctorDashBoard, isLoadingdoctorDashBoard } = useSelector(
    (state) => state.doctorSlice,
  );

  // fetch + audit trail when the modal opens
  useEffect(() => {
    if (adjustedOpen) {
      dispatch(fetchDoctorDashBoard({ inputFields, startDate, endDate }));
      dispatch(
        audittrial({
          clinicId: inputFields,
          comment: `Details of Adjusted on Doctor page for ${startDate} to ${endDate}`,
        }),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adjustedOpen]);

  const rows = useMemo(
    () => (Array.isArray(doctorDashBoard) ? doctorDashBoard : []),
    [doctorDashBoard],
  );

  const columns = useMemo(
    () => [
      {
        key: "providerName",
        label: "Provider Name",
        type: "text",
        width: "60%",
        footer: "Total",
      },
      {
        key: "total",
        label: "Total",
        type: "currency",
        width: "40%",
        footer: "sum",
      },
    ],
    [],
  );

  return (
    <StandardDataModal
      show={adjustedOpen}
      onHide={() => setAdjustedOpen(false)}
      title="Adjusted"
      columns={columns}
      rows={rows}
      loading={isLoadingdoctorDashBoard}
      countLabel={["provider", "providers"]}
      emptyText="No providers found"
      exportFileName={`${inputFieldsValue} Adjusted.csv`}
      onExport={() =>
        dispatch(
          audittrial({
            clinicId: inputFields,
            comment: `Adjusted Excel exported: ${startDate} to ${endDate}`,
          }),
        )
      }
      rowKey={(row, i) => `${row.providerName}-${i}`}
    />
  );
};

export default Adjusted;