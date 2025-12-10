import React, {
  useCallback,
  useContext,
  useEffect,
  useState,
  useRef,
  Suspense,
} from "react";
import { Button, Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { FaFileDownload } from "react-icons/fa";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import Grid from "../../../../components/common/ModalGrid";

import { Tabs } from "antd";
import { Loader } from "../../../../UI/Loader/Loader";

import {
  fetchDoctorDashBoard,
  fetchDoctorgross,
} from "../../../../redux/DoctorSlice/doctorSlice";
import ProductionLeader from "./ProductionLeader";

import { Spin, Switch, Tooltip } from "antd";

import GraphbyDate from "./GraphbyDate";
import GraphbyCode from "./GraphbyCode";
import GraphbyProduction from "./GraphbyProduction";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";

// import GrossChart from '../../../../components/common/GrossChart';

const Gross = ({ grossOpen, setGrossOpen }) => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [showZeroPer, setShowZeroPer] = useState(true); // True to show rows with 0.00 by default
  const isMobile = window.innerWidth <= 768;
  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);
  const { grossData, isLoadinggrossData } = useSelector(
    (state) => state.doctorSlice
  );
  const tabsContainerRef = useRef(null);
  const [activeTab, setActiveTab] = useState("Tab1"); // ✅ Fix

  const { doctorGross } = useSelector((state) => state.doctorSlice);
  useEffect(() => {
    if (grossOpen) {
      dispatch(fetchDoctorgross({ inputFields, startDate, endDate }));
    }
  }, [grossOpen, dispatch, inputFields, startDate, endDate]);

  useEffect(() => {
    if (showZeroPer) {
      setFilteredData(grossData);
    } else {
      const filtered = grossData.filter((item) => item.per !== 0.0);
      setFilteredData(filtered);
    }
  }, [grossData, showZeroPer]);
  const tabKeys = ["Tab1", "Tab2", "Tab3"];
  const [columnDefs] = useState([
    {
      headerName: "Code",
      field: "code",
      floatingFilter: true,
      width: isMobile ? 220 : 250,
      minWidth: isMobile ? 80 : 100,

      cellRenderer: (params) => (
        <p className="ag_grid_caps ag_provider_name_cell">{params.value}</p>
      ),
    },
    {
      headerName: "Gross Production",
      field: "grossProduction",
      width: isMobile ? 90 : 110,
      minWidth: isMobile ? 90 : 180,

      cellRenderer: (params) => (
        <p>
          {params.value?.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
          })}
        </p>
      ),
    },
    {
      headerName: "Count",
      field: "count",
      width: isMobile ? 75 : 80,
      minWidth: isMobile ? 75 : 90,

      cellRenderer: (params) => <p>{params.value}</p>,
    },
    {
      headerName: "$Per",
      field: "per",
      width: isMobile ? 70 : 80,
      minWidth: isMobile ? 70 : 90,
      width: 80,
      minWidth: 90,
      cellRenderer: (params) => (
        <p>
          {params.value?.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
          })}
        </p>
      ),
    },
    {
      headerName: "Description",
      field: "description",
      width: 600,
      minWidth: 580,
      cellRenderer: (params) => <p>{params.value}</p>,
    },
  ]);

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 50,
    enableAutoSizeColumns: true,
    suppressSizeToFit: true,
  };

  const onGridReady = (params) => {
    setRowData(grossData);
  };

  const handleClose = () => {
    setGrossOpen(false);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Gross Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Gross.csv`,
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  const getFirstName = () => {
    const dta = doctorGross?.map((item) => {
      // console.log('item :>> ', item);
      return startDate === endDate
        ? item.providerName.split(" ")[0]
        : item.providerName;
    });
    return dta;
  };
  const getTooltipText = () => {
    return showZeroPer ? "Switch to hide zero" : "Switch to show zero";
  };
  const currentTabIndex = tabKeys.indexOf(activeTab);
  const scrollActiveTabIntoView = () => {
    const activeTabEl = tabsContainerRef.current?.querySelector(
      ".ant-tabs-tab-active"
    );
    if (activeTabEl) {
      activeTabEl.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  const goToPrevTab = () => {
    if (currentTabIndex > 0) {
      setActiveTab(tabKeys[currentTabIndex - 1]);
    }
  };

  const goToNextTab = () => {
    if (currentTabIndex < tabKeys.length - 1) {
      setActiveTab(tabKeys[currentTabIndex + 1]);
    }
  };
  useEffect(() => {
    if (!isMobile) return;
    const navWrap =
      tabsContainerRef.current?.querySelector(".ant-tabs-nav-wrap");
    const activeTabEl = tabsContainerRef.current?.querySelector(
      ".ant-tabs-tab-active"
    );
    if (navWrap && activeTabEl) {
      const navRect = navWrap.getBoundingClientRect();
      const tabRect = activeTabEl.getBoundingClientRect();
      if (tabRect.left < navRect.left || tabRect.right > navRect.right) {
        const offset = tabRect.left - navRect.left - 16;
        navWrap.scrollBy({ left: offset, behavior: "smooth" });
      }
    }
  }, [activeTab]);

  useEffect(() => {
    if (isMobile) {
      setTimeout(scrollActiveTabIntoView, 100);
    }
  }, [activeTab]);

  return (
    <>
      <Modal
        size="xl"
        show={grossOpen}
        onHide={handleClose}
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title> Gross Production</Modal.Title>
        </Modal.Header>
        <Modal.Body className="mb-1">
          <div className="overViewTabs">
            <div className="tab-scroll-container" ref={tabsContainerRef}>
              <Tabs
                activeKey={activeTab}
                onChange={setActiveTab}
                tabBarExtraContent={
                  isMobile
                    ? {
                        left: (
                          <button
                            onClick={goToPrevTab}
                            className="tab-nav-arrow"
                          >
                            ‹
                          </button>
                        ),
                        right: (
                          <button
                            onClick={goToNextTab}
                            className="tab-nav-arrow"
                          >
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
                        <div className="col-lg-4 ">
                          <GraphbyDate isMultiGraph={true} />
                        </div>
                        <div className="col-lg-4 ">
                          <GraphbyCode isMultiGraph={true} isSameDate={true} />
                        </div>
                        <div className="col-lg-4 ">
                          <GraphbyProduction
                            isMultiGraph={true}
                            isSameDate={true}
                            providerNames={getFirstName()}
                          />
                        </div>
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
                        <GraphbyProduction
                          // isMultiGraph={true}
                          providerNames={getFirstName()}
                        />
                      </Suspense>
                    </Tabs.TabPane>
                  </>
                )}
              </Tabs>
            </div>
          </div>
        </Modal.Body>

        <div className="d-flex align-items-center justify-content-between mt-2 mx-3">
          <div className="d-flex align-items-center gap-1">
            Show Zero :{"   "}
            <Tooltip placement="rightBottom" title={getTooltipText()}>
              <Switch
                size="small"
                checked={showZeroPer}
                onChange={setShowZeroPer}
                className="switch-btn mt-1"
              />
            </Tooltip>
          </div>

          {rowData && rowData.length > 0 && (
            <Button
              onClick={onBtnExport}
              className="d-flex exportBtn align-items-center"
            >
              Export
              <FaFileDownload className="mx-1" />
            </Button>
          )}
        </div>

        <Modal.Body className="mb-1 pt-0">
          {/* {/ <GrossChart /> /} */}
          <Grid
            onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={filteredData} // Use filtered data here
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadinggrossData}
            setRowData={setRowData}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "" }}>
              <p style={{ fontWeight: "bold", marginLeft: "18px" }}>Total</p>
              <div
                style={{ display: "flex", gap: "0", marginLeft: "77px" }}
                className="summary-row"
              >
                <span
                  className="spanStyle"
                  style={{
                    backgroundColor: "#63d6c3",
                    padding: "5px 0px",
                    borderRadius: "20px",
                    fontWeight: "bold",
                    color: "white",
                  }}
                >
                  <span style={{ padding: "9px" }}>
                    ${" "}
                    {(grossData?.[0]?.totalSum || 0)?.toLocaleString(
                      "en-US",
                      {}
                    )}
                  </span>
                </span>
                <span
                  className="spanStyles"
                  style={{
                    backgroundColor: "#63d6c3",
                    padding: "5px 0px",
                    borderRadius: "20px",
                    fontWeight: "bold",
                    color: "white",
                    marginLeft: "47px",
                  }}
                >
                  <span style={{ padding: "9px" }}>
                    {(grossData?.[0]?.totalProcCount || 0)?.toLocaleString(
                      "en-US",
                      {}
                    )}
                  </span>
                </span>
                <span
                  className="spanStyle parSpan"
                  style={{
                    backgroundColor: "#63d6c3",
                    padding: "5px 0px",
                    borderRadius: "20px",
                    fontWeight: "bold",
                    color: "white",
                    marginLeft: "25px",
                  }}
                >
                  <span style={{ padding: "9px" }}>
                    ${" "}
                    {(grossData?.[0]?.totalPer || 0)?.toLocaleString(
                      "en-US",
                      {}
                    )}
                  </span>
                </span>
              </div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "" }}>
            <p style={{ fontWeight: "bold", marginLeft: "18px" }}>Average</p>
            <div
              style={{ display: "flex", gap: "0", marginLeft: "77px" }}
              className="average-row"
            >
              <span
                className="averageStyle"
                style={{
                  // backgroundColor: '#63d6c3',
                  // padding: '5px 0px',
                  // borderRadius: '20px',
                  // fontWeight: 'bold',
                  // color: 'white',

                  marginLeft: "-21px",
                  width: "100px",
                }}
              >
                <span style={{ padding: "9px" }}>
                  $ {(grossData?.[0]?.avg || 0)?.toLocaleString("en-US", {})}
                </span>
              </span>
              <span
                className="spanStyles"
                style={{
                  backgroundColor: "#63d6c3",
                  padding: "5px 0px",
                  borderRadius: "20px",
                  fontWeight: "bold",
                  color: "white",
                  marginLeft: "47px",
                }}
              >
                <span style={{ padding: "9px" }}>
                  {(grossData?.[0]?.totalProcAvg || 0)?.toLocaleString(
                    "en-US",
                    {}
                  )}
                </span>
              </span>
              <span
                className="averageStyle"
                style={{
                  // backgroundColor: '#63d6c3',
                  // padding: '5px 0px',
                  // borderRadius: '20px',
                  // fontWeight: 'bold',
                  // color: 'white',
                  // padding:'14px',
                  width: "100px",
                  marginLeft: "26px",
                }}
              >
                <span style={{ padding: "9px" }}>
                  $ {(grossData?.[0]?.perAvg || 0)?.toLocaleString("en-US", {})}
                </span>
              </span>
            </div>
          </div>
          <ProductionLeader />
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Gross;
