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
  fetchInsurenceArReportData,
  fetchInsurenceArReportDataFinancial,
} from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
// import { fetchHygPtsSeen } from "../../../redux/hygPtsSlice/HygPtsSlice";

const InsurenceArModalfinancial = ({ InsurenceARShow, setInsurenceARShow }) => {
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
    if (InsurenceARShow) {
      dispatch(fetchInsurenceArReportDataFinancial({ inputFields }));
      //   dispatch(
      //     audittrial({
      //       clinicId: inputFields, // if you need clinic id
      //       comment: `Details of  Insurance AR on PracticeIQ page for ${startDate} to ${endDate}`,
      //     })
      //   );
    }
  }, [InsurenceARShow, inputFields]);

  const {
    InsurenceArReportEnterpriseDataFinancial,
    isLoadingInsurenceArReportEnterpriseFinancial,
  } = useSelector((state) => state.practiceIQData);
  // console.log("InsurenceArReportData", InsurenceArReportData);
  const openPatientOverView = (params) => {
    // console.log("paraparams?.data?.patientId", params?.data?.patientId);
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
      headerName: "Bal 0-30",
      field: "ins0to30",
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
      field: "ins30to60",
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
      field: "ins60to90",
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
      field: "insOver90",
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
  const onGridReady = (params) => {
    if (InsurenceArReportEnterpriseDataFinancial?.data?.totalsAndAverages) {
      const tna =
        InsurenceArReportEnterpriseDataFinancial.data.totalsAndAverages;

      const format = (val) =>
        val !== null && val !== undefined ? parseFloat(val).toFixed(2) : "0.00";

      const totalRow = {
        patientName: "TOTAL",
        ins0to30: format(tna.total_Ins0to30),
        ins30to60: format(tna.total_Ins30to60),
        ins60to90: format(tna.total_Ins60to90),
        insOver90: format(tna.total_InsOver90),
        total: format(tna.total_Total),
      };

      const averageRow = {
        patientName: "AVERAGE",
        ins0to30: format(tna.avg_Ins0to30),
        ins30to60: format(tna.avg_Ins30to60),
        ins60to90: format(tna.avg_Ins60to90),
        insOver90: format(tna.avg_InsOver90),
        total: format(tna.avg_Total),
      };

      params.api.setPinnedBottomRowData([totalRow, averageRow]);
    }
  };

  useEffect(() => {
    if (
      Array.isArray(InsurenceArReportEnterpriseDataFinancial?.data?.patients)
    ) {
      setRowData(InsurenceArReportEnterpriseDataFinancial.data.patients);
    } else {
      setRowData([]);
    }
  }, [InsurenceArReportEnterpriseDataFinancial]);

  const onBtnExport = useCallback(() => {
    if (gridRef.current?.api) {
      dispatch(
        audittrial({
          clinicId: inputFields,
          comment: `Insurence Ar Financial Modal Report downloaded for the period ${startDate} to ${endDate}`,
        })
      );
      gridRef.current.api.exportDataAsCsv({ fileName: "Insurance AR.csv" });
    } else {
      console.warn("Grid API not ready");
    }
  }, []);
  const handleClose = () => {
    setInsurenceARShow(false);
  };

  return (
    <>
      <Modal
        size="xl"
        show={InsurenceARShow}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Insurance AR: {inputFieldsValue}</Modal.Title>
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
            isLoading={isLoadingInsurenceArReportEnterpriseFinancial}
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

export default InsurenceArModalfinancial;
