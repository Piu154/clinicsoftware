import React, { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Card, Button, Dropdown, Menu, Input } from "antd";
import { AgGridReact } from "ag-grid-react";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import { FaFileDownload } from "react-icons/fa";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";

const { Search } = Input;

const PatientSeen = () => {
  const [rowData, setRowData] = useState([]);
  const dispatch = useDispatch();
  const gridRef = useRef();
  const { PatientSeenData, isLoadingPatientSeen } = useSelector(
    (state) => state.PatientSeenSlices
  );
  const { inputFieldsValue, inputFields, startDate, endDate,setPatientInputFields, } =
      useContext(Context);
 const [patientOverViewData, setPatientOverViewData] = useState([]);
      const [patientOverViewModal, setPatientOverViewModal] = useState(false);
        useEffect(() => {
          
            dispatch(
              audittrial({
                clinicId: inputFields, // if you need clinic id
                comment: `Details of patient seen on Doctor page for ${startDate} to ${endDate}`,
              })
            );
          
        }, [startDate, endDate, inputFields]);
         const openPatientOverView = (params) => {
          // console.log("params?.data?", params?.data);
          setPatientOverViewData(params?.data?.id);
      
          setPatientInputFields(params?.data?.id);
          setPatientOverViewModal(true);
        };
      
  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "name",
      width: 250,
      cellRenderer: (params) => (
        <p className="ag_grid_caps cursors head_td" onClick={() => openPatientOverView(params)}>{params.value}</p>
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
  cellRenderer: (params) => {
    const value = params.value;
    if (!value) return <p className="m-0"></p>;

    const date = moment(value);


    if (!date.isValid()) return <p className="m-0"></p>;

    return (
      <p className="m-0">
        {date.format("MM-DD-YYYY")}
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
  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Patient Seen Excel exported : ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Patient seen.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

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
{/* <div className="d-flex justify-content-end mt-2 mr-3">
          {rowData && rowData.length > 0 && (
            <Button
              onClick={onBtnExport}
              className="d-flex exportBtn align-items-center "
            >
              Export
              <FaFileDownload className="mx-1" />
            </Button>
          )}
        </div> */}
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
         <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />
    </>
  );
};

export default PatientSeen;
