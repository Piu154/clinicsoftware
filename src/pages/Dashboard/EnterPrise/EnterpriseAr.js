import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import {
  fetchEnterPriseReportAR,
  fetchInsurenceEnterPriseReportAR,
} from "../../../redux/enterPriseslice/EnterPriseSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import InsurenceArpatientlistModal from "./InsurenceArpatientlistModal";
import InsurenceArpatientlistModal2 from "./InsurenceArpatientlistModal2";
import InsurenceArpatientlistModal3 from "./InsurenceArpatientlistModal3";
import InsurenceArpatientlistModal4 from "./InsurenceArpatientlistModal4";
import InsurenceArpatientlistModal5 from "./InsurenceArpatientlistModal5";


const fmt = (v) =>
  Number(v || 0).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const normalize = (val) =>
  typeof val === "string"
    ? parseFloat(val.replace(/,/g, "")) || 0
    : typeof val === "number"
      ? val
      : 0;

/* enterprise AR columns */
const ENT_COLS = [
  { key: "total_Bal_0_30", label: "Bal 0-30" },
  { key: "total_Bal_31_60", label: "Bal 31-60" },
  { key: "total_Bal_61_90", label: "Bal 61-90" },
  { key: "total_BalOver90", label: "Bal Over 90" },
  { key: "total_BalTotal", label: "Total Bal" },
];

/* insurance AR columns: each one opens its own modal (index = modal number - 1) */
const INS_COLS = [
  { key: "ins0to30", label: "Bal 0-30", header: "Bal 0-30" },
  { key: "ins30to60", label: "Bal 31-60", header: "Bal31-60" },
  { key: "ins60to90", label: "Bal 61-90", header: "Bal61-90" },
  { key: "insOver90", label: "Bal Over 90", header: "BalOver 90" },
  { key: "total", label: "Total Bal", header: "TotalBal" },
];

const EnterPriseAr = () => {
  const tableRef = useRef(null);
  const dispatch = useDispatch();

  const { inputFields, startDate, endDate } = useContext(Context);

  const [activeTab, setActiveTab] = useState("enterprise"); // enterprise | insurance

  // one state per modal, same as before
  const [open, setOpen] = useState([false, false, false, false, false]);
  const [cells, setCells] = useState([null, null, null, null, null]);

  const {
    enterPriseARReportData,
    isLoadingEnterPriseAR,
    InsurenceenterPriseARReportData,
    isLoadingInsurenceenEnterPriseAR,
  } = useSelector((state) => state.enterPriseReportSlices);

  useEffect(() => {
    dispatch(fetchEnterPriseReportAR());
    dispatch(fetchInsurenceEnterPriseReportAR());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const enterpriseRows = useMemo(
    () =>
      Array.isArray(enterPriseARReportData) ? enterPriseARReportData : [],
    [enterPriseARReportData],
  );

  const insuranceRows = useMemo(() => {
    // handles both shapes: array directly or { data: [...] }
    const raw = Array.isArray(InsurenceenterPriseARReportData)
      ? InsurenceenterPriseARReportData
      : Array.isArray(InsurenceenterPriseARReportData?.data)
        ? InsurenceenterPriseARReportData.data
        : [];
    return raw.map((item) => {
      const out = { ...item };
      INS_COLS.forEach((c) => {
        out[c.key] = normalize(item[c.key]);
      });
      return out;
    });
  }, [InsurenceenterPriseARReportData]);

  const isEnterprise = activeTab === "enterprise";
  const cols = isEnterprise ? ENT_COLS : INS_COLS;
  const rows = isEnterprise ? enterpriseRows : insuranceRows;
  const loading = isEnterprise
    ? isLoadingEnterPriseAR
    : isLoadingInsurenceenEnterPriseAR;

  const totals = useMemo(
    () =>
      cols.map((c) =>
        rows.reduce((s, r) => s + (Number(r?.[c.key]) || 0), 0),
      ),
    [cols, rows],
  );

  const openModal = (index, row, col) => {
    setCells((prev) => {
      const next = [...prev];
      next[index] = {
        clinicId: row?.id,
        columnKey: col.key,
        value: row?.[col.key],
        clinicName: row?.clinicName,
        headerName: col.header,
      };
      return next;
    });
    setOpen((prev) => prev.map((v, i) => (i === index ? true : v)));
  };

  const closeModal = (index) =>
    setOpen((prev) => prev.map((v, i) => (i === index ? false : v)));

  const handleExport = () => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Enterprise Ar Excel exported : ${startDate} to ${endDate}`,
      }),
    );
  };

  const modals = [
    InsurenceArpatientlistModal,
    InsurenceArpatientlistModal2,
    InsurenceArpatientlistModal3,
    InsurenceArpatientlistModal4,
    InsurenceArpatientlistModal5,
  ];

  return (
    <div className="ep-page">
      <div className="ep-card">
        {/* header bar */}
        <div className="ep-card__bar">
          <h6 className="ep-card__title">
            {isEnterprise
              ? "Enterprise Dashboard (AR)"
              : "Enterprise Dashboard (Insurance AR)"}
          </h6>
          {rows.length > 0 && (
            <DownloadTableExcel
              filename={isEnterprise ? "EnterpriseARReport" : "InsuranceARReport"}
              sheet="ReportSheet"
              currentTableRef={tableRef.current}
            >
              <button
                type="button"
                className="ep-export"
                onClick={handleExport}
              >
                Export
              </button>
            </DownloadTableExcel>
          )}
        </div>

        {/* switch */}
        <div className="ep-filterbar">
          <div className="ep-field">
            <label className="ep-field__label">Group by</label>
            <div className="ep-seg">
              <button
                type="button"
                className={isEnterprise ? "is-active" : ""}
                onClick={() => setActiveTab("enterprise")}
              >
                Enterprise AR
              </button>
              <button
                type="button"
                className={!isEnterprise ? "is-active" : ""}
                onClick={() => setActiveTab("insurance")}
              >
                Insurance AR
              </button>
            </div>
          </div>
        </div>

        {/* table */}
        {loading ? (
          <div style={{ padding: 16 }}>
            <Skeleton
              count={12}
              style={{ height: "2.2rem" }}
              baseColor="#f7f7f7"
              highlightColor="#D4D4D8"
            />
          </div>
        ) : (
          <div className="ep-scroll">
            <table className="ep-table" ref={tableRef}>
              <thead>
                <tr>
                  <th style={{ cursor: "default" }}>Clinic Name</th>
                  {cols.map((c) => (
                    <th key={c.key} style={{ cursor: "default" }}>
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={cols.length + 1} className="ep-empty">
                      No data present here
                    </td>
                  </tr>
                ) : (
                  <>
                    {rows.map((row, ri) => (
                      <tr
                        key={row?.id ?? ri}
                        className={`ep-row ${ri % 2 ? "ep-row--alt" : ""}`}
                      >
                        <td className="ep-name">{row?.clinicName || ""}</td>
                        {cols.map((c, ci) => {
                          const value = row?.[c.key];
                          if (isEnterprise) return <td key={c.key}>{fmt(value)}</td>;
                          return (
                            <td key={c.key}>
                              <button
                                type="button"
                                className={`ep-link ${value ? "" : "ep-link--zero"}`}
                                onClick={() => openModal(ci, row, c)}
                              >
                                {fmt(value)}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}

                    {/* totals */}
                    <tr className="ep-band ep-band--total">
                      <td>Total</td>
                      <td colSpan={cols.length} />
                    </tr>
                    <tr className="ep-row ep-row--total">
                      <td>All clinics</td>
                      {totals.map((t, i) => (
                        <td key={i}>{fmt(t)}</td>
                      ))}
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* the five insurance modals (unchanged) */}
      {modals.map((Modal, i) =>
        open[i] ? (
          <Modal
            key={i}
            isOpen={open[i]}
            onClose={() => closeModal(i)}
            selectedCell={cells[i]}
          />
        ) : null,
      )}
    </div>
  );
};

export default EnterPriseAr;