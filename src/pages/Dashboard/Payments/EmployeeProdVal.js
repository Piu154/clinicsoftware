import React, { useContext, useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Select } from "antd";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import StandardReportTable from "../../../components/common/StandardReportTable";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import DetailedSaleseport from "./DetailedSaleseport";
import DetailedCollectionReport from "./DetailedCollectionReport";
import { fetchClinics } from "../../../redux/clinicsSlice/ClinicsSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";


const staticText = (value) => <span className="">{value}</span>;

const EmployeeProdVal = () => {
  const dispatch = useDispatch();

  const { inputFields, setInputFields, startDate, endDate } =
    useContext(Context);

  const [clinicId, setClinicId] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [showCollectionReport, setshowCollectionReport] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);

  const { tccCollectionReportsData, isTccReportDataLoading } = useSelector(
    (state) => state.EmployeeProdValueSlices,
  );
  const { clinics } = useSelector((state) => state.clinics);

  useEffect(() => {
    dispatch(fetchClinics(true));
  }, [dispatch]);

  const options = useMemo(
    () => [
      { value: 0, label: "All Clinics" },
      ...(clinics || []).map((el) => ({
        value: el?.id,
        label: el?.clinicName,
      })),
    ],
    [clinics],
  );

  const rows = useMemo(() => {
    const all = Array.isArray(tccCollectionReportsData?.data)
      ? tccCollectionReportsData.data
      : [];
    if (!clinicId) return all;
    return all.filter((item) => Number(item.clinicId) === Number(clinicId));
  }, [tccCollectionReportsData, clinicId]);

  const openProduction = (row) => {
    setInputFields(row?.clinicId);
    setSelectedRowData(row);
    setShowModal(true);
  };

  const openCollections = (row) => {
    setInputFields(row?.clinicId);
    setSelectedRowData(row);
    setshowCollectionReport(true);
  };

  const columns = useMemo(
    () => [
      {
        key: "providerName",
        label: "TCC Names",
        type: "text",
        width: "30%",
        footer: "Total",
        render: (v) => staticText(v),
      },
      {
        key: "clinicName",
        label: "Clinic Name",
        type: "text",
        width: "35%",
        render: (v) => staticText(v),
      },
      {
        key: "totalAmt",
        label: "Production Value",
        type: "currency",
        width: "17.5%",
        footer: "sum",
        // clickable only when there is something to show
        render: (v, row) =>
          row.totalAmt > 0 ? (
            <button
              type="button"
              className="ar-num-link"
              title="View assigned plans"
              onClick={() => openProduction(row)}
            >
              {Number(v).toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
            </button>
          ) : (
            Number(v || 0).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })
          ),
      },
      {
        key: "totalcollections",
        label: "Collection Value",
        type: "currency",
        width: "17.5%",
        footer: "sum",
        render: (v, row) =>
          row.totalcollections > 0 ? (
            <button
              type="button"
              className="ar-num-link"
              title="View collection details"
              onClick={() => openCollections(row)}
            >
              {Number(v).toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
            </button>
          ) : (
            Number(v || 0).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })
          ),
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const kpis = useMemo(
    () => [
      {
        label: "Total production",
        type: "currency",
        value: (r, s) => s(r, "totalAmt"),
      },
      {
        label: "Total collections",
        type: "currency",
        value: (r, s) => s(r, "totalcollections"),
      },
      { label: "TCCs", type: "number", value: (r) => r.length },
    ],
    [],
  );

  return (
    <>
      <StandardReportTable
        columns={columns}
        rows={rows}
        loading={isTccReportDataLoading}
        kpis={kpis}
        leftAlign
        defaultSort={{ key: "totalAmt", dir: "desc" }}
        countLabel={["TCC", "TCCs"]}
        emptyText="No TCCs found"
        exportFileName="ProductionLeaderbordReport.csv"
        onExport={() =>
          dispatch(
            audittrial({
              clinicId: inputFields,
              comment: `Production Leaderbord Excel exported : ${startDate} to ${endDate}`,
            }),
          )
        }
        toolbar={
          <div className="pl-bar">
            <FilterDashboard />

            <div className="pl-clinic">
              <label className="pl-clinic__label">Clinic</label>
              <span className="pl-clinic__divider" />
              <Select
                value={clinicId}
                onChange={setClinicId}
                options={options}
                showSearch
                optionFilterProp="label"
                placeholder="Select clinic"
                popupMatchSelectWidth={false}
                dropdownStyle={{ width: 290 }}
                popupClassName="pl-clinic-dropdown"
              />
            </div>
          </div>
        }
      />

      <DetailedSaleseport
        setShowModal={setShowModal}
        showModal={showModal}
        setSelectedRowData={setSelectedRowData}
        selectedRowData={selectedRowData}
      />

      <DetailedCollectionReport
        setShowModal={setshowCollectionReport}
        showModal={showCollectionReport}
        setSelectedRowData={setSelectedRowData}
        selectedRowData={selectedRowData}
      />
    </>
  );
};

export default EmployeeProdVal;