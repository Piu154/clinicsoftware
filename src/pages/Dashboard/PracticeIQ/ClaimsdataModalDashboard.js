import React, { useEffect, useState } from "react";
import { Dropdown, Input, Menu, Progress } from "antd";
import {
  Card,
  Col,
  Container,
  ProgressBar,
  Row,
  Table,
  Button,
  Modal,
} from "react-bootstrap";

import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useContext, useRef } from "react";
import Search from "antd/lib/input/Search";
import { useDispatch, useSelector } from "react-redux";
import { BsThreeDots } from "react-icons/bs";
import { Context } from "../../../components/common/AppCentralisedDataStore";

import {
  fetchArClaimData,
  fetchARClaimDataDashboard,
  fetchARDetail,
} from "../../../redux/FinancialArSlice";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import Grid from "../../../components/common/ModalGrid";
import Skeleton from "react-loading-skeleton";
import { FaFileDownload } from "react-icons/fa";
import { useCallback } from "react";
import { Loader } from "../../../UI/Loader/Loader";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const ClaimsdataModalDashboard = ({
  noOfClaimsOpen,
  setnoOfClaimsOpen,
  inputFields,
}) => {
  const dispatch = useDispatch();

  const { arClaimDataDashboard, isLoadingarClaimDataDashboard } = useSelector(
    (state) => state.financialArSlices
  );

  const { inputFieldsValue, setPatientInputFields } = useContext(Context);
  // console.log("arClaimDataDashboard", arClaimDataDashboard);
  const [activeFilter, setActiveFilter] = useState("all");
  const [filteredData, setFilteredData] = useState([]);
  const [ARurrentShow, setARurrentShow] = useState(false);
  const { isModalOpen, setIsModalOpen, msg, setMsg, startDate, endDate } =
    useContext(Context);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [searchText, setSearchText] = useState("");

  const helpMsg = (e) => {
    setMsg(e);
    setnoOfClaimsOpen(true);
  };
  useEffect(() => {
    if (noOfClaimsOpen && arClaimDataDashboard?.patients?.length > 0) {
      setRowData(arClaimDataDashboard.patients);
    }
  }, [noOfClaimsOpen, arClaimDataDashboard]);

  const openPatientOverView = (params) => {
    setPatientOverViewData(params?.data?.patientId);
    setPatientInputFields(params?.data?.patientId);
    setPatientOverViewModal(true);
  };

  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);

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
      width: 100,
      minWidth: 100,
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
      width: 100,
      minWidth: 100,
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
      width: 100,
      minWidth: 100,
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
      width: 100,
      minWidth: 100,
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
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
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
    if (!Array.isArray(data) || data.length === 0) {
      api.setPinnedBottomRowData([]);
      return;
    }

    const calcTotalCols = [
      "ins0to30",
      "ins30to60",
      "ins60to90",
      "insOver90",
      "total",
    ];

    // helper: safely convert to number (handles commas, $ symbols, parentheses)
    const toNumber = (val) => {
      if (val === null || val === undefined || val === "") return NaN;
      if (typeof val === "number" && isFinite(val)) return val;

      let s = String(val).trim();
      if (/^\(.*\)$/.test(s)) s = "-" + s.replace(/^\(|\)$/g, ""); // handle (123)
      s = s.replace(/[, ]+/g, "").replace(/[^\d.\-]/g, ""); // remove commas, symbols
      const n = parseFloat(s);
      return isNaN(n) ? NaN : n;
    };

    const totalRowObj = {};
    const averageRowObj = {};
    totalRowObj["patientName"] = "TOTAL";
    averageRowObj["patientName"] = "AVERAGE";

    calcTotalCols.forEach((col) => {
      let total = 0;
      let count = 0;

      data.forEach((line) => {
        const num = toNumber(line[col]);
        if (!isNaN(num)) {
          total += num;
          count++;
        }
      });

      totalRowObj[col] = Number(total.toFixed(2));
      averageRowObj[col] = count > 0 ? Number((total / count).toFixed(2)) : 0;
    });

    api.setPinnedBottomRowData([totalRowObj, averageRowObj]);
  };

  const onGridReady = (params) => {
    totalRow(params.api, rowData);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Claims Data Modal Dashboard Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const headerTitle = `No. of Open Claims - ${inputFieldsValue}`;

    const params = {
      fileName: "No. of Open Claims.csv",
      customHeader: `${headerTitle}\n`,
    };

    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <Modal
        show={noOfClaimsOpen}
        onHide={() => setnoOfClaimsOpen(false)}
        size="xl"
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>No. of Open Claims - {inputFieldsValue}</Modal.Title>
        </Modal.Header>
        <div className="d-flex justify-content-end mt-2 mr-3">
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
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingarClaimDataDashboard}
            setRowData={setRowData}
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

export default ClaimsdataModalDashboard;
