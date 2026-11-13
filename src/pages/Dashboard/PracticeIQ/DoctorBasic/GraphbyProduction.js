import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import ProductionChart from "../../../../pages/Dashboard/PracticeIQ/DoctorBasic/ProductionChart";

const GraphbyProduction = ({ isMultiGraph, providerNames }) => {
  const { doctorDashBoard, isLoadingdoctorDashBoard } = useSelector(
    (state) => state.doctorSlice,
  );

  const items = useMemo(
    () =>
      (Array.isArray(doctorDashBoard) ? doctorDashBoard : []).map((item, i) => ({
        // x-axis uses the names passed in (first names on single-day views)
        label: providerNames?.[i] ?? item.providerName,
        name: item.providerName,
        value: item.total,
        head: item.providerName,
      })),
    [doctorDashBoard, providerNames],
  );

  return (
    <ProductionChart
      title="Production by Provider"
      caption="Total production"
      items={items}
      loading={isLoadingdoctorDashBoard}
      isMultiGraph={isMultiGraph}
    />
  );
};

export default GraphbyProduction;