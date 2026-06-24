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
import HelpMessage from "../../../../components/common/HelpMessage";

const patientsWithBirthdaysHelpText = (
  <>
    <h5>Patients with Birthdays – Help</h5>

    <strong>Description:</strong>
    <div style={{ marginTop: "8px" }}>
      This widget displays patients who have a scheduled appointment within the
      selected date range and clinic.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Birthday Status Logic:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>
          <strong>Today</strong> – The patient's birthday matches today's month
          and day.
        </li>
        <li>
          <strong>Coming up</strong> – The patient's birthday later in the
          current year than today's date.
        </li>
        <li>
          <strong>Belated</strong> – The patient's birthday has already passed
          in the current year.
        </li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>How Patients Are Selected:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>Patient must have at least one appointment with:</li>
        <li>Status = Scheduled</li>
        <li>Appointment date between the selected Start Date and End Date</li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Birthday Display:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      Birthday is shown as Month Day (e.g., June 2).
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Note:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      The birthday status is calculated using the patient's birth month and day
      compared to today's date, regardless of the year of birth. Only patients
      with scheduled appointments in the selected date range are included in the
      widget.
    </div>
  </>
);
const patientsIncompleteInfoHelpText = (
  <>
    <h5>Patients with Incomplete Info – Help</h5>

    <strong>Description:</strong>
    <div style={{ marginTop: "8px" }}>
      This widget displays patients who have a scheduled appointment within the
      selected date range and clinic and are missing key contact information.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>How Patients Are Selected:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>Patient must have at least one appointment with:</li>
        <li>Status = Scheduled</li>
        <li>Appointment date between the selected Start Date and End Date</li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Phone Column:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <strong>
        Displays "Missing" when both of the following are empty or not provided:
      </strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>Phone Number</li>
        <li>Wireless Phone</li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Email Column:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      Displays "Missing" when the patient's email address is empty or not
      provided.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Purpose:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      Helps identify patients whose contact information is incomplete, making it
      difficult to send appointment reminders, confirmations, recalls, or other
      communications.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Note:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      A patient appears in this widget only if at least one required contact
      field (Phone or Email) is missing. Patients with complete contact
      information are not included.
    </div>
  </>
);
const newPatientsScheduledHelpText = (
  <>
    <h5>New Patients Scheduled – Help</h5>

    <strong>Description:</strong>
    <div style={{ marginTop: "8px" }}>
      This widget displays patients who are marked as New Patients and have a
      scheduled appointment within the selected date range and clinic.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>How Patients Are Selected:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>Appointment belongs to the selected Clinic.</li>
        <li>
          Appointment date falls between the selected Start Date and End Date.
        </li>
        <li>Appointment status is Scheduled.</li>
        <li>Patient is flagged as New Patient (IsNewPatient = 1).</li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Columns:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>Patient – Patient's name.</li>
        <li>
          Insurance – Insurance carrier associated with the appointment. Blank
          if no insurance is linked.
        </li>
        <li>
          Provider – Provider assigned to the appointment. Blank if no provider
          is assigned.
        </li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Purpose:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      Helps the practice identify and track newly scheduled patients, along with
      their insurance and assigned provider information.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Note:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      Each patient is shown only once in the list, even if they have multiple
      qualifying appointments during the selected date range.
    </div>
    <div style={{ marginTop: "8px" }}>
      Patients who are not marked as New Patients or whose appointments are not
      in Scheduled status are excluded from this widget.
    </div>
  </>
);
const CardDropdown = ({ helpMsg, helpContent }) => (
  <Dropdown
    placement="topRight"
    arrow
    trigger={["click"]}
    overlay={() => (
      <Menu
        items={[
          {
            label: <div>Set Goal</div>,
            key: "0",
          },
          {
            label: <span>Add to Home Page</span>,
            key: "1",
          },
          {
            label: <span>Show Detail Panel</span>,
            key: "3",
          },
          {
            label: <div onClick={() => helpMsg(helpContent)}>Help</div>,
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
    isModalOpen,
    setIsModalOpen,
    msg,
    setMsg,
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
  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };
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
                <CardDropdown
                  helpMsg={helpMsg}
                  helpContent={patientsWithBirthdaysHelpText}
                />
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
                <CardDropdown
                  helpMsg={helpMsg}
                  helpContent={newPatientsScheduledHelpText}
                />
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
                <CardDropdown
                  helpMsg={helpMsg}
                  // helpContent={newPatientsScheduledHelpText}
                />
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
                <CardDropdown
                  helpMsg={helpMsg}
                  helpContent={patientsIncompleteInfoHelpText}
                />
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
        <HelpMessage
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          msg={msg}
        />
      </Container>
    </>
  );
};

export default Huddle;
