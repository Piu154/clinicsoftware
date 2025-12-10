import React, { useCallback, useContext, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";
import Grid from "../common/ModalGrid";
import { useRef } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../common/AppCentralisedDataStore";
import moment from "moment";
import { fetchPracticeAdjProduction } from "../../redux/PracticeIQSlice/PracticeIQGridSlice";
import { FaFileDownload } from "react-icons/fa";
import SelectedPatientOverview from "../PatientOverviews/SelectedPatientOverview";
import { audittrial } from "../../redux/AudittrailSlice/AudittrailSlice";

const AdjProductionModal = ({
  showAdjProductionModal,
  setShowAdjProductionModal,
}) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const {
    startDate,
    endDate,
    inputFields,
    inputFieldsValue,
    setPatientInputFields,
  } = useContext(Context);
  const { PracticeAdjProduction, isLoadingPracticeAdjProduction } = useSelector(
    (state) => state.TxAccpGridList
  );
  const openPatientOverView = (params) => {
    // console.log("params?.data?", params?.data);
    setPatientOverViewData(params?.data?.id);

    setPatientInputFields(params?.data?.id);
    setPatientOverViewModal(true);
  };
  useEffect(() => {
    // eslint-disable-next-line no-lone-blocks
    {
      showAdjProductionModal &&
        dispatch(
          fetchPracticeAdjProduction({ startDate, endDate, inputFields })
        );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDate, endDate, showAdjProductionModal, inputFields]);

  // console.log("PracticeAdjProduction", PracticeAdjProduction);
  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "patientName",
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
      headerName: "Adj Date",
      field: "adjDate",
      width: 100,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className="  cursors ">
            {" "}
            {moment(params.value).format("MM-DD-YYYY")}
          </p>
        );
      },
    },
    {
      headerName: "Adj Note",
      field: "adjNote",
      width: 250,
      minWidth: 280,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },

    {
      headerName: "Procdate",
      field: "procdate",
      width: 100,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className="  ">{moment(params.value).format("MM-DD-YYYY")}</p>
        );
      },
    },
    {
      headerName: "Created",
      field: "created",
      width: 100,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className="  ">{moment(params.value).format("MM-DD-YYYY")}</p>
        );
      },
    },
    {
      headerName: "$ Amount",
      field: "amount",
      width: 100,
      minWidth: 120,
      cellRenderer: function (params) {
        return <p className=" ">{params.value}</p>;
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
    setRowData(PracticeAdjProduction || []);
  }, [PracticeAdjProduction]);

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Adjustment Production Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Adj Production.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  const handleClose = () => {
    setShowAdjProductionModal(false);
  };

  return (
    <>
      <Modal
        size="xl"
        show={showAdjProductionModal}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Adj Production</Modal.Title>
        </Modal.Header>
        <div className="d-flex justify-content-end">
          {rowData && rowData.length > 0 && (
            <Button
              onClick={onBtnExport}
              className="d-flex exportBtn align-items-center "
              style={{
                marginRight: "19px",
                marginTop: "12px",
              }}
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
            isLoading={isLoadingPracticeAdjProduction}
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

export default AdjProductionModal;
