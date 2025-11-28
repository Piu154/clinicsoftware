import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useContext,
} from "react";
import { Dropdown, Menu, Popover, Select } from "antd";

import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import {
  BsCalendar,
  BsCurrencyDollar,
  BsPenFill,
  BsThreeDots,
} from "react-icons/bs";
import { GiElectric } from "react-icons/gi";
import { BiUserPlus } from "react-icons/bi";
import FilterDashboard from "../../dashboardHome/FilterDashboard";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import BarChart from "../../../../components/common/BarChart";
import { useDispatch, useSelector } from "react-redux";
import { FaFileDownload } from "react-icons/fa";
import moment from "moment";
import Grid from "../../../../components/common/ModalGrid";
import SelectedPatientOverview from "../../../../components/PatientOverviews/SelectedPatientOverview";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import {
  fetchMarketing,
  fetchMarketingallpatients,
  fetchMarketingPatientNotonRecalls,
} from "../../../../redux/MarketingSlice/MarketingSlice";

// ChartJS.register(...registerables);
// ag grid
const { Option } = Select;
const MarketingIQ = () => {
  const [showFilterDashboard, setShowFilterDashboard] = useState(false);

  const dispatch = useDispatch();
  const gridRef = useRef(null);
  const [rowData, setRowData] = useState([]);
  const [filterShow, setFilterShow] = useState(false);
  const [localLoading, setLocalLoading] = useState(false);

  const {
    MarketingData,
    MarketingIsLoading,
    MarketingPatientNotonRecallsData,
    MarketingPatientNotonRecallsLoading,
    MarketingallpatientsData,
    MarketingallpatientsIsLoading,
  } = useSelector((state) => state.marketingSlices);

  const { setPatientInputFields, inputFields, startDate, endDate } =
    useContext(Context);
    // console.log("MarketingPatientNotonRecallsData",MarketingPatientNotonRecallsData);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  const patientOptions = [
    { label: "All Patients", value: "all" },
    { label: "Patient Not on Scheduled Treatment", value: "scheduled" },
    { label: "Patient Not on Recalls", value: "recalls" },
  ];

  const [selectedPatientType, setSelectedPatientType] = useState("all");

  useEffect(() => {
    if (selectedPatientType === "all") {
      dispatch(fetchMarketingallpatients(inputFields));
    }

    if (selectedPatientType === "scheduled") {
      dispatch(fetchMarketing({ inputFields, startDate, endDate }));
    }

    if (selectedPatientType === "recalls") {
      dispatch(fetchMarketingPatientNotonRecalls(inputFields));
    }
  }, [selectedPatientType, inputFields, startDate, endDate]);

  // OPEN MODAL
  const openPatientOverView = (params) => {
    const id = params?.data?.patientId || params?.data?.id;
    setPatientOverViewData(id);
    setPatientInputFields(id);
    setPatientOverViewModal(true);
  };

  // COLUMN DEFINITIONS
  const [columnDefs] = useState([
    {
      headerName: "Name",
      minWidth: 150,
      valueGetter: (params) =>
        params.data.name || params.data.patientName || "N/A",
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps cursors head_td"
            onClick={() => openPatientOverView(params)}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Email",
      field: "email",
      width: 150,
      minWidth: 150,
      cellRenderer: (params) => <p className="cursors">{params.value}</p>,
    },
    {
      headerName: "Phone Number",
      field: "phone",
      width: 150,
      minWidth: 150,
      cellRenderer: (params) => <p className="cursors">{params.value}</p>,
    },
  ]);

  // AG GRID DEFAULT SETTINGS
  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    minWidth: 50,
  };

  useEffect(() => {
    let newData = [];
  
    // pick data based on selection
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
  
    // CLEAN DATA
    const cleaned = newData.filter((item) => {
      const name = (item.name || item.patientName || "").trim();
      const email = (item.email || "").trim();
      const phone = (item.phone || "").trim();
  
      return (
        name !== "" &&
        name !== "." &&
        email !== "" &&
        phone !== ""
      );
    });
  
    setRowData([...cleaned]);
  }, [
    selectedPatientType,
    MarketingData,
    MarketingPatientNotonRecallsData,
    MarketingallpatientsData,
  ]);
  
  
  const onGridReady = (params) => {
    gridRef.current = params.api; // ✔ assigns AG Grid API
  };

  const onBtnExport = useCallback(() => {
    if (!gridRef.current) {
      console.error("Grid API not set");
      return;
    }

    gridRef.current.exportDataAsCsv({
      fileName: "MarketingReport.csv",
    });
  }, []);

  return (
    <div>
      <Container className="p-3">
        {showFilterDashboard && <FilterDashboard />}

        <Card className="mt-5 p-3">
          <div className="d-flex justify-content-end align-items-center gap-3">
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
                dropdownClassName="custom-dropdown-styles"
                popupMatchSelectWidth={false}
                className="custom_dropdown"
              />
            </Form.Group>

            {rowData.length > 0 && (
              <Button
                onClick={onBtnExport}
                className="d-flex exportBtn exportBtnn align-items-center"
              >
                Export <FaFileDownload className="mx-1" />
              </Button>
            )}
          </div>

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
