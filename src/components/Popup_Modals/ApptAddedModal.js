import React, { useContext, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";
import Grid from "../common/ModalGrid";
import { useRef } from "react";
import { useState } from "react";
import { fetchAppmtAdded } from "../../redux/PracticeIQSlice/DashboardDataSlice";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../common/AppCentralisedDataStore";
import moment from "moment";
import SelectedPatientOverview from "../PatientOverviews/SelectedPatientOverview";
import { FaFileDownload } from "react-icons/fa";
import { useCallback } from "react";
import { useLocation } from "react-router-dom";
import { audittrial } from "../../redux/AudittrailSlice/AudittrailSlice";

const ApptAddedModal = ({ apptAddedShow, setApptAddedShow, clinicName }) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const {
    startDate,
    endDate,
    inputFields,
    clinicReport,
    setClinicReport,
    inputFieldsValue,
    setPatientInputFields,
  } = useContext(Context);
  const { AppmtAdded, isLoadingAppmtAdded } = useSelector(
    (state) => state.practiceIQData
  );
  // console.log("inputFieldsValue", inputFieldsValue);

  useEffect(() => {
    if (apptAddedShow) {
      const payload =
        location.pathname === "/dashboard/admin-report"
          ? { startDate, endDate, inputFields: clinicName?.id }
          : { startDate, endDate, inputFields: inputFields };

      dispatch(fetchAppmtAdded(payload));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    startDate,
    endDate,
    apptAddedShow,
    inputFields,
    location.pathname,
    clinicReport,
  ]);
  //  console.log('AppmtAdded', AppmtAdded)

  const openPatientOverView = (params) => {
    // console.log('params?.data?', params?.data)
    setPatientOverViewData(params?.data?.id);

    setPatientInputFields(params?.data?.id);
    setPatientOverViewModal(true);
  };

  const onSearch = (value) => console.log(value);
  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "patient",
      floatingFilter: true,
      width: 270,
      minWidth: 300,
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
      headerName: "Added On",
      field: "addedOn",
      width: 100,
      minWidth: 100,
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
      headerName: "Appt Date",
      field: "appmtdate",
      width: 100,
      minWidth: 100,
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
      headerName: "Notes",
      field: "howheard",
      width: 450,
      minWidth: 500,
      cellRenderer: function (params) {
        return <p className=" text-wrap ">{params.value}</p>;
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
    setRowData(AppmtAdded);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Appointment Added Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${
        location.pathname === "/dashboard/Admin-Report"
          ? clinicReport.name
          : inputFieldsValue
      } ApptAdded.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [clinicReport.name, inputFieldsValue, location.pathname]);

  const handleClose = () => {
    setApptAddedShow(false);
    setClinicReport({
      id: 0,
      name: "",
    });
  };

  return (
    <>
      <Modal
        size="xl"
        show={apptAddedShow}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Appt Added {""}:{" "}
            {location.pathname === "/dashboard/admin-report"
              ? clinicName?.clinicName
              : inputFieldsValue}
          </Modal.Title>
        </Modal.Header>

        <div className="d-flex justify-content-end mr-3 mt-2">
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
            isLoading={isLoadingAppmtAdded}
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

export default ApptAddedModal;
