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
} from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
// import { fetchHygPtsSeen } from "../../../redux/hygPtsSlice/HygPtsSlice";

const ARurrentModalFinance = ({ ARurrentShow, setARurrentShow }) => {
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

  const {
    InsurenceArReportEnterpriseData,
    isLoadingInsurenceArReportEnterprise,
  } = useSelector((state) => state.practiceIQData);
  // console.log("InsurenceArReportEnterpriseData",InsurenceArReportEnterpriseData);
  useEffect(() => {
    if (ARurrentShow) {
      dispatch(fetchARReportDataFinancial({ inputFields }));
    }
  }, [inputFields, ARurrentShow]);

  const openPatientOverView = (params) => {
    // console.log("params?.data?", params);
    setPatientOverViewData(params?.data?.patnum);

    setPatientInputFields(params?.data?.patnum);
    setPatientOverViewModal(true);
  };

  const onSearch = (value) => console.log(value);
  const [columnDefs] = useState([
    {
      headerName: "Patient Name",
      field: "patName",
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
      headerName: "Bal 0-30",
      field: "bal_0_30",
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
      headerName: "Bal 31-60",
      field: "bal_31_60",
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
      headerName: "Bal 61-90",
      field: "bal_61_90",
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
      headerName: "Bal Over 90",
      field: "balOver90",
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
      headerName: "Total Bal",
      field: "balTotal",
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
  const totalRow = (api, data) => {
    let totalRow = {};
    let averageRow = {};
    const calcTotalCols = [
      "bal_0_30",
      "bal_31_60",
      "bal_61_90",
      "balOver90",
      "balTotal",
    ];

    // Initialize total and average values
    calcTotalCols.forEach((column) => {
      totalRow[column] = 0;
      averageRow[column] = 0;
    });

    totalRow["patName"] = "TOTAL";
    averageRow["patName"] = "AVERAGE";

    const rowCount = rowData.length || 1; // Avoid division by 0

    // Sum and calculate totals
    calcTotalCols.forEach((column) => {
      rowData.forEach((line) => {
        totalRow[column] += line[column] || 0;
      });
      totalRow[column] = parseFloat(totalRow[column].toFixed(2));
      averageRow[column] = parseFloat((totalRow[column] / rowCount).toFixed(2));
    });

    // Set both rows as pinned bottom data
    api.setPinnedBottomRowData([totalRow, averageRow]);
  };

  const onGridReady = (params) => {
    // console.log("params",params);
    totalRow(params.api, rowData);
  };
  useEffect(() => {
    if (Array.isArray(InsurenceArReportEnterpriseData?.data?.patients)) {
      setRowData(InsurenceArReportEnterpriseData.data.patients);
    } else {
      setRowData([]);
    }
  }, [InsurenceArReportEnterpriseData]);

  // console.log("rowData", rowData);
  const onBtnExport = useCallback(() => {
    if (gridRef.current?.api) {
      dispatch(
        audittrial({
          clinicId: inputFields,
          comment: `AR Current Finance Modal Report downloaded for the period ${startDate} to ${endDate}`,
        })
      );
      gridRef.current.api.exportDataAsCsv({ fileName: "AR (Current).csv" });
    } else {
      console.warn("Grid API not ready");
    }
  }, []);
  const handleClose = () => {
    setARurrentShow(false);
  };

  return (
    <>
      <Modal
        size="xl"
        show={ARurrentShow}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>AR (Current): {inputFieldsValue}</Modal.Title>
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
        isOpd={true}
        // isOpdRecall={isOpdRecall}
      />
    </>
  );
};

export default ARurrentModalFinance;
