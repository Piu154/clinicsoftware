import React, { useContext, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Switch, Tooltip } from "antd";
import moment from "moment";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import StandardReportTable from "../../../components/common/StandardReportTable";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import { fetchenterPrisePaymentRepor } from "../../../redux/EnterprisePaymentReport/EnterprisePaymentReportSlice";

const DETAILS_URL =
  "/dashboard/Enterprise-Payment-Report/EnterPrise-Payment-Details";
const BY_SOURCE_URL =
  "/dashboard/Enterprise-Payment-Report/EnterPrise-Payment-Report-By-PaymentSource";

const EnterprisePaymentReport = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    inputFieldsValue,
    inputFields,
    startDate,
    endDate,
    groupByClinic,
    setGroupByClinic,
  } = useContext(Context);
  const { enterPrisePaymentReporData, isenterPrisePaymentReporLoading } =
    useSelector((state) => state.enterPrisePaymentReporSlices);

  const rows = enterPrisePaymentReporData || [];

  const columns = useMemo(() => {
    if (groupByClinic) {
      return [
        {
          key: "paymentSource",
          label: "Payment Source",
          type: "text",
          width: "60%",
          footer: "Total",
          onClick: (row) => navigate(BY_SOURCE_URL, { state: row }),
        },
        {
          key: "totalAmount",
          label: "Total Amount",
          type: "currency",
          width: "40%",
          footer: "sum",
        },
      ];
    }

    return [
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
        onClick: (row) => navigate(DETAILS_URL, { state: row }),
      },
      {
        key: "amount",
        label: "Total Amount",
        type: "currency",
        width: "25%",
        footer: "sum",
      },
    ];
  }, [groupByClinic, navigate]);

  const amountKey = groupByClinic ? "totalAmount" : "amount";

  const handleGroupByClinicToggle = (checked) => {
    setGroupByClinic(checked);
    dispatch(
      fetchenterPrisePaymentRepor({
        startDate,
        endDate,
        groupByClinic: checked,
      }),
    );
  };

  const kpis = useMemo(
    () => [
      {
        label: "Total payments",
        type: "currency",
        value: (r, s) => s(r, amountKey),
      },
      {
        label: groupByClinic ? "Payment sources" : "Payments",
        type: "number",
        value: (r) => r.length,
      },
    ],
    [amountKey, groupByClinic],
  );

  const lastSync = rows?.[0]?.lastSyncOn;

  return (
    <StandardReportTable
      key={groupByClinic ? "grouped" : "normal"}
      columns={columns}
      rows={rows}
      loading={isenterPrisePaymentReporLoading}
      kpis={kpis}
      leftAlign
      defaultSort={groupByClinic ? { key: "paymentSource", dir: "asc" } : null}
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
      toolbar={
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
            width: "100%",
          }}
        >
          <FilterDashboard />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginLeft: "auto",
            }}
          >
            <span className="group_by">Group by Clinic</span>
            <Tooltip
              placement="bottom"
              title={
                groupByClinic
                  ? "Disable Group by Clinic"
                  : "Enable Group by Clinic"
              }
            >
              <Switch
                size="small"
                checked={groupByClinic}
                onChange={handleGroupByClinicToggle}
                className="switch-btn"
              />
            </Tooltip>
          </div>
        </div>
      }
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

export default EnterprisePaymentReport;
