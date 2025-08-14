import React, { useCallback, useContext } from "react";

import { useDispatch, useSelector } from "react-redux";
import { useRef } from "react";
import { useEffect } from "react";
import { useState } from "react";
import Skeleton from "react-loading-skeleton";
import { AgGridReact } from "ag-grid-react";
import moment from "moment";
import { fetchAudittrailData } from "../../../redux/PracticeIQSlice/PracticeIQSlice";
import Grid from "../ModalGrid";


const AuditTrail = ({ patientOverViewData }) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);

  const { audittrailData, isLoadingaudittrail } = useSelector(
    (state) => state.practiceIQList
  );
  // console.log("audittrailData", audittrailData);
  useEffect(() => {
    dispatch(
      fetchAudittrailData({
        patientOverViewData: patientOverViewData,
      })
    );
  }, [patientOverViewData]);

  const [columnDefs] = useState([
    {
      headerName: "User Name",
      field: "userName",
      width: 140,
      minWidth: 190,
      cellRenderer: function (params) {
        return <p className="  cursors head_td">{params.value}</p>;
      },
    },

    {
      headerName: "Description",
      field: "description",
      width: 550,
      minWidth: 550,
      cellRenderer: function (params) {
        return <p className="  cursors head_td">{params.value}</p>;
      },
    },

    {
      headerName: "Ip Address",
      field: "ipAddress",
      width: 120,
      minWidth: 190,
      cellRenderer: function (params) {
        return <p className="  cursors head_td">{params.value}</p>;
      },
    },
    {
      headerName: "Activity",
      field: "activity",
      width: 200,
      minWidth: 210,
      cellRenderer: function (params) {
        return (
          <p className="  cursors head_td">
            {" "}
            {moment(params.value).format("MM-DD-YYYY h:mm A")}
          </p>
        );
      },
    },
    {
      headerName: "",
      field: "",

      filter: false,
      floatingFilter: false,
      suppressMenu: true,
      cellRenderer: function (params) {
        return <p> </p>;
      },
    },
  ]);
  const onGridReady = (params) => {
    gridRef.current.api = params.api;
    gridRef.current.columnApi = params.columnApi;

    if (Array.isArray(audittrailData)) {
      setRowData(audittrailData);
    } else {
      setRowData([]); // fallback to empty array
    }
  };
  const onSelectionChanged = useCallback(() => {
    const api = gridRef.current?.api;
    if (!api) return;

    const selectedNodes = api.getSelectedNodes();

    api.refreshCells({ force: true });
  }, []);

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
    suppressRowTransform: true,
  };

  useEffect(() => {
    if (Array.isArray(audittrailData)) {
      setRowData(audittrailData);
    } else {
      setRowData([]); // fallback to empty array
    }
  }, [audittrailData]);

  return (
    <div>
      {isLoadingaudittrail ? (
        <div className="mt-2" style={{ height: "80vh", width: "100%" }}>
          <Skeleton
            count={15}
            style={{ height: "2rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        </div>
      ) : (
        <div
          className="ag-theme-alpine"
          style={{ height: "100vh", width: "100%" }}
        >
          <Grid
            onGridReady={onGridReady}
            
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={ isLoadingaudittrail
            }
            rowSelection="multiple"
            ref={gridRef}
            onSelectionChanged={onSelectionChanged}
            suppressRowClickSelection={true}
          />
        </div>
      )}
    </div>
  );
};

export default AuditTrail;
