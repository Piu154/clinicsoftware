import React from "react";
import moment from "moment";
import { useSelector } from "react-redux";


const fmt = (d) => (d ? moment(d).format("MM-DD-YYYY") : null);

const Card = ({ label, value, accent, danger }) => (
  <div
    className={`po-card ${danger ? "po-card--danger" : ""}`}
    style={accent ? { "--accent": accent } : undefined}
  >
    <div className="po-card__label">{label}</div>
    <div className={`po-card__value ${value ? "" : "po-card__value--empty"}`}>
      {value || "..."}
    </div>
  </div>
);

const Overview = () => {
  const { practiceIQTxPatientOverview: p } = useSelector(
    (state) => state.practiceIQList,
  );

  const recallOverdue = p?.recallStatus?.trim() === "Recall Overdue";

  return (
    <>
      <h4 className="po-title">Patient</h4>
      <div className="po-grid">
        <Card label="First Visit" value={fmt(p?.firstVisit)} accent="#0d6efd" />
        <Card label="Last Visit" value={fmt(p?.lastVisit)} accent="#12b76a" />
        <Card
          label="Next Regular"
          value={fmt(p?.nextRegular)}
          accent="#f79009"
        />
        <Card
          label="Next Preventive"
          value={fmt(p?.nextPreventative)}
          accent="#7a5af8"
        />
        <Card
          label={p?.recallStatus || "Recall"}
          value={fmt(p?.recallDate)}
          accent="#0f2a3d"
          danger={recallOverdue}
        />
        <Card label="Benefits Left" value={null} accent="#06aed4" />
        <Card label="Open Tasks" value={null} accent="#667085" />
      </div>
    </>
  );
};

export default Overview;