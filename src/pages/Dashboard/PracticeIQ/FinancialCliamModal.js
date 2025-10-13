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

const FinancialCliamModal = () => {
  const dispatch = useDispatch();

  const {
    arDetailData,
    isLoadingarDetailData,
    arClaimData,
    isLoadingarClaimData,
  } = useSelector((state) => state.financialArSlices);
  const { inputFields, inputFieldsValue, setPatientInputFields } =
    useContext(Context);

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
    let filtered = filterData(data, filterType);

    // Then apply search if there's a search query
    if (searchQuery && searchQuery.trim() !== "") {
      const searchLower = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (row) =>
          row.patientName && row.patientName.toLowerCase().includes(searchLower)
      );
    }

    return filtered;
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

  const filterData = (data, filterType) => {
    if (filterType === "all") {
      return data;
    } else if (filterType === "positive") {
      // Filter rows where total is positive
      return data
        .filter((row) => row.total > 0)
        .map((row) => {
          // For each row, only show positive values in columns
          return {
            ...row,
            ins0to30: row.ins0to30 > 0 ? row.ins0to30 : 0,
            ins30to60: row.ins30to60 > 0 ? row.ins30to60 : 0,
            ins60to90: row.ins60to90 > 0 ? row.ins60to90 : 0,
            insOver90: row.insOver90 > 0 ? row.insOver90 : 0,
            total: row.total > 0 ? row.total : 0,
          };
        });
    } else if (filterType === "negative") {
      // Filter rows where total is negative
      return data
        .filter((row) => row.total < 0)
        .map((row) => {
          // For each row, only show negative values in columns
          return {
            ...row,
            ins0to30: row.ins0to30 < 0 ? row.ins0to30 : 0,
            ins30to60: row.ins30to60 < 0 ? row.ins30to60 : 0,
            ins60to90: row.ins60to90 < 0 ? row.ins60to90 : 0,
            insOver90: row.insOver90 < 0 ? row.insOver90 : 0,
            total: row.total < 0 ? row.total : 0,
          };
        });
    }
    return data;
  };

  const handleFilterClick = (filterKey) => {
    setActiveFilter(filterKey);
    const filtered = applyFiltersAndSearch(rowData, filterKey, searchText);
    setFilteredData(filtered);
  };

  const totalRow = (api, data) => {
    if (!data || data.length === 0) {
      api.setPinnedBottomRowData([]);
      return;
    }

    let totalRow = {};
    let averageRow = {};
    const calcTotalCols = [
      "ins0to30",
      "ins30to60",
      "ins60to90",
      "insOver90",
      "total",
    ];

    calcTotalCols.forEach((column) => {
      totalRow[column] = 0;
      averageRow[column] = 0;
    });

    totalRow["patientName"] = "TOTAL";
    averageRow["patientName"] = "AVERAGE";

    const rowCount = data.length;

    calcTotalCols.forEach((column) => {
      data.forEach((line) => {
        const value = parseFloat(line[column]) || 0;
        totalRow[column] += value;
      });
      totalRow[column] = parseFloat(totalRow[column].toFixed(2));
      averageRow[column] = parseFloat((totalRow[column] / rowCount).toFixed(2));
    });

    api.setPinnedBottomRowData([totalRow, averageRow]);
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

            <div
              className="d-flex justify-content-between financial_box"
              style={{ width: "50%" }}
            ></div>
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
