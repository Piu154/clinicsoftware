import React, { useCallback, useContext } from "react";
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

const ScheduledModal = ({ schedeuledModal, setIsScheduledModal }) => {
  const { practiceIQBasiconSchedule, isLoadingPracticeIQBasiconSchedule } =
    useSelector((state) => state.practiceIQList);
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const { inputFieldsValue, setPatientInputFields } = useContext(Context);

  // console.log("NPSeenList", NPSeenList);
  const scheduledItems = practiceIQBasiconSchedule?.filter(
    (item) => item.source === "On Schedule"
  );
  const openPatientOverView = (params) => {
    const patientId = params?.data?.patientId;
    // console.log('patientId :>> ', patientId);
    setPatientOverViewData(patientId);
    setPatientOverViewModal(true);
    setPatientInputFields(patientId);
    const payload = { patientOverViewData: patientId };

    dispatch(fetchTreatmentPlan(payload));
  };
  console.log("scheduledItems", scheduledItems);
  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "name",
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
      headerName: "Appointment Datetime",
      field: "startTime",
      width: 200,
      minWidth: 200,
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
      headerName: "Services",
      field: "procCodes",
      width: 370,
      minWidth: 370,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "$Amount ",
      field: "totalProcFee",
      width: 100,
      minWidth: 120,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Notes ",
      field: "howHeard",
      width: 500,
      minWidth: 500,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Added On ",
      field: "addedOn",
      width: 250,
      minWidth: 250,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors ">
            {" "}
            {moment(params.value).format("MM-DD-YYYY")}
          </p>
        );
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
    setRowData(scheduledItems || []);
  };

  const handleClose = () => {
    setIsScheduledModal(false);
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
        show={schedeuledModal}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title> On Schedule</Modal.Title>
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
            isLoading={isLoadingPracticeIQBasiconSchedule}
            setRowData={setRowData}
          />
        </Modal.Body>
      </Modal>
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
      />
    </>
  );
};

export default ScheduledModal;
