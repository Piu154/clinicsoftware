import React, { useContext, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Select } from "antd";
import { BsBuilding } from "react-icons/bs";
import moment from "moment-timezone";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import StandardReportTable from "../../../components/common/StandardReportTable";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { fetchProducionLeaderBoard } from "../../../redux/ProductiomLeaderBoardSlice.js/ProductionLeaderBoardSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const ProductionLeaderBoard = () => {
  const dispatch = useDispatch();

  const {
    inputFields,
    startDate,
    endDate,
    setDefaultDate,
    clinicId,
    setClinicId,
  } = useContext(Context);

  const { productionLeaderData, isLoadingProductionDataData } = useSelector(
    (state) => state.productionLeaderBoardSlices,
  );
  const { clinics } = useSelector((state) => state.clinics);

  /* default range: last 7 days, then fetch (same as before) */
  useEffect(() => {
    if (window.location.pathname === "/dashboard/Production-Leaderboard") {
      const start = moment().subtract(7, "days").tz("America/Menominee");
      const end = moment().tz("America/Menominee");

      setDefaultDate([start, end]);

      dispatch(
        fetchProducionLeaderBoard({
          inputFields,
          startDate: start.format("YYYY-MM-DD"),
          endDate: end.format("YYYY-MM-DD"),
        }),
      );
    }
  }, [dispatch, inputFields, setDefaultDate]);

  useEffect(() => {
    setClinicId(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  /* clinic filter */
  const rows = useMemo(() => {
    const list = productionLeaderData || [];
    if (!clinicId) return list;
    return list.filter((item) => item.clinicid === clinicId);
  }, [productionLeaderData, clinicId]);
  const linkText = (value) => <span className="pl-static-text">{value}</span>;
  const columns = useMemo(
    () => [
      {
        key: "providerName",
        label: "Provider Name",
        type: "text",
        width: "35%",
        footer: "Total",
        render: (v) => linkText(v),
      },
      {
        key: "total",
        label: "Total Production",
        type: "currency",
        width: "25%",
        footer: "sum",
      },
      {
        key: "clinicName",
        label: "Clinic Name",
        type: "text",
        width: "40%",
        render: (v) => linkText(v),
      },
    ],
    [],
  );

  const kpis = useMemo(
    () => [
      {
        label: "Total production",
        type: "currency",
        value: (r, s) => s(r, "total"),
      },
      {
        label: "Providers",
        type: "number",
        value: (r) => r.length,
      },
    ],
    [],
  );

  return (
    <StandardReportTable
      columns={columns}
      rows={rows}
      loading={isLoadingProductionDataData}
      kpis={kpis}
      leftAlign
      defaultSort={{ key: "total", dir: "desc" }}
      countLabel={["provider", "providers"]}
      emptyText="No providers found"
      exportFileName="ProductionLeaderbordReport.csv"
      onExport={() =>
        dispatch(
          audittrial({
            clinicId: inputFields,
            comment: `Production Leaderboard Excel exported: ${startDate} to ${endDate}`,
          }),
        )
      }
      toolbar={
        <div className="pl-bar">
          <FilterDashboard />

          <div className="pl-clinic">
            {/* <BsBuilding className="pl-clinic__icon" /> */}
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
  );
};

export default ProductionLeaderBoard;
