import React, { useContext, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";

import { useRef } from "react";
import { useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import moment from "moment";

import { FaFileDownload } from "react-icons/fa";
import { useCallback } from "react";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import Grid from "../../../components/common/ModalGrid";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { fetchRecallPts } from "../../../redux/REcallPtsSlice/RecallPatientSlice";
import { Switch, Tooltip } from "antd";
import {
  fetchARDataFinancial,
  fetchARReportData,
  fetchARReportDataFinancial,
  fetchPatientArData,
} from "../../../redux/PracticeIQSlice/DashboardDataSlice";
// import { fetchHygPtsSeen } from "../../../redux/hygPtsSlice/HygPtsSlice";

const PatientArModal = ({ patientARurrentShow, setPatientARurrentShow }) => {
    const dispatch = useDispatch();
    const gridRef = useRef();
    const [rowData, setRowData] = useState([]);
    const [patientOverViewData, setPatientOverViewData] = useState([]);
    const [patientOverViewModal, setPatientOverViewModal] = useState(false);
    const { inputFieldsValue, inputFields, setPatientInputFields } =
      useContext(Context);
  
    const { patientArData, isLoadingpatientArData } = useSelector(
      (state) => state.practiceIQData
    );
  
    useEffect(() => {
      if (patientARurrentShow) {
        dispatch(fetchPatientArData({ inputFields }));
      }
    }, [inputFields, patientARurrentShow]);
  
    const openPatientOverView = (params) => {
      setPatientOverViewData(params?.data?.patNum);
      setPatientInputFields(params?.data?.patNum);
      setPatientOverViewModal(true);
    };
  
    const [columnDefs] = useState([
      {
        headerName: "Patient Name",
        field: "patientName",
        width: 250,
        minWidth: 200,
        cellRenderer: (params) => (
          <p
            className="ag_grid_caps cursors head_td"
            onClick={() => openPatientOverView(params)}
            style={{ margin: 0 }}
          >
            {params.value}
          </p>
        ),
      },
      {
        headerName: "Amount",
        field: "insPayEst",
        width: 150,
        minWidth: 120,
        cellRenderer: (params) => (
          <p style={{ margin: 0 }}>
            {params.value ? params.value.toFixed(2) : "0.00"}
          </p>
        ),
      },
    ]);
  
    const defaultColDef = {
      filter: true,
      sortable: true,
      floatingFilter: true,
      flex: 1,
      resizable: true,
      minWidth: 100,
    };
  
    // Set pinned bottom row for totals & averages
    const setPinnedTotals = (api) => {
      if (patientArData?.data?.totalsAndAverages) {
        const { total, avg } = patientArData.data.totalsAndAverages;
        const pinnedBottomRow = [
          {
            patientName: "TOTAL",
            insPayEst: total ? parseFloat(total.toFixed(2)) : 0,
          },
          {
            patientName: "AVERAGE",
            insPayEst: avg ? parseFloat(avg.toFixed(2)) : 0,
          },
        ];
        api.setPinnedBottomRowData(pinnedBottomRow);
      }
    };
  
    const onGridReady = (params) => {
      setPinnedTotals(params.api);
    };
  
    useEffect(() => {
      if (Array.isArray(patientArData?.data?.patients)) {
        setRowData(patientArData.data.patients);
      } else {
        setRowData([]);
      }
    }, [patientArData]);
  
    const onBtnExport = useCallback(() => {
      if (gridRef.current?.api) {
        gridRef.current.api.exportDataAsCsv({ fileName: "AR (Current).csv" });
      }
    }, []);
  
    const handleClose = () => setPatientARurrentShow(false);
  
    return (
      <>
        <Modal
          size="lg"
          show={patientARurrentShow}
          onHide={handleClose}
          aria-labelledby="contained-modal-title-vcenter"
        >
          <Modal.Header closeButton>
            <Modal.Title>Patient AR: {inputFieldsValue}</Modal.Title>
          </Modal.Header>
  
          <div className="d-flex justify-content-end mr-3 mt-2 gap-3">
            {rowData?.length > 0 && (
              <Button
                onClick={onBtnExport}
                className="d-flex exportBtn align-items-center"
              >
                Export
                <FaFileDownload className="mx-1" />
              </Button>
            )}
          </div>
  
          <Modal.Body className="mb-1 pt-0">
            <Grid
              onGridReady={onGridReady}
              columnDefs={columnDefs}
              rowData={rowData || []}
              gridRef={gridRef}
              defaultColDef={defaultColDef}
              isLoading={isLoadingpatientArData}
              setRowData={setRowData}
              rowHeight={40}
              gridOptions={{
                getRowStyle: (params) =>
                  params.node.rowPinned
                    ? { fontWeight: 500, background: "#d1d1d1", color: "black" }
                    : {},
              }}
            />
          </Modal.Body>
        </Modal>
  
        <SelectedPatientOverview
          patientOverViewModal={patientOverViewModal}
          setPatientOverViewModal={setPatientOverViewModal}
          patientOverViewData={patientOverViewData}
          isOpd={true}
        />
      </>
    );
  };
  
  

export default PatientArModal;
