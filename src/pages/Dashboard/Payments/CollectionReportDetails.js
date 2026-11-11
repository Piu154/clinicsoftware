import React, { useContext, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import moment from "moment";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import StandardReportTable from "../../../components/common/StandardReportTable";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { fetchcollectionReporDetailstData } from "../../../redux/Collectionreport/CollectionreportSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const CollectionReportDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);

  const { collectionReportDetailsData, isLoadingcollectionReportDetails } =
    useSelector((state) => state.collectionreportSliceSlices);
  const { setPatientInputFields, inputFields, startDate, endDate } =
    useContext(Context);

  const clinicName = location?.state?.clinicName;
  const rows = collectionReportDetailsData?.data || [];

  useEffect(() => {
    if (location?.state) {
      dispatch(
        fetchcollectionReporDetailstData({
          clinicid: location.state.id,
          startDate,
          endDate,
        }),
      );
    } else {
      navigate("/dashboard/Collection-Report");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputFields, location?.state, startDate, endDate]);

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
          setSearchPatientOverviewModal(true);
        },
      },
      { key: "date", label: "Date", type: "date", width: "20%" },
      {
        key: "amount",
        label: "Total Amount",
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
        label: "Total collections",
        type: "currency",
        value: (r, s) => s(r, "amount"),
      },
      {
        label: "No. of collections",
        type: "number",
        value: (r) => r.length,
      },
    ],
    [],
  );

  const lastSync = rows?.[0]?.lastSyncOn;

  return (
    <>
      <StandardReportTable
        columns={columns}
        rows={rows}
        loading={isLoadingcollectionReportDetails}
        kpis={kpis}
        leftAlign
        defaultSort={{ key: "date", dir: "desc" }}
        dateFormat="MM-DD-YYYY"
        countLabel={["collection", "collections"]}
        emptyText="No collections found"
        exportFileName={`Collection Report Details ${clinicName || ""}.csv`}
        onExport={() =>
          dispatch(
            audittrial({
              clinicId: inputFields,
              comment: `Collection report Excel exported : ${startDate} to ${endDate}`,
            }),
          )
        }
        toolbar={<FilterDashboard />}
        chips={
          <>
            {clinicName && (
              <span className="ar-chip">
                Collection Report Details For {clinicName}
              </span>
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
        isOpd={false}
      />
    </>
  );
};

export default CollectionReportDetails;
