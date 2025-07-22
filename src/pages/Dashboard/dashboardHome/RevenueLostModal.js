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

const RevenueLostModal = ({
  revenueLostShow,
  setRevenueLost,
  revenueLostData,
  isLoadingRevenueLost,
}) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [isSheduled, setIsScheduled] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const {
    inputFieldsValue,

    setPatientInputFields,
  } = useContext(Context);

  // console.log("revenueLostData", revenueLostData);
  const openPatientOverView = (params) => {
    // console.log("param", params);
    setPatientOverViewData(params?.data?.id);

    setPatientInputFields(params?.data?.id);
    setPatientOverViewModal(true);
  };

  const onSearch = (value) => console.log(value);
  const [columnDefs] = useState([
    {
      headerName: "Patient ",
      field: "patientName",
      floatingFilter: true,
      width: 200,
      minWidth: 200,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps cursors head_td "
            onClick={() => openPatientOverView(params)}
            style={{ margin: 0 }}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Original Date",
      field: "lastVisit",
      width: 90,
      minWidth: 90,
      cellRenderer: function (params) {
        const date = params.value;
        return (
          <p className="" style={{ margin: 0 }}>
            {" "}
            {date ? moment(date).format("MM-DD-YYYY") : ""}
          </p>
        );
      },
    },

    {
      headerName: "Codes",
      field: "procedures",
      width: 120,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className="" style={{ margin: 0 }}>
            {params.value}
          </p>
        );
      },
    },

    {
      headerName: "$ Amount",
      field: "totalFee",
      width: 60,
      minWidth: 60,
      cellRenderer: function (params) {
        return (
          <p className="" style={{ margin: 0 }}>
            {params.value}
          </p>
        );
      },
    },

    {
      headerName: "Next Appointment",
      field: "nextAppt",
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        const date = params.value;
        return (
          <p className="" style={{ margin: 0 }}>
            {date ? moment(date).format("MM-DD-YYYY") : ""}
          </p>
        );
      },
    },
  ]);
  const totalRow = (api, data) => {
    let result = [{}];
    const calcTotalCols = ["totalFee"];
    calcTotalCols.forEach((column) => {
      result[0][column] = 0;
    });
    // console.log('result', result);
    result[0]["patientName"] = "TOTAL";
    result[0]["lastVisit"] = "";
    // result[0]["procedures"] = "";
    // result[0]["nextAppt"] = "";
    calcTotalCols.forEach((column) => {
      rowData.forEach((line) => {
        result[0][column] += line[column] || 0;
      });
    });
    api.setPinnedBottomRowData(result);
  };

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
    // gridRef.current.api = params.api;
    // gridRef.current.columnApi = params.columnApi;
    totalRow(params.api, rowData);
  };
  useEffect(() => {
    if (Array.isArray(revenueLostData?.data?.records)) {
      setRowData(revenueLostData?.data?.records);
    } else {
      setRowData([]);
    }
  }, [revenueLostData]);
  useEffect(() => {
    if (gridRef.current && rowData.length > 0) {
      totalRow(gridRef.current.api, rowData);
    }
  }, [rowData]);

  const onBtnExport = useCallback(() => {
    if (gridRef.current?.api) {
      gridRef.current.api.exportDataAsCsv({ fileName: "Revenue Lost.csv" });
    } else {
      console.warn("Grid API not ready");
    }
  }, []);
  const handleClose = () => {
    setRevenueLost(false);
  };
  const gridOptions = {
    groupTotalRow: "bottom",
    getRowStyle: (params) => {
      if (params.node.rowPinned) {
        return {
          fontWeight: 500,

          background: "rgb(209 209 209)",
          color: "black",
        };
      }
    },
  };

  return (
    <>
      <Modal
        size="xl"
        show={revenueLostShow}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Revenue Lost : {inputFieldsValue}</Modal.Title>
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
            isLoading={isLoadingRevenueLost}
            setRowData={setRowData}
            rowHeight={40}
            gridOptions={gridOptions}
          />
        </Modal.Body>
      </Modal>
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
        // isOpdRecall={isOpdRecall}
      />
    </>
  );
};

export default RevenueLostModal;
