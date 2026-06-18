import React, { useCallback, useContext, useEffect, useRef } from "react";
import { useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import Grid from "../../../../../components/common/ModalGrid";
import { Context } from "../../../../../components/common/AppCentralisedDataStore";
import { FaFileDownload } from "react-icons/fa";
import SelectedPatientOverview from "../../../../../components/PatientOverviews/SelectedPatientOverview";
import { fetchSendGHL } from "../../../../../redux/RevenueIQSlice/FollowUpCampaignsSlice";
import RunModal from "./RunModal";
import { audittrial } from "../../../../../redux/AudittrailSlice/AudittrailSlice";

const CampPatientsModal = ({ campPatModal, setCampPatModal, runCampData }) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [runModal, setRunModal] = useState(false);
  const {
    inputFieldsValue,
    setPatientInputFields,
    inputFields,
    startDate,
    endDate,
  } = useContext(Context);
  const { GHLData, isLoadingGHL } = useSelector(
    (state) => state.FollowUpCampaignsList,
  );

  useEffect(() => {
    // eslint-disable-next-line no-lone-blocks
    {
      campPatModal &&
        dispatch(fetchSendGHL({ id: runCampData?.id, run: false }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runCampData?.id, campPatModal]);

  // console.log('GHLData', GHLData, isLoadingGHL, isErrorGHL, statusGHL)

  const openPatientOverView = (params) => {
    setPatientInputFields(params?.data?.patientId);
    setPatientOverViewData(params?.data?.patientId);
    setPatientOverViewModal(true);
  };

  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "name",
      floatingFilter: true,
      width: 260,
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
      headerName: "Email Id",
      field: "email",
      width: 370,
      minWidth: 360,
      cellRenderer: function (params) {
        return <p className=" ">{params.value}</p>;
      },
    },
    {
      headerName: "Next Appt Date",
      field: "nextRegular",
      width: 180,
      minWidth: 170,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {/* {moment(params.value).format("MM-DD-YYYY")} */}
            {params.value === null
              ? "...."
              : moment(params.value).format("MM-DD-YYYY")}
          </p>
        );
      },
    },
    {
      headerName: "Last Appt Date",
      field: "lastVisit",
      width: 180,
      minWidth: 170,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {" "}
            {params.value === null
              ? "...."
              : moment(params.value).format("MM-DD-YYYY")}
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

  useEffect(() => {
    if (GHLData?.data?.status?.isSuccess === true) {
      setRowData(GHLData?.data?.data);
    } else {
      setRowData([]);
    }
  }, [GHLData]);

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Campaign Patient Excel exported: ${startDate} to ${endDate}`,
      }),
    );
    const params = {
      fileName: `${inputFieldsValue} Campaign Patients.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <Modal
        size="xl"
        show={campPatModal}
        onHide={() => setCampPatModal(false)}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title> Patients in Campaign : {runCampData.name} </Modal.Title>
        </Modal.Header>
        <div className="d-flex justify-content-end mr-3 mt-2">
          {rowData && rowData?.length > 0 && (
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
            // onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingGHL}
          />
        </Modal.Body>
        <Modal.Footer className="justify-content-end">
          <Button className="btn btn-primary" onClick={() => setRunModal(true)}>
            Send to GHL
          </Button>
        </Modal.Footer>
      </Modal>
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />
      <RunModal
        runModal={runModal}
        setRunModal={setRunModal}
        runCampData={runCampData}
      />
    </>
  );
};

export default CampPatientsModal;
