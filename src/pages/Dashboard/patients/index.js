import React, { useCallback, useContext, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { BiEditAlt } from "react-icons/bi";
import { Tooltip } from "antd";
import EditPatientsModal from "./editPatientsModal";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import Skeleton from "react-loading-skeleton";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { FaFileDownload } from "react-icons/fa";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
// const patientsList = [
//   {
//     firstName: "Ripon",
//     lastName: "Haldar",
//     email: "miku@gmail.com",
//     DOB: "08/31/2022",
//     address: "Kolkata",
//     city: "Kolkata",
//     zipCode: "222458",
//     active: true,
//     cDate: "08/31/2022",
//   },
// ];
const Patients = () => {
  const gridRef = useRef();
  const navigation = useNavigate();
  const [rowData, setRowData] = useState([]);
  const { patientsList, isLoading } = useSelector(
    (state) => state.patientsList
  );
  const { inputFieldsValue, inputFields, setPatientInputFields } =
    useContext(Context);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const PatientDetailsView = (params) => {
    navigation("/dashboard/patients/patient-Details", { state: params.data });
  };
  // const [activeTab, setActiveDay] = useState("Tab1");
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [modifyData, setModifyData] = useState({});
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const isMobile = window.innerWidth <= 768;
  const handelEditShow = (params) => {
    setModifyData(params.data);
    setShow(true);
  };
  // const showModal=(params)=>{
  //   // console.log("params",params)
  //   setSearchPatientOverviewModal(true);
  //   setPatientInputFields(params)

  // }
  const openPatientOverView = (params) => {
    // console.log("params", params);
    setPatientOverViewData(params?.data?.id);
    setPatientInputFields(params?.data?.id);
    setPatientOverViewModal(true);
  };

  const [columnDefs] = useState([
    {
      headerName: "Name",
      field: "name",
      width: isMobile ? 100 : 190,
      minWidth: isMobile ? 100 : 190,

      cellRenderer: function (params) {
        // console.log("params",params)
        return (
          <p
            className="ag_grid_caps cursors head_td "
            onClick={() => openPatientOverView(params)}

            // onClick={()=>showModal(params?.data?.id)}
          >
            {params.value}
          </p>
        );
      },
    },

    {
      headerName: "Email",
      field: "email",
      width: isMobile ? 150 : 100,
      minWidth: isMobile ? 150 : 250,

      cellRenderer: function (params) {
        return <p className="lowercase_email ">{params.value}</p>;
      },
    },
    {
      headerName: "Phone Number",
      field: "phoneNumber",
      width: isMobile ? 130 : 80,
      minWidth: isMobile ? 130 : 200,

      cellRenderer: function (params) {
        return <p className="lowercase_email ">{params.value}</p>;
      },
    },
    {
      headerName: "City",
      field: "city",
      // hide: true,
      width: isMobile ? 100 : 100,
      minWidth: isMobile ? 100 : 150,

      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps ag_provider_name_cell">{params.value}</p>
        );
      },
    },
    {
      headerName: "State",
      field: "state",
      hide: true,
      width: isMobile ? 100 : 100,
      minWidth: isMobile ? 100 : 150,

      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    {
      headerName: "Date of Birth",
      field: "birthdate",
      width: isMobile ? 120 : 100,
      minWidth: isMobile ? 120 : 150,

      cellRenderer: function (params) {
        return (
          <p className="  ">
            {moment(new Date(params.value)).format("MM-DD-YYYY")}
          </p>
        );
      },
    },
    {
      headerName: "ZIP Code ",
      field: "zipCode",
      width: isMobile ? 105 : 100,
      minWidth: isMobile ? 105 : 150,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors ag_provider_name_cell">
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Created On",
      field: "createdOn",
      width: isMobile ? 120 : 120,
      minWidth: isMobile ? 120 : 170,

      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors ag_provider_name_cell">
            {moment(new Date(params.value)).format("MM-DD-YYYY")}
          </p>
        );
      },
    },
    {
      headerName: "Actions ",
      width: isMobile ? 110 : 100,
      minWidth: isMobile ? 110 : 150,

      cellRenderer: function (params) {
        return (
          <div className="ag_grid_caps   ">
            <Tooltip placement="right" title="Edit Patient">
              <BiEditAlt
                className="mx-2 edit_btn"
                onClick={() => handelEditShow(params)}
                style={{
                  fontSize: "1.5rem",
                  cursor: "pointer",
                }}
              />
            </Tooltip>
          </div>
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
    minWidth: 200,
  };

  const onGridReady = (params) => {
    setRowData(patientsList);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Patient Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Patients.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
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
      <div className="p-2 shadow rounded bg-light mt-2">
        <FilterDashboard />
        {patientsList && isLoading ? (
          <div style={{ height: "80vh", width: "100%" }}>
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
            style={{ height: "90vh", width: "100%" }}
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
        )}

        <EditPatientsModal
          show={show}
          setShow={setShow}
          modifyData={modifyData}
        />
        {/* <SearchPatientOverview
          searchPatientOverviewModal={searchPatientOverviewModal}
          setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        /> */}
        <SelectedPatientOverview
          patientOverViewModal={patientOverViewModal}
          setPatientOverViewModal={setPatientOverViewModal}
          patientOverViewData={patientOverViewData}
          // activeTab={activeTab}
          // setActiveDay={setActiveDay}
          isOpd={false}
        />
      </div>
    </>
  );
};

export default Patients;
