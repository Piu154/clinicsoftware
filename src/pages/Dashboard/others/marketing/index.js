import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useContext,
} from "react";
import { Dropdown, Menu, Select } from "antd";
import { Button, Card, Container, Form } from "react-bootstrap";
import { BsThreeDots } from "react-icons/bs";
import { FaFileDownload } from "react-icons/fa";
import FilterDashboard from "../../dashboardHome/FilterDashboard";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import Grid from "../../../../components/common/ModalGrid";
import SelectedPatientOverview from "../../../../components/PatientOverviews/SelectedPatientOverview";
import { Context } from "../../../../components/common/AppCentralisedDataStore";

import {
  fetchMarketing,
  fetchMarketingallpatients,
  fetchMarketingPatientNotonRecalls,
} from "../../../../redux/MarketingSlice/MarketingSlice";
import { MdHelp } from "react-icons/md";
import MarketingHelpTextModal from "./marketingHelpText";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";

const { Option } = Select;

const MarketingIQ = () => {
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showFilterDashboard, setShowFilterDashboard] = useState(true);
  const [rowData, setRowData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [patientOverViewData, setPatientOverViewData] = useState(null);

  const gridRef = useRef(null);
  const dispatch = useDispatch();

  const {
    MarketingData,
    MarketingIsLoading,
    MarketingPatientNotonRecallsData,
    MarketingPatientNotonRecallsLoading,
    MarketingallpatientsData,
    MarketingallpatientsIsLoading,
  } = useSelector((state) => state.marketingSlices);

  const [IsModalOpen, setIsModalOpen] = useState(false);
  const {
    setPatientInputFields,
    setMsg,

    inputFields,
    startDate,
    endDate,
  } = useContext(Context);

  const patientOptions = [
    { label: "All Patients", value: "all" },
    { label: "Patient Not On Scheduled Treatment", value: "scheduled" },
    { label: "Patient Not On Recalls", value: "recalls" },
  ];

  const [selectedPatientType, setSelectedPatientType] = useState("scheduled");

  useEffect(() => {
    if (selectedPatientType === "all") {
      dispatch(fetchMarketingallpatients(inputFields));
    } else if (selectedPatientType === "scheduled") {
      dispatch(fetchMarketing({ inputFields, startDate, endDate }));
    } else if (selectedPatientType === "recalls") {
      dispatch(fetchMarketingPatientNotonRecalls(inputFields));
    }
  }, [selectedPatientType, inputFields, startDate, endDate]);

  useEffect(() => {
    let newData = [];

    switch (selectedPatientType) {
      case "scheduled":
        newData = MarketingData || [];
        break;

      case "recalls":
        newData = MarketingPatientNotonRecallsData || [];
        break;

      case "all":
        newData = MarketingallpatientsData || [];
        break;
    }

    setRowData([...newData]);
  }, [
    selectedPatientType,
    MarketingData,
    MarketingPatientNotonRecallsData,
    MarketingallpatientsData,
  ]);
  // console.log("rowData", rowData);
  const openPatientOverView = (params) => {
    const id = params?.data?.patientId || params?.data?.id;
    setPatientOverViewData(id);
    setPatientInputFields(id);
    setPatientOverViewModal(true);
  };

  const columnDefs = [
    {
      headerName: "Name",
      colId: "nameColumn",
      field: "name",
      minWidth: 150,
      valueGetter: (params) =>
        params.data?.name ||
        params.data?.patientName ||
        params.data?.patient_name ||
        "N/A",
      cellRenderer: (params) => (
        <p
          className="ag_grid_caps cursors head_td"
          onClick={() => openPatientOverView(params)}
        >
          {params.value}
        </p>
      ),
    },
    {
      headerName: "Email",
      field: "email",
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Phone Number",
      field: "phone",
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "Address",
      field: "address",
      width: 150,
      minWidth: 150,
    },
    {
      headerName: "City",
      field: "city",
      width: 150,
      minWidth: 150,
    },
    { headerName: "State", field: "state", hide: true },
    { headerName: "Zip", field: "zipCode", hide: true },
  ];

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    minWidth: 50,
  };

  const onGridReady = (params) => {
    gridRef.current = params.api;
  };

  const onBtnExport = () => {
    if (gridRef.current) {
      dispatch(
        audittrial({
          clinicId: inputFields,
          comment: `Marketing Excel exported : ${startDate} to ${endDate}`,
        })
      );
      gridRef.current.exportDataAsCsv({
        fileName: "MarketingReport.csv",
        columnKeys: [
          "nameColumn",
          "email",
          "phone",
          "address",
          "city",
          "state",
          "zipCode",
        ],
        allColumns: false,
        processCellCallback: (params) => {
          if (params.column.getColId() === "nameColumn") {
            const data = params.node.data;
            return (
              data?.name || data?.patientName || data?.patient_name || "N/A"
            );
          }
          return params.value;
        },
      });
    }
  };
  return (
    <div className=" mt-2">
      {/* <Container className="dashboard_section"> */}
      {showFilterDashboard && <FilterDashboard />}

      <Card className="mt-5 p-3">
        <div className="d-flex justify-content-end align-items-center gap-3">
          {/* PATIENT TYPE SELECT */}
          <Form.Group className="d-flex align-items-center filter-item">
            <Form.Label
              style={{ marginRight: "10px", marginBottom: "2px" }}
              className="form_select"
            >
              Select
            </Form.Label>

            <Select
              value={selectedPatientType}
              style={{ width: "260px" }}
              onChange={(value) => {
                setSelectedPatientType(value);
                setShowFilterDashboard(value === "scheduled");
              }}
              options={patientOptions}
              popupMatchSelectWidth={false}
              className="custom_dropdown"
            />
          </Form.Group>
          {/* EXPORT BUTTON */}
          {rowData.length > 0 && (
            <Button
              onClick={onBtnExport}
              className="d-flex exportBtn exportBtnn align-items-center"
            >
              Export <FaFileDownload className="mx-1" />
            </Button>
          )}
          <div
            style={{
              top: "0px",

              cursor: "pointer",

              fontSize: "20px",
            }}
            onClick={() => setShowHelpModal(true)}
            title="Help"
          >
            <MdHelp />
          </div>
        </div>

        {/* GRID */}
        <div
          className="ag-theme-alpine mt-4"
          style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
        >
          <Grid
            onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={rowData}
            defaultColDef={defaultColDef}
            isLoading={
              MarketingIsLoading ||
              MarketingPatientNotonRecallsLoading ||
              MarketingallpatientsIsLoading
            }
          />
        </div>
      </Card>

      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />
      <MarketingHelpTextModal
        show={showHelpModal}
        onClose={() => setShowHelpModal(false)}
      />
    </div>
  );
};

export default MarketingIQ;
