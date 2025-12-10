import React, { useCallback, useContext, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";
import Grid from "../common/ModalGrid";
import { useRef } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPatientAdded } from "../../redux/PracticeIQSlice/DashboardDataSlice";
import moment from "moment";
import { Context } from "../common/AppCentralisedDataStore";
import SelectedPatientOverview from "../PatientOverviews/SelectedPatientOverview";
import { FaFileDownload } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { audittrial } from "../../redux/AudittrailSlice/AudittrailSlice";

const NewPatientAddedModal = ({
  newPatientsAddedShow,
  setNewPatientsAddedShow,
  clinicName,
}) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState();
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  // console.log("clinicName", clinicName);
  const {
    startDate,
    endDate,
    inputFields,
    clinicReport,
    setClinicReport,
    inputFieldsValue,
    setPatientInputFields,
    patientInputFields,
  } = useContext(Context);

  const { PatientAdded, isLoadingPatientAdded } = useSelector(
    (state) => state.practiceIQData
  );

  useEffect(() => {
    if (newPatientsAddedShow) {
      const payload =
        location.pathname === "/dashboard/admin-report"
          ? { startDate, endDate, inputFields: clinicName?.id }
          : { startDate, endDate, inputFields: inputFields };

      dispatch(fetchPatientAdded(payload));
    }
  }, [
    startDate,
    endDate,
    newPatientsAddedShow,
    inputFields,
    dispatch,
    location.pathname,
    clinicReport,
  ]);

  const openPatientOverView = (params) => {
    setPatientInputFields(params?.data?.id);
    setPatientOverViewModal(true);
  };

  const onSearch = (value) => console.log(value);
  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "patient",
      floatingFilter: true,
      width: 280,
      minWidth: 370,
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
      headerName: "Date Entered",
      field: "dateEntered",
      width: 100,
      minWidth: 150,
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
      headerName: "Next Regular",
      field: "nextRegular",
      width: 100,
      minWidth: 150,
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
      headerName: "First Date Visit",
      field: "dateFirstVisit",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {/* {params.value} */}
            {moment(params.value).format("MM-DD-YYYY")}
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
    minWidth: 100,
  };

  const onGridReady = (params) => {
    // gridApi = params.api;
    setRowData(PatientAdded);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `New Patient Added Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${
        location.pathname === "/dashboard/Admin-Report"
          ? clinicReport.name
          : inputFieldsValue
      } New Patient Added.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [clinicReport.name, inputFieldsValue, location.pathname]);

  const handleClose = () => {
    setNewPatientsAddedShow(false);
    setClinicReport({
      id: 0,
      name: "",
    });
  };
  return (
    <>
      <Modal
        size="xl"
        show={newPatientsAddedShow}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            New Patients Added :{" "}
            {location.pathname === "/dashboard/admin-report"
              ? clinicName?.clinicName
              : inputFieldsValue}
          </Modal.Title>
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
            onSearch={onSearch}
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingPatientAdded}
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

export default NewPatientAddedModal;
