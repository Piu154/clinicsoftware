import { Dropdown, Menu, Popover } from "antd";
import React, { useContext, useEffect, useState, useMemo } from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import { BsThreeDots, BsClock, BsThreeDotsVertical } from "react-icons/bs";
import { FaChartLine, FaDollarSign, FaHourglassHalf } from "react-icons/fa";
import { HiOutlineUserGroup } from "react-icons/hi";
import { FiUser } from "react-icons/fi";
import FilterDashboard from "../../dashboardHome/FilterDashboard";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchHuddleBasic,
  fetchHuddleBirthday,
  fetchhuddleGetAppointment,
  fetchnewPatientScheduled,
} from "../../../../redux/HuddleSlice/HuddleSlice";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { useNavigate } from "react-router-dom";
import SelectedPatientOverview from "../../../../components/PatientOverviews/SelectedPatientOverview";
import moment from "moment";
import HelpMessage from "../../../../components/common/HelpMessage";
import { Loader } from "../../../../UI/Loader/Loader";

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
const dailyProdHelpText = (
  <>
    <h5>Daily Prod – Help</h5>

    <strong>Description:</strong>
    <div style={{ marginTop: "8px" }}>
      Daily Prod represents the total{" "}
      <strong>
        gross revenue generated from all completed dental procedures
      </strong>{" "}
      during the selected date range. It reflects the production amount{" "}
      <strong>before deductions</strong>, such as adjustments, write-offs, or
      discounts.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Calculation:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>
          Filtering procedure records where{" "}
          <strong>ProcStatus = 'C' (Completed)</strong>.
        </li>
        <li>
          Including only procedures where <strong>ProcDate</strong> falls within
          the selected date range.
        </li>
        <li>
          Summing the <strong>ProcFee</strong> of all qualifying completed
          procedures.
        </li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Formula:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <strong>Daily Prod = SUM(ProcFee)</strong> for all completed procedures
      within the selected date range.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Example:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      If three completed procedures within the selected time range have the
      following fees:
    </div>

    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>$100</li>
        <li>$200</li>
        <li>$150</li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Daily Prod = $100 + $200 + $150 = $450</strong>
    </div>
  </>
);
const txPendingPatientsScheduledHelpText = (
  <>
    <h5>Tx Pending in Patients Scheduled – Help</h5>

    <strong>Description:</strong>
    <div style={{ marginTop: "8px" }}>
      Tx Pending in Patients Scheduled represents the number of patients who
      have pending treatments and have scheduled appointments.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Calculation:</strong>
    </div>

    <div style={{ marginTop: "8px" }}>
      The calculation is straightforward. This KPI can be computed by the
      following steps:
    </div>

    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>Identify all patients with pending treatments.</li>
        <li>
          From this group, count the number of patients who have scheduled
          appointments.
        </li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Formula:</strong>
    </div>

    <div style={{ marginTop: "8px" }}>
      In simple math, it can be expressed as:
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>
        Tx Pending in Patients Scheduled = Count of Patients with Pending
        Treatments who have Scheduled Appointments
      </strong>
    </div>
  </>
);
const dueARPatientsScheduledHelpText = (
  <>
    <h5>AR Due – Help</h5>

    <strong>Description:</strong>
    <div style={{ marginTop: "8px" }}>
      This KPI, <strong>"Due AR Patients Scheduled,"</strong> measures the
      number of patients who have been scheduled for appointments and have
      outstanding accounts receivable (AR). This is an important metric for
      dental offices to track, as it helps ensure that patients who owe money
      are still receiving necessary dental care while making arrangements to
      settle their dues.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>How to Calculate:</strong>
    </div>

    <div style={{ marginTop: "8px" }}>
      the number of patients who have outstanding balances (accounts receivable)
      and have been scheduled for future appointments within a specific period.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Example:</strong>
    </div>

    <div style={{ marginTop: "8px" }}>If you have 100 patients in total:</div>

    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>50 of these patients have outstanding balances.</li>
        <li>
          Out of these 50 patients, 30 have been scheduled for upcoming
          appointments.
        </li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>
        Therefore, Due AR Patients Scheduled = Number of patients with
        outstanding balances who are scheduled for appointments = 30
      </strong>
    </div>
  </>
);
const scheduledForDoctorsHelpText = (
  <>
    <h5>Scheduled for Providers – Help</h5>

    <strong>Description:</strong>
    <div style={{ marginTop: "8px" }}>
      This section displays appointment scheduling information for the selected
      date range.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Scheduled:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <strong>Scheduled</strong> represents the{" "}
      <strong>total number of unique appointments scheduled</strong> during the
      selected date range.
    </div>

    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>Includes appointments within the selected date range.</li>
        <li>
          Excludes <strong>Broken</strong> and <strong>Cancelled</strong>{" "}
          appointments.
        </li>
        <li>Each appointment is counted only once.</li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Calculation:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <strong>
        Scheduled = Total Unique Scheduled Appointments − Broken − Cancelled
        Appointments
      </strong>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Patients Scheduled:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <strong>Patients Scheduled</strong> represents the{" "}
      <strong>
        total number of unique patients with scheduled appointments
      </strong>{" "}
      during the selected date range.
    </div>

    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>Includes only appointments that are not Broken or Cancelled.</li>
        <li>
          Each patient is counted only once, even if the patient has multiple
          appointments.
        </li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Calculation:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <strong>Patients Scheduled = COUNT(DISTINCT Patient)</strong> for valid
      scheduled appointments.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>New Patients Scheduled:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <strong>New Patients Scheduled</strong> represents the{" "}
      <strong>
        total number of new patients who have scheduled appointments
      </strong>{" "}
      during the selected date range.
    </div>

    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>
          Includes only scheduled appointments that are not Broken or Cancelled.
        </li>
        <li>
          Counts only patients identified as <strong>New Patients</strong> for
          those appointments.
        </li>
        <li>Each new patient is counted once.</li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Calculation:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>
      <strong>New Patients Scheduled = COUNT(DISTINCT New Patients)</strong>{" "}
      among valid scheduled appointments.
    </div>

    <div style={{ marginTop: "8px" }}>
      <strong>Example:</strong>
    </div>
    <div style={{ marginTop: "8px" }}>If the selected date range contains:</div>

    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>100 total appointments</li>
        <li>5 Broken appointments</li>
        <li>5 Cancelled appointments</li>
        <li>70 unique patients</li>
        <li>12 unique new patients</li>
      </ul>
    </div>

    <div style={{ marginTop: "8px" }}>
      <ul style={{ marginLeft: "16px" }}>
        <li>
          <strong>Scheduled = 100 − 5 − 5 = 90</strong>
        </li>
        <li>
          <strong>Patients Scheduled = 70</strong>
        </li>
        <li>
          <strong>New Patients Scheduled = 12</strong>
        </li>
      </ul>
    </div>
  </>
);
const CardDropdown = ({ helpContent, helpMsg }) => {
  const items = [
    {
      key: "help",
      label: "Help",
      onClick: () => {
        if (typeof helpMsg === "function") {
          helpMsg(helpContent);
        }
      },
    },
  ];

  return (
    <Dropdown menu={{ items }} trigger={["click"]} placement="bottomRight">
      <button
        type="button"
        className="btn btn-link p-0 border-0 shadow-none"
        onClick={(e) => e.preventDefault()}
      >
        <BsThreeDotsVertical size={18} />
      </button>
    </Dropdown>
  );
};
const StatCard = ({
  icon,
  iconBg,
  title,
  value,
  subtitle,
  helpMsg,
  helpContent,
  isLoading = false,
}) => (
  <Card className="p-3 my-2 rounded_md shadow-md h-100">
    <div className="d-flex justify-content-between align-items-start">
      <div
        className="d-flex align-items-center justify-content-center rounded-circle"
        style={{
          width: 36,
          height: 36,
          background: iconBg,
        }}
      >
        {icon}
      </div>

      <CardDropdown helpMsg={helpMsg} helpContent={helpContent} />
    </div>

    <p className="text-secondary mt-3 mb-1" style={{ fontSize: 14 }}>
      {title}
    </p>

    {isLoading ? (
      <Loader paramsHeight={3.5} imgSize={"40px"} />
    ) : (
      <>
        <h4 className="fw-bold mb-0" style={{ color: "#1b2a55" }}>
          {value}
        </h4>

        {subtitle && (
          <div
            className="d-flex align-items-center text-secondary mt-2"
            style={{ fontSize: 12, gap: 4 }}
          >
            <BsClock size={12} />
            <span>{subtitle}</span>
          </div>
        )}
      </>
    )}
  </Card>
);
const TodaysNumbers = ({
  mtdProd,
  arDue,
  txPending,
  unscheduledFamMembers,
  helpMsg,
  isLoading = false,
}) => (
  <>
    <p className="fw-bold mb-2" style={{ color: "#1b2a55" }}>
      Today's Numbers
    </p>
    <Row>
      <Col lg={3} md={6} sm={12}>
        <StatCard
          icon={<FaChartLine color="#28a745" size={16} />}
          iconBg="#e6f7ec"
          title="Daily Prod"
          value={`$${(mtdProd ?? 0).toLocaleString()}`}
          helpMsg={helpMsg}
          helpContent={dailyProdHelpText}
          isLoading={isLoading}
        />
      </Col>
      <Col lg={3} md={6} sm={12}>
        <StatCard
          icon={<FaDollarSign color="#e04f6e" size={16} />}
          iconBg="#fdeaee"
          title="AR Due"
          value={`$${(arDue ?? 0).toLocaleString()}`}
          helpMsg={helpMsg}
          helpContent={dueARPatientsScheduledHelpText}
          isLoading={isLoading}
        />
      </Col>
      <Col lg={3} md={6} sm={12}>
        <StatCard
          icon={<FaHourglassHalf color="#f5a623" size={16} />}
          iconBg="#fdf3e0"
          title="Tx Pending"
          value={`$${(txPending ?? 0).toLocaleString()}`}
          helpMsg={helpMsg}
          helpContent={txPendingPatientsScheduledHelpText}
          isLoading={isLoading}
        />
      </Col>
      <Col lg={3} md={6} sm={12}>
        <StatCard
          icon={<HiOutlineUserGroup color="#1b6fd1" size={18} />}
          iconBg="#e7f0fc"
          title="Unscheduled Fam Members"
          value={unscheduledFamMembers ?? 0}
          isLoading={isLoading}
        />
      </Col>
    </Row>
  </>
);

const ScheduledForDoctors = ({
  scheduled,
  patientsScheduled,
  newPatientsScheduled,
  availableUnits,
  rowData = [],
  columnDefs,
  defaultColDef,
  helpMsg,
  isLoading = false,
  isNewPatientsLoading = false,
}) => {
  return (
    <>
      <p className="fw-bold mb-2 mt-4" style={{ color: "#1b2a55" }}>
        Scheduled for Providers
      </p>
      <Card className="p-3 my-2 rounded_md shadow-md">
        <div className="d-flex justify-content-end align-items-center">
          <div className="d-flex align-items-center me-3">
            <FiUser className="text_color me-1" />
          </div>
          <CardDropdown
            helpMsg={helpMsg}
            helpContent={scheduledForDoctorsHelpText}
          />
        </div>

        <Row className="mb-2">
          <Col md={3} sm={6} xs={6}>
            <div className="d-flex justify-content-between align-items-center">
              <p className="text-secondary mb-1" style={{ fontSize: 14 }}>
                Scheduled
              </p>
            </div>
            {isLoading ? (
              <Loader paramsHeight={3.5} imgSize={"40px"} />
            ) : (
              <h5 className="fw-bold" style={{ color: "#1b2a55" }}>
                ${(scheduled ?? 0).toLocaleString()}
              </h5>
            )}
          </Col>
          <Col md={3} sm={6} xs={6}>
            <p className="text-secondary mb-1" style={{ fontSize: 14 }}>
              Patients Scheduled
            </p>
            {isLoading ? (
              <Loader paramsHeight={3.5} imgSize={"40px"} />
            ) : (
              <h5 className="fw-bold" style={{ color: "#1b2a55" }}>
                {patientsScheduled ?? 0}
              </h5>
            )}
          </Col>
          <Col md={3} sm={6} xs={6}>
            <p className="text-secondary mb-1" style={{ fontSize: 14 }}>
              New Patients Scheduled
            </p>
            {isNewPatientsLoading ? (
              <Loader paramsHeight={3.5} imgSize={"40px"} />
            ) : (
              <h5 className="fw-bold" style={{ color: "#1b2a55" }}>
                {newPatientsScheduled ?? 0}
              </h5>
            )}
          </Col>
          <Col md={3} sm={6} xs={6}>
            <p className="text-secondary mb-1" style={{ fontSize: 14 }}>
              Available Units
            </p>
            <h5 className="fw-bold" style={{ color: "#1b2a55" }}>
              {availableUnits ?? 0}
            </h5>
          </Col>
        </Row>

        <div
          className="ag-theme-alpine position-relative"
          style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
        >
          {isLoading && (
            <div
              className="d-flex flex-column align-items-center justify-content-center"
              style={{
                position: "absolute",
                inset: 0,
                zIndex: 5,
                background: "rgba(255, 255, 255, 0.75)",
              }}
            >
              <Loader paramsHeight={3.5} imgSize={"40px"} />
              <span className="text-secondary mt-2" style={{ fontSize: 13 }}>
                Loading appointments...
              </span>
            </div>
          )}
          <AgGridReact
            rowData={isLoading ? [] : rowData}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            animateRows={true}
            enableBrowserTooltips={true}
            pagination={true}
            paginationPageSize={15}
            paginationPageSizeSelector={[10, 25, 50, 100]}
            debounceVerticalScrollbar={true}
            overlayNoRowsTemplate={
              isLoading
                ? "<span></span>"
                : "<span>No appointments to show</span>"
            }
          />
        </div>
      </Card>
    </>
  );
};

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
    huddleBasicData,
    isLoadinghuddleBasic,
    huddleGetAppointmentsData,
    isLoadinghuddleGetAppointment,
  } = useSelector((state) => state.huddleSlices);
  // console.log("huddleBasicData", huddleBasicData);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };
  // useEffect(() => {
  //   dispatch(
  //     fetchHuddleBirthday({
  //       clinicid: inputFields,
  //       startDate: startDate,
  //       endDate: endDate,
  //     }),
  //   );
  //   dispatch(
  //     fetchnewPatientScheduled({
  //       clinicid: inputFields,
  //       startDate: startDate,
  //       endDate: endDate,
  //     }),
  //   );
  //   dispatch(
  //     fetchHuddleBasic({
  //       clinicid: inputFields,
  //       startDate: startDate,
  //       endDate: endDate,
  //     }),
  //   );
  //   dispatch(
  //     fetchhuddleGetAppointment({
  //       clinicid: inputFields,
  //       startDate: startDate,
  //       endDate: endDate,
  //     }),
  //   );
  // }, [inputFields, startDate, endDate]);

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

  const [scheduledForDoctorsColumns] = useState([
    {
      headerName: "Time",
      field: "time",
      minWidth: 100,
      flex: 1,
    },
    {
      headerName: "Patient",
      field: "patient",
      minWidth: 160,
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
      headerName: "$$",
      field: "amount",
      minWidth: 90,
      flex: 1,
    },
    {
      headerName: "Codes",
      field: "codes",
      minWidth: 110,
      flex: 1,
    },
    {
      headerName: "Tx",
      field: "tx",
      minWidth: 80,
      flex: 1,
    },
    {
      headerName: "Unscheduled Family",
      field: "unscheduledFamily",
      minWidth: 150,
      flex: 1,
    },
    {
      headerName: "Balance",
      field: "balance",
      minWidth: 100,
      flex: 1,
    },
    {
      headerName: "Next Recall",
      field: "nextRecall",
      minWidth: 120,
      flex: 1,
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

  const newPatientsScheduledRowData = useMemo(
    () => newPatientScheduledData?.result ?? [],
    [newPatientScheduledData],
  );

  const appointmentsScheduledAmount = huddleGetAppointmentsData?.scheduled ?? 0;
  const appointmentsPatientsScheduled =
    huddleGetAppointmentsData?.ptsScheduled ?? 0;

  const scheduledForDoctorsRowData = useMemo(() => {
    const rows = huddleGetAppointmentsData?.data;
    if (!Array.isArray(rows)) return [];
    return rows.map((row) => ({
      id: row.id,
      time: row.startTime ? moment(row.startTime).format("hh:mm A") : "",
      patient: row.name ?? "",
      amount: "",
      codes: row.procCodes ?? "",
      tx: "",
      unscheduledFamily: "",
      balance: "",
      nextRecall: row.nextRecallDate
        ? moment(row.nextRecallDate).format("MM-DD-YYYY")
        : "",
    }));
  }, [huddleGetAppointmentsData]);

  return (
    <>
      <Container className="mt-2">
        <FilterDashboard />
        <TodaysNumbers
          mtdProd={huddleBasicData?.mtdProd ?? 0}
          arDue={huddleBasicData?.arDue ?? 0}
          txPending={huddleBasicData?.txPending ?? 0}
          unscheduledFamMembers={0}
          helpMsg={helpMsg}
          isLoading={isLoadinghuddleBasic}
        />

        <ScheduledForDoctors
          scheduled={appointmentsScheduledAmount}
          patientsScheduled={appointmentsPatientsScheduled}
          newPatientsScheduled={newPatientScheduledData?.totalCount ?? 0}
          availableUnits={0}
          rowData={scheduledForDoctorsRowData}
          columnDefs={scheduledForDoctorsColumns}
          defaultColDef={defaultColDef}
          helpMsg={helpMsg}
          isLoading={isLoadinghuddleGetAppointment}
          isNewPatientsLoading={isLoadingnewPatientScheduled}
        />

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
                className="ag-theme-alpine mt-4 position-relative"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
              >
                {isLoadinghuddleBirthday && (
                  <div
                    className="d-flex align-items-center justify-content-center"
                    style={{
                      position: "absolute",
                      inset: 0,
                      zIndex: 5,
                      background: "rgba(255, 255, 255, 0.75)",
                    }}
                  >
                    <Loader paramsHeight={3.5} imgSize={"40px"} />
                  </div>
                )}
                <AgGridReact
                  rowData={isLoadinghuddleBirthday ? [] : birthdayRowData}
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
                className="ag-theme-alpine mt-4 position-relative"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
              >
                {isLoadingnewPatientScheduled && (
                  <div
                    className="d-flex align-items-center justify-content-center"
                    style={{
                      position: "absolute",
                      inset: 0,
                      zIndex: 5,
                      background: "rgba(255, 255, 255, 0.75)",
                    }}
                  >
                    <Loader paramsHeight={3.5} imgSize={"40px"} />
                  </div>
                )}
                <AgGridReact
                  rowData={
                    isLoadingnewPatientScheduled
                      ? []
                      : newPatientsScheduledRowData
                  }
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
          {/* <Col lg={6}>
            <Card className="p-3 my-2 rounded_md shadow-md">
              <div className="d-flex justify-content-between align-items-center">
                <div />
                <p className="text-secondary">Top Referring Patients</p>
                <CardDropdown helpMsg={helpMsg} />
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
          </Col> */}

          {/* ── Patients with Incomplete Info ── */}
          <Col>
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
                className="ag-theme-alpine mt-4 position-relative"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
              >
                {isLoadinghuddleBirthday && (
                  <div
                    className="d-flex align-items-center justify-content-center"
                    style={{
                      position: "absolute",
                      inset: 0,
                      zIndex: 5,
                      background: "rgba(255, 255, 255, 0.75)",
                    }}
                  >
                    <Loader paramsHeight={3.5} imgSize={"40px"} />
                  </div>
                )}
                <AgGridReact
                  rowData={isLoadinghuddleBirthday ? [] : incompleteRowData}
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
