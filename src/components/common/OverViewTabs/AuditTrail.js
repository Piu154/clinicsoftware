import React, { useContext } from "react";

import { useDispatch, useSelector } from "react-redux";
import { useRef } from "react";
import { useEffect } from "react";
import { useState } from "react";
import Skeleton from "react-loading-skeleton";
import { AgGridReact } from "ag-grid-react";
import moment from "moment";
import { fetchAudittrailData } from "../../../redux/PracticeIQSlice/PracticeIQSlice";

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
      maxWidth: 190,
      cellRenderer: function (params) {
        return <p className="  cursors head_td">{params.value}</p>;
      },
    },

    {
      headerName: "Description",
      field: "description",
      width: 450,
      maxWidth: 450,
      cellRenderer: function (params) {
        return <p className="  cursors head_td">{params.value}</p>;
      },
    },

    {
      headerName: "Ip Address",
      field: "ipAddress",
      width: 120,
      maxWidth: 190,
      cellRenderer: function (params) {
        return <p className="  cursors head_td">{params.value}</p>;
      },
    },
    {
      headerName: "Activity",
      field: "activity",
      width: 200,
      maxWidth: 210,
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

  const gridOptions = {
    columnDefs: columnDefs,
    defaultColDef: {
      filter: true,
      flex: 1,
      minWidth: 200,
      resizable: true,
      sortable: true,
      floatingFilter: true,
    },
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
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            animateRows={true}
            rowSelection="multiple"
            enableBrowserTooltips={true}
            pagination={true}
            paginationPageSize={50}
            debounceVerticalScrollbar={true}
            gridOptions={gridOptions}
            // paginationAutoPageSize={true}
          />
        </div>
      )}
    </div>
  );
};

export default AuditTrail;
