import React, { useContext, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import StandardDataModal from "../../../../components/common/StandardDataModal";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";

const UnCollectioin = ({ UnCollectionOpen, setUnCollectionOpen }) => {
  const dispatch = useDispatch();
  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);

  const { unColectionData, isLoadingcollectionData } = useSelector(
    (state) => state.collection,
  );

  // audit trail when the modal opens
  useEffect(() => {
    if (UnCollectionOpen) {
      dispatch(
        audittrial({
          clinicId: inputFields,
          comment: `Details of Collection (Unallocated) on Doctor page for ${startDate} to ${endDate}`,
        }),
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDate, endDate, inputFields, UnCollectionOpen]);

  const rows = useMemo(
    () => (Array.isArray(unColectionData) ? unColectionData : []),
    [unColectionData],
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
        key: "totalSum",
        label: "Total Sum",
        type: "currency",
        width: "40%",
        footer: "sum",
      },
    ],
    [],
  );

  return (
    <StandardDataModal
      show={UnCollectionOpen}
      onHide={() => setUnCollectionOpen(false)}
      title="Collection"
      columns={columns}
      rows={rows}
      loading={isLoadingcollectionData}
      countLabel={["provider", "providers"]}
      emptyText="No providers found"
      exportFileName={`${inputFieldsValue} Collection.csv`}
      onExport={() =>
        dispatch(
          audittrial({
            clinicId: inputFields,
            comment: `Un Collection Excel exported: ${startDate} to ${endDate}`,
          }),
        )
      }
      rowKey={(row, i) => `${row.providerName}-${i}`}
    />
  );
};

export default UnCollectioin;