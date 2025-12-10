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
import { fetchCurrentRecallPtsModalData } from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
// import { fetchHygPtsSeen } from "../../../redux/hygPtsSlice/HygPtsSlice";

const CurrentRecallPtsModal = ({
  currentRecallPtsShow,
  setcurrentRecallPtsShow,
}) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [isSheduled, setIsScheduled] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const {
    startDate,
    endDate,
    inputFields,
    isOpdRecall,
    setIsOpdRecall,
    inputFieldsValue,
    patientInputFields,
    setPatientInputFields,
  } = useContext(Context);
  useEffect(() => {
    if (currentRecallPtsShow) {
      dispatch(fetchCurrentRecallPtsModalData({ inputFields }));
    }
  }, [currentRecallPtsShow, inputFields, dispatch]);

  const { currentRecallPtsData, isLoadingcurrentRecallPtsData } = useSelector(
    (state) => state.practiceIQData
  );
  // console.log("currentRecallPtsData", currentRecallPtsData);
  const openPatientOverView = (params) => {
    // console.log("params?.data?", params?.data);
    setPatientOverViewData(params?.data?.id);

    setPatientInputFields(params?.data?.id);
    setPatientOverViewModal(true);
  };

  const onSearch = (value) => console.log(value);
  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "patientName",
      floatingFilter: true,
      width: 200,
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
      headerName: "Recall Date",
      field: "recallDate",
      width: 200,
      minWidth: 200,
      cellRenderer: function (params) {
        const date = params.value;
        return (
          <p className="  ">
            <p className="">{date ? moment(date).format("MM-DD-YYYY") : ""}</p>
          </p>
        );
      },
    },

    {
      headerName: "Services",
      field: "services",
      width: 550,
      minWidth: 550,
      cellRenderer: function (params) {
        return <p className="">{params.value}</p>;
      },
    },

    {
      headerName: "Last Seen",
      field: "lastSeen",
      width: 200,
      minWidth: 200,
      cellRenderer: function (params) {
        const date = params.value;
        return (
          <p className="">{date ? moment(date).format("MM-DD-YYYY") : ""}</p>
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
    gridRef.current.api = params.api;
    gridRef.current.columnApi = params.columnApi;
  };
  useEffect(() => {
    if (Array.isArray(currentRecallPtsData?.data)) {
      setRowData(currentRecallPtsData.data);
    } else {
      setRowData([]);
    }
  }, [currentRecallPtsData]);
  const onBtnExport = useCallback(() => {
    if (gridRef.current?.api) {
      dispatch(
        audittrial({
          clinicId: inputFields,
          comment: `Current Recall Pts Modal Report downloaded for the period ${startDate} to ${endDate}`,
        })
      );
      gridRef.current.api.exportDataAsCsv({
        fileName: "Current Recall pts.csv",
      });
    } else {
      console.warn("Grid API not ready");
    }
  }, []);
  const handleClose = () => {
    setcurrentRecallPtsShow(false);
  };

  return (
    <>
      <Modal
        size="xl"
        show={currentRecallPtsShow}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Current Recall pts: {inputFieldsValue}</Modal.Title>
        </Modal.Header>

        <div className="d-flex justify-content-end mr-3 mt-2 gap-3">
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
            rowData={rowData || []}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingcurrentRecallPtsData}
            setRowData={setRowData}
          />
        </Modal.Body>
      </Modal>
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpdRecall={isOpdRecall}
        isOpd={false}
      />
    </>
  );
};

export default CurrentRecallPtsModal;
