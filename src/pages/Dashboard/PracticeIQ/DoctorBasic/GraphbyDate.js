import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import ProductionChart from "../../../../pages/Dashboard/PracticeIQ/DoctorBasic/ProductionChart";

const fmtHead = (v) => {
  const d = new Date(v);
  return isNaN(d)
    ? ""
    : `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}-${d.getFullYear()}`;
};

const GraphbyDate = ({ isMultiGraph }) => {
  const { grossGraphData, isLoadinggrossGraphData } = useSelector(
    (state) => state.doctorSlice,
  );

  const items = useMemo(() => {
    const data = Array.isArray(grossGraphData) ? grossGraphData : [];
    return data.map((item, i, arr) => {
      const d = new Date(item.procDate);
      const month = d.toLocaleString("en-US", { month: "short" });
      const dayName = d.toLocaleString("en-US", { weekday: "short" });
      const day = String(d.getDate()).padStart(2, "0");
      const prev = i > 0 ? new Date(arr[i - 1].procDate) : null;
      const label =
        i === 0 || prev.getMonth() !== d.getMonth()
          ? `${month} ${dayName} ${day}`
          : `${dayName} ${day}`;
      return {
        label,
        name: item.providerName,
        value: item.totalSum,
        head: fmtHead(item.procDate),
      };
    });
  }, [grossGraphData]);

  return (
    <ProductionChart
      title="Production by Provider (gross)"
      caption="Production (gross)"
      items={items}
      loading={isLoadinggrossGraphData}
      isMultiGraph={isMultiGraph}
    />
  );
};

export default GraphbyDate;