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

const { Option } = Select;

const MarketingIQ = () => {
  const [showFilterDashboard, setShowFilterDashboard] = useState(false);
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

  const {
    setPatientInputFields,
    setMsg,
    setIsModalOpen,
    inputFields,
    startDate,
    endDate,
  } = useContext(Context);

  // ----------------------------------------------------------
  // HELP TEXT (as safe HTML string so modal can render it)
  // ----------------------------------------------------------

  const patientsHelpText = `
      <h5>Get all patients – List of all Active patients</h5>

      <h5 style="margin-top:12px">Patients Not on Recall – Help Guide</h5>
      <div style="margin-top:4px">
        <strong>Description:</strong>
        <div style="margin-top:8px">
          This section tracks the list of active patients who are not currently
          enrolled in any recall program. It helps in identifying patients who 
          may not be receiving regular dental care, allowing for targeted 
          follow-up to improve patient health outcomes.
        </div>
      </div>

      <h5 style="margin-top:12px">Patients Not on Scheduled Treatment – Help Guide</h5>
      <div style="margin-top:4px">
        <strong>Description:</strong>
        <div style="margin-top:8px">
          This section tracks the list of active patients who have appointment 
          during date range but not scheduled any treatment (not assigned any 
          procedure code). It helps in identifying patients who may not be 
          receiving regular dental care.
        </div>
      </div>
    `;

  const helpMsg = () => {
    setMsg(patientsHelpText);
    setIsModalOpen(true);
  };

  // ----------------------------------------------------------
  // PATIENT SELECT TYPE
  // ----------------------------------------------------------

  const patientOptions = [
    { label: "All Patients", value: "all" },
    { label: "Patient Not on Scheduled Treatment", value: "scheduled" },
    { label: "Patient Not on Recalls", value: "recalls" },
  ];

  const [selectedPatientType, setSelectedPatientType] = useState("all");

  // ----------------------------------------------------------
  // FETCH DATA BASED ON SELECTION
  // ----------------------------------------------------------

  useEffect(() => {
    if (selectedPatientType === "all") {
      dispatch(fetchMarketingallpatients(inputFields));
    } else if (selectedPatientType === "scheduled") {
      dispatch(fetchMarketing({ inputFields, startDate, endDate }));
    } else if (selectedPatientType === "recalls") {
      dispatch(fetchMarketingPatientNotonRecalls(inputFields));
    }
  }, [selectedPatientType, inputFields, startDate, endDate]);

  // ----------------------------------------------------------
  // CLEAN AND SET ROWDATA
  // ----------------------------------------------------------

  useEffect(() => {
    let newData = [];

    if (selectedPatientType === "scheduled") newData = MarketingData || [];
    if (selectedPatientType === "recalls")
      newData = MarketingPatientNotonRecallsData || [];
    if (selectedPatientType === "all") newData = MarketingallpatientsData || [];

    const cleaned = newData.filter((item) => {
      const name = (item.name || item.patientName || "").trim();
      const email = (item.email || "").trim();
      const phone = (item.phone || "").trim();
      return name !== "" && name !== "." && email !== "" && phone !== "";
    });

    setRowData(cleaned);
  }, [
    selectedPatientType,
    MarketingData,
    MarketingPatientNotonRecallsData,
    MarketingallpatientsData,
  ]);

  // ----------------------------------------------------------
  // OPEN PATIENT OVERVIEW MODAL
  // ----------------------------------------------------------

  const openPatientOverView = (params) => {
    const id = params?.data?.patientId || params?.data?.id;
    setPatientOverViewData(id);
    setPatientInputFields(id);
    setPatientOverViewModal(true);
  };

  // ----------------------------------------------------------
  // COLUMN DEFINITIONS
  // ----------------------------------------------------------

  const columnDefs = [
    {
      headerName: "Name",
      minWidth: 150,
      valueGetter: (params) =>
        params.data.name || params.data.patientName || "N/A",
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
      gridRef.current.exportDataAsCsv({
        fileName: "MarketingReport.csv",
      });
    }
  };

  // ----------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------

  return (
    <div>
      <Container className="p-3 big_cards">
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

            {/* THREE DOT MENU */}
            <div className="big_cards_card">
              <Dropdown
                placement="topRight"
                arrow
                trigger={["click"]}
                overlay={
                  <Menu
                    items={[
                      { label: <span>Set Goal</span>, key: "0" },
                      { label: <span>Add to Home Page</span>, key: "1" },
                      { label: <span>Show Detail Panel</span>, key: "3" },
                      {
                        label: <span onClick={helpMsg}>Help</span>,
                        key: "4",
                      },
                    ]}
                  />
                }
              >
                <BsThreeDots className="cursor-pointer three-dots-icon" />
              </Dropdown>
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
      </Container>

      {/* PATIENT OVERVIEW MODAL */}
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />
    </div>
  );
};

export default MarketingIQ;
