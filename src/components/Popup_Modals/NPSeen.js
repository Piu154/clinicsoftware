import React, { useCallback, useContext, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";
import Grid from "../common/ModalGrid";
import { useRef } from "react";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Context } from "../common/AppCentralisedDataStore";
import moment from "moment";
import SelectedPatientOverview from "../PatientOverviews/SelectedPatientOverview";
import { FaFileDownload } from "react-icons/fa";
import { fetchTreatmentPlan } from "../../redux/PracticeIQSlice/PracticeIQSlice";
import { fetchNPSeen } from "../../redux/PracticeIQSlice/DashboardDataSlice";

const NPSeen = ({ showModal, setShowModal }) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const {
    inputFieldsValue,
    setPatientInputFields,
    startDate,
    endDate,
    inputFields,
  } = useContext(Context);
  useEffect(() => {
    if (showModal) {
      dispatch(fetchNPSeen({ startDate, endDate, inputFields }));
    }
  }, [startDate, endDate, inputFields, showModal]);
  const { NPSeenList, isLoadingNPSeen } = useSelector(
    (state) => state.practiceIQData
  );
  // console.log("NPSeenList", NPSeenList);

  const openPatientOverView = (params) => {
    //  const patientId = params?.data?.patientId;
    //  console.log('patientId :>> ', patientId);
    //  setPatientOverViewData(params?.data?.patientId);
    //  setPatientOverViewModal(true);
    //  dispatch(fetchTreatmentPlan({ patientOverViewData: patientId }));
    const patientId = params?.data?.patientId;
    // console.log('patientId :>> ', patientId);
    setPatientOverViewData(patientId);
    setPatientOverViewModal(true);
    setPatientInputFields(patientId);
  };

  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "patient",
      floatingFilter: true,
      width: 300,
      minWidth: 250,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps cursors head_td "
            onClick={() => openPatientOverView(params)}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "First Seen",
      field: "firstseen",
      width: 100,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {/* {params.value} */}
            {moment(params.value).format("MM-DD-YYYY")}
          </p>
        );
      },
    },

    {
      headerName: "Service",
      field: "services",
      width: 370,
      minWidth: 370,
      cellRenderer: function (params) {
        // console.log("params.value", params.value);
        const services = params.value?.replace(/,/g, ", ") || "";

        // console.log("services", services);
        return <p className="ag_grid_caps cursors">{services}</p>;
      },
    },
    {
      headerName: "$ Amount ",
      field: "procfee",
      width: 100,
      minWidth: 120,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Provider ",
      field: "provAbbr",
      width: 750,
      minWidth: 750,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },

    // {
    //    headerName: "Insurance",
    //    field: "",
    //    width: 100,
    //    minWidth: 150,
    //    cellRenderer: function (params) {
    //       return (
    //          <div className="">
    //             <span className={`${params.value ? "is_active" : "in_active"}`}>
    //                {params.value ? "Active" : "Inactive"}
    //             </span>
    //          </div>
    //       );
    //    },
    // },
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
    setRowData(NPSeenList);
  };

  const handleClose = () => {
    setShowModal(false);
  };

  const onBtnExport = useCallback(() => {
    const params = {
      fileName: `${inputFieldsValue} NP Seen.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <Modal
        size="xl"
        show={showModal}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title> NP Seen</Modal.Title>
        </Modal.Header>
        <div className="d-flex justify-content-end mt-2 mr-3">
          {rowData && rowData.length > 0 && (
            <Button
              onClick={onBtnExport}
              className="d-flex exportBtn align-items-center "
            >
              Export
              <FaFileDownload className="mx-1" />
            </Button>
          )}
        </div>
        <Modal.Body className="mb-1 pt-0  ">
          <Grid
            onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingNPSeen}
            setRowData={setRowData}
          />
        </Modal.Body>
      </Modal>
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />
    </>
  );
};

export default NPSeen;
