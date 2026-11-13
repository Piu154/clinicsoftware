import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import ProductionChart from "../../../../pages/Dashboard/PracticeIQ/DoctorBasic/ProductionChart";
const GraphbyCode = ({ isMultiGraph }) => {
  const { grossData, isLoadinggrossData } = useSelector(
    (state) => state.doctorSlice,
  );

  const items = useMemo(
    () =>
      (Array.isArray(grossData) ? grossData : []).map((item) => ({
        label: item.code,
        name: item.code,
        value: item.grossProduction,
        head: `Code: ${item.code}`,
      })),
    [grossData],
  );

  return (
    <ProductionChart
      title="Production by Proc Code"
      caption="Gross production"
      items={items}
      loading={isLoadinggrossData}
      isMultiGraph={isMultiGraph}
    />
  );
};

export default GraphbyCode;