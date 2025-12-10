import React, { useCallback, useContext, useRef, useState } from "react";
import { Button } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import Grid from "../../../../components/common/ModalGrid";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { useDispatch, useSelector } from "react-redux";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";

const ProductionLeader = () => {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);
  const { doctorDashBoard, isLoadingdoctorDashBoard } = useSelector(
    (state) => state.doctorSlice
  );

  const dispatch = useDispatch();
  // console.log("doctorDashBoard", doctorDashBoard);

  const [columnDefs] = useState([
    {
      headerName: "Provider Name",
      field: "providerName",
      floatingFilter: true,
      width: 300,
      minWidth: 250,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors head_td ">{params.value}</p>;
      },
    },
    {
      headerName: "Total",
      field: "total",
      width: 100,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors head_td ">
            {params.value.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        );
      },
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
    // gridApi = params.api;
    setRowData(doctorDashBoard);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Production Leadernoard Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Gross.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <div className="mt-3">
      {/* <h5 className='mr-auto mt-5'>Production Details</h5>

      <div className='d-flex justify-content-end mt-2 mr-0'>
        {rowData && rowData.length > 0 && (
          <Button
            onClick={onBtnExport}
            className='d-flex exportBtn align-items-center '
          >
            Export
            <FaFileDownload className='mx-1' />
          </Button>
        )}
      </div> */}
      <div className="d-flex align-items-center justify-content-between mt-5 mx-3 mb-3">
        <div className="d-flex align-items-center">
          <h5 className="me-2">Production Leaderboard</h5>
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
      <Grid
        onGridReady={onGridReady}
        columnDefs={columnDefs}
        rowData={rowData}
        gridRef={gridRef}
        defaultColDef={defaultColDef}
        isLoading={isLoadingdoctorDashBoard}
        setRowData={setRowData}
      />
    </div>
  );
};

export default ProductionLeader;
