import React, { useCallback, useContext, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";


const money = (v) =>
  Number(v || 0).toLocaleString("en-US", { style: "currency", currency: "USD" });

const ProductionLeader = () => {
  const dispatch = useDispatch();
  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);
  const { doctorDashBoard, isLoadingdoctorDashBoard } = useSelector(
    (state) => state.doctorSlice,
  );

  const [search, setSearch] = useState("");
  const [dir, setDir] = useState("desc"); // sort by total

  const all = useMemo(
    () => (Array.isArray(doctorDashBoard) ? doctorDashBoard : []),
    [doctorDashBoard],
  );

  const grand = useMemo(
    () => all.reduce((s, r) => s + (Number(r.total) || 0), 0),
    [all],
  );
  const max = useMemo(
    () => Math.max(0, ...all.map((r) => Number(r.total) || 0)),
    [all],
  );

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    const out = q
      ? all.filter((r) => String(r.providerName ?? "").toLowerCase().includes(q))
      : all;
    const k = dir === "asc" ? 1 : -1;
    return [...out].sort(
      (a, b) => ((Number(a.total) || 0) - (Number(b.total) || 0)) * k,
    );
  }, [all, search, dir]);

  // rank is always by total, highest first, regardless of search or sort direction
  const rankOf = useMemo(() => {
    const sorted = [...all].sort(
      (a, b) => (Number(b.total) || 0) - (Number(a.total) || 0),
    );
    const map = new Map();
    sorted.forEach((r, i) => map.set(r, i + 1));
    return map;
  }, [all]);

  const shownTotal = rows.reduce((s, r) => s + (Number(r.total) || 0), 0);

  const onExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Production Leadernoard Excel exported: ${startDate} to ${endDate}`,
      }),
    );
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [
      ["Provider Name", "Total"].map(esc).join(","),
      ...rows.map((r) => [r.providerName, r.total].map(esc).join(",")),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${inputFieldsValue} Gross.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [dispatch, inputFields, startDate, endDate, rows, inputFieldsValue]);

  return (
    <div className="pl2-wrap">
      <div className="pl2-head">
        <h5 className="pl2-title">Production Leaderboard</h5>
        <div className="gm-left">
          <input
            className="gm-search"
            placeholder="Search provider..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="gm-count">
            {rows.length} {rows.length === 1 ? "provider" : "providers"}
          </span>
          {all.length > 0 && (
            <button type="button" className="gm-export" onClick={onExport}>
              Export
            </button>
          )}
        </div>
      </div>

      <div className="gm-tablewrap">
        <table className="gm-table">
          <thead>
            <tr>
              <th style={{ cursor: "default" }}>Provider Name</th>
              <th
                className="is-active"
                onClick={() => setDir(dir === "asc" ? "desc" : "asc")}
              >
                Total<span className="gm-sort">{dir === "asc" ? "▲" : "▼"}</span>
              </th>
              {/* <th style={{ cursor: "default" }}>Share</th> */}
            </tr>
          </thead>
          <tbody>
            {isLoadingdoctorDashBoard ? (
              <tr>
                <td colSpan={3} className="gm-empty">Loading...</td>
              </tr>
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={3} className="gm-empty">No providers found</td>
              </tr>
            ) : (
              rows.map((r, i) => {
                const rank = rankOf.get(r);
                const total = Number(r.total) || 0;
                const pct = grand ? (total / grand) * 100 : 0;
                return (
                  <tr key={`${r.providerName}-${i}`}>
                    <td>
                      <span className={`pl2-rank ${rank <= 3 ? `pl2-rank--${rank}` : ""}`}>
                        {rank}
                      </span>
                      <span className="pl2-name">{r.providerName}</span>
                    </td>
                    <td className="gm-num">{money(total)}</td>
                    {/* <td>
                      <div className="pl2-bar">
                        <div className="pl2-bar__track">
                          <div
                            className="pl2-bar__fill"
                            style={{ width: `${max ? (total / max) * 100 : 0}%` }}
                          />
                        </div>
                        <span className="pl2-bar__pct">{pct.toFixed(1)}%</span>
                      </div>
                    </td> */}
                  </tr>
                );
              })
            )}
          </tbody>
          {rows.length > 0 && !isLoadingdoctorDashBoard && (
            <tfoot>
              <tr>
                {/* <td>Total</td> */}
                <td className="gm-num">{money(shownTotal)}</td>
                <td />
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
};

export default ProductionLeader;