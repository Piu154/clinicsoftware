import { Dropdown, Menu, Popover, Select } from "antd";
import React, { useContext, useEffect, useRef, useState, useMemo } from "react";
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

const { Option } = Select;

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
  // console.log("newPatientScheduledData", newPatientScheduledData);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  // search state per grid
  const [birthdaySearch, setBirthdaySearch] = useState("");
  const [scheduledSearch, setScheduledSearch] = useState("");
  const [referringSearch, setReferringSearch] = useState("");
  const [incompleteSearch, setIncompleteSearch] = useState("");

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
  const birthdayBaseData = useMemo(
    () =>
      Array.isArray(huddleBirthdayData)
        ? huddleBirthdayData.filter((p) =>
            ["Today", "Coming up", "Belated"].includes(p.birthdayStatus),
          )
        : [],
    [huddleBirthdayData],
  );

  const birthdayRowData = useMemo(() => {
    const q = birthdaySearch.toLowerCase().trim();
    if (!q) return birthdayBaseData;
    return birthdayBaseData.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.birthday?.toLowerCase().includes(q) ||
        p.birthdayStatus?.toLowerCase().includes(q),
    );
  }, [birthdayBaseData, birthdaySearch]);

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
      // value is a plain string like "December 7" — render as-is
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
  const incompleteBaseData = useMemo(
    () =>
      Array.isArray(huddleBirthdayData)
        ? huddleBirthdayData.filter(
            (p) => p.emailStatus === "Missing" || p.phoneStatus === "Missing",
          )
        : [],
    [huddleBirthdayData],
  );

  const incompleteRowData = useMemo(() => {
    const q = incompleteSearch.toLowerCase().trim();
    if (!q) return incompleteBaseData;
    return incompleteBaseData.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.phoneStatus?.toLowerCase().includes(q) ||
        p.emailStatus?.toLowerCase().includes(q),
    );
  }, [incompleteBaseData, incompleteSearch]);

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
        <p
        // style={{
        //   color: params.value === "Missing" ? "#dc3545" : "inherit",
        //   margin: 0,
        // }}
        >
          {params.value === "Missing" ? "Missing" : ""}
        </p>
      ),
    },
    {
      headerName: "Email",
      field: "emailStatus",
      minWidth: 100,
      flex: 1,
      cellRenderer: (params) => (
        <p
        // style={{
        //   color: params.value === "Missing" ? "#dc3545" : "inherit",
        //   margin: 0,
        // }}
        >
          {params.value === "Missing" ? "Missing" : ""}
        </p>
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
    flex: 1,
    resizable: true,
    minWidth: 100,
  };

  // ── Reusable search input ──────────────────────────────────────────────────
  const SearchInput = ({ value, onChange }) => (
    <Row>
      <Col lg={6} />
      <Col lg={6}>
        <input
          className="filter_search border-0 p-2 rounded_md"
          type="text"
          placeholder="Search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </Col>
    </Row>
  );
  const scheduledRowData = useMemo(() => {
    const q = scheduledSearch.toLowerCase().trim();
    const base = Array.isArray(newPatientScheduledData)
      ? newPatientScheduledData
      : [];
    if (!q) return base;
    return base.filter(
      (p) =>
        p.name?.toLowerCase().includes(q) ||
        p.insurance?.toLowerCase().includes(q) ||
        p.provider?.toLowerCase().includes(q),
    );
  }, [newPatientScheduledData, scheduledSearch]);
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
              <SearchInput
                value={birthdaySearch}
                onChange={setBirthdaySearch}
              />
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
              <SearchInput
                value={scheduledSearch}
                onChange={setScheduledSearch}
              />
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
              <SearchInput
                value={referringSearch}
                onChange={setReferringSearch}
              />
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
              <SearchInput
                value={incompleteSearch}
                onChange={setIncompleteSearch}
              />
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
