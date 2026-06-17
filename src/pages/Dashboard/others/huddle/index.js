import { Dropdown, Menu, Popover } from "antd";
import React, { useContext, useEffect, useState, useMemo } from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import { BsThreeDots } from "react-icons/bs";
import FilterDashboard from "../../dashboardHome/FilterDashboard";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchHuddleBirthday,
  fetchnewPatientScheduled,
} from "../../../../redux/HuddleSlice/HuddleSlice";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { useNavigate } from "react-router-dom";
import SelectedPatientOverview from "../../../../components/PatientOverviews/SelectedPatientOverview";
import moment from "moment";

const CardDropdown = () => (
  <Dropdown
    placement="topRight"
    arrow
    trigger={["click"]}
    overlay={() => (
      <Menu
        items={[
          { label: <span>Set Goal</span>, key: "0" },
          { label: <span>Add to Home Page</span>, key: "1" },
          { label: <span>Show Detail Panel</span>, key: "3" },
          {
            label: (
              <Popover
                placement="bottomLeft"
                content={<p>Total data for the time range being viewed</p>}
                trigger="click"
                style={{ zIndex: "9999999" }}
              >
                <span>Help</span>
              </Popover>
            ),
            key: "4",
          },
        ]}
      />
    )}
  >
    <BsThreeDots className="text_color cursors" />
  </Dropdown>
);

const Huddle = () => {
  const navigation = useNavigate();
  const {
    inputFields,
    startDate,
    endDate,
    inputFieldsValue,
    setPatientInputFields,
  } = useContext(Context);
  const dispatch = useDispatch();
  const {
    huddleBirthdayData,
    isLoadinghuddleBirthday,
    newPatientScheduledData,
    isLoadingnewPatientScheduled,
  } = useSelector((state) => state.huddleSlices);

  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  useEffect(() => {
    dispatch(
      fetchHuddleBirthday({
        clinicid: inputFields,
        startDate: startDate,
        endDate: endDate,
      }),
    );
    dispatch(
      fetchnewPatientScheduled({
        clinicid: inputFields,
        startDate: startDate,
        endDate: endDate,
      }),
    );
  }, [inputFields, startDate, endDate]);

  const openPatientOverView = (params) => {
    setPatientOverViewData(params?.data?.id);
    setPatientInputFields(params?.data?.id);
    setPatientOverViewModal(true);
  };

  // ── Birthday grid ──────────────────────────────────────────────────────────
  const birthdayRowData = useMemo(
    () =>
      Array.isArray(huddleBirthdayData)
        ? huddleBirthdayData.filter((p) =>
            ["Today", "Coming up", "Belated"].includes(p.birthdayStatus),
          )
        : [],
    [huddleBirthdayData],
  );

  const [patientsBirthday] = useState([
    {
      headerName: "Patient",
      field: "name",
      minWidth: 150,
      flex: 2,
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
      headerName: "Birthday",
      field: "birthday",
      minWidth: 120,
      flex: 1,
      cellRenderer: (params) => (
        <p> {moment(params.value).format("MM-DD-YYYY")}</p>
      ),
    },
    {
      headerName: "When",
      field: "birthdayStatus",
      minWidth: 110,
      flex: 1,
      cellRenderer: (params) => {
        const colorMap = {
          Today: "#28a745",
          "Coming up": "#1b2a55",
          Belated: "#dc3545",
        };
        return <p>{params.value}</p>;
      },
    },
  ]);

  // ── Incomplete info grid ───────────────────────────────────────────────────
  const incompleteRowData = useMemo(
    () =>
      Array.isArray(huddleBirthdayData)
        ? huddleBirthdayData.filter(
            (p) => p.emailStatus === "Missing" || p.phoneStatus === "Missing",
          )
        : [],
    [huddleBirthdayData],
  );

  const [patientsIncomplete] = useState([
    {
      headerName: "Patient",
      field: "name",
      minWidth: 150,
      flex: 2,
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
      headerName: "Phone",
      field: "phoneStatus",
      minWidth: 100,
      flex: 1,
      cellRenderer: (params) => (
        <p>{params.value === "Missing" ? "Missing" : ""}</p>
      ),
    },
    {
      headerName: "Email",
      field: "emailStatus",
      minWidth: 100,
      flex: 1,
      cellRenderer: (params) => (
        <p>{params.value === "Missing" ? "Missing" : ""}</p>
      ),
    },
  ]);

  const [patientsScheduled] = useState([
    {
      headerName: "Patient",
      field: "name",
      minWidth: 150,
      flex: 2,
      cellRenderer: (params) => (
        <p
          className="ag_grid_caps cursors head_td"
          onClick={() => openPatientOverView(params)}
        >
          {params.value}
        </p>
      ),
    },
    { headerName: "Insurance", field: "insurance", minWidth: 80, flex: 1 },
    { headerName: "Provider", field: "provider", minWidth: 80, flex: 1 },
  ]);

  const [patientsReferring] = useState([
    {
      headerName: "Patient",
      field: "firstName",
      minWidth: 150,
      cellRenderer: (params) => (
        <p className="ag_grid_caps cursors head_td">
          {params.value} {params.data.lastName}
        </p>
      ),
    },
    { headerName: "All #", field: "allCount", minWidth: 100 },
    { headerName: "1 Yr #", field: "yearCount", minWidth: 80 },
    {
      headerName: "Pts Referred Last 1Yr",
      field: "referredPts",
      minWidth: 160,
    },
  ]);

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    minWidth: 100,
  };

  return (
    <>
      <Container className="mt-2">
        <FilterDashboard />

        <Row className="my-4">
          {/* ── Patients with Birthdays ── */}
          <Col lg={6}>
            <Card className="p-3 my-2 rounded_md shadow-md">
              <div className="d-flex justify-content-between align-items-center">
                <div />
                <p className="text-secondary">Patients with Birthdays</p>
                <CardDropdown />
              </div>
              <div
                className="ag-theme-alpine mt-4"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
              >
                <AgGridReact
                  rowData={birthdayRowData}
                  columnDefs={patientsBirthday}
                  defaultColDef={defaultColDef}
                  animateRows={true}
                  rowSelection="multiple"
                  enableBrowserTooltips={true}
                  pagination={true}
                  paginationPageSize={50}
                  debounceVerticalScrollbar={true}
                />
              </div>
            </Card>
          </Col>

          {/* ── New Patients Scheduled ── */}
          <Col lg={6}>
            <Card className="p-3 my-2 rounded_md shadow-md">
              <div className="d-flex justify-content-between align-items-center">
                <div />
                <p className="text-secondary">New Patients Scheduled</p>
                <CardDropdown />
              </div>
              <div
                className="ag-theme-alpine mt-4"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
              >
                <AgGridReact
                  rowData={newPatientScheduledData ?? []}
                  columnDefs={patientsScheduled}
                  defaultColDef={defaultColDef}
                  animateRows={true}
                  rowSelection="multiple"
                  enableBrowserTooltips={true}
                  pagination={true}
                  paginationPageSize={50}
                  debounceVerticalScrollbar={true}
                />
              </div>
            </Card>
          </Col>

          {/* ── Top Referring Patients ── */}
          <Col lg={6}>
            <Card className="p-3 my-2 rounded_md shadow-md">
              <div className="d-flex justify-content-between align-items-center">
                <div />
                <p className="text-secondary">Top Referring Patients</p>
                <CardDropdown />
              </div>
              <div
                className="ag-theme-alpine mt-4"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
              >
                <AgGridReact
                  rowData={[]}
                  columnDefs={patientsReferring}
                  defaultColDef={defaultColDef}
                  animateRows={true}
                  rowSelection="multiple"
                  enableBrowserTooltips={true}
                  pagination={true}
                  paginationPageSize={50}
                  debounceVerticalScrollbar={true}
                />
              </div>
            </Card>
          </Col>

          {/* ── Patients with Incomplete Info ── */}
          <Col lg={6}>
            <Card className="p-3 my-2 rounded_md shadow-md">
              <div className="d-flex justify-content-between align-items-center">
                <div />
                <p className="text-secondary">Patients with Incomplete Info</p>
                <CardDropdown />
              </div>
              <div
                className="ag-theme-alpine mt-4"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
              >
                <AgGridReact
                  rowData={incompleteRowData}
                  columnDefs={patientsIncomplete}
                  defaultColDef={defaultColDef}
                  animateRows={true}
                  rowSelection="multiple"
                  enableBrowserTooltips={true}
                  pagination={true}
                  paginationPageSize={50}
                  debounceVerticalScrollbar={true}
                />
              </div>
            </Card>
          </Col>
        </Row>

        <SelectedPatientOverview
          patientOverViewModal={patientOverViewModal}
          setPatientOverViewModal={setPatientOverViewModal}
          patientOverViewData={patientOverViewData}
          isOpd={false}
        />
      </Container>
    </>
  );
};

export default Huddle;
