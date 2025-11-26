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

// ChartJS.register(...registerables);
// ag grid
const { Option } = Select;
const MarketingIQ = () => {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [filterShow, setFilterShow] = useState(false);
  const { MarketingData, MarketingIsLoading } = useSelector(
    (state) => state.marketingSlices
  );
  const { setPatientInputFields } = useContext(Context);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const openPatientOverView = (params) => {
    // console.log("params?.data?", params?.data);
    setPatientOverViewData(params?.data?.patientId);

    setPatientInputFields(params?.data?.patientId);
    setPatientOverViewModal(true);
  };
  const [columnDefs] = useState([
    {
      headerName: "Name",
      field: "name",
      width: 100,
      minWidth: 150,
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
      headerName: "Email",
      field: "email",
      width: 150,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Phone Number",
      field: "phone",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Appointment Time",
      field: "startTime",
      width: 100,
      minWidth: 150,
      cellRenderer: (params) => {
        return params.value ? moment(params.value).format("MM-DD-YYYY") : "";
      },
    },
    {
      headerName: "Status",
      field: "status",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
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
    minWidth: 50,
    enableAutoSizeColumns: true,
    suppressSizeToFit: true,
  };
  useEffect(() => {
    setRowData(MarketingData);
  }, [MarketingData]);

  const onGridReady = (params) => {
    // totalRow(params?.api, rowData);
    // setRowData(productionLeaderData);
  };
  const onBtnExport = useCallback(() => {
    const params = {
      fileName: "MarketingReport.csv",
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, []);

  return (
    <div>
      <Container className="p-3">
        <FilterDashboard />

        <Card className="mt-5 p-3">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              {/* <Form.Group className="d-flex align-items-center filter-item">
                <Form.Label
                  style={{ marginRight: "10px", marginBottom: "2px" }}
                  className="form_select"
                >
                  Select Clinic
                </Form.Label>
                <Select
                  // value={clinicId}
                  style={{ width: "150px" }}
                  // onChange={handleChange}
                  // options={options}
                  dropdownClassName="custom-dropdown-styles"
                  // dropdownStyle={{ width: "150px" }}
                  popupMatchSelectWidth={false}
                  className="custom_dropdown"
                />
              </Form.Group> */}
            </div>
            <div>
              {" "}
              {rowData && rowData.length > 0 && (
                <Button
                  onClick={onBtnExport}
                  className="d-flex exportBtn  exportBtnn align-items-center"
                >
                  Export <FaFileDownload className="mx-1" />
                </Button>
              )}{" "}
            </div>
          </div>

          <div
            className="ag-theme-alpine mt-4"
            style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
          >
            <Grid
              onGridReady={onGridReady}
              columnDefs={columnDefs}
              rowData={rowData}
              gridRef={gridRef}
              defaultColDef={defaultColDef}
              isLoading={MarketingIsLoading}
              setRowData={setRowData}
              // gridOptions={gridOptions}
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
