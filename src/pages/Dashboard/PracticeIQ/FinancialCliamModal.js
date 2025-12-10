import React, { useEffect, useState } from "react";
import { Dropdown, Input, Menu, Progress } from "antd";
import {
  Card,
  Col,
  Container,
  ProgressBar,
  Row,
  Table,
  Button,
} from "react-bootstrap";

import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useContext, useRef } from "react";
import Search from "antd/lib/input/Search";
import { useDispatch, useSelector } from "react-redux";
import { BsThreeDots } from "react-icons/bs";
import { Context } from "../../../components/common/AppCentralisedDataStore";

import {
  fetchArClaimData,
  fetchARDetail,
} from "../../../redux/FinancialArSlice";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import Grid from "../../../components/common/ModalGrid";
import Skeleton from "react-loading-skeleton";
import { FaFileDownload } from "react-icons/fa";
import { useCallback } from "react";
import { Loader } from "../../../UI/Loader/Loader";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const FinancialCliamModal = () => {
  const dispatch = useDispatch();

  const {
    arDetailData,
    isLoadingarDetailData,
    arClaimData,
    isLoadingarClaimData,
  } = useSelector((state) => state.financialArSlices);

  const {
    inputFields,
    inputFieldsValue,
    setPatientInputFields,
    startDate,
    endDate,
  } = useContext(Context);
  // console.log(
  //   "arClaimData?.totalsAndAverages?.avgAge",
  //   arClaimData?.totalsAndAverages?.avgAge
  // );
  const [activeFilter, setActiveFilter] = useState("all");
  const [filteredData, setFilteredData] = useState([]);
  const [ARurrentShow, setARurrentShow] = useState(false);
  const { isModalOpen, setIsModalOpen, msg, setMsg } = useContext(Context);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [searchText, setSearchText] = useState("");
  const claimsDataHelpText = (
    <div style={{ fontFamily: "Arial, sans-serif", lineHeight: 1.6 }}>
      <h5 style={{ marginBottom: "8px" }}>Claims Data – Help Guide</h5>

      <p>
        <strong>Description:</strong>
        <br />
        Accounts receivables in dollars due from insurance companies. This KPI
        measures the efficiency and timeliness of settling open claims. It helps
        the dental office understand how long claims have been unresolved,
        giving insights into process efficiency and areas for potential
        improvement.
      </p>

      <p>
        <strong>Calculation:</strong>
        <br />
        The Open Claims Average Age is calculated by adding up the total number
        of days all open claims have been unresolved.
      </p>
    </div>
  );

  const openClaimsAvgAgeHelpText = (
    <>
      <h5>Open Claims Avg Age</h5>

      <strong>Details:</strong>
      <div style={{ marginTop: "8px" }}>
        Purpose: To track and reduce the time taken to settle claims.
      </div>

      <div style={{ marginTop: "8px" }}>
        The Open Claims Average Age is calculated by adding up the total number
        of days all open claims have been unresolved and then dividing this sum
        by the number of open claims.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Steps:</strong>
      </div>
      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>Step 1: Identify all open claims.</li>
        <li>Step 2: Calculate the number of days each claim has been open.</li>
        <li>Step 3: Sum the number of days for all open claims.</li>
        <li>
          Step 4: Divide the total number of days by the total number of open
          claims.
        </li>
      </ul>

      <h5 style={{ marginTop: "12px" }}>Formula</h5>
      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Total Days of Open Claims / Number of Open
        Claims
      </div>
    </>
  );

  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };
  useEffect(() => {
    dispatch(fetchArClaimData({ inputFields }));
  }, [inputFields]);

  const openPatientOverView = (params) => {
    setPatientOverViewData(params?.data?.patientId);
    setPatientInputFields(params?.data?.patientId);
    setPatientOverViewModal(true);
  };

  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);

  const onSearch = (value) => {
    setSearchText(value);
    const filtered = applyFiltersAndSearch(rowData, activeFilter, value);
    setFilteredData(filtered);
  };

  const onSearchChange = (e) => {
    const value = e.target.value;
    setSearchText(value);
    const filtered = applyFiltersAndSearch(rowData, activeFilter, value);
    setFilteredData(filtered);
  };

  const [columnDefs] = useState([
    {
      headerName: "Patient Name",
      field: "patientName",
      floatingFilter: true,
      width: 200,
      minWidth: 200,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps cursors head_td "
            onClick={() => openPatientOverView(params)}
            style={{ margin: 0 }}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Bal 0-30",
      field: "ins0to30",
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        return (
          <p className="" style={{ margin: 0 }}>
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Bal 31-60",
      field: "ins30to60",
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        return (
          <p className="" style={{ margin: 0 }}>
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Bal 61-90",
      field: "ins60to90",
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        return (
          <p className="" style={{ margin: 0 }}>
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Bal Over 90",
      field: "insOver90",
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        return (
          <p className="" style={{ margin: 0 }}>
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Total Bal",
      field: "total",
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        return (
          <p className="" style={{ margin: 0 }}>
            {params.value}
          </p>
        );
      },
    },
  ]);

  const applyFiltersAndSearch = (data, filterType, searchQuery) => {
    // First apply the +ve/-ve/all filter
    // let filtered = filterData(data, filterType);

    // Then apply search if there's a search query
    if (searchQuery && searchQuery.trim() !== "") {
      const searchLower = searchQuery.toLowerCase().trim();
      data = data.filter(
        (row) =>
          row.patientName && row.patientName.toLowerCase().includes(searchLower)
      );
    }

    return data;
  };

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
  };
  const totalRow = (api, data) => {
    if (!Array.isArray(data) || data.length === 0) {
      api.setPinnedBottomRowData([]);
      return;
    }

    const calcTotalCols = [
      "ins0to30",
      "ins30to60",
      "ins60to90",
      "insOver90",
      "total",
    ];

    // helper: safely convert to number (handles commas, $ symbols, parentheses)
    const toNumber = (val) => {
      if (val === null || val === undefined || val === "") return NaN;
      if (typeof val === "number" && isFinite(val)) return val;

      let s = String(val).trim();
      if (/^\(.*\)$/.test(s)) s = "-" + s.replace(/^\(|\)$/g, ""); // handle (123)
      s = s.replace(/[, ]+/g, "").replace(/[^\d.\-]/g, ""); // remove commas, symbols
      const n = parseFloat(s);
      return isNaN(n) ? NaN : n;
    };

    const totalRowObj = {};
    const averageRowObj = {};
    totalRowObj["patientName"] = "TOTAL";
    averageRowObj["patientName"] = "AVERAGE";

    calcTotalCols.forEach((col) => {
      let total = 0;
      let count = 0;

      data.forEach((line) => {
        const num = toNumber(line[col]);
        if (!isNaN(num)) {
          total += num;
          count++;
        }
      });

      totalRowObj[col] = Number(total.toFixed(2));
      averageRowObj[col] = count > 0 ? Number((total / count).toFixed(2)) : 0;
    });

    api.setPinnedBottomRowData([totalRowObj, averageRowObj]);
  };

  const onGridReady = (params) => {
    if (filteredData && filteredData.length > 0) {
      totalRow(params.api, filteredData);
    }
  };

  useEffect(() => {
    const patients = arClaimData?.patients || [];
    setRowData(patients);
    const filtered = applyFiltersAndSearch(patients, activeFilter, searchText);
    setFilteredData(filtered);
  }, [arClaimData]);

  // Update filtered data when activeFilter, rowData, or searchText changes
  useEffect(() => {
    const filtered = applyFiltersAndSearch(rowData, activeFilter, searchText);
    setFilteredData(filtered);

    // Update totals if grid is ready
    if (gridRef.current?.api && filtered.length > 0) {
      totalRow(gridRef.current.api, filtered);
    }
  }, [activeFilter, rowData, searchText]);
  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Financial Cliam Modal Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: "Claims Data.csv",
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, []);
  return (
    <>
      <div className="mt-6">
        <div className="mb-3">
          <h5 className="text_color">Claims Data</h5>

          <Card className="p-3 mt-3">
            <div className="d-flex justify-content-between align-items-center">
              <strong className="mb-3">Open Claims Avg Age</strong>

              <Dropdown
                placement="topRight"
                arrow
                trigger={["click"]}
                overlay={() => (
                  <Menu
                    items={[
                      {
                        label: (
                          <div
                            onClick={() => navigate("/dashboard/Goal-Settings")}
                          >
                            Set Goal
                          </div>
                        ),
                        key: "0",
                      },
                      { label: <span>Add to Home Page</span>, key: "1" },
                      { label: <span>Show Detail Panel</span>, key: "3" },
                      {
                        label: (
                          <div onClick={() => helpMsg(claimsDataHelpText)}>
                            Help
                          </div>
                        ),
                        key: "4",
                      },
                    ]}
                  />
                )}
              >
                <BsThreeDots className="text_color hover_dots" />
              </Dropdown>
            </div>

            <div className="d-flex justify-content-between align-items-center">
              {/* Statistics Card */}
              <div
                className="d-flex gap-4 p-3 bg-light rounded"
                style={{ flex: 1, maxWidth: "400px" }}
              >
                <div className="text-center" style={{ flex: 1 }}>
                  <div className="text-muted small mb-1 d-flex justify-content-between">
                    Open Claims Avg Age
                    <Dropdown
                      placement="topRight"
                      arrow
                      trigger={["click"]}
                      overlay={() => (
                        <Menu
                          items={[
                            {
                              label: (
                                <div
                                  onClick={() =>
                                    navigate("/dashboard/Goal-Settings")
                                  }
                                >
                                  Set Goal
                                </div>
                              ),
                              key: "0",
                            },
                            { label: <span>Add to Home Page</span>, key: "1" },
                            { label: <span>Show Detail Panel</span>, key: "3" },
                            {
                              label: (
                                <div
                                  onClick={() =>
                                    helpMsg(openClaimsAvgAgeHelpText)
                                  }
                                >
                                  Help
                                </div>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color hover_dots" />
                    </Dropdown>
                  </div>

                  <div className="fw-bold" style={{ fontSize: "24px" }}>
                    <span className="d-flex justify-content-center ">
                      {/* $<h4 className="amt_data">XXXX</h4> */}
                      <div
                        style={{
                          fontSize: "20px",
                          fontWeight: "600",
                          color: "#262626",
                        }}
                      >
                        {" "}
                        {isLoadingarClaimData ? (
                          <Loader paramsHeight={10} />
                        ) : (
                          <> {arClaimData?.totalsAndAverages?.avgAge || 0}</>
                        )}
                      </div>
                    </span>
                  </div>
                </div>
                <div className="border-start"></div>
                <div className="text-center" style={{ flex: 1 }}>
                  <div className="text-muted small mb-1">
                    No. of Open Claims
                  </div>
                  <div className="fw-bold" style={{ fontSize: "24px" }}>
                    <span className="d-flex justify-content-center ">
                      {/* $<h4 className="amt_data">XXXX</h4> */}
                      <div
                        style={{
                          fontSize: "20px",
                          fontWeight: "600",
                          color: "#262626",
                        }}
                      >
                        {" "}
                        {isLoadingarClaimData ? (
                          <Loader paramsHeight={10} />
                        ) : (
                          <>
                            {" "}
                            {arClaimData?.totalsAndAverages?.totalOpenClaims ||
                              0}
                          </>
                        )}
                      </div>
                    </span>
                  </div>
                </div>
              </div>

              {/* Export Button */}
              <div>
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
            </div>
            <div className="d-flex justify-content-between mt-4">
              <div></div>
              <div className="search_wrapper">
                <Input
                  placeholder="Search patient name"
                  onSearch={onSearch}
                  onChange={onSearchChange}
                  allowClear
                  value={searchText}
                  style={{
                    borderRadius: "999px",
                    padding: "6px 16px",
                    height: "36px",
                    border: "1px solid #d9d9d9",
                  }}
                />
              </div>
            </div>
            {isLoadingarClaimData ? (
              <div className="mt-0" style={{ height: "80vh", width: "100%" }}>
                {" "}
                <Skeleton
                  count={12}
                  style={{ height: "3rem" }}
                  baseColor="#f7f7f7"
                  highlightColor="#D4D4D8"
                  width="100%"
                />
              </div>
            ) : (
              <div
                className="ag-theme-alpine mt-1"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
              >
                <AgGridReact
                  ref={gridRef}
                  rowData={filteredData}
                  columnDefs={columnDefs}
                  defaultColDef={defaultColDef}
                  animateRows={true}
                  rowSelection="multiple"
                  onGridReady={onGridReady}
                  enableBrowserTooltips={true}
                  pagination={true}
                  paginationPageSize={50}
                  debounceVerticalScrollbar={true}
                  gridOptions={{
                    getRowStyle: (params) =>
                      params.node.rowPinned
                        ? {
                            fontWeight: 500,
                            background: "rgb(209 209 209)",
                            color: "#000",
                          }
                        : {},
                  }}
                />
              </div>
            )}
          </Card>
        </div>
      </div>

      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />
    </>
  );
};

export default FinancialCliamModal;
