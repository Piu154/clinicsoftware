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
// import { fetchHygPtsSeen } from "../../../redux/hygPtsSlice/HygPtsSlice";

const CurrentRecallPtsModal = ({
  recallData,
  currentRecallPtsShow,
  setcurrentRecallPtsShow,
}) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [isSheduled, setIsScheduled] = useState("yes");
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
  const { isLoadingHygPtsSeen } = useSelector(
    (state) => state.hygPtsSeenSlices
  );

  // console.log(
  //   "recallData?.data?.currentRecallPts",
  //   recallData?.data?.currentRecallPts
  // );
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
      field: "patient",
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
      headerName: "$ Amount",
      field: "totalFee",
      width: 150,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="">
            {Number(params.value).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>
        );
      },
    },
    {
      headerName: "Last Services",
      field: "procedures",
      width: 450,
      minWidth: 450,
      cellRenderer: function (params) {
        return (
          <p className="">
            {params.value?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        );
      },
    },

    {
      headerName: "Due Date",
      field: "dateDue",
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
      headerName: "Last Visit",
      field: "lastVisit",
      width: 200,
      minWidth: 200,
      cellRenderer: function (params) {
        const date = params.value;
        return (
          <p className="">{date ? moment(date).format("MM-DD-YYYY") : ""}</p>
        );
      },
    },
    {
      headerName: "Overdue ",
      field: "overdue",
      width: 150,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="">{params.value}</p>;
      },
    },
    {
      headerName: "Is Scheduled",
      field: "isSchedule",
      width: 150,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="">{params.value}</p>;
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
    // setRowData(recallData?.data?.currentRecallPts);
  };

  const onBtnExport = useCallback(() => {
    if (gridRef.current?.api) {
      gridRef.current.api.exportDataAsCsv({ fileName: "ReCallPts.csv" });
    } else {
      console.warn("Grid API not ready");
    }
  }, []);

  const handleClose = () => {
    setcurrentRecallPtsShow(false);
  };
  useEffect(() => {
    if (isSheduled) {
      const filtered = recallData?.data?.currentRecallPts?.filter(
        (item) => item?.isSchedule?.toLowerCase() === "yes"
      );
      // console.log("filtered---->", filtered);
      setFilteredData(filtered);
    } else {
      const filtered = recallData?.data?.currentRecallPts?.filter(
        (item) => item?.isSchedule?.toLowerCase() === "no"
      );
      // console.log("filteredNot---->", filtered);
      setFilteredData(filtered);
    }
  }, [recallData, isSheduled]);

  const getTooltiptext = () => {
    return isSheduled ? "Switch to not scheduled" : "Switch to scheduled";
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
          <div className="d-flex align-items-center gap-1">
            Is Scheduled :{"   "}
            <Tooltip placement="rightBottom" title={getTooltiptext()}>
              <Switch
                size="small"
                checked={isSheduled}
                onChange={setIsScheduled}
                className="switch-btn mt-1"
              />
            </Tooltip>
          </div>
          {filteredData && filteredData.length > 0 && (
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
            rowData={filteredData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingHygPtsSeen}
            setRowData={setRowData}
          />
        </Modal.Body>
      </Modal>
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpdRecall={isOpdRecall}
      />
    </>
  );
};

export default CurrentRecallPtsModal;
