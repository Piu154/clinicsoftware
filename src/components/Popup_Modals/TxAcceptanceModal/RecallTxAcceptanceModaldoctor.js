import { useDispatch, useSelector } from "react-redux";
import Grid from "../../common/ModalGrid";
import { Button, Modal } from "react-bootstrap";
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Context } from "../../common/AppCentralisedDataStore";
import { fetchPatientDetailsRecallTxAccept } from "../../../redux/DoctorDashboardSlice/DoctorDashboardSlice";
import moment from "moment";
import SelectedPatientOverview from "../../PatientOverviews/SelectedPatientOverview";
import { FaFileDownload } from "react-icons/fa";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
const RecallTxAcceptanceModaldoctor = ({
  showRecallTxAccept,
  seRecallTxAccept,
}) => {
  const {
    PatientDetailsRecallTxAcceptData,
    isLoadingPatientDetailsRecallTxAccep,
  } = useSelector((state) => state.doctorDashboardtSlices);
  // console.log(
  //   "PatientDetailsRecallTxAcceptData",
  //   PatientDetailsRecallTxAcceptData
  // );
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const {
    inputFieldsValue,
    setPatientInputFields,
    inputFields,
    startDate,
    endDate,
  } = useContext(Context);
  useEffect(() => {
    // console.log("trigger from patient acceptance");
    if (showRecallTxAccept) {
      dispatch(
        fetchPatientDetailsRecallTxAccept({ inputFields, startDate, endDate })
      );
    }
  }, [startDate, endDate, inputFields, dispatch, showRecallTxAccept]);

  const openPatientOverView = (params) => {
    // console.log("params ", params);
    setPatientOverViewData(params?.data?.id);
    setPatientOverViewModal(true);
    setPatientInputFields(params?.data?.id);
  };

  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "patient",
      floatingFilter: true,
      width: 150,
      minWidth: 200,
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
      headerName: "Created",
      field: "created",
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
      headerName: "Plan $",
      field: "plan",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Accepted $",
      field: "accepted",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Completed $ ",
      field: "completed",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Scheduled $ ",
      field: "scheduled",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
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
    minWidth: 50,
    enableAutoSizeColumns: true,
    suppressSizeToFit: true,
  };
  useEffect(() => {
    setRowData(PatientDetailsRecallTxAcceptData || []);
  }, [PatientDetailsRecallTxAcceptData]);

  const onGridReady = (params) => {
    // setRowData(PatientDetailsRecallTxAcceptData || []);
  };

  const handleClose = () => {
    seRecallTxAccept(false);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Recall tx Acceptance Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `Tx Accept %.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <Modal
        size="xl"
        show={showRecallTxAccept}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title> Tx Accept %</Modal.Title>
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
            isLoading={isLoadingPatientDetailsRecallTxAccep}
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

export default RecallTxAcceptanceModaldoctor;
