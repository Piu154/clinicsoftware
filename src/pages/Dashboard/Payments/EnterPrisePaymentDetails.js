import React, { useContext, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import moment from "moment";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { fetchPaymentDetails } from "../../../redux/paymentsSlice/paymentsSlice";
import StandardReportTable from "../../../components/common/StandardReportTable";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const EnterPrisePaymentDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const [activeTab, setActiveTab] = useState("Tab1");

  const { paymentDetailsList, paymentDetailsIsLoading } = useSelector(
    (s) => s.paymentsList,
  );
  const { setPatientInputFields, inputFields, startDate, endDate } =
    useContext(Context);

  const clinicName = location?.state?.clinicName;
  const paymentSource = location?.state?.paymentSource || null;

  useEffect(() => {
    if (location?.state) {
      dispatch(
        fetchPaymentDetails({
          clinicID: location.state.clinicID,
          startDate,
          endDate,
        }),
      );
    } else {
      navigate("/dashboard/Enterprise-Payment-Report");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputFields, location?.state, startDate, endDate]);

  const rows = useMemo(() => {
    const list = paymentDetailsList || [];
    if (!paymentSource) return list;
    const src = paymentSource.toLowerCase().trim();
    return list.filter(
      (x) => x.paymentSource && x.paymentSource.toLowerCase().trim() === src,
    );
  }, [paymentDetailsList, paymentSource]);

  const columns = useMemo(
    () => [
      {
        key: "patientName",
        label: "Patient Name",
        type: "text",
        width: "35%",
        footer: "Total",
        onClick: (row) => {
          setPatientInputFields(row.patientId);
          setActiveTab("Tab5");
          setSearchPatientOverviewModal(true);
        },
      },
      { key: "date", label: "Date", type: "date", width: "20%" },
      {
        key: "amount",
        label: "Amount",
        type: "currency",
        width: "20%",
        footer: "sum",
      },
      {
        key: "paymentSource",
        label: "Payment Source",
        type: "text",
        width: "25%",
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const kpis = useMemo(
    () => [
      {
        label: "Total payments",
        type: "currency",
        value: (r, s) => s(r, "amount"),
      },
      {
        label: "No. of payments",
        type: "number",
        value: (r) => r.length,
      },
    ],
    [],
  );

  const lastSync = paymentDetailsList?.[0]?.lastSyncOn;

  return (
    <>
      <StandardReportTable
        columns={columns}
        rows={rows}
        loading={paymentDetailsIsLoading}
        kpis={kpis}
        leftAlign
        defaultSort={{ key: "date", dir: "desc" }}
        dateFormat="MM-DD-YYYY"
        countLabel={["payment", "payments"]}
        emptyText="No payments found"
        exportFileName={`EnterPrise Payment Details ${clinicName || ""}.csv`}
        onExport={() =>
          dispatch(
            audittrial({
              clinicId: inputFields,
              comment: `EnterPrise Payment Details  Excel exported : ${startDate} to ${endDate}`,
            }),
          )
        }
        toolbar={<FilterDashboard />}
        chips={
          <>
            {clinicName && (
              <span className="ar-chip">Payment Details For {clinicName}</span>
            )}
            {lastSync && (
              <span className="ar-chip">
                <i className="ar-chip__dot" />
                Last data update {moment(lastSync).format("MM-DD-YYYY h:mm A")}
              </span>
            )}
          </>
        }
      />

      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpd={false}
      />
    </>
  );
};

export default EnterPrisePaymentDetails;
