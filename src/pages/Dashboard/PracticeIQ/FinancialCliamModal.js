import React, { useEffect, useState } from "react";
import { Dropdown, Menu, Progress } from "antd";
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

  //   console.log("arClaimData", arDetailData);

  // const[rowData,setRowData]=useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [filteredData, setFilteredData] = useState([]);
  const [ARurrentShow, setARurrentShow] = useState(false);

  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    dispatch(fetchArClaimData({ inputFields }));
  }, [inputFields]);

  const openPatientOverView = (params) => {
    // console.log("params?.data?", params?.data);
    setPatientOverViewData(params?.data?.id);

    setPatientInputFields(params?.data?.id);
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

  // useEffect(() => {
  //    { window.location.pathname === "/dashboard/financial" && dispatch(fetchFinancialBasic({ startDate, endDate, inputFields })) }
  // }, [])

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
        // console.log("cellRenderer params:", params);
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
        (row) => row.patName && row.patName.toLowerCase().includes(searchLower)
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
      // Filter rows where balTotal is positive
      return data
        .filter((row) => row.balTotal > 0)
        .map((row) => {
          // For each row, only show positive values in columns
          return {
            ...row,
            bal_0_30: row.bal_0_30 > 0 ? row.bal_0_30 : 0,
            bal_31_60: row.bal_31_60 > 0 ? row.bal_31_60 : 0,
            bal_61_90: row.bal_61_90 > 0 ? row.bal_61_90 : 0,
            balOver90: row.balOver90 > 0 ? row.balOver90 : 0,
            balTotal: row.balTotal > 0 ? row.balTotal : 0,
          };
        });
    } else if (filterType === "negative") {
      // Filter rows where balTotal is negative
      return data
        .filter((row) => row.balTotal < 0)
        .map((row) => {
          // For each row, only show negative values in columns
          return {
            ...row,
            bal_0_30: row.bal_0_30 < 0 ? row.bal_0_30 : 0,
            bal_31_60: row.bal_31_60 < 0 ? row.bal_31_60 : 0,
            bal_61_90: row.bal_61_90 < 0 ? row.bal_61_90 : 0,
            balOver90: row.balOver90 < 0 ? row.balOver90 : 0,
            balTotal: row.balTotal < 0 ? row.balTotal : 0,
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
    // console.log("TotalRow called with data length:", data?.length);

    if (!data || data.length === 0) {
      api.setPinnedBottomRowData([]);
      return;
    }

    let totalRow = {};
    let averageRow = {};
    const calcTotalCols = [
      "bal_0_30",
      "bal_31_60",
      "bal_61_90",
      "balOver90",
      "balTotal",
    ];

    calcTotalCols.forEach((column) => {
      totalRow[column] = 0;
      averageRow[column] = 0;
    });

    totalRow["patName"] = "TOTAL";
    averageRow["patName"] = "AVERAGE";

    const rowCount = data.length;

    calcTotalCols.forEach((column) => {
      data.forEach((line) => {
        totalRow[column] += line[column] || 0;
      });
      totalRow[column] = parseFloat(totalRow[column].toFixed(2));
      averageRow[column] = parseFloat((totalRow[column] / rowCount).toFixed(2));
    });

    // console.log("Setting pinned rows:", [totalRow, averageRow]);
    api.setPinnedBottomRowData([totalRow, averageRow]);
  };

  const onGridReady = (params) => {
    // console.log("Grid Ready - Params:", params);
    // console.log("Filtered Data:", filteredData);
    if (filteredData && filteredData.length > 0) {
      totalRow(params.api, filteredData);
    }
  };

  useEffect(() => {
    const patients = arClaimData?.patients || [];
    // console.log("patients", patients);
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
        {/* ------------------------Claims Data------------------------ */}
        <div className="mb-3">
          {/* <h5 className="text_color">Claims Data</h5> */}
          <div className="open_claims_wrapper"></div>

          <Card className="p-3 mt-3">
            <strong className="mb-3">Open Claims Summary</strong>
            <div
              className="d-flex justify-content-between financial_box"
              style={{ width: "50%" }}
            >
              {/* <div className="financial_text">
                  <h5 className=" text_color">Unsubmitted</h5>
                  <h5 className="text-center">63</h5>
                  <ProgressBar
                    now={75}
                    label={`${75}%`}
                    className="my-2"
                    style={{ height: "0.6rem" }}
                  />
                </div>
                <div className="financial_text">
                  <h5 className=" text_color">Unsubmitted $</h5>
                  <h5 className="text-center">$4163</h5>
                  <ProgressBar
                    now={75}
                    label={`${75}%`}
                    className="my-2"
                    style={{ height: "0.6rem" }}
                  />
                </div> */}
            </div>
            <div className="d-flex justify-content-between mt-4">
              {/* <Dropdown
                  placement="rightTop"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Campaigns</span>, key: "0" },
                        { label: <span>Tasks</span>, key: "1" },
                      ]}
                    />
                  )}
                >
                  <Button className="addOne mb-2" style={{ width: "115px" }}>
                    <strong>Create +</strong>
                  </Button>
                </Dropdown> */}
              <div></div>
              <div className="search_wrapper">
                <Search
                  placeholder="Search patient name"
                  onSearch={onSearch}
                  onChange={onSearchChange}
                  allowClear
                  value={searchText}
                />
              </div>
            </div>
            <div
              className="ag-theme-alpine mt-1"
              style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
            >
              <AgGridReact
                ref={gridRef}
                rowData={rowData}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                animateRows={true}
                rowSelection="multiple"
                onGridReady={onGridReady}
                enableBrowserTooltips={true}
                pagination={true}
                paginationPageSize={50}
                debounceVerticalScrollbar={true}
                // paginationAutoPageSize={true}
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
