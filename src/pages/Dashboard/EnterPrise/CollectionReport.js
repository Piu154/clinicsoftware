import React, { useContext, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Tooltip } from "antd";
import { BsCashCoin } from "react-icons/bs";
import moment from "moment";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import StandardReportTable from "../../../components/common/StandardReportTable";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const CollectionReport = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);
  const { collectionReportData, isLoadingcollectionReport } = useSelector(
    (state) => state.collectionreportSliceSlices,
  );

  const rows = collectionReportData?.data || [];

  const columns = useMemo(
    () => [
      {
        key: "clinicName",
        label: "Clinic Name",
        type: "text",
        width: "55%",
        footer: "Total",
      },
      {
        key: "totalAmount",
        label: "Total Amount",
        type: "currency",
        width: "25%",
        footer: "sum",
      },
      {
        key: "actions",
        label: "Actions",
        type: "text",
        width: "20%",
        sortable: false,
        filterable: false,
        render: (_, row) => (
          <Tooltip placement="right" title="Payment Details">
            <button
              type="button"
              className="ar-clinic-link"
              style={{ display: "inline-flex", alignItems: "center" }}
              onClick={() =>
                navigate(
                  "/dashboard/Collection-Report/Collection-Report-Details",
                  { state: row },
                )
              }
            >
              <BsCashCoin style={{ fontSize: "1.3rem" }} />
            </button>
          </Tooltip>
        ),
      },
    ],
    [navigate],
  );

  const kpis = useMemo(
    () => [
      {
        label: "Total collections",
        type: "currency",
        value: (r, s) => s(r, "totalAmount"),
      },
      {
        label: "Clinics",
        type: "number",
        value: (r) => r.length,
      },
    ],
    [],
  );

  const lastSync = rows?.[0]?.lastSyncOn;

  return (
    <StandardReportTable
      columns={columns}
      rows={rows}
      loading={isLoadingcollectionReport}
      kpis={kpis}
      leftAlign
      defaultSort={{ key: "totalAmount", dir: "desc" }}
      countLabel={["clinic", "clinics"]}
      emptyText="No clinics found"
      exportFileName={`${inputFieldsValue}CollectionReport.csv`}
      onExport={() =>
        dispatch(
          audittrial({
            clinicId: inputFields,
            comment: `Collection Excel exported :  ${startDate} to ${endDate}`,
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
        </>
      }
    />
  );
};

export default CollectionReport;
