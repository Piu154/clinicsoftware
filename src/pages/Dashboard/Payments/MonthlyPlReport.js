import React, { useCallback, useRef, useState } from "react";
import { Button } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { Skeleton } from "antd";
import { AgGridReact } from "ag-grid-react";

const MonthlyPlReport = () => {
  const [rowData, setRowData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [columnDefs] = useState([
    {
      headerName: "Date",
      // field: "howHeard",
      filter: false,
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps">{}</p>;
      },
    },
    {
      headerName: "Day",
      field: "",
      // filter: "agDateColumnFilter",
      // filterParams: dateFilterParams,
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps">{}</p>;
      },
    },
    {
      headerName: "Production",
      field: "",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps">{}</p>;
      },
    },
    {
      headerName: "Scheduled",
      field: "",
      width: 130,
      minWidth: 180,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps">{}</p>;
      },
    },
    {
      headerName: "Adjustment",
      field: "",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps  ">{}</p>;
      },
    },
    {
      headerName: "Write-off",
      field: "",
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        return <p className="  ">{}</p>;
      },
    },
    {
      headerName: "Total Prod",
      field: "",
      width: 100,
      hide: true,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps head_td">{}</p>;
      },
    },
    {
      headerName: "Pt Income",
      field: "",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps">{}</p>;
      },
    },
    {
      headerName: "Unearned Pt Income",
      field: "",
      width: 150,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps">{}</p>;
      },
    },
    {
      headerName: "Ins Income",
      field: "",
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps">{params.value}</p>;
      },
    },
    {
      headerName: "Total Income",
      field: "",
      width: 150,
      minWidth: 140,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps">{}</p>;
      },
    },
  ]);

  const gridRef = useRef();
  const onBtnExport = useCallback(() => {
    const params = {
      fileName: "MonthlyP&LReport.csv",
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, []);
  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    domLayout: "autoHeight",
    minWidth: 100,
    getRowHeight: () => 50,
  };
  const onGridReady = (params) => {
    // setRowData(allData);
  };

  return (
    <>
      <div>
        <div className="d-flex justify-content-end">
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
        <div className="px-1 py-2 mt-2 shadow-lg bg-light rounded  position-relative">
          <div className="m-2 d-flex justify-content-between align-items-center">
            <FilterDashboard />
            {/* clinic Filter */}
          </div>
          {isLoading ? (
            <div className="mt-2" style={{ height: "80vh", width: "100%" }}>
              {" "}
              <Skeleton
                count={15}
                style={{ height: "3rem" }}
                baseColor="#f7f7f7"
                highlightColor="#D4D4D8"
                width="100%"
              />
            </div>
          ) : (
            <div
              className="ag-theme-alpine mt-1"
              style={{ height: "80vh", width: "100%" }}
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
              />{" "}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MonthlyPlReport;
