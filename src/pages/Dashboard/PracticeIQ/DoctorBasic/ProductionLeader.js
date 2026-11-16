import React, { useContext, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import StandardDataModal from "../../../../components/common/StandardDataModal";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";

const ProductionLeader = () => {
  const dispatch = useDispatch();
  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);
  const { doctorDashBoard, isLoadingdoctorDashBoard } = useSelector(
    (state) => state.doctorSlice,
  );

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
    <div style={{ marginTop: 22 }}>
      <h5
        style={{
          margin: "0 0 10px",
          fontSize: 16,
          fontWeight: 700,
          color: "#101828",
        }}
      >
        Production Leaderboard
      </h5>
      <StandardDataModal
        columns={columns}
        rows={rows}
        loading={isLoadingdoctorDashBoard}
        countLabel={["provider", "providers"]}
        emptyText="No providers found"
        exportFileName={`${inputFieldsValue} Production Leaderboard.csv`}
        onExport={() =>
          dispatch(
            audittrial({
              clinicId: inputFields,
              comment: `Production Leaderboard Excel exported: ${startDate} to ${endDate}`,
            }),
          )
        }
        rowKey={(r, i) => `${r.providerName}-${i}`}
      />
    </div>
  );
};

export default ProductionLeader;