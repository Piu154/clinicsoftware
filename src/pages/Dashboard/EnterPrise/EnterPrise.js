import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Select } from "antd";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { DownloadTableExcel } from "react-export-table-to-excel";
import debounce from "lodash.debounce";
import moment from "moment-timezone";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import FilterEnterPrise from "./FilterEnterPrise";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { fetchClinics } from "../../../redux/clinicsSlice/ClinicsSlice";
import { fetchEnterPriseReport } from "../../../redux/enterPriseslice/EnterPriseSlice";
import { fetchArClaimData } from "../../../redux/FinancialArSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const { Option } = Select;

const TZ = "America/Menominee";
const F = "YYYY-MM-DD";
const tz = () => moment.tz(TZ);
const fmt2 = (a, b) => [a.format(F), b.format(F)];

/* date presets (same ranges as before) */
const PRESETS = {
  Today: () => fmt2(tz(), tz()),
  Yesterday: () => fmt2(tz().subtract(1, "day"), tz().subtract(1, "day")),
  "Month-to-Date": () => fmt2(tz().startOf("month"), tz()),
  "Current Month": () => fmt2(tz().startOf("month"), tz().endOf("month")),
  "Quarter-to-Date": () => fmt2(tz().startOf("quarter"), tz()),
  "Rest of the Month": () => fmt2(tz(), tz().endOf("month")),
  "Current Week": () => fmt2(tz().startOf("isoWeek"), tz().endOf("isoWeek")),
  "Current Year": () => fmt2(tz().startOf("year"), tz().endOf("year")),
  "Year-to-Date": () => fmt2(tz().startOf("year"), tz()),
  "Last Month-to-Date": () =>
    fmt2(tz().subtract(1, "month").startOf("month"), tz().subtract(1, "month")),
  "Last Month": () =>
    fmt2(
      tz().subtract(1, "month").startOf("month"),
      tz().subtract(1, "month").endOf("month"),
    ),
  "Last Year-to-Date": () =>
    fmt2(tz().subtract(1, "year").startOf("year"), tz().subtract(1, "year")),
  "Last Year": () =>
    fmt2(
      tz().subtract(1, "year").startOf("year"),
      tz().subtract(1, "year").endOf("year"),
    ),
  "Last Year This Month": () =>
    fmt2(
      tz().subtract(1, "year").startOf("month"),
      tz().subtract(1, "year").endOf("month"),
    ),
  "Last Year Month-to-Date": () =>
    fmt2(tz().subtract(1, "year").startOf("month"), tz().subtract(1, "year")),
  "Last 12 Complete Months": () =>
    fmt2(
      tz().subtract(12, "months").startOf("month"),
      tz().subtract(1, "month").endOf("month"),
    ),
  "Last 18 Complete Months": () =>
    fmt2(
      moment().subtract(18, "months").startOf("month"),
      moment().subtract(1, "month").endOf("month"),
    ),
  "Last 24 Complete Months": () =>
    fmt2(
      moment().subtract(24, "months").startOf("month"),
      moment().subtract(1, "month").endOf("month"),
    ),
  "Last Quarter": () =>
    fmt2(
      moment().subtract(1, "quarter").startOf("quarter"),
      moment().subtract(1, "quarter").endOf("quarter"),
    ),
  "Last Quarter to Date": () =>
    fmt2(
      moment().subtract(1, "quarter").startOf("quarter"),
      moment()
        .subtract(1, "quarter")
        .month(moment().month() % 3),
    ),
  "Last Year This Quarter": () =>
    fmt2(
      tz().subtract(1, "year").startOf("quarter"),
      tz().subtract(1, "year").endOf("quarter"),
    ),
  "Last Year Quarter-to-Date": () =>
    fmt2(
      moment().subtract(1, "year").startOf("quarter"),
      moment().subtract(1, "year"),
    ),
  "Last 30 Days": () => fmt2(moment().subtract(30, "days"), moment()),
  "Last 60 Days": () => fmt2(moment().subtract(60, "days"), moment()),
  "Last 90 Days": () => fmt2(moment().subtract(90, "days"), moment()),
  "Last 3 Months": () =>
    fmt2(
      moment().subtract(3, "months").startOf("month"),
      moment().endOf("month"),
    ),
  "Last 12 Months": () =>
    fmt2(
      moment().subtract(12, "months").startOf("month"),
      moment().endOf("month"),
    ),
  "Last 18 Months": () =>
    fmt2(
      moment().subtract(18, "months").startOf("month"),
      moment().endOf("month"),
    ),
  "Next Week": () =>
    fmt2(
      moment().add(1, "week").startOf("isoWeek"),
      moment().add(1, "week").endOf("isoWeek"),
    ),
  "Next Month": () =>
    fmt2(
      moment().add(1, "month").startOf("month"),
      moment().add(1, "month").endOf("month"),
    ),
};

/*
 * kind: "sum"   -> Total = sum of months, Average = Total / months
 *       "ratio" -> Total = average weighted by `weight`, Average = plain mean
 *       "mean"  -> no Total (a sum of ages is meaningless), Average = plain mean
 */
const METRICS = [
  { key: "gross", label: "Production (gross)", kind: "sum", fmt: "money" },
  { key: "collections", label: "Collections", kind: "sum", fmt: "money" },
  { key: "adjusted", label: "Production Adjusted", kind: "sum", fmt: "money" },
  {
    key: "newPatientAdded",
    label: "New Patients Seen",
    kind: "sum",
    fmt: "count",
  },
  {
    key: "avgCollections",
    label: "Avg. Collection/New Patient",
    kind: "ratio",
    weight: "newPatientAdded",
    fmt: "money",
  },
  {
    key: "collectionsPerGross",
    label: "Collections / Gross Prod",
    kind: "ratio",
    weight: "gross",
    fmt: "money",
  },
  {
    key: "adjustedPerGross",
    label: "Adj Prod / Gross Prod",
    kind: "ratio",
    weight: "gross",
    fmt: "money",
  },
  {
    key: "openClaimsAvgAge",
    label: "Open Claims Avg Age",
    kind: "mean",
    fmt: "dec",
  },
];
const GROSS = METRICS[0];

/* ---------- math helpers ---------- */
const n = (v) => Number(v) || 0;
const sum = (a) => a.reduce((s, x) => s + x, 0);
const mean = (a) => (a.length ? sum(a) / a.length : 0);

// one value out of many month-entries (a clinic's months, or all clinics in a month)
const combine = (m, entries) => {
  if (!entries.length) return 0;
  const vals = entries.map((e) => n(e[m.key]));
  if (m.kind === "sum") return sum(vals);
  if (m.kind === "ratio") {
    const w = entries.map((e) => n(e[m.weight]));
    const wTotal = sum(w);
    return wTotal ? sum(vals.map((v, i) => v * w[i])) / wTotal : mean(vals);
  }
  return mean(vals);
};

const aggregate = (m, entries, monthCount) => {
  const total = m.kind === "mean" ? null : combine(m, entries);
  const average =
    m.kind === "sum"
      ? monthCount
        ? total / monthCount
        : 0
      : mean(entries.map((e) => n(e[m.key])));
  return { total, average };
};

const formatMoney = (amount) =>
  new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    style: "currency",
    currency: "USD",
  }).format(amount);

const fmtVal = (m, v, isAvg = false) => {
  if (v === null || v === undefined) return "—";
  if (m.fmt === "money") return formatMoney(v);
  if (m.fmt === "count")
    return isAvg
      ? v.toLocaleString("en-US", { maximumFractionDigits: 1 })
      : Math.round(v).toLocaleString("en-US");
  return v.toFixed(2);
};

/* ---------- component ---------- */
const Dashboard = () => {
  const tableRef = useRef(null);
  const dispatch = useDispatch();

  const [groupBy, setGroupBy] = useState("Practice");
  const [sort, setSort] = useState({ key: "", dir: "asc" });
  const [rowData, setRowData] = useState([]);
  const [isDateSelectionDisabled, setIsDateSelectionDisabled] = useState(false);

  const {
    inputFields,
    setStartDate,
    setEndDate,
    setDefaultDate,
    startDate,
    endDate,
  } = useContext(Context);

  const { enterPriseReportData, isLoadingEnterPrise } = useSelector(
    (state) => state.enterPriseReportSlices,
  );
  const { clinics } = useSelector((state) => state.clinics);

  const [selectedValue, setSelectedValue] = useState(() => {
    try {
      const today = moment().tz(TZ).startOf("day");
      const isTodayRange =
        startDate &&
        endDate &&
        moment(startDate).isSame(today, "day") &&
        moment(endDate).isSame(today, "day");
      return isTodayRange ? "Today" : "Custom";
    } catch (error) {
      return "Custom";
    }
  });

  /* ---------- data loading ---------- */
  useEffect(() => {
    dispatch(fetchArClaimData({ inputFields }));
  }, [dispatch, inputFields]);

  useEffect(() => {
    dispatch(fetchClinics(true));
  }, [dispatch]);

  useEffect(() => {
    if (enterPriseReportData && Array.isArray(enterPriseReportData)) {
      setRowData(enterPriseReportData);
    }
  }, [enterPriseReportData]);

  const debouncedFetchReport = useMemo(
    () =>
      debounce((s, e) => {
        if (s && e) {
          dispatch(fetchEnterPriseReport({ startDate: s, endDate: e })).finally(
            () => setIsDateSelectionDisabled(false),
          );
        }
      }, 500),
    [dispatch],
  );

  useEffect(() => () => debouncedFetchReport.cancel(), [debouncedFetchReport]);

  const handleFilteredData = useCallback((data) => {
    setRowData(data || []);
    setSort({ key: "", dir: "asc" });
  }, []);

  /* ---------- date preset ---------- */
  const handleDateChange = useCallback(
    (value) => {
      if (value === selectedValue) return;
      setSelectedValue(value);
      setIsDateSelectionDisabled(true);
      try {
        const [s, e] = PRESETS[value] ? PRESETS[value]() : ["", ""];
        if (s && e) {
          setStartDate(s);
          setEndDate(e);
          setDefaultDate([moment(s), moment(e)]);
          debouncedFetchReport(s, e);
        }
      } catch (error) {
        console.error("Error in date change handler:", error);
        setIsDateSelectionDisabled(false);
      }
    },
    [
      selectedValue,
      setStartDate,
      setEndDate,
      setDefaultDate,
      debouncedFetchReport,
    ],
  );

  const handleFilterChange = useCallback(
    (custom = true) => {
      if (custom && selectedValue !== "Custom") setSelectedValue("Custom");
    },
    [selectedValue],
  );

  const handleExport = () => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Enterprise Excel exported : ${startDate} to ${endDate}`,
      }),
    );
  };

  /* ---------- derived data ---------- */
  const data = useMemo(
    () => rowData.filter((c) => c && Array.isArray(c.month)),
    [rowData],
  );

  const months = useMemo(
    () => [...new Set(data.flatMap((c) => c.month.map((x) => x.month)))],
    [data],
  );

  const allEntries = useMemo(() => data.flatMap((c) => c.month), [data]);

  const enterprise = useMemo(
    () =>
      METRICS.map((m) => {
        const monthVals = months.map((mo) =>
          combine(
            m,
            data.flatMap((c) => c.month.filter((e) => e.month === mo)),
          ),
        );
        const total = m.kind === "mean" ? null : combine(m, allEntries);
        const average =
          m.kind === "sum"
            ? months.length
              ? total / months.length
              : 0
            : mean(monthVals);
        return { m, monthVals, total, average };
      }),
    [data, months, allEntries],
  );

  /* ---------- sorting (sorts clinics) ---------- */
  const handleSort = (key) =>
    setSort((prev) => {
      if (prev.key !== key) return { key, dir: "asc" };
      if (prev.dir === "asc") return { key, dir: "desc" };
      return { key: "", dir: "asc" };
    });

  const monthValues = (clinic, m) =>
    months.map((mo) => {
      const e = clinic.month.find((x) => x.month === mo);
      return e ? n(e[m.key]) : 0;
    });

  const sortClinics = (list, m) => {
    if (!sort.key) return list;
    const dir = sort.dir === "asc" ? 1 : -1;
    const value = (clinic) => {
      if (sort.key === "name") return clinic.clinicName || "";
      if (sort.key.startsWith("m:")) {
        const e = clinic.month.find((x) => x.month === sort.key.slice(2));
        return e ? n(e[m.key]) : 0;
      }
      const { total, average } = aggregate(
        m,
        clinic.month,
        clinic.month.length,
      );
      return sort.key === "total" ? (total ?? average) : average;
    };
    return [...list].sort((a, b) => {
      const av = value(a);
      const bv = value(b);
      if (typeof av === "string") return av.localeCompare(bv) * dir;
      return (av - bv) * dir;
    });
  };

  /* ---------- render helpers ---------- */
  const arrow = (key) =>
    sort.key === key ? (
      <span className="ep-sort">{sort.dir === "asc" ? "▲" : "▼"}</span>
    ) : null;

  const metricRow = (key, cls, label, m, vals, total, average) => (
    <tr key={key} className={cls}>
      <td>{label}</td>
      {vals.map((v, i) => (
        <td key={i}>{fmtVal(m, v)}</td>
      ))}
      <td>{fmtVal(m, total)}</td>
      <td>{fmtVal(m, average, true)}</td>
    </tr>
  );

  const band = (key, label, total = false) => (
    <tr key={key} className={`ep-band ${total ? "ep-band--total" : ""}`}>
      <td>{label}</td>
      <td colSpan={months.length + 2} />
    </tr>
  );

  const renderPractice = () =>
    sortClinics(data, GROSS).map((clinic, ci) => (
      <React.Fragment key={`${clinic.clinicName}-${ci}`}>
        {band(`b${ci}`, clinic.clinicName)}
        {METRICS.map((m, i) => {
          const { total, average } = aggregate(
            m,
            clinic.month,
            clinic.month.length,
          );
          return metricRow(
            `${ci}-${m.key}`,
            `ep-row ${i % 2 ? "ep-row--alt" : ""}`,
            m.label,
            m,
            monthValues(clinic, m),
            total,
            average,
          );
        })}
      </React.Fragment>
    ));

  const renderKpi = () =>
    METRICS.map((m) => (
      <React.Fragment key={m.key}>
        {band(`b-${m.key}`, m.label)}
        {sortClinics(data, m).map((clinic, ci) => {
          const { total, average } = aggregate(
            m,
            clinic.month,
            clinic.month.length,
          );
          return metricRow(
            `${m.key}-${ci}`,
            `ep-row ${ci % 2 ? "ep-row--alt" : ""}`,
            clinic.clinicName,
            m,
            monthValues(clinic, m),
            total,
            average,
          );
        })}
      </React.Fragment>
    ));

  const renderEnterprise = () => (
    <>
      {band("ent", "Enterprise totals", true)}
      {enterprise.map(({ m, monthVals, total, average }) =>
        metricRow(
          `ent-${m.key}`,
          "ep-row ep-row--total",
          m.label,
          m,
          monthVals,
          total,
          average,
        ),
      )}
    </>
  );

  /* ---------- UI ---------- */
  return (
    <div className="ep-page">
      {/* toolbar */}
      <div className="ep-toolbar">
        <div className="ep-field">
          {/* <label className="ep-field__label">Range</label> */}
          <Select
            className="ep-preset"
            style={{ width: 200 }}
            value={selectedValue === "Custom" ? null : selectedValue}
            onChange={handleDateChange}
            placeholder={
              selectedValue === "Custom" ? "Custom" : "Select Date Range"
            }
            disabled={isLoadingEnterPrise}
          >
            {Object.keys(PRESETS).map((name) => (
              <Option key={name} value={name}>
                {name}
              </Option>
            ))}
          </Select>
        </div>

        <FilterDashboard
          onFilterChange={handleFilterChange}
          isDisabled={isDateSelectionDisabled}
        />

        <span className="ep-spacer" />

        <div className="ep-right"></div>
      </div>

      {/* table */}
      <div className="ep-card">
        <div className="ep-card__bar">
          <div>
            <h6 className="ep-card__title">
              {groupBy === "Practice" ? "Practices" : "KPIs"}
            </h6>
          </div>
          {data.length > 0 && (
            <DownloadTableExcel
              filename="EnterpriseReport"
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
        <div className="ep-filterbar">
          <div className="ep-field">
            <label className="ep-field__label">Group by</label>
            <div className="ep-seg">
              <button
                type="button"
                className={groupBy === "Practice" ? "is-active" : ""}
                onClick={() => setGroupBy("Practice")}
              >
                Practices
              </button>
              <button
                type="button"
                className={groupBy === "KPI" ? "is-active" : ""}
                onClick={() => setGroupBy("KPI")}
              >
                KPI
              </button>
            </div>
          </div>

          <div className="ep-clinics filter_enterprise">
            <FilterEnterPrise
              clinics={clinics}
              enterPriseReportData={enterPriseReportData}
              onFilter={handleFilteredData}
            />
          </div>
        </div>

        {isLoadingEnterPrise ? (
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
            <table className="ep-table ep-table--left" ref={tableRef}>
              <thead>
                <tr>
                  <th
                    className={sort.key === "name" ? "is-active" : ""}
                    onClick={() => handleSort("name")}
                  >
                    {groupBy === "Practice" ? "KPI" : "Practice"}
                    {arrow("name")}
                  </th>
                  {months.map((mo) => (
                    <th
                      key={mo}
                      className={sort.key === `m:${mo}` ? "is-active" : ""}
                      onClick={() => handleSort(`m:${mo}`)}
                    >
                      {mo}
                      {arrow(`m:${mo}`)}
                    </th>
                  ))}
                  <th
                    className={sort.key === "total" ? "is-active" : ""}
                    onClick={() => handleSort("total")}
                  >
                    Total{arrow("total")}
                  </th>
                  <th
                    className={sort.key === "average" ? "is-active" : ""}
                    onClick={() => handleSort("average")}
                  >
                    Average{arrow("average")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.length === 0 ? (
                  <tr>
                    <td colSpan={months.length + 3} className="ep-empty">
                      No data present here
                    </td>
                  </tr>
                ) : (
                  <>
                    {groupBy === "Practice" ? renderPractice() : renderKpi()}
                    {renderEnterprise()}
                  </>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
