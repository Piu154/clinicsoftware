import React, { useContext, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import StandardReportTable from "../../../components/common/StandardReportTable";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const Payments = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);
  const { paymentsList, isLoading } = useSelector((s) => s.paymentsList);

  const columns = useMemo(
    () => [
      {
        key: "clinicName",
        label: "Clinic Name",
        type: "text",
        width: "45%",
        footer: "Total",
      },
      {
        key: "paymentSource",
        label: "Payment Source",
        type: "text",
        width: "30%",
        onClick: (row) =>
          navigate("/dashboard/payments/payments-Details", { state: row }),
      },
      {
        key: "amount",
        label: "Total Amount",
        type: "currency",
        width: "25%",
        footer: "sum",
      },
    ],
    [navigate],
  );

  const kpis = useMemo(
    () => [
      {
        label: "Total payments",
        type: "currency",
        value: (r, s) => s(r, "amount"),
      },
    ],
    [],
  );

  const lastSync = paymentsList?.[0]?.lastSyncOn;

  return (
    <StandardReportTable
      columns={columns}
      rows={paymentsList || []}
      loading={isLoading}
      kpis={kpis}
      leftAlign
      countLabel={["payment", "payments"]}
      emptyText="No payments found"
      exportFileName={`${inputFieldsValue} Payments.csv`}
      onExport={() =>
        dispatch(
          audittrial({
            clinicId: inputFields,
            comment: `Payment Report Excel exported : ${startDate} to ${endDate}`,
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

export default Payments;
