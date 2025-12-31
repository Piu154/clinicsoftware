import React, { useCallback, useEffect, useRef, useState } from "react";
import { Card, Button, Dropdown, Menu, Input } from "antd";
import { AgGridReact } from "ag-grid-react";
import { useSelector } from "react-redux";
import moment from "moment";

const { Search } = Input;

const PatientSeen = () => {
  const [rowData, setRowData] = useState([]);
  const gridRef = useRef();
  const { PatientSeenData, isLoadingPatientSeen } = useSelector(
    (state) => state.PatientSeenSlices
  );
  //   const onSearch = (value) => console.log(value);
  // console.log("PatientSeenData", PatientSeenData);
  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "name",
      width: 250,
      cellRenderer: (params) => (
        <p className="ag_grid_caps cursors head_td">{params.value}</p>
      ),
    },
    {
      headerName: "Services",
      field: "services",
      width: 180,
    },
    {
      headerName: "Next Appmnt",
      field: "nextAppt",
      width: 150,
      cellRenderer: function (params) {
        return (
          <p className=" ">
            {moment(params.value).format("MM-DD-YYYY") || "..."}
          </p>
        );
      },
    },
    {
      headerName: "Amount",
      field: "amount",
      width: 120,
      cellRenderer: (params) =>
        params.value?.toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
        }),
    },
    {
      headerName: "Cell No.",
      field: "wirelessPhone",
      width: 180,
    },
    {
      headerName: "Home No.",
      field: "phoneNumber",
      width: 180,
    },
  ]);

  const gridOptions = {
    columnDefs: columnDefs,
    defaultColDef: {
      filter: true,
      flex: 1,
      minWidth: 150,
      resizable: true,
      sortable: true,
      floatingFilter: true,
    },
  };
  useEffect(() => {
    if (PatientSeenData?.data?.patients) {
      setRowData(PatientSeenData.data.patients);
    }
  }, [PatientSeenData]);

  const onSearch = (value) => {
    if (gridRef.current) {
      gridRef.current.api.setQuickFilter(value);
    }
  };
  const onGridReady = (params) => {
    // setRowData(paymentDetailsList);
  };

  return (
    <>
      <strong>Patients Seen</strong>

      <div className="d-flex justify-content-between mt-4">
        <Dropdown
          placement="rightTop"
          arrow
          trigger={["click"]}
          menu={{
            items: [
              { label: "Campaigns", key: "0" },
              { label: "Tasks", key: "1" },
            ],
          }}
        >
          <Button size="small">Filter</Button>
        </Dropdown>

        <Search
          placeholder="Search patient, service, phone..."
          onSearch={onSearch}
          onChange={(e) => onSearch(e.target.value)}
          style={{ width: 220 }}
          className="patient-search"
        />
      </div>

      <div
        className="ag-theme-alpine mt-1"
        style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
      >
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnDefs}
          animateRows={true}
          rowSelection="multiple"
          onGridReady={onGridReady}
          enableBrowserTooltips={true}
          pagination={true}
          paginationPageSize={50}
          debounceVerticalScrollbar={true}
          gridOptions={gridOptions}
          // paginationAutoPageSize={true}
        />
      </div>
    </>
  );
};

export default PatientSeen;
