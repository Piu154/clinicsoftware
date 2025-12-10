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
import { fetchNotOnRecallData } from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
// import { fetchHygPtsSeen } from "../../../redux/hygPtsSlice/HygPtsSlice";

const NotOnRecallPts = ({ notOnRecallPtsShow, setNotOnRecallPtsShow }) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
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
    if (notOnRecallPtsShow) {
      dispatch(fetchNotOnRecallData({ inputFields }));
    }
  }, [notOnRecallPtsShow, inputFields]);

  const { notOnRecalldata, isLoadingnotOnRecall } = useSelector(
    (state) => state.practiceIQData
  );
  // console.log("notOnRecalldata", notOnRecalldata);
  const openPatientOverView = (params) => {
    // console.log("params?.data?", params?.data);
    setPatientOverViewData(params?.data?.id);

    setPatientInputFields(params?.data?.id);
    setPatientOverViewModal(true);
  };
  useEffect(() => {
    if (Array.isArray(notOnRecalldata)) {
      setRowData(notOnRecalldata);
    } else {
      setRowData([]);
    }
  }, [notOnRecalldata]);

  const onSearch = (value) => console.log(value);
  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "patientName",
      floatingFilter: true,
      width: 150,
      minWidth: 150,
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
      headerName: "Last seen",
      field: "lastSeen",
      width: 80,
      minWidth: 80,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {/* {params.value} */}
            {params.value ? moment(params.value).format("MM-DD-YYYY") : ""}
          </p>
        );
      },
    },
    {
      headerName: "Service",
      field: "services",
      floatingFilter: true,
      width: 180,
      minWidth: 180,
      wrapText: true,
      autoHeight: true,
      cellStyle: { whiteSpace: "pre-wrap", lineHeight: "1.5" },
      cellRenderer: function (params) {
        if (!params.value) return null;

        const servicesArray = params.value.split(",").map((s) => s.trim());

        const chunks = [];
        for (let i = 0; i < servicesArray.length; i += 4) {
          chunks.push(servicesArray.slice(i, i + 4).join(", "));
        }

        return chunks.join("\n"); // line break between chunks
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
    const rows = Array.isArray(notOnRecalldata)
      ? notOnRecalldata
      : notOnRecalldata?.data || [];

    setRowData(rows);
  };

  const onBtnExport = useCallback(() => {
    if (gridRef.current?.api) {
      dispatch(
        audittrial({
          clinicId: inputFields,
          comment: `Not On Recall Modal Report downloaded for the period ${startDate} to ${endDate}`,
        })
      );
      gridRef.current.api.exportDataAsCsv({
        fileName: "Not on Recall Pts.csv",
      });
    } else {
      console.warn("Grid API not ready");
    }
  }, []);

  const handleClose = () => {
    setNotOnRecallPtsShow(false);
  };

  return (
    <>
      <Modal
        size="xl"
        show={notOnRecallPtsShow}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Not On Recall Pts: {inputFieldsValue}</Modal.Title>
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
            isLoading={isLoadingnotOnRecall}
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

export default NotOnRecallPts;
