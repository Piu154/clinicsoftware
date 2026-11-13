import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  Suspense,
} from "react";
import { Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Tabs, Switch, Tooltip } from "antd";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { Loader } from "../../../../UI/Loader/Loader";
import { fetchDoctorgross } from "../../../../redux/DoctorSlice/doctorSlice";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";
import ProductionLeader from "./ProductionLeader";
import GraphbyDate from "./GraphbyDate";
import GraphbyCode from "./GraphbyCode";
import GraphbyProduction from "./GraphbyProduction";


const money = (v) =>
  Number(v || 0).toLocaleString("en-US", { style: "currency", currency: "USD" });
const whole = (v) => Number(v || 0).toLocaleString("en-US");
const dec = (v) =>
  Number(v || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

const COLUMNS = [
  { key: "code", label: "Code", fmt: (v) => v },
  { key: "grossProduction", label: "Gross Production", fmt: money, num: true },
  { key: "count", label: "Count", fmt: whole, num: true },
  { key: "per", label: "$ Per", fmt: money, num: true },
  { key: "description", label: "Description", fmt: (v) => v },
];

const tabKeys = ["Tab1", "Tab2", "Tab3"];

const Gross = ({ grossOpen, setGrossOpen }) => {
  const dispatch = useDispatch();
  const tabsContainerRef = useRef(null);

  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);
  const { grossData, isLoadinggrossData, doctorGross } = useSelector(
    (state) => state.doctorSlice,
  );

  const [activeTab, setActiveTab] = useState("Tab1");
  const [showZero, setShowZero] = useState(true);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState({ key: "", dir: "asc" });
  const isMobile = window.innerWidth <= 768;

  useEffect(() => {
    if (grossOpen) {
      dispatch(fetchDoctorgross({ inputFields, startDate, endDate }));
    }
  }, [grossOpen, dispatch, inputFields, startDate, endDate]);

  const all = useMemo(() => (Array.isArray(grossData) ? grossData : []), [grossData]);
  const summary = all[0] || {};

  /* rows: zero filter, search, sort */
  const rows = useMemo(() => {
    let out = showZero ? all : all.filter((r) => Number(r.per) !== 0);
    const q = search.trim().toLowerCase();
    if (q) {
      out = out.filter(
        (r) =>
          String(r.code ?? "").toLowerCase().includes(q) ||
          String(r.description ?? "").toLowerCase().includes(q),
      );
    }
    if (sort.key) {
      const col = COLUMNS.find((c) => c.key === sort.key);
      const dir = sort.dir === "asc" ? 1 : -1;
      out = [...out].sort((a, b) =>
        col.num
          ? ((Number(a[col.key]) || 0) - (Number(b[col.key]) || 0)) * dir
          : String(a[col.key] ?? "").localeCompare(String(b[col.key] ?? "")) * dir,
      );
    }
    return out;
  }, [all, showZero, search, sort]);

  const toggleSort = (key) =>
    setSort((prev) =>
      prev.key !== key
        ? { key, dir: "asc" }
        : prev.dir === "asc"
          ? { key, dir: "desc" }
          : { key: "", dir: "asc" },
    );

  /* export (what you see) */
  const onExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Gross Excel exported: ${startDate} to ${endDate}`,
      }),
    );
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const lines = [
      COLUMNS.map((c) => esc(c.label)).join(","),
      ...rows.map((r) => COLUMNS.map((c) => esc(r[c.key])).join(",")),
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

  /* graphs */
  const providerNames = (doctorGross || []).map((item) =>
    startDate === endDate ? item.providerName.split(" ")[0] : item.providerName,
  );

  const currentTabIndex = tabKeys.indexOf(activeTab);
  const goPrev = () =>
    currentTabIndex > 0 && setActiveTab(tabKeys[currentTabIndex - 1]);
  const goNext = () =>
    currentTabIndex < tabKeys.length - 1 &&
    setActiveTab(tabKeys[currentTabIndex + 1]);

  const cards = [
    {
      label: "Total production",
      value: money(summary.totalSum),
      avg: money(summary.avg),
      accent: "#0d6efd",
    },
    {
      label: "Procedures",
      value: whole(summary.totalProcCount),
      avg: dec(summary.totalProcAvg),
      accent: "#12b76a",
    },
    {
      label: "$ per procedure",
      value: money(summary.totalPer),
      avg: money(summary.perAvg),
      accent: "#f79009",
    },
  ];

  return (
    <Modal
      size="xl"
      show={grossOpen}
      onHide={() => setGrossOpen(false)}
      dialogClassName="gm-modal"
      aria-labelledby="contained-modal-title-vcenter"
    >
      <Modal.Header closeButton>
        <Modal.Title>Gross Production</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {/* graphs */}
        <div className="overViewTabs">
          <div className="tab-scroll-container" ref={tabsContainerRef}>
            <Tabs
              activeKey={activeTab}
              onChange={setActiveTab}
              tabBarExtraContent={
                isMobile
                  ? {
                      left: (
                        <button onClick={goPrev} className="tab-nav-arrow">
                          ‹
                        </button>
                      ),
                      right: (
                        <button onClick={goNext} className="tab-nav-arrow">
                          ›
                        </button>
                      ),
                    }
                  : null
              }
            >
              {startDate === endDate ? (
                <Tabs.TabPane tab="Graphs" key="Tab1">
                  <Suspense fallback={<Loader />}>
                    <div className="row">
                      <div className="col-lg-4">
                        <GraphbyDate isMultiGraph={true} />
                      </div>
                      {/* <div className="col-lg-4">
                        <GraphbyCode isMultiGraph={true} isSameDate={true} />
                      </div>
                      <div className="col-lg-4">
                        <GraphbyProduction
                          isMultiGraph={true}
                          isSameDate={true}
                          providerNames={providerNames}
                        />
                      </div> */}
                    </div>
                  </Suspense>
                </Tabs.TabPane>
              ) : (
                <>
                  <Tabs.TabPane tab="Gross Graph" key="Tab1">
                    <Suspense fallback={<Loader />}>
                      <GraphbyDate />
                    </Suspense>
                  </Tabs.TabPane>
                  <Tabs.TabPane tab="Proc Code Graph" key="Tab2">
                    <Suspense fallback={<Loader />}>
                      <GraphbyCode />
                    </Suspense>
                  </Tabs.TabPane>
                  <Tabs.TabPane tab="Provider Graph" key="Tab3">
                    <Suspense fallback={<Loader />}>
                      <GraphbyProduction providerNames={providerNames} />
                    </Suspense>
                  </Tabs.TabPane>
                </>
              )}
            </Tabs>
          </div>
        </div>

        {/* total + average */}
        <div className="gm-cards">
          {cards.map((c) => (
            <div key={c.label} className="gm-card" style={{ "--accent": c.accent }}>
              <div className="gm-card__label">{c.label}</div>
              <div className="gm-card__value">{c.value}</div>
              <div className="gm-card__avg">
                Average: <b>{c.avg}</b>
              </div>
            </div>
          ))}
        </div>

        {/* toolbar */}
        <div className="gm-bar">
          <div className="gm-left">
            <label className="gm-toggle">
              Show zero
              <Tooltip
                placement="bottom"
                title={showZero ? "Switch to hide zero" : "Switch to show zero"}
              >
                <Switch
                  size="small"
                  checked={showZero}
                  onChange={setShowZero}
                  className="switch-btn"
                />
              </Tooltip>
            </label>
            <input
              className="gm-search"
              placeholder="Search code or description..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="gm-left">
            <span className="gm-count">
              {rows.length} {rows.length === 1 ? "code" : "codes"}
            </span>
            {all.length > 0 && (
              <button type="button" className="gm-export" onClick={onExport}>
                Export
              </button>
            )}
          </div>
        </div>

        {/* table */}
        <div className="gm-tablewrap">
          <table className="gm-table">
            <thead>
              <tr>
                {COLUMNS.map((c) => (
                  <th
                    key={c.key}
                    className={sort.key === c.key ? "is-active" : ""}
                    onClick={() => toggleSort(c.key)}
                  >
                    {c.label}
                    {sort.key === c.key && (
                      <span className="gm-sort">{sort.dir === "asc" ? "▲" : "▼"}</span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoadinggrossData ? (
                <tr>
                  <td colSpan={COLUMNS.length} className="gm-empty">
                    Loading...
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={COLUMNS.length} className="gm-empty">
                    No codes found
                  </td>
                </tr>
              ) : (
                rows.map((r, i) => (
                  <tr key={`${r.code}-${i}`}>
                    {COLUMNS.map((c) => (
                      <td key={c.key} className={c.num ? "gm-num" : ""}>
                        {c.fmt(r[c.key])}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <ProductionLeader />
      </Modal.Body>
    </Modal>
  );
};

export default Gross;