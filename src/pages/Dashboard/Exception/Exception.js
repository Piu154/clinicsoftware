import React, { useContext, useEffect, useState, useRef } from "react";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import Grid from "../../../components/common/ModalGrid";
import { useDispatch, useSelector } from "react-redux";

import { Context } from "../../../components/common/AppCentralisedDataStore";
import moment from "moment";

const Exception = () => {
  const gridRef = useRef();

  const [rowData, setRowData] = useState();
  const { inputFields, startDate, endDate, setDefaultDate } =
    useContext(Context);
  const { exceptionData, isLoadingException } = useSelector(
    (state) => state.ExceptionSlices
  );
  // console.log('exceptionData :>> ', exceptionData);

  const columnDefs = [
    // {
    //   headerName: 'Date',
    //   field: 'createdDate',
    //   floatingFilter: true,
    //   width: 180,
    //   minWidth: 100,
    //   cellRenderer: function (params) {
    //     return (
    //       <p className='ag_grid_caps'>
    //         {params.value === null
    //           ? '...'
    //           : moment(new Date(params.value)).format('MM-DD-YYYY  hh:mm A')}
    //       </p>
    //     );
    //   },
    // },

    // {
    //   headerName: 'Id',
    //   field: 'id',
    //   floatingFilter: true,
    //   width: 40,
    //   minWidth: 30,
    //   cellRenderer: function (params) {
    //     return <p className='ag_grid_caps cursors head_td '>{params.value}</p>;
    //   },
    // },
    // {
    //   headerName: 'Logged By',
    //   field: 'loggedBy',
    //   floatingFilter: true,
    //   width: 40,
    //   minWidth: 30,
    //   cellRenderer: function (params) {
    //     return <p className='ag_grid_caps cursors head_td '>{params.value}</p>;
    //   },
    // },
    {
      headerName: "Exception",
      field: "exception",
      cellStyle: { wordBreak: "normal" },
      wrapText: true,
      autoHeight: true,
      cellRenderer: function (params) {
        return (
          <div className="cell_wrap_wrap custom-cell">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap", // helps with mobile layout
              }}
            >
              <p
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginRight: "1rem",
                }}
              >
                <span
                  className="text-primary custom-cell"
                  style={{ fontWeight: "bold" }}
                >
                  ID:{" "}
                </span>
                <span className="text-primary ml-1 custom-cell">
                  {params.data.id}
                </span>
              </p>

              <p
                style={{
                  marginRight: "1rem",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <span
                  className="text-primary custom-cell"
                  style={{ fontWeight: "bold" }}
                >
                  Date:{" "}
                </span>
                <span className="text-primary ml-1 custom-cell">
                  {moment(params.data.createdDate).format("MM-DD-YYYY hh:mm A")}
                </span>
              </p>

              <p style={{ display: "flex", alignItems: "center" }}>
                <span
                  className="text-primary custom-cell"
                  style={{ fontWeight: "bold" }}
                >
                  Logged By:{" "}
                </span>
                <span className="text-primary ml-1 custom-cell">
                  {params.data.loggedBy}
                </span>
              </p>
            </div>
            <p>{params.value}</p>
          </div>
        );
      },
    },
  ];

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
    setRowData(exceptionData);
  };

  return (
    <div className="my-2">
      <FilterDashboard />
      <Grid
        onGridReady={onGridReady}
        columnDefs={columnDefs}
        rowData={rowData}
        gridRef={gridRef}
        defaultColDef={defaultColDef}
        isLoading={isLoadingException}
        setRowData={setRowData}
      />
    </div>
  );
};

export default Exception;
