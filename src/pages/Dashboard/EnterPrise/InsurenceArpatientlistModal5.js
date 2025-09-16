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
  fetchARReportData,
  fetchARReportDataforEnterPrise,
} from "../../../redux/PracticeIQSlice/DashboardDataSlice";
// import { fetchHygPtsSeen } from "../../../redux/hygPtsSlice/HygPtsSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
const InsurenceArpatientlistModal5 = ({ isOpen, onClose, selectedCell }) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [isSheduled, setIsScheduled] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const {
    inputFieldsValue,
    inputFields,
    setPatientInputFields,
    startDate,
    endDate,
  } = useContext(Context);

  useEffect(() => {
    if (isOpen && selectedCell?.clinicId) {
      dispatch(
        fetchARReportDataforEnterPrise({ clinicId: selectedCell.clinicId })
      );
      dispatch(
        audittrial({
          clinicId: selectedCell.clinicId, // if you need clinic id
          comment: `Details of Enterprise Dashboard (Insurance AR) Total Bal  page  `,
        })
      );
    }
  }, [inputFields, startDate, endDate, isOpen, selectedCell, dispatch]);
  const {
    InsurenceArReportEnterpriseData,
    isLoadingInsurenceArReportEnterprise,
  } = useSelector((state) => state.practiceIQData);
  //   console.log(
  //     "InsurenceArReportEnterpriseData",
  //     InsurenceArReportEnterpriseData
  //   );
  const openPatientOverView = (params) => {
    // console.log("params?.data?", params);
    setPatientOverViewData(params?.data?.patientId);

    setPatientInputFields(params?.data?.patientId);
    setPatientOverViewModal(true);
  };

  const onSearch = (value) => console.log(value);
  const [columnDefs] = useState([
    {
      headerName: "Patient Name",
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
      headerName: "Total Bal",
      field: "total",
      width: 140,
      minWidth: 140,
      cellRenderer: function (params) {
        // console.log("cellRenderer params:", params);
        return (
          <p className="" style={{ margin: 0 }}>
            {params.value}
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
  const parseValue = (val) => {
    if (val == null) return 0;
    if (typeof val === "number") return val;
    return Number(String(val).replace(/,/g, "")) || 0;
  };

  const totalRow = (api, rowData) => {
    let totalRow = {};
    let averageRow = {};
    const calcTotalCols = ["total"]; // can hold multiple cols if needed
  
    // Initialize
    calcTotalCols.forEach((column) => {
      totalRow[column] = 0;
      averageRow[column] = 0;
    });
  
    totalRow["patientName"] = "TOTAL";
    averageRow["patientName"] = "AVERAGE";
  
    // Calculate totals and averages
    calcTotalCols.forEach((column) => {
      let validCount = 0;
  
      rowData.forEach((line) => {
        const val = parseValue(line[column]);
        if (val > 0) {
          totalRow[column] += val;
          validCount++;
        }
      });
  
      totalRow[column] = parseFloat(totalRow[column].toFixed(2));
      averageRow[column] =
        validCount > 0
          ? parseFloat((totalRow[column] / validCount).toFixed(2))
          : 0;
    });
  
    api.setPinnedBottomRowData([totalRow, averageRow]);
  };
  

  const onGridReady = (params) => {
    // console.log("params",params);
    totalRow(params.api, rowData);
  };
  useEffect(() => {
    if (Array.isArray(InsurenceArReportEnterpriseData?.data)) {
      setRowData(InsurenceArReportEnterpriseData?.data);
    } else {
      setRowData([]);
    }
  }, [InsurenceArReportEnterpriseData]);
  const onBtnExport = useCallback(() => {
    if (gridRef.current?.api) {
      gridRef.current.api.exportDataAsCsv({
        fileName: "Enterprise Dashboard (Insurance AR) Total Bal.csv",
      });
    } else {
      console.warn("Grid API not ready");
    }
  }, []);
  const handleClose = () => {
    onClose(false);
  };

  return (
    <>
      <Modal
        size="xl"
        show={isOpen}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Enterprise Dashboard (Insurance AR) Total Bal :{" "}
            {selectedCell?.clinicName}
          </Modal.Title>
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
            rowData={(rowData || []).filter((row) => parseValue(row.total) > 0)}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingInsurenceArReportEnterprise}
            setRowData={setRowData}
            rowHeight={40}
            gridOptions={{
              groupTotalRow: "bottom",
              getRowStyle: (params) =>
                params.node.rowPinned
                  ? {
                      fontWeight: 500,
                      background: "rgb(209 209 209)",
                      color: "black",
                    }
                  : {},
            }}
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

export default InsurenceArpatientlistModal5;
