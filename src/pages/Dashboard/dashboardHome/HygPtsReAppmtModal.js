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
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const HygPtsReAppmtModal = ({
  HygPtsReAppmtShow,
  HygPtsReAppmtData,
  setHygPtsReAppmtShow,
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
    isOpdRecall,
    setIsOpdRecall,
    inputFieldsValue,
    patientInputFields,
    setPatientInputFields,
  } = useContext(Context);
  const { AppmtAdded, isLoadingAppmtAdded } = useSelector(
    (state) => state.practiceIQData,
  );
  // console.log("HygPtsReAppmtData----------->", HygPtsReAppmtData);

  useEffect(() => {
    const selectedPatient =
      HygPtsReAppmtData?.data?.recallpatients?.[0] ?? null;

    if (selectedPatient) {
      dispatch(
        fetchRecallPts({
          clinicid: inputFields,
          patientOverViewData: selectedPatient.patNum,
          isOpd: isOpdRecall,
        }),
      );
    }
  }, []);

  //  console.log('AppmtAdded', AppmtAdded)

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
      field: "name",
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
      headerName: "Last Seen",
      field: "lastSeen",
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        const date = params.value;
        return (
          <p className="">{date ? moment(date).format("MM-DD-YYYY") : ""}</p>
        );
      },
    },
    {
      headerName: "Services",
      field: "procCodes",
      width: 400,
      minWidth: 400,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {/* {params.value} */}
            {params.value}
          </p>
        );
      },
    },
    // {
    //   headerName: "Overdue",
    //   field: "overdue",
    //   width: 80,
    //   minWidth: 80,
    //   cellRenderer: function (params) {
    //     return <p className="">{params.value}</p>;
    //   },
    // },
    // {
    //   headerName: "Recall Date",
    //   field: "dateDue",
    //   width: 80,
    //   minWidth: 80,
    //   cellRenderer: function (params) {
    //     const date = params.value;
    //     return (
    //       <p className="">{date ? moment(date).format("MM-DD-YYYY") : ""}</p>
    //     );
    //   },
    // },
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
    if (HygPtsReAppmtData?.data) {
      setRowData(HygPtsReAppmtData.data);
    }
  }, [HygPtsReAppmtData]);
  const onGridReady = (params) => {
    gridRef.current.api = params.api;
    gridRef.current.columnApi = params.columnApi;
    // setRowData(HygPtsReAppmtData?.data?.recallpatients);
  };

  const onBtnExport = useCallback(() => {
    if (gridRef.current?.api) {
      dispatch(
        audittrial({
          clinicId: inputFields,
          comment: ` Hyg Pts Re-Appntd Excel exported: ${startDate} to ${endDate}`,
        }),
      );
      gridRef.current.api.exportDataAsCsv({ fileName: "ReCallPts.csv" });
    } else {
      console.warn("Grid API not ready");
    }
  }, []);

  const handleClose = () => {
    setHygPtsReAppmtShow(false);
  };

  return (
    <>
      <Modal
        size="xl"
        show={HygPtsReAppmtShow}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Hyg Pts Re-Appntd {""}: {inputFieldsValue}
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

export default HygPtsReAppmtModal;
