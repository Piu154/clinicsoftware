import { Dropdown, Menu, Progress, Select, Popover } from "antd";
import React, { useContext, useEffect } from "react";
import { Card, Col, Container, Row, Button } from "react-bootstrap";
import { BsFillCalendar2CheckFill, BsThreeDots } from "react-icons/bs";
import { FaHandshake } from "react-icons/fa";
import { MdOutlineAttachMoney } from "react-icons/md";
import { RiMoneyDollarBoxFill } from "react-icons/ri";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useRef } from "react";
import { useState } from "react";
import Search from "antd/lib/input/Search";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { useDispatch, useSelector } from "react-redux";
import { Loader } from "../../../UI/Loader/Loader";
import Gross from "./DoctorBasic/Gross";
import Collectioin from "./DoctorBasic/Collection";
import Adjusted from "./DoctorBasic/Adjusted";
import UnCollectioin from "./DoctorBasic/UnCollection";
import MultidropDown from "./MultidropDown";
import CheckboxMenu from "./CheckboxMenu";
// import 'antd/dist/antd.css';
import { fetchProviders } from "../../../redux/operatoriesSlice/OperatoriesSlice";
import { Checkbox, Divider } from "antd";
import { Input } from "antd";
import { fetchDashboardProvider } from "../../../redux/DashboardProvider/DashboardProviderSlice";

import {
  fetchDoctorDashBoard,
  fetchGrossGraphData,
} from "../../../redux/DoctorSlice/doctorSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { fetchCollectionGraph } from "../../../redux/CollectionSlice/CollectionSlice";
import Skeleton from "react-loading-skeleton";
import HelpMessage from "../../../components/common/HelpMessage";
import TxAcceptanceModaldoctor from "../../../components/Popup_Modals/TxAcceptanceModal/TxAcceptanceModaldoctor";
import PtAcceptanceModaldoctor from "../../../components/Popup_Modals/TxAcceptanceModal/PtAcceptanceModaldoctor";
import { fetchNpTxAccept } from "../../../redux/DoctorDashboardSlice/DoctorDashboardSlice";
import NpTxAcceptanceModaldoctor from "../../../components/Popup_Modals/TxAcceptanceModal/NpTxAcceptanceModaldoctor";
import RecallTxAcceptanceModaldoctor from "../../../components/Popup_Modals/TxAcceptanceModal/RecallTxAcceptanceModaldoctor";
import RecallPtAcceptanceModaldoctor from "../../../components/Popup_Modals/TxAcceptanceModal/RecallPtAcceptanceModaldoctor";
import EmergencyTxAcceptanceModaldoctor from "../../../components/Popup_Modals/TxAcceptanceModal/EmergencyTxAcceptanceModaldoctor";
import EmergencyPtAcceptanceModaldoctor from "../../../components/Popup_Modals/TxAcceptanceModal/EmergencyPtAcceptanceModaldoctor";
import PtAcceptanceModalNp from "../../../components/Popup_Modals/TxAcceptanceModal/PtAcceptanceModalNp";
import PatientSeen from "./PatientSeen";
import Restoration from "./DoctorBasic/restoration";

const defaultCheckedList = ["Apple", "Orange"];

const Doctor = () => {
  const [activeTabHours, setActiveTabHours] = useState("Hourly");
  const [isPopoverVisible, setPopoverVisible] = useState(false);
  const [showTxAccept, setShowTxAccept] = useState(false);
  const [showPtAccept, setShowPtAccept] = useState(false);
  const [showNpTxAccept, setShowNpTxAccept] = useState(false);
  const [showRecallTxAccept, seRecallTxAccept] = useState(false);
  const [showRecallPtAccept, setShowRecallPtAccept] = useState(false);
  const [showNPPtAccept, setNPShowPtAccept] = useState(false);
  const [showEmergencyTxAccept, setShowEmergencyTxAccept] = useState(false);
  const [showEmergencyPtAccept, setShowEmergencyPtAccept] = useState(false);
  const handleVisibleChange = (visible) => {
    setPopoverVisible(visible);
  };

  const closePopover = () => {
    setPopoverVisible(false);
  };
  ////////
  const [isAdjustedPopoverVisible, setAdjustedPopoverVisible] = useState(false);

  const handleAdjustedVisibleChange = (visible) => {
    setAdjustedPopoverVisible(visible);
  };

  const closeAdjustedPopover = () => {
    setAdjustedPopoverVisible(false);
  };
  //////////

  const [isCollectionPopoverVisible, setCollectionPopoverVisible] =
    useState(false);

  const handleCollectionVisibleChange = (visible) => {
    setCollectionPopoverVisible(visible);
  };

  const [isunCollectionPopoverVisible, setUnCollectionPopoverVisible] =
    useState(false);

  const handleUnCollectionVisibleChange = (visible) => {
    setUnCollectionPopoverVisible(visible);
  };

  const closeCollectionPopover = () => {
    setCollectionPopoverVisible(false);
  };
  //////////

  const [isPatientPopoverVisible, setPatientPopoverVisible] = useState(false);

  const handlePatientVisibleChange = (visible) => {
    setPatientPopoverVisible(visible);
  };

  const closePatientPopover = () => {
    setPatientPopoverVisible(false);
  };

  ///////////////

  const [isProductionPopoverVisible, setProductionPopoverVisible] =
    useState(false);

  const handleProductionVisibleChange = (visible) => {
    setProductionPopoverVisible(visible);
  };

  const closeProductionPatientPopover = () => {
    setProductionPopoverVisible(false);
  };
  const { startDate, endDate } = useContext(Context);

  const grossClick = () => {
    setGrossOpen(true);
    dispatch(fetchGrossGraphData({ inputFields, startDate, endDate }));
  };

  const collectionClick = () => {
    setcollectionOpen(true);
    dispatch(fetchCollectionGraph({ inputFields, startDate, endDate }));
  };

  ////////////
  const dispatch = useDispatch();
  const { inputFields } = useContext(Context);
  const gridRef = useRef();
  const { Option } = Select;
  const [rowData, setRowData] = useState([]);
  const [grossOpen, setGrossOpen] = useState(false);
  const [collectionOpen, setcollectionOpen] = useState(false);
  const [UnCollectionOpen, setUnCollectionOpen] = useState(false);
  const [restoration, setRestoration] = useState(false);
  const [checkedList, setCheckedList] = useState(defaultCheckedList);
  const [adjustedOpen, setAdjustedOpen] = useState(false);

  const [selectedProvider, setSelectedProvider] = useState([]);
  const { colectionData, isLoadingcollectionData, unColectionData } =
    useSelector((state) => state.collection);
  const [activeTab, setActiveTab] = useState("All");
  // const { inputFields, inputFieldsValue, isModalOpen, setIsModalOpen, msg, setMsg } = useContext(Context)
  const {
    grossData,
    isLoadinggrossData,
    treatmentAcceptanceData,
    isLoadingtreatmentAcceptanceData,
    ptAcceptData,
    isLoadingptAcceptData,
    perpatientHoursData,
    isLoadingperpatientHours,
  } = useSelector((state) => state.doctorSlice);
  const { practiceIQBasic, isLoadingPracticeIQBasic } = useSelector(
    (state) => state.practiceIQList,
  );
  //practiceIQData
  const { ProcedureSummariesData, isLoadingProcedureSummariesData } =
    useSelector((state) => state.practiceIQData);
  const PROCEDURE_CATEGORIES = [
    "Diagnostic",
    "Preventive",
    "Perio",
    "Adjunctive",
    "Uncategorized",
    "Resto Basic",
    "Resto Major",
    "Endo",
    "Implant",
    "Surgery",
    "Ortho",
    "Prostho Fixed",
    "Removable",
    "Prostho Removable",
  ];

  const [productionView, setProductionView] = useState("Hyg");
  // console.log("ProcedureSummariesData", ProcedureSummariesData);
  const {
    NpTxAcceptData,
    isLoadingNpTxAccept,

    RecallTxAcceptData,
    isLoadingRecallTxAccept,
    recallPtAcceptanceData,
    isLoadingrecallPtAcceptance,
    EmergencyTxAcceptData,
    isLoadingEmergencyTxAccept,
    EmergencyPtAcceptanceData,
    isLoadingEmergencyPtAcceptance,
    sameDayTreatmentData,
    isLoadingsameDayTreatmentData,
    PtAcceptanceData,
    isLoadingPtAcceptance,
    RestorationData,
    isLoadingRestoration,
  } = useSelector((state) => state.doctorDashboardtSlices);
  const { dshboardProvider } = useSelector((state) => state.dashboardProvider);
  const { setIsModalOpen, setMsg, isModalOpen, msg } = useContext(Context);
  const onSearch = (value) => console.log(value);
  const data = {
    Hourly: {
      title: "Avg Production/Hour (Adj)",
      mainMetric: { label: "Avg Hourly" },
      scheduleUtilization: 68.9,
      metrics: [
        { label: "Available Hrs", value: 0 },
        { label: "Open Hrs", value: 0 },
        { label: "Patients Hrs", value: 0 },
        { label: "Productive Hrs", value: 0 },
        { label: "Avg Hourly Normalized", value: 0 },
      ],
    },
    Daily: {
      title: "Avg Production/Day (Adj)",
      mainMetric: { label: "Avg Daily" },
      scheduleUtilization: 68.9,
      metrics: [
        { label: "Available Hrs", value: 0 },
        { label: "Open Hrs", value: 0 },
        { label: "Patients Hrs", value: 0 },
        { label: "Productive Hrs", value: 0 },
        { label: "Days Worked", value: 0 },
        { label: "Avg Pts/day", value: 0 },
      ],
    },
    "Per Patient": {
      title: "Avg Production/Pat (Adj)",
      mainMetric: { label: "Prod/Pats" },
      secondaryMetric: { label: "NP Prod/NPs" },
      tertiaryMetric: { label: "Procedures / Patient" },
      scheduleUtilization: null,
    },
  };
  const tabApiData = (() => {
    if (!perpatientHoursData) return {};

    switch (activeTabHours) {
      case "Hourly":
        return {
          mainValue: perpatientHoursData.hourly?.avgHourly,
          scheduleUtilization: perpatientHoursData.hourly?.scheduleUtilization,
          metrics: {
            "Available Hrs": perpatientHoursData.hourly?.availableHrs,
            "Open Hrs": perpatientHoursData.hourly?.openHrs,
            "Patients Hrs": perpatientHoursData.hourly?.patientsHrs,
            "Productive Hrs": perpatientHoursData.hourly?.productiveHrs,
            "Avg Hourly Normalized": `$${perpatientHoursData.hourly?.avgHourlyNormalized?.toFixed(2)}`,
          },
        };

      case "Daily":
        return {
          mainValue: perpatientHoursData.daily?.avgDaily,
          scheduleUtilization: perpatientHoursData.daily?.scheduleUtilization,
          metrics: {
            "Available Hrs": perpatientHoursData.daily?.availableHrs,
            "Open Hrs": perpatientHoursData.daily?.openHrs,
            "Patients Hrs": perpatientHoursData.daily?.patientsHrs,
            "Productive Hrs": perpatientHoursData.daily?.productiveHrs,
            "Days Worked": perpatientHoursData.daily?.daysWorked,
            "Avg Pts/day": perpatientHoursData.daily?.avgPatientsPerDay,
          },
        };

      case "Per Patient":
        return {
          mainValue: perpatientHoursData.perPatient?.prodPerPatient,
          secondaryValue: perpatientHoursData.perPatient?.npProdPerNPPatient,
          tertiaryValue: perpatientHoursData.perPatient?.proceduresPerPatient,
        };

      default:
        return {};
    }
  })();

  const currentData = data[activeTabHours];
  // console.log("ptAcceptData?.ptAcceptance", ptAcceptData?.ptAcceptance);
  function handleChange(value) {
    console.log(`selected ${value}`);
  }
  useEffect(() => {
    dispatch(fetchNpTxAccept({ inputFields, startDate, endDate }));
  }, [inputFields, startDate, endDate]);

  const children = [];
  for (let i = 10; i < 36; i++) {
    children.push(
      <Option key={i.toString(36) + i}>{i.toString(36) + i}</Option>,
    );
  }
  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };

  const [columnDefs] = useState([
    {
      headerName: "Code",
      field: "code",
      floatingFilter: true,
      width: 250,
      minWidth: 100,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps ">{params.value}</p>;
      },
    },
    {
      headerName: "Gross Production",
      field: "grossProduction",
      width: 110,
      minWidth: 180,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {params.value?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        );
      },
    },
    {
      headerName: "Count",
      field: "count",
      width: 80,
      minWidth: 90,
      cellRenderer: function (params) {
        return <p className=" ">{params.value}</p>;
      },
    },
    {
      headerName: "$Per",
      field: "per",
      width: 110,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {params.value?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        );
      },
      // headerRenderer: () => (
      //   <div style={{ display: 'flex', alignItems: 'center' }}>
      //     <span style={{ marginRight: '4px' }}>$</span>
      //     <span>Per</span>
      //   </div>
      // ),
      // cellRender: function (params) {
      //   return <p className=' '>${params.value}</p>;
      // },
    },
    {
      headerName: "Description",
      field: "description",
      width: 600,
      minWidth: 580,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
  ]);
  const defaultColDef = {
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
  };

  const onGridReady = (params) => {
    // gridApi = params.api;
    setRowData([]);
  };

  useEffect(() => {
    dispatch(fetchDashboardProvider(inputFields)); // Assuming clinicId is 66 for this example
  }, [inputFields]);

  // const indeterminate = {};

  const options = dshboardProvider?.map((el) => {
    return {
      id: el.id,
      name: el.providerName,
    };
  });
  const onChange = (selection) => {};

  const onCheckboxChange = (selection) => {
    setSelectedProvider(selection);
  };
  const avgHourlyProductionProviderAdjHelpText = (
    <>
      <h5>Average Hourly Production for Provider (adj) – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        Average Hourly Production for Provider (adj)
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Understanding the Calculation:</strong>
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Adjusted Production:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        This is the total revenue generated by the provider(s) from patient
        treatments, adjusted for various factors such as discounts, write-offs,
        or insurance adjustments.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Hours Patients Were Seen:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        This is the sum total of hours that patients were actually in the dental
        chair receiving treatment from the selected provider(s).
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        First, determine the Adjusted Production for the selected provider(s).
        <br />
        Next, sum up the total Hours Patients Were Seen by the selected
        provider(s).
        <br />
        Finally, divide the Adjusted Production by the Hours Patients Were Seen.
      </div>

      <p style={{ marginTop: "8px" }}>
        <strong>
          Formula: Average Hourly Production for Provider (adj) = Adjusted
          Production / Hours Patients Were Seen
        </strong>
      </p>

      <div style={{ marginLeft: "16px" }}>
        Average Hourly Production for Provider (adj) = $5,000 / 25 hours = $200
        per hour
      </div>
    </>
  );
  const scheduleUtilizationHelpText = (
    <>
      <h5>Schedule Utilization – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>Schedule Utilization</div>

      <div style={{ marginTop: "8px" }}>
        <strong>Understanding the Calculation:</strong>
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Office Hours:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        The total number of hours the dental office is open and providers are
        supposed to work.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Provider Hours:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        The total number of hours individual providers are scheduled to work, as
        set in the Office and Provider Hours settings.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Booked Hours:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        The total number of hours providers are scheduled to see patients based
        on current appointments.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Month-to-date:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        This view allows you to see the actual utilization based on already
        worked hours and appointments.
      </div>

      <p style={{ marginTop: "8px" }}>
        <strong>
          Schedule Utilization (%) = (Booked Hours / Total Provider Hours) * 100
        </strong>
      </p>

      <div style={{ marginLeft: "16px" }}>
        Schedule Utilization = (120 / 160) * 100 = 75%
      </div>
    </>
  );
  const availableHoursProviderHelpText = (
    <>
      <h5>Available Hours Provider – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>Available Hours Provider</div>

      <div style={{ marginTop: "8px" }}>
        <strong>Understanding the Calculation:</strong>
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Scheduled Working Hours:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        The hours a provider is scheduled to work each day as defined in the
        Settings
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Worked Days:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        A day is counted as worked if there is more than one appointment and a
        revenue of more than $0
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Time Range:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        If set to "Current Month," it includes both worked and upcoming days
        within the current month
      </div>

      <p style={{ marginTop: "8px" }}>
        <strong>
          Total Available Hours = Sum of All Approved Work Days&apos; Scheduled
          Hours
        </strong>
      </p>
    </>
  );

  const projectionHelpText = (
    <>
      <h5>Projection – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> An estimated total production value for
        the full month, calculated using the average production per worked day
        so far.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Overview:</strong>
        <br />
        This data helps you understand whether your clinic is on track to meet
        its monthly production goals. By projecting current performance across
        the full month, it provides early insight into trends and expected
        outcomes.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        To calculate Month Production Projection, the system collects production
        data for the selected date range and considers only Worked Days (days
        when the clinic generated production).
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Total Production so far:</strong> $12,000
        </li>
        <li>
          <strong>Worked Days:</strong> 10
        </li>
        <li>
          <strong>Average Production per Day:</strong>
          <br />
          <span
            style={{ display: "block", marginTop: "4px", fontStyle: "italic" }}
          >
            $12,000 ÷ 10 = $1,200
          </span>
        </li>
        <li>
          <strong>Month Production Projection:</strong>
          <br />
          <span
            style={{ display: "block", marginTop: "4px", fontStyle: "italic" }}
          >
            $1,200 × 30 = $36,000
          </span>
        </li>
      </ul>
    </>
  );
  const sameDayTreatmentHelpTextRestoration = (
    <>
      <h5>Same Day Treatment – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> The dollar amount of all treatment items
        completed on the same day the treatment plan was created.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Overview:</strong>
        <br />
        This data tracks the financial efficiency and patient responsiveness of
        the dental office. It reflects how well the office converts planned
        treatments into revenue on the same day the treatment plan is proposed.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        To calculate Same Day Treatment, you need to sum up the dollar amounts
        of all treatment items that are finalized on the same day the treatment
        plan is established.
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Treatment A:</strong> $300
        </li>
        <li>
          <strong>Treatment B:</strong> $150
        </li>
        <li>
          <strong>Treatment C:</strong> $200
        </li>
        <li>
          <strong>Total Same Day Treatment:</strong>
          <br />
          <span
            style={{ display: "block", marginTop: "4px", fontStyle: "italic" }}
          >
            $300 + $150 + $200 = $650
          </span>
        </li>
      </ul>
    </>
  );
  const totalAmount = Number(RestorationData?.[0]?.totalAmount ?? 0);
  const totalAmountFixed = Number(totalAmount.toFixed(2));

  const restorationCrownRatioHelpText = (
    <>
      <h5>Restoration : Crown Ratio – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> This data helps you understand the ratio
        of restorations to crowns performed by a provider, giving insight into
        their treatment style.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Overview:</strong>
        <br />
        This metric compares how often restorative procedures are performed
        relative to crown procedures, helping evaluate clinical decision
        patterns.
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Restorations:</strong> Procedures where damaged teeth are
          repaired using filling materials.
        </li>
        <li>
          <strong>Crowns:</strong> Procedures where a tooth-shaped cap is placed
          over a tooth to restore its shape, size, strength, and appearance.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        Simple Math Calculation:
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Formula:</strong>
          <br />
          <span
            style={{ display: "block", marginTop: "4px", fontStyle: "italic" }}
          >
            Restoration : Crown Ratio = (Total Number of Restorations) ÷ (Total
            Number of Crowns)
          </span>
        </li>
      </ul>
    </>
  );

  const emergencyPtAcceptHelpText = (
    <>
      <h5>Emergency PtAccept % – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Percentage of patients where at least one
        plan item was accepted (completed or scheduled) out of all patients
        presented a treatment plan with service code <strong>'D0140'</strong>.
      </div>

      <div style={{ marginTop: "8px" }}>
        This KPI measures the percentage of patients who have accepted (either
        completed or scheduled) at least one item from their treatment plan
        after being presented with it. The calculation is specific to each
        provider. To appropriately allocate a treatment plan to a provider, the
        patient must have undergone an exam within the 30 days leading up to the
        creation of the treatment plan.
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Exam Code:</strong> The specific codes for the types of exams
          can be edited in the <em>Settings - Service Code Sets</em> page.
        </li>
        <li>
          <strong>Timeline:</strong> The exam must be performed within 30 days
          before the creation of the treatment plan.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        To calculate the KPI:
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          Count the number of patients who have accepted (completed or
          scheduled) at least one item from their treatment plan.
        </li>
        <li>
          Count the total number of patients who were presented with a treatment
          plan.
        </li>
        <li>
          Divide the number of patients who accepted the treatment by the total
          number of patients who were presented a treatment plan and multiply by
          100 to get the percentage.
        </li>
      </ul>
    </>
  );

  const txPlanAcceptedEmergencyHelpText = (
    <>
      <h5>Tx Plan Accepted % – Emergency – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Percentage of the Total Treatment Plan
        Accepted by All Patients with service code <strong>'D0140'</strong>
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Overview:</strong>
        <br />
        The Tx Plan Accepted % tracks the percentage of the dollar amount of
        treatment plan items that have been accepted (either completed or
        scheduled) out of the total dollar amount of all treatment plans
        presented to patients.
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Accepted Treatment Plan Amount:</strong> The total dollar
          amount of treatment plan items that have been accepted, whether they
          have been completed or scheduled.
        </li>
        <li>
          <strong>Total Treatment Plan Amount:</strong> The total dollar amount
          of all treatment plans presented to patients.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        To calculate the Tx Plan Accepted %, follow these steps:
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Step 1:</strong> Determine the Accepted Treatment Plan Amount
          for a specific provider.
        </li>
        <li>
          <strong>Step 2:</strong> Determine the Total Treatment Plan Amount for
          the same provider.
        </li>
        <li>
          <strong>Step 3:</strong> Use the following formula:
          <br />
          <span
            style={{ display: "block", marginTop: "4px", fontStyle: "italic" }}
          >
            Tx Plan Accepted % = (Accepted Treatment Plan Amount / Total
            Treatment Plan Amount) * 100
          </span>
        </li>
      </ul>
    </>
  );
  const diagnosticProductionHelpText = (
    <>
      <h5>Diagnostic Production – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Revenue generated from diagnostic exams
        and imaging services such as routine checkups, X-rays, and diagnostic
        tests.
      </div>

      <div style={{ marginTop: "8px" }}>
        This metric reflects production from diagnostic services performed to
        evaluate a patient’s oral health and identify treatment needs. These
        services typically represent the first step in a patient’s care journey.
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Included Services:</strong> Exams, radiographs (X-rays), and
          diagnostic testing.
        </li>
        <li>
          <strong>Service Codes:</strong> Codes are configurable in the{" "}
          <em>Service Code Settings</em>.
        </li>
      </ul>
    </>
  );

  const recallPtAcceptHelpText = (
    <>
      <h5>Recall PtAccept % – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Percentage of patients where at least one
        plan item was accepted (completed or scheduled) out of all patients
        presented a treatment plan with service code <strong>'D0120'</strong>.
      </div>

      <div style={{ marginTop: "8px" }}>
        This KPI measures the percentage of patients who have accepted (either
        completed or scheduled) at least one item from their treatment plan
        after being presented with it. The calculation is specific to each
        provider. To appropriately allocate a treatment plan to a provider, the
        patient must have undergone an exam within the 30 days leading up to the
        creation of the treatment plan.
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Exam Code:</strong> The specific codes for the types of exams
          can be edited in the <em>Settings - Service Code Sets</em> page.
        </li>
        <li>
          <strong>Timeline:</strong> The exam must be performed within 30 days
          before the creation of the treatment plan.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        To calculate the KPI:
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          Count the number of patients who have accepted (completed or
          scheduled) at least one item from their treatment plan.
        </li>
        <li>
          Count the total number of patients who were presented with a treatment
          plan.
        </li>
        <li>
          Divide the number of patients who accepted the treatment by the total
          number of patients who were presented a treatment plan and multiply by
          100 to get the percentage.
        </li>
      </ul>
    </>
  );

  const txPlanAcceptedRecallHelpText = (
    <>
      <h5>Tx Plan Accepted % for Recall – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Percentage of the Total Treatment Plan
        Accepted by All Patients with service code <strong>'D0120'</strong>
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Overview:</strong>
        <br />
        The Tx Plan Accepted % tracks the percentage of the dollar amount of
        treatment plan items that have been accepted (either completed or
        scheduled) out of the total dollar amount of all treatment plans
        presented to patients.
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Accepted Treatment Plan Amount:</strong> The total dollar
          amount of treatment plan items that have been accepted, whether they
          have been completed or scheduled.
        </li>
        <li>
          <strong>Total Treatment Plan Amount:</strong> The total dollar amount
          of all treatment plans presented to patients.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        To calculate the Tx Plan Accepted %, follow these steps:
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Step 1:</strong> Determine the Accepted Treatment Plan Amount
          for a specific provider.
        </li>
        <li>
          <strong>Step 2:</strong> Determine the Total Treatment Plan Amount for
          the same provider.
        </li>
        <li>
          <strong>Step 3:</strong> Use the following formula:
          <br />
          <span
            style={{ display: "block", marginTop: "4px", fontStyle: "italic" }}
          >
            Tx Plan Accepted % = (Accepted Treatment Plan Amount / Total
            Treatment Plan Amount) * 100
          </span>
        </li>
      </ul>
    </>
  );

  const txPlanAcceptedNPHelpText = (
    <>
      <h5>Tx Plan Accepted % for NP – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Percentage of the Total Treatment Plan
        Accepted by All Patients (Provider)
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Overview:</strong>
        <br />
        The Tx Plan Accepted % tracks the percentage of the dollar amount of
        treatment plan items that have been accepted (either completed or
        scheduled) out of the total dollar amount of all treatment plans
        presented to patients.
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Accepted Treatment Plan Amount:</strong> The total dollar
          amount of treatment plan items that have been accepted, whether they
          have been completed or scheduled.
        </li>
        <li>
          <strong>Total Treatment Plan Amount:</strong> The total dollar amount
          of all treatment plans presented to patients.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        To calculate the Tx Plan Accepted %, follow these steps:
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Step 1:</strong> Determine the Accepted Treatment Plan Amount
          for a specific provider.
        </li>
        <li>
          <strong>Step 2:</strong> Determine the Total Treatment Plan Amount for
          the same provider.
        </li>
        <li>
          <strong>Step 3:</strong> Use the following formula:
          <br />
          <span
            style={{ display: "block", marginTop: "4px", fontStyle: "italic" }}
          >
            Tx Plan Accepted % = (Accepted Treatment Plan Amount / Total
            Treatment Plan Amount) * 100
          </span>
        </li>
      </ul>
    </>
  );

  const txPlanAcceptedHelpText = (
    <>
      <h5>Tx Plan Accepted % – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Percentage of the Total Treatment Plan
        Accepted by All Patients (Provider)
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Overview:</strong>
        <br />
        The Tx Plan Accepted % tracks the percentage of the dollar amount of
        treatment plan items that have been accepted (either completed or
        scheduled) out of the total dollar amount of all treatment plans
        presented to patients.
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Accepted Treatment Plan Amount:</strong> The total dollar
          amount of treatment plan items that have been accepted, whether they
          have been completed or scheduled.
        </li>
        <li>
          <strong>Total Treatment Plan Amount:</strong> The total dollar amount
          of all treatment plans presented to patients.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        To calculate the Tx Plan Accepted %, follow these steps:
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Step 1:</strong> Determine the Accepted Treatment Plan Amount
          for a specific provider.
        </li>
        <li>
          <strong>Step 2:</strong> Determine the Total Treatment Plan Amount for
          the same provider.
        </li>
        <li>
          <strong>Step 3:</strong> Use the following formula:
          <br />
          <span
            style={{ display: "block", marginTop: "4px", fontStyle: "italic" }}
          >
            Tx Plan Accepted % = (Accepted Treatment Plan Amount / Total
            Treatment Plan Amount) * 100
          </span>
        </li>
      </ul>
    </>
  );
  const productionByCategoryHelpText = (
    <>
      <h5>Production by Category – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Breakdown of total production revenue by
        procedure category based on configured service codes.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Overview:</strong>
        <br />
        Production by Category shows how revenue is distributed across different
        types of dental procedures. Each category groups related service codes,
        allowing providers to understand where clinical and financial focus is
        concentrated.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Categories Explained:</strong>
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "6px" }}>
        <li>
          <strong>Diagnostic Production:</strong> Revenue from exams and imaging
          services such as checkups, X-rays, and diagnostic tests. Codes are
          configurable in Service Code Settings.
        </li>
        <li>
          <strong>Preventive Production:</strong> Revenue from hygiene and
          preventive care including cleanings, fluoride treatments, polishing,
          and oral hygiene instructions.
        </li>
        <li>
          <strong>Periodontics Production (Perio):</strong> Revenue from
          gum-related treatments such as scaling, root planing, and periodontal
          therapy.
        </li>
        <li>
          <strong>Adjunctive Production:</strong> Revenue from supporting
          services and add-ons such as sedation, nitrous oxide, cosmetic
          procedures, and retail product sales.
        </li>
        <li>
          <strong>Uncategorized Production:</strong> Revenue from service codes
          that are not assigned to any production category. Often includes
          custom or newly added codes.
        </li>
        <li>
          <strong>Restorative Basic Production:</strong> Revenue from fillings
          and other simple restorative procedures.
        </li>
        <li>
          <strong>Restorative Major Production:</strong> Revenue from crowns,
          onlays, veneers, and other indirect restorative procedures.
        </li>
        <li>
          <strong>Endodontics Production:</strong> Revenue from root canal
          treatments and related endodontic procedures.
        </li>
        <li>
          <strong>Implant Services Production:</strong> Revenue from implant
          placement and implant-supported restorative procedures.
        </li>
        <li>
          <strong>Oral Surgery Production:</strong> Revenue from surgical dental
          procedures such as extractions and other oral surgeries.
        </li>
        <li>
          <strong>Orthodontic Production:</strong> Revenue from braces,
          aligners, and orthodontic treatments.
        </li>
        <li>
          <strong>Prosth Fixed Production:</strong> Revenue from fixed
          prosthetics such as bridges, pontics, and retainers.
        </li>
        <li>
          <strong>Prosth Removable Production:</strong> Revenue from removable
          prosthetics such as dentures, excluding implant-supported prosthetics.
        </li>
        <li>
          <strong>Maxillofacial Prosth Production:</strong> Revenue from
          specialized maxillofacial prosthetic procedures.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        Production for each category is calculated by summing the total fees of
        completed and scheduled procedures whose service codes belong to that
        category, within the selected date range.
      </div>
    </>
  );

  const ptAcceptHelpText = (
    <>
      <h5>PtAccept % – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Percentage of patients where at least one
        plan item was accepted (completed or scheduled) out of all patients
        presented a treatment plan.
      </div>

      <div style={{ marginTop: "8px" }}>
        This KPI measures the percentage of patients who have accepted (either
        completed or scheduled) at least one item from their treatment plan
        after being presented with it. The calculation is specific to each
        provider. To appropriately allocate a treatment plan to a provider, the
        patient must have undergone an exam within the 30 days leading up to the
        creation of the treatment plan.
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Exam Code:</strong> The specific codes for the types of exams
          can be edited in the <em>Settings - Service Code Sets</em> page.
        </li>
        <li>
          <strong>Timeline:</strong> The exam must be performed within 30 days
          before the creation of the treatment plan.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        To calculate the KPI:
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          Count the number of patients who have accepted (completed or
          scheduled) at least one item from their treatment plan.
        </li>
        <li>
          Count the total number of patients who were presented with a treatment
          plan.
        </li>
        <li>
          Divide the number of patients who accepted the treatment by the total
          number of patients who were presented a treatment plan and multiply by
          100 to get the percentage.
        </li>
      </ul>
    </>
  );

  const providerCollectionsAllocatedHelpText = (
    <div style={{ lineHeight: "1.6", fontSize: "14px" }}>
      <h5>Collection (Allocated) – Help Guide</h5>
      <p>
        This KPI represents the total amount of collections specifically
        attributed to a provider (doctor) within the selected date range. It
        helps track the actual cash revenue generated by individual providers,
        offering insights into performance and productivity.
      </p>

      <h6 style={{ marginTop: "16px" }}>KPI Calculation Explanation</h6>
      <p>Collections for a provider are calculated by summing:</p>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>
          <strong>Patient Payments (SplitAmt):</strong> Payments made directly
          by patients and attributed to the provider.
        </li>
        <li>
          <strong>Insurance Payments (InsPayAmt):</strong> Reimbursements
          received from insurance companies for procedures completed by the
          provider.
        </li>
      </ul>

      <h6 style={{ marginTop: "16px" }}>Formula</h6>
      <p>
        <strong>
          Provider Collections = SUM(SplitAmt for Provider) + SUM(InsPayAmt for
          Provider)
        </strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Example</h6>
      <p>For Dr. Smith, during the month of May:</p>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>Patient Payments = $12,000</li>
        <li>Insurance Payments = $18,000</li>
      </ul>
      <p>
        <strong>Collections = $12,000 + $18,000 = $30,000</strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Purpose</h6>
      <p>
        This metric helps evaluate the financial contribution of individual
        providers to the clinic. It supports compensation planning, performance
        reviews, and strategic financial management.
      </p>
    </div>
  );
  const collectionsHelpText = (
    <div style={{ lineHeight: "1.6", fontSize: "14px" }}>
      <h5>Collections – Help Guide</h5>
      <p>
        This KPI tracks the total amount collected by the dental office within
        the selected date range. It includes all payments received directly from
        patients as well as reimbursements from insurance providers. This metric
        is crucial for understanding the clinic’s cash inflow and overall
        financial health.
      </p>

      <h6 style={{ marginTop: "16px" }}>KPI Calculation Explanation</h6>
      <p>Collections are calculated by summing:</p>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>
          <strong>Patient Payments (SplitAmt):</strong> Amounts directly
          collected from patients, typically entered through payment splits.
        </li>
        <li>
          <strong>Insurance Payments (InsPayAmt):</strong> Amounts reimbursed by
          insurance companies for claims submitted.
        </li>
      </ul>

      <h6 style={{ marginTop: "16px" }}>Formula</h6>
      <p>
        <strong>
          Total Collections = Patient Payments (SplitAmt) + Insurance Payments
          (InsPayAmt)
        </strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Example</h6>
      <p>During the selected date range:</p>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>Patient Payments = $30,000</li>
        <li>Insurance Payments = $20,000</li>
      </ul>
      <p>
        <strong>Total Collections = $30,000 + $20,000 = $50,000</strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Purpose</h6>
      <p>
        This metric helps evaluate the effectiveness of revenue collection
        processes and supports financial planning and cash flow management.
      </p>
    </div>
  );
  const productionGrossHelpText = (
    <div style={{ lineHeight: "1.6", fontSize: "14px" }}>
      <h5>Production (Gross) – Help Guide</h5>
      <p>
        This section calculates the total revenue generated from all completed
        dental procedures performed during the selected time range for the
        selected providers. It represents the gross production value before
        applying any deductions such as adjustments, write-offs, or discounts.
      </p>

      <h6 style={{ marginTop: "16px" }}>Logic and Calculation</h6>
      <p>The system filters all procedure records (Procedurelog) where:</p>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>
          The <strong>ProcStatus</strong> is marked as 'C' (Completed), and the
          procedure is performed by one of the selected providers.
        </li>
        <li>
          The <strong>ProcDate</strong> falls within the selected date range and
          is also associated with one of the selected providers.
        </li>
        <li>
          The total gross production is calculated by summing the{" "}
          <strong>ProcFee</strong> values of these completed procedures.
        </li>
      </ul>

      <h6 style={{ marginTop: "16px" }}>Formula</h6>
      <p>
        <strong>
          Gross Production = Sum of ProcFee for all completed procedures
          (ProcStatus = 'C') by selected providers within the date range.
        </strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Example Calculation</h6>
      <p>
        If Dr. A and Dr. B completed the following procedures between May 1 and
        May 10:
      </p>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>Dr. A: $200, $300</li>
        <li>Dr. B: $150</li>
      </ul>
      <p>
        <strong>Production (Gross) = $200 + $300 + $150 = $650</strong>
      </p>
    </div>
  );
  const adjustedProductionPerProviderHelpText = (
    <div style={{ lineHeight: "1.6", fontSize: "14px" }}>
      <h5>Adjusted Production (Per Provider) – Help Guide</h5>
      <p>
        This KPI measures the net production generated by a specific provider
        within the selected time range. It adjusts gross production by
        subtracting write-offs and applying financial adjustments, offering a
        more accurate view of the provider’s actual revenue contribution.
      </p>

      <h6 style={{ marginTop: "16px" }}>KPI Calculation Explanation</h6>
      <p>The calculation combines the following components:</p>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>
          <strong>Gross Production:</strong> Total procedural value from
          completed work by the provider, based on payments received.
        </li>
        <li>
          <strong>Write-Offs:</strong> Insurance reductions or contractual
          adjustments tied to the provider’s procedures.
        </li>
        <li>
          <strong>Adjustments:</strong> Financial modifications such as:
          <ul style={{ paddingLeft: "20px", marginTop: "8px" }}>
            <li>
              <strong>Negative Adjustments:</strong> Reductions like discounts
              or refunds.
            </li>
            <li>
              <strong>Positive Adjustments:</strong> Additions like backdated
              charges or corrections.
            </li>
          </ul>
        </li>
      </ul>

      <h6 style={{ marginTop: "16px" }}>Formula</h6>
      <p>
        <strong>
          Adjusted Production = Gross Production - Write-Offs - Negative
          Adjustments + Positive Adjustments
        </strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Example</h6>
      <p>If for Dr. Lee in a given period:</p>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>Gross Production = $40,000</li>
        <li>Write-Offs = $3,000</li>
        <li>Negative Adjustments = $1,500</li>
        <li>Positive Adjustments = $500</li>
      </ul>
      <p>
        Then:
        <br />
        Total Adjustment = 3,000 + 1,500 - 500 = $4,000
        <br />
        Adjusted Production = 40,000 - 4,000 = $36,000
      </p>

      <h6 style={{ marginTop: "16px" }}>Purpose</h6>
      <p>
        This KPI helps evaluate each provider’s true contribution to the
        clinic’s revenue by considering all financial factors that affect
        production. It supports more accurate compensation, forecasting, and
        performance analysis.
      </p>
    </div>
  );
  const productionPerPatientAdjHelpText = (
    <>
      <h5>Production / Patient (adj) – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Total Adjusted Production:</strong> The total revenue generated
        from dental services after adjustments such as discounts, write-offs, or
        insurance reductions.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Number of Patients Seen:</strong> The total count of unique
        patients that have visited the dental office within the given time
        frame.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Simple Math Calculation</strong>
      </div>

      <div style={{ marginTop: "4px" }}>
        <strong>Adjusted Production / Patient =</strong> Production per patient
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Example:</strong>
          <br />
          <span
            style={{ display: "block", marginTop: "4px", fontStyle: "italic" }}
          >
            $24000 / 2,000 = $12000
          </span>
        </li>
        <li>
          <span
            style={{ display: "block", marginTop: "4px", fontStyle: "italic" }}
          >
            This means the average adjusted production per patient is $12000.
          </span>
        </li>
      </ul>
    </>
  );
  const proceduresPerPatientHelpText = (
    <>
      <h5>Procedures / Patient – Help Guide</h5>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation</strong>
        <br />
        The calculation of the Procedures / Patient KPI is straightforward. It
        involves two simple steps:
      </div>

      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>Step 1:</strong> Sum the total number of procedures performed
          within the specified time range.
        </li>
        <li>
          <strong>Step 2:</strong> Count the total number of patients treated
          within the same time range.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        Once you have these two numbers, you simply divide the total number of
        procedures by the total number of patients:
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Formula:</strong>
        <br />
        Procedures / Patient = Total Number of Procedures / Total Number of
        Patients
      </div>

      <div
        style={{
          marginTop: "8px",
          fontStyle: "italic",
        }}
      >
        This formula provides the average number of procedures per patient.
      </div>
    </>
  );
  const openTimeHoursHelpText = (
    <>
      <h5>Open Time (hrs) – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>Open Time (hrs)</div>

      <div style={{ marginTop: "8px" }}>
        <strong>Units:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>Hours</div>

      <div style={{ marginTop: "8px" }}>
        <strong>KPI Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        The calculation for Open Time (hours) can be performed by summing up the
        total hours for which the selected providers are available within a
        given time frame.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Simple Math Example:</strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        Monday: 6 hours
        <br />
        Tuesday: 4 hours
        <br />
        Wednesday: 5 hours
        <br />
        Thursday: 3 hours
        <br />
        Friday: 6 hours
      </div>

      <p style={{ marginTop: "8px" }}>
        <strong>6 + 4 + 5 + 3 + 6 = 24 hours</strong>
      </p>

      <div style={{ marginLeft: "16px" }}>
        Thus, the Open Time (hours) for the week is 24 hours.
      </div>
    </>
  );
  const patientHrsProviderHelpText = (
    <>
      <h5>Patient Hrs Provider – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>Patient Hrs Provider</div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        To calculate the number of hours patients were seen by a provider,
        follow these steps:
      </div>

      <div style={{ marginLeft: "16px", marginTop: "8px" }}>
        Identify all appointments for the selected provider within the specified
        time period.
        <br />
        For each appointment, check if the provider has logged a procedure in
        the patient&apos;s ledger.
        <br />
        Add the duration of each qualifying appointment to get the total hours.
        <br />
        For multiple providers, repeat the steps above for each provider and
        then sum their individual total hours.
      </div>
    </>
  );
  const productiveHoursProviderHelpText = (
    <>
      <h5>Productive Hours Provider – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>Productive Hours Provider</div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation Explanation:</strong>
      </div>

      <div style={{ marginLeft: "16px", marginTop: "8px" }}>
        Step 1: Review the schedule over the specified time period (e.g., a day,
        week, month).
        <br />
        Step 2: Calculate the number of hours the provider has an appointment
        scheduled. Each hour with an active appointment counts as one productive
        hour.
        <br />
        Step 3: Use the "Schedule Utilization Ignore Codes" setting to exclude
        non-productive procedures from being counted in the total.
        <br />
        Step 4: Sum the productive hours for all appointments (open and
        completed). Ensure all completed appointments are accurately marked to
        avoid an inflated productive hour count.
      </div>
    </>
  );
  const avgHrlyNormalisedHelpText = (
    <>
      <h5>Avg Hrly Normalised – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>Avg Hrly Normalised</div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation Overview:</strong>
      </div>

      <div style={{ marginLeft: "16px", marginTop: "8px" }}>
        Step 1: Calculate the Average Hourly Production.
        <br />
        Step 2: Determine the Schedule Utilization.
        <br />
        Step 3: Multiply the Average Hourly Production by the Schedule
        Utilization rate to get the normalized value.
      </div>

      <p style={{ marginTop: "8px" }}>
        <strong>
          Formula: Average Hourly Production Normalised = Average Hourly
          Production × Schedule Utilization
        </strong>
      </p>
    </>
  );
  const daysWorkedHelpText = (
    <>
      <h5>Days Worked – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>Days Worked</div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation Explanation:</strong>
      </div>

      <div style={{ marginLeft: "16px", marginTop: "8px" }}>
        Review the provider's schedule for the given time range.
        <br />
        Count each day where the provider had more than 1 completed appointment.
        <br />
        Ensure that the total production for those counted days is greater than
        $0.
        <br />
        The sum of these qualifying days within the time range is the KPI value
        for "Days Worked."
      </div>
    </>
  );
  const avgPatientsSeenPerDayHelpText = (
    <>
      <h5>Avg Patients Seen / Day – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>Avg Patients Seen / Day</div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>

      <div style={{ marginLeft: "16px", marginTop: "8px" }}>
        <strong>Numerator:</strong> The total count of unique patients seen
        within the specified time range.
        <br />
        <strong>Denominator:</strong> The total number of days worked in the
        given time range.
      </div>

      <p style={{ marginTop: "8px" }}>
        <strong>
          Calculation in Simple Math:
          <br />
          Average Patients Seen per Day = (Total Count of Unique Patients Seen)
          / (Total Number of Days Worked)
        </strong>
      </p>
    </>
  );
  const productionNpPerNpAdjHelpText = (
    <>
      <h5>Production NP / NP (adj) – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>Production NP / NP (adj)</div>

      <div style={{ marginTop: "8px" }}>
        <strong>Understanding the Metrics:</strong>
      </div>

      <div style={{ marginLeft: "16px", marginTop: "8px" }}>
        <strong>Adjusted Production:</strong> The total value of services
        provided to new patients after adjustments.
        <br />
        <strong>New Patients:</strong> The number of patients who visit the
        practice for the first time within the specified time frame.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation Explanation:</strong>
      </div>

      <div style={{ marginLeft: "16px", marginTop: "8px" }}>
        To calculate this KPI, you simply divide the total adjusted production
        from new patients by the number of new patients. It can be represented
        as:
        <br />
        <strong>
          Production NP / NP (adj) = Adjusted Production on New Patients /
          Number of New Patients
        </strong>
      </div>

      <div style={{ marginLeft: "16px", marginTop: "8px" }}>
        <strong>Example:</strong>
        <br />
        If the adjusted production from new patients in a month is $10,000 and
        the number of new patients seen in that month is 50, then:
        <br />
        Production NP / NP (adj) = $10,000 / 50 = $200 per new patient
      </div>
    </>
  );
  const helpTexts = {
    "Available Hrs": availableHoursProviderHelpText,
    "Open Hrs": openTimeHoursHelpText,
    "Patients Hrs": patientHrsProviderHelpText,
    "Productive Hrs": productiveHoursProviderHelpText,
    "Avg Hourly Normalized": avgHrlyNormalisedHelpText,
    "Days Worked": daysWorkedHelpText,
    "Avg Pts/day": avgPatientsSeenPerDayHelpText,
    "Prod/Pats": productionPerPatientAdjHelpText,
    "NP Prod/NPs": productionNpPerNpAdjHelpText,
    "Procedures / Patient": null, // Add when you have a help text
  };

  return (
    <>
      <Container className="dashboard_sectionn mt-2">
        <div className="d-flex flex-column flex-md-row justify-content-between mb-2 ">
          <div className="filter_dashboard_left_side d-flex align-items-center mb-2 mb-sm-0 doctorDashboard">
            <FilterDashboard />
          </div>
          <div className="filter_dashboard_right_side d-flex align-items-center">
            <div className="App" style={{ borderRadius: "20px" }}>
              <CheckboxMenu
                options={options}
                selectedProvider={selectedProvider}
                onCheckboxChange={onCheckboxChange}
              />
            </div>
          </div>
        </div>

        <div className="mb-2">
          <strong>Basics</strong>
          <div className="  mt-1 mb-md-3 xxxxxxxxxx">
            <div className="card_doc">
              <div className="p-3 mb-1 mb-md-4 justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                <div className="w-100">
                  <BsFillCalendar2CheckFill className="clock_icon dash_icon" />
                  <div className="d-flex justify-content-between my-3">
                    <strong className=" text_color">Gross </strong>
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
                                <div
                                  onClick={() =>
                                    helpMsg(productionGrossHelpText)
                                  }
                                >
                                  Help{" "}
                                </div>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color cursors" />
                    </Dropdown>
                  </div>

                  <div style={{ marginTop: "2.2rem" }}>
                    {/* <strong className=" text_color mb-1">$</strong> 290,954 */}
                    {isLoadinggrossData ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <h4
                        className=" text-center d-flex mb-1 cursors"
                        onClick={grossClick}
                      >
                        {(grossData?.[0]?.totalSum || 0)?.toLocaleString(
                          "en-US",
                          {
                            style: "currency",
                            currency: "USD",
                          },
                        )}{" "}
                      </h4>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="card_doc">
              <div className="p-3  mb-1 mb-md-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                <div className="w-100">
                  <RiMoneyDollarBoxFill className="clock_icon dash_icon" />
                  <div className="d-flex justify-content-between my-3">
                    <strong className=" text_color">Adjusted</strong>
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
                                <div
                                  onClick={() =>
                                    helpMsg(
                                      adjustedProductionPerProviderHelpText,
                                    )
                                  }
                                >
                                  Help{" "}
                                </div>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color cursors" />
                    </Dropdown>
                  </div>
                  <div style={{ marginTop: "2.2rem" }}>
                    {isLoadinggrossData ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <h4
                        className=" text-center d-flex mb-1 cursors"
                        onClick={() => setAdjustedOpen(true)}
                      >
                        {(grossData?.[0]?.adjusted || 0)?.toLocaleString(
                          "en-US",
                          {
                            style: "currency",
                            currency: "USD",
                          },
                        )}{" "}
                      </h4>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="card_doc">
              <div className="p-3  mb-1 mb-md-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                <div className="w-100">
                  <MdOutlineAttachMoney className="clock_icon dash_icon" />
                  <div
                    className="d-flex justify-content-between my-3"
                    style={{ margin: "5px 0" }}
                  >
                    <strong className=" text_color">
                      Collection (Allocated){" "}
                    </strong>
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
                                <div
                                  onClick={() =>
                                    helpMsg(
                                      providerCollectionsAllocatedHelpText,
                                    )
                                  }
                                >
                                  Help{" "}
                                </div>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color cursors" />
                    </Dropdown>
                  </div>
                  <div className="mt-4">
                    {/* {console.log(' colectionData:>> ', colectionData)} */}
                    {/* <strong className=" text_color mb-1">$</strong> 290,954 */}
                    {isLoadingcollectionData ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <div
                        className=" text-center d-flex  cursors justify-content-between"
                        style={{ marginTop: "35px" }}
                      >
                        <h4
                          className=" text-center d-flex mb-1 cursors"
                          onClick={collectionClick}
                        >
                          <p
                            className=" text_color"
                            style={{ fontSize: "14px" }}
                          ></p>
                          {(
                            colectionData?.[0]?.collections || 0
                          )?.toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD",
                          })}
                        </h4>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="card_doc">
              <div className="p-3  mb-1 mb-md-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                <div className="w-100">
                  <MdOutlineAttachMoney className="clock_icon dash_icon" />
                  <div
                    className="d-flex justify-content-between my-3"
                    style={{ margin: "5px 0", width: "184px" }}
                  >
                    <strong
                      className=" text_color"
                      style={{ width: "154px", textAlign: "start" }}
                    >
                      Collections
                    </strong>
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
                                <div
                                  onClick={() => helpMsg(collectionsHelpText)}
                                >
                                  Help{" "}
                                </div>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color cursors" />
                    </Dropdown>
                  </div>
                  <div className="" style={{ marginTop: "2rem" }}>
                    {/* {console.log(' colectionData:>> ', colectionData)} */}
                    {/* <strong className=" text_color mb-1">$</strong> 290,954 */}
                    {isLoadingcollectionData ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <div
                        className=" text-center d-flex  cursors justify-content-between"
                        style={{ marginTop: "0px" }}
                      >
                        <h4
                          className=" text-center d-flex mb-1 cursors"
                          onClick={() => setUnCollectionOpen(true)}
                        >
                          <p
                            className=" text_color"
                            style={{ fontSize: "14px" }}
                          ></p>
                          {(
                            unColectionData?.[0]?.collections || 0
                          )?.toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD",
                          })}
                        </h4>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="card_doc">
              <div className="p-3  mb-1 mb-md-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                <div className="w-100">
                  <FaHandshake className="clock_icon dash_icon" />
                  <div className="d-flex justify-content-between my-3">
                    <strong className=" text_color">Patient Acceptance</strong>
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
                                <div onClick={() => helpMsg(ptAcceptHelpText)}>
                                  Help{" "}
                                </div>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color cursors" />
                    </Dropdown>
                  </div>
                  <div className="mt-4">
                    {isLoadingptAcceptData ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <div
                        className=" text-center d-flex   justify-content-between"
                        style={{ marginTop: "35px" }}
                      >
                        <h3 className=" text-center d-flex mb-1 cursors">
                          {ptAcceptData?.ptAcceptance
                            ? ptAcceptData.ptAcceptance.toFixed(2)
                            : "0.00"}{" "}
                          %
                        </h3>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Row>
            <Col
              lg={4}
              md={6}
              style={{
                marginBottom: "16px",
              }}
            >
              <div className="big_cards_card mt-3 p-3 bg-white shadow-sm">
                {/* Card heading */}
                <div className="d-flex px-2 justify-content-between">
                  <h6 className="font_bold">Production</h6>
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
                              <div
                                onClick={() =>
                                  helpMsg(productionByCategoryHelpText)
                                }
                              >
                                Help{" "}
                              </div>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color cursors" />
                  </Dropdown>
                </div>
                {/* End card heading */}

                {/* Toggle Buttons */}
                <div className="d-flex mt-2 align-items-center">
                  <div
                    className={`allDoctor py-2 mr-1 ${
                      productionView === "Hyg"
                        ? "active-tab-pill shadow"
                        : "bg-white"
                    }`}
                    style={{
                      borderRadius: "16px",
                      cursor: "pointer",
                      paddingRight: "1rem",
                    }}
                    onClick={() => setProductionView("Hyg")}
                  >
                    Hyg
                  </div>
                  <div
                    className={`allDoctor py-2 mr-1 ${
                      productionView === "Detail"
                        ? "active-tab-pill shadow"
                        : "bg-white"
                    }`}
                    style={{
                      borderRadius: "16px",
                      cursor: "pointer",
                      paddingRight: "1rem",
                    }}
                    onClick={() => setProductionView("Detail")}
                  >
                    Detail
                  </div>
                </div>

                {/* Hyg View - Show when productionView === "Hyg" */}
                {productionView === "Hyg" && (
                  <>
                    <div className="d-flex justify-content-between align-items-center px-3 py-2 border-bottom">
                      <h5 className="m-0">
                        {(grossData?.[0]?.totalSum || 0)?.toLocaleString(
                          "en-US",
                          {
                            style: "currency",
                            currency: "USD",
                          },
                        )}
                      </h5>

                      <Progress
                        type="dashboard"
                        percent={75}
                        width={80}
                        gapDegree={180}
                        strokeColor="rgb(69, 210, 185)"
                      />
                    </div>

                    <Row className="border-bottom py-2">
                      <Col xs={5} className="px-4">
                        Adjusted
                      </Col>
                      <Col xs={4} style={{ textAlign: "left" }}>
                        <div>
                          {isLoadinggrossData ? (
                            <Loader paramsHeight={7} imgSize={"60px"} />
                          ) : (
                            <h6 style={{ textAlign: "left" }}>
                              {(grossData?.[0]?.adjusted || 0)?.toLocaleString(
                                "en-US",
                                {
                                  style: "currency",
                                  currency: "USD",
                                },
                              )}
                            </h6>
                          )}
                        </div>
                      </Col>
                      <Col xs={3} className="text-start pe-4">
                        <div className="d-flex justify-content-end icon-container">
                          <Dropdown
                            placement="topRight"
                            arrow
                            trigger={["click"]}
                            overlay={() => (
                              <Menu
                                items={[
                                  {
                                    label: (
                                      <div
                                        onClick={() =>
                                          navigate("/dashboard/Goal-Settings")
                                        }
                                      >
                                        Set Goal
                                      </div>
                                    ),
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
                                    label: (
                                      <div
                                      // onClick={() =>
                                      //   helpMsg(productionByCategoryHelpText)
                                      // }
                                      >
                                        Help{" "}
                                      </div>
                                    ),
                                    key: "4",
                                  },
                                ]}
                              />
                            )}
                          >
                            <BsThreeDots className="cursor-pointer three-dots-icon" />
                          </Dropdown>
                        </div>
                      </Col>
                    </Row>

                    <Row className="border-bottom py-2">
                      <Col xs={5} className="px-4">
                        Collection
                      </Col>
                      <Col xs={4} style={{ textAlign: "left" }}>
                        <div>
                          {isLoadingcollectionData ? (
                            <Loader paramsHeight={7} imgSize={"60px"} />
                          ) : (
                            <h6 style={{ textAlign: "left" }}>
                              {(
                                unColectionData?.[0]?.collections || 0
                              )?.toLocaleString("en-US", {
                                style: "currency",
                                currency: "USD",
                              })}
                            </h6>
                          )}
                        </div>
                      </Col>
                      <Col xs={3} className="text-start pe-4">
                        <div className="d-flex justify-content-end icon-container">
                          <Dropdown
                            placement="topRight"
                            arrow
                            trigger={["click"]}
                            overlay={() => (
                              <Menu
                                items={[
                                  {
                                    label: (
                                      <div
                                        onClick={() =>
                                          navigate("/dashboard/Goal-Settings")
                                        }
                                      >
                                        Set Goal
                                      </div>
                                    ),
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
                                    label: <div>Help</div>,
                                    key: "4",
                                  },
                                ]}
                              />
                            )}
                          >
                            <BsThreeDots className="cursor-pointer three-dots-icon" />
                          </Dropdown>
                        </div>
                      </Col>
                    </Row>

                    <Row className="border-bottom py-2">
                      <Col xs={5} className="px-4">
                        Adjustments
                      </Col>
                      <Col xs={4} style={{ textAlign: "left" }}>
                        <div>
                          {isLoadingcollectionData ? (
                            <Loader paramsHeight={7} imgSize={"60px"} />
                          ) : (
                            <h6 style={{ textAlign: "left" }}>
                              {(
                                grossData?.[0]?.totalAdjustment || 0
                              )?.toLocaleString("en-US", {
                                style: "currency",
                                currency: "USD",
                              })}
                            </h6>
                          )}
                        </div>
                      </Col>
                      <Col xs={3} className="text-start pe-4">
                        <div className="d-flex justify-content-end icon-container">
                          <Dropdown
                            placement="topRight"
                            arrow
                            trigger={["click"]}
                            overlay={() => (
                              <Menu
                                items={[
                                  {
                                    label: (
                                      <div
                                        onClick={() =>
                                          navigate("/dashboard/Goal-Settings")
                                        }
                                      >
                                        Set Goal
                                      </div>
                                    ),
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
                                    label: <div>Help</div>,
                                    key: "4",
                                  },
                                ]}
                              />
                            )}
                          >
                            <BsThreeDots className="cursor-pointer three-dots-icon" />
                          </Dropdown>
                        </div>
                      </Col>
                    </Row>

                    <Row className="border-bottom py-2">
                      <Col xs={5} className="px-4">
                        Projection
                      </Col>
                      <Col xs={4} style={{ textAlign: "left" }}>
                        <div>
                          {isLoadingcollectionData ? (
                            <Loader paramsHeight={7} imgSize={"60px"} />
                          ) : (
                            <h6 style={{ textAlign: "left" }}>
                              {(
                                practiceIQBasic?.projectionAmount || 0
                              )?.toLocaleString("en-US", {
                                style: "currency",
                                currency: "USD",
                              })}
                            </h6>
                          )}
                        </div>
                      </Col>
                      <Col xs={3} className="text-start pe-4">
                        <div className="d-flex justify-content-end icon-container">
                          <Dropdown
                            placement="topRight"
                            arrow
                            trigger={["click"]}
                            overlay={() => (
                              <Menu
                                items={[
                                  {
                                    label: (
                                      <div
                                        onClick={() =>
                                          navigate("/dashboard/Goal-Settings")
                                        }
                                      >
                                        Set Goal
                                      </div>
                                    ),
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
                                    label: (
                                      <div
                                        onClick={() =>
                                          helpMsg(projectionHelpText)
                                        }
                                      >
                                        Help
                                      </div>
                                    ),
                                    key: "4",
                                  },
                                ]}
                              />
                            )}
                          >
                            <BsThreeDots className="cursor-pointer three-dots-icon" />
                          </Dropdown>
                        </div>
                      </Col>
                    </Row>

                    <Row className="border-bottom py-2">
                      <Col xs={5} className="px-4">
                        Average Production/NP
                      </Col>
                      <Col xs={4} style={{ textAlign: "left" }}>
                        <div>
                          {isLoadingcollectionData ? (
                            <Loader paramsHeight={7} imgSize={"60px"} />
                          ) : (
                            <h6 style={{ textAlign: "left" }}>
                              {(
                                colectionData?.[0]?.avgProd || 0
                              )?.toLocaleString("en-US", {
                                style: "currency",
                                currency: "USD",
                              })}
                            </h6>
                          )}
                        </div>
                      </Col>
                      <Col xs={3} className="text-start pe-4">
                        <div className="d-flex justify-content-end icon-container">
                          <Dropdown
                            placement="topRight"
                            arrow
                            trigger={["click"]}
                            overlay={() => (
                              <Menu
                                items={[
                                  {
                                    label: (
                                      <div
                                        onClick={() =>
                                          navigate("/dashboard/Goal-Settings")
                                        }
                                      >
                                        Set Goal
                                      </div>
                                    ),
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
                                    label: <div>Help</div>,
                                    key: "4",
                                  },
                                ]}
                              />
                            )}
                          >
                            <BsThreeDots className="cursor-pointer three-dots-icon" />
                          </Dropdown>
                        </div>
                      </Col>
                    </Row>

                    <Row className="border-bottom py-2">
                      <Col xs={5} className="px-4">
                        Patients Seen
                      </Col>
                      <Col xs={4} style={{ textAlign: "left" }}>
                        <div>
                          {isLoadingcollectionData ? (
                            <Loader paramsHeight={7} imgSize={"60px"} />
                          ) : (
                            <h6 style={{ textAlign: "left" }}>
                              {grossData?.[0]?.patientsSeen || 0}
                            </h6>
                          )}
                        </div>
                      </Col>
                      <Col xs={3} className="text-start pe-4">
                        <div className="d-flex justify-content-end icon-container">
                          <Dropdown
                            placement="topRight"
                            arrow
                            trigger={["click"]}
                            overlay={() => (
                              <Menu
                                items={[
                                  {
                                    label: (
                                      <div
                                        onClick={() =>
                                          navigate("/dashboard/Goal-Settings")
                                        }
                                      >
                                        Set Goal
                                      </div>
                                    ),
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
                                    label: <div>Help</div>,
                                    key: "4",
                                  },
                                ]}
                              />
                            )}
                          >
                            <BsThreeDots className="cursor-pointer three-dots-icon" />
                          </Dropdown>
                        </div>
                      </Col>
                    </Row>
                  </>
                )}

                {productionView === "Detail" && (
                  <div className="py-1">
                    {isLoadingProcedureSummariesData ? (
                      <div className="text-center py-4">
                        <Loader paramsHeight={10} imgSize={"60px"} />
                      </div>
                    ) : (
                      <>
                        {/* Static categories with dynamic data */}
                        {[
                          "Diagnostic",
                          "Preventive",
                          "Perio",
                          "Adjunctive",
                          "Uncategorized",
                          "Resto Basic",
                          "Resto Major",
                          "Endo",
                          "Implant",
                          "Surgery",
                          "Ortho",
                          "Prostho Fixed",
                          "Removable",
                          "Prostho Removable",
                        ].map((categoryName, index) => {
                          // Find matching data from API
                          const categoryData =
                            ProcedureSummariesData?.data?.find(
                              (item) => item.categoryName === categoryName,
                            );
                          const totalFee = categoryData?.totalFee || 0;

                          return (
                            <Row
                              key={index}
                              className="border-bottom py-2 align-items-center hover-row"
                            >
                              <Col
                                xs={9}
                                className="px-4 text-muted"
                                style={{ fontSize: "13px" }}
                              >
                                {categoryName}
                              </Col>
                              <Col xs={3} className="pe-4 text-end">
                                <h6 className="m-0">
                                  {totalFee > 0
                                    ? totalFee.toLocaleString("en-US", {
                                        style: "currency",
                                        currency: "USD",
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 0,
                                      })
                                    : "$"}
                                </h6>
                              </Col>
                            </Row>
                          );
                        })}
                      </>
                    )}
                  </div>
                )}
              </div>
            </Col>
            <Col lg={4} md={6} style={{ marginBottom: "16px" }}>
              <div
                className="big_cards_card mt-3 p-3 bg-white shadow-sm"
                style={{ borderRadius: "8px" }}
              >
                {/* Card Heading */}
                <div className="d-flex px-2 justify-content-between align-items-center mb-3">
                  <h6 className="font_bold m-0">{currentData.title}</h6>
                </div>

                {/* Tab Navigation */}
                <div
                  className="d-flex mt-2 align-items-center mb-3"
                  style={{ gap: "8px" }}
                >
                  {["Hourly", "Daily", "Per Patient"].map((tab) => (
                    <div
                      key={tab}
                      className={`px-4 py-2 ${activeTabHours === tab ? "shadow" : ""} bg-white`}
                      style={{
                        borderRadius: "16px",
                        cursor: "pointer",
                        backgroundColor:
                          activeTabHours === tab ? "#f8f9fa" : "white",
                        fontWeight: activeTabHours === tab ? "600" : "400",
                        fontSize: "12px",
                      }}
                      onClick={() => setActiveTabHours(tab)}
                    >
                      {tab}
                    </div>
                  ))}
                </div>

                {/* Main Metric */}
                <div className="mb-3 d-flex justify-content-between align-items-start">
                  <div>
                    <p className="text-muted mb-1" style={{ fontSize: "14px" }}>
                      {currentData.mainMetric.label}
                    </p>

                    <h3
                      className="mb-2"
                      style={{ fontSize: "12px", fontWeight: "bold" }}
                    >
                      {isLoadingperpatientHours ? (
                        <Loader paramsHeight={7} imgSize={"60px"} />
                      ) : (
                        <h6
                          className="cursors amt_data"
                          style={{ marginBottom: "30px" }}
                        >
                          {tabApiData.mainValue
                            ? tabApiData.mainValue.toFixed(2)
                            : "0.00"}
                        </h6>
                      )}
                    </h3>
                  </div>

                  {/* Dropdown */}
                  <div className="icon-container">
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
                                <div
                                  onClick={() =>
                                    helpMsg(
                                      avgHourlyProductionProviderAdjHelpText,
                                    )
                                  }
                                >
                                  Help{" "}
                                </div>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color cursors" />
                    </Dropdown>
                  </div>
                </div>

                {/* Secondary Metric (Per Patient) */}
                {currentData.secondaryMetric && (
                  <div className="mb-3">
                    {/* Row for label and dropdown */}
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <p
                        className="text-muted mb-0"
                        style={{ fontSize: "12px" }}
                      >
                        {currentData.secondaryMetric.label}
                      </p>

                      <Dropdown
                        placement="topRight"
                        arrow
                        trigger={["click"]}
                        overlay={() => (
                          <Menu
                            items={[
                              { label: <span>Set Goal</span>, key: "0" },
                              {
                                label: <span>Add to Home Page</span>,
                                key: "1",
                              },
                              {
                                label: <span>Show Detail Panel</span>,
                                key: "3",
                              },
                              {
                                label: (
                                  <div
                                    onClick={() =>
                                      helpMsg(productionNpPerNpAdjHelpText)
                                    }
                                  >
                                    Help
                                  </div>
                                ),
                                key: "4",
                              },
                            ]}
                          />
                        )}
                      >
                        <BsThreeDots className="text_color cursors" />
                      </Dropdown>
                    </div>

                    {/* Metric value */}
                    <h3
                      className="mb-2"
                      style={{ fontSize: "14px", fontWeight: "bold" }}
                    >
                      {tabApiData.secondaryValue
                        ? tabApiData.secondaryValue.toFixed(2)
                        : "0.00"}
                    </h3>

                    {/* Progress bar */}
                    <div
                      className="w-100 bg-light rounded"
                      style={{ height: "8px" }}
                    >
                      <div
                        className="rounded"
                        style={{
                          width: "45%",
                          height: "100%",
                          background:
                            "linear-gradient(90deg, #5eead4 0%, #45d2b9 100%)",
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Tertiary Metric (Per Patient) */}
                {currentData.tertiaryMetric && (
                  <div className="mb-3 d-flex justify-content-between align-items-start">
                    <div style={{ flex: 1 }}>
                      <p
                        className="text-muted mb-1"
                        style={{ fontSize: "12px" }}
                      >
                        {currentData.tertiaryMetric.label}
                      </p>

                      <h3
                        className="mb-2"
                        style={{ fontSize: "14px", fontWeight: "bold" }}
                      >
                        {isLoadingperpatientHours ? (
                          <Loader paramsHeight={7} imgSize={"60px"} />
                        ) : (
                          <h6
                            className="cursors amt_data"
                            style={{ marginBottom: "30px" }}
                          >
                            {tabApiData.tertiaryValue
                              ? tabApiData.tertiaryValue.toFixed(2)
                              : "0.00"}
                          </h6>
                        )}
                      </h3>

                      <div
                        className="w-100 bg-light rounded"
                        style={{ height: "8px" }}
                      >
                        <div
                          className="rounded"
                          style={{
                            width: "60%",
                            height: "100%",
                            background:
                              "linear-gradient(90deg, #5eead4 0%, #45d2b9 100%)",
                          }}
                        />
                      </div>
                    </div>
                    <div className="icon-container">
                      <Dropdown
                        placement="topRight"
                        arrow
                        trigger={["click"]}
                        overlay={() => (
                          <Menu
                            items={[
                              { label: <span>Set Goal</span>, key: "0" },
                              {
                                label: <span>Add to Home Page</span>,
                                key: "1",
                              },
                              {
                                label: <span>Show Detail Panel</span>,
                                key: "3",
                              },
                              {
                                label: (
                                  <div
                                    onClick={() =>
                                      helpMsg(proceduresPerPatientHelpText)
                                    }
                                  >
                                    Help{" "}
                                  </div>
                                ),
                                key: "4",
                              },
                            ]}
                          />
                        )}
                      >
                        <BsThreeDots className="text_color cursors" />
                      </Dropdown>
                    </div>
                  </div>
                )}

                {/* Schedule Utilization (Hourly / Daily) */}
                {tabApiData.scheduleUtilization && (
                  <>
                    <div className="border-top pt-3 pb-3">
                      {/* Header row */}
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <p
                          className="text-muted mb-0"
                          style={{ fontSize: "12px" }}
                        >
                          Schedule Utilization
                        </p>

                        <Dropdown
                          placement="topRight"
                          arrow
                          trigger={["click"]}
                          overlay={() => (
                            <Menu
                              items={[
                                { label: <span>Set Goal</span>, key: "0" },
                                {
                                  label: <span>Add to Home Page</span>,
                                  key: "1",
                                },
                                {
                                  label: <span>Show Detail Panel</span>,
                                  key: "3",
                                },
                                {
                                  label: (
                                    <div
                                      onClick={() =>
                                        helpMsg(scheduleUtilizationHelpText)
                                      }
                                    >
                                      Help
                                    </div>
                                  ),
                                  key: "4",
                                },
                              ]}
                            />
                          )}
                        >
                          <BsThreeDots className="text_color cursors" />
                        </Dropdown>
                      </div>

                      {/* Content */}
                      <div className="d-flex justify-content-around align-items-center">
                        <h3
                          className="mb-0"
                          style={{ fontSize: "22px", fontWeight: "bold" }}
                        >
                          {tabApiData.scheduleUtilization}%
                        </h3>

                        <div
                          style={{
                            position: "relative",
                            width: "80px",
                            height: "80px",
                          }}
                        >
                          <svg
                            width="80"
                            height="80"
                            style={{ transform: "rotate(-90deg)" }}
                          >
                            <circle
                              cx="40"
                              cy="40"
                              r="32"
                              fill="none"
                              stroke="#e5e7eb"
                              strokeWidth="8"
                            />
                            <circle
                              cx="40"
                              cy="40"
                              r="32"
                              fill="none"
                              stroke="#5eead4"
                              strokeWidth="8"
                              strokeDasharray={`${2 * Math.PI * 32}`}
                              strokeDashoffset={`${
                                2 *
                                Math.PI *
                                32 *
                                (1 - tabApiData.scheduleUtilization / 100)
                              }`}
                              strokeLinecap="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Metrics List */}
                    <div className="border-top">
                      {currentData.metrics.map((metric, index) => {
                        const helpText = helpTexts[metric.label];
                        const isHelpAvailable = !!helpText;

                        return (
                          <div
                            key={index}
                            className="row align-items-center py-2 border-bottom"
                            style={{ fontSize: "14px" }}
                          >
                            {/* Metric label */}
                            <div className="col-7 text-muted text-end">
                              {metric.label}
                            </div>

                            {/* Metric value */}
                            <h6 className="col-4 ps-3 mb-0">
                              {tabApiData.metrics?.[metric.label] ?? 0}
                            </h6>

                            {/* Three dots */}
                            <div className="col-1 text-end">
                              <Dropdown
                                placement="topRight"
                                arrow
                                trigger={["click"]}
                                overlay={() => (
                                  <Menu
                                    items={[
                                      { label: "Set Goal", key: "0" },
                                      { label: "Add to Home Page", key: "1" },
                                      { label: "Show Detail Panel", key: "3" },
                                      {
                                        label: (
                                          <span
                                            style={{
                                              cursor: isHelpAvailable
                                                ? "pointer"
                                                : "not-allowed",
                                              opacity: isHelpAvailable
                                                ? 1
                                                : 0.5,
                                            }}
                                          >
                                            Help
                                          </span>
                                        ),
                                        key: "4",
                                        disabled: !isHelpAvailable,
                                        onClick: isHelpAvailable
                                          ? () => helpMsg(helpText)
                                          : undefined,
                                      },
                                    ]}
                                  />
                                )}
                              >
                                <BsThreeDots className="text_color cursors" />
                              </Dropdown>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div style={{ height: "64px" }} />
                  </>
                )}
              </div>
            </Col>

            <Col
              lg={4}
              md={6}
              style={{
                marginBottom: "16px",
              }}
            >
              <div className="big_cards_card  mt-3  p-3 bg-white shadow-sm">
                {/*card heading  */}
                <div className="d-flex px-2 justify-content-between ">
                  <h6 className="font_bold">Restoration/Crown Ratio</h6>
                </div>
                {/*end card heading  */}

                {/* rounded progress  */}
                <div className="border-bottom py-1 progress_card">
                  <div className="d-flex align-items-center justify-content-between px-2 ">
                    <div></div>

                    <Dropdown
                      className="mt-4"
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
                                <div
                                  onClick={() =>
                                    helpMsg(restorationCrownRatioHelpText)
                                  }
                                >
                                  Help{" "}
                                </div>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color hover_dots text-white" />
                    </Dropdown>
                  </div>
                  <div className="d-flex justify-content-around align-items-center">
                    {isLoadingRestoration ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <>
                        <h5
                          onClick={() => setRestoration(true)}
                          className=" cursors amt_data"
                        >
                          {Number(RestorationData?.[0]?.ratio ?? 0)}%
                        </h5>

                        <Progress
                          type="dashboard"
                          percent={Number(RestorationData?.[0]?.ratio ?? 0)}
                          width={80}
                          gapDegree={180}
                          strokeColor="rgb(69, 210, 185)"
                        />
                      </>
                    )}
                  </div>
                </div>
                {/* end rounded progress  */}
                <div className="d-flex px-2 justify-content-between ">
                  <h6 className="font_bold">Same Day Treatment</h6>
                </div>
                {/*end card heading  */}

                {/* rounded progress  */}
                <div className="border-bottom py-1 progress_card">
                  <div className="d-flex align-items-center justify-content-between px-2 ">
                    <div></div>

                    <Dropdown
                      className="mt-4"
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
                                <div
                                  onClick={() =>
                                    helpMsg(sameDayTreatmentHelpTextRestoration)
                                  }
                                >
                                  Help{" "}
                                </div>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color hover_dots text-white" />
                    </Dropdown>
                  </div>
                  <div className="d-flex justify-content-around align-items-center">
                    {isLoadingRestoration ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <>
                        <h5 className="m-0">{totalAmountFixed}%</h5>

                        <Progress
                          type="dashboard"
                          percent={totalAmountFixed}
                          width={80}
                          gapDegree={180}
                          strokeColor="rgb(69, 210, 185)"
                        />
                      </>
                    )}
                  </div>
                </div>
                {/* <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Hyg Pts Seen
                  </Col>
                  <Col xs={6}>XXX</Col>
                </Row>
                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Hyg Not Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Hyg Pts Re-appntd
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row> */}
                <div style={{ height: "64px" }} />
              </div>
            </Col>
            <Col
              lg={4}
              md={6}
              style={{
                marginBottom: "16px",
              }}
            >
              <div className="big_cards_card  mt-3  p-3 bg-white shadow-sm">
                {/*card heading  */}
                <div className="d-flex px-2 justify-content-between ">
                  <h6 className="font_bold">Treatment Acceptance</h6>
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
                          // {
                          //   label: (
                          //     <Popover
                          //       placement="bottomLeft"
                          //       // content={
                          //       //   <p>
                          //       //     Total data for the time range being viewed
                          //       //   </p>
                          //       // }
                          //       trigger="click"
                          //       style={{ zIndex: "9999999" }}
                          //     >
                          //       <span>Help</span>
                          //     </Popover>
                          //   ),
                          //   key: "4",
                          // },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color" />
                  </Dropdown>
                </div>
                {/*end card heading  */}
                <div className="d-flex mt-2 align-items-center">
                  <div
                    className={`allDoctor py-2 mr-1 ${
                      activeTab === "All"
                        ? "active-tab-pill shadow"
                        : "bg-white"
                    }`}
                    style={{
                      borderRadius: "16px",
                      cursor: "pointer",
                      paddingRight: "1rem",
                    }}
                    onClick={() => setActiveTab("All")}
                  >
                    All
                  </div>

                  <div
                    className={`allDoctor py-2 mr-1 ${
                      activeTab === "NP" ? "active-tab-pill shadow" : "bg-white"
                    }`}
                    style={{
                      borderRadius: "16px",
                      cursor: "pointer",
                      paddingRight: "1rem",
                    }}
                    onClick={() => setActiveTab("NP")}
                  >
                    NP
                  </div>
                  <div
                    className={`allDoctor py-2 mr-1 ${
                      activeTab === "Recall"
                        ? "active-tab-pill shadow"
                        : "bg-white"
                    }`}
                    style={{
                      borderRadius: "16px",
                      cursor: "pointer",
                      paddingRight: "1rem",
                    }}
                    onClick={() => setActiveTab("Recall")}
                  >
                    Recall
                  </div>
                  <div
                    className={`allDoctor py-2 mr-1 ${
                      activeTab === "Emergency"
                        ? "active-tab-pill shadow"
                        : "bg-white"
                    }`}
                    style={{
                      borderRadius: "16px",
                      cursor: "pointer",
                      paddingRight: "1rem",
                    }}
                    onClick={() => setActiveTab("Emergency")}
                  >
                    Emergency
                  </div>
                </div>
                {activeTab === "All" && (
                  <>
                    <div className=" py-1  ">
                      <div className="border-bottom d-flex justify-content-around align-items-center py-3">
                        <div className="text-center progress_card">
                          {/* Label + Dots Row */}
                          <div className="d-flex align-items-center justify-content-center mb-1">
                            <span
                              className="mb-0 TxAccept"
                              style={{
                                fontSize: "14px",
                                fontWeight: "550",
                                color: "rgb(141 144 147 / 75%)",
                              }}
                            >
                              Tx Accept %
                            </span>

                            <Dropdown
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    {
                                      label: <span>Add to Home Page</span>,
                                      key: "1",
                                    },
                                    {
                                      label: <span>Show Detail Panel</span>,
                                      key: "3",
                                    },
                                    {
                                      label: (
                                        <div
                                          onClick={() =>
                                            helpMsg(txPlanAcceptedHelpText)
                                          }
                                        >
                                          Help{" "}
                                        </div>
                                      ),
                                      key: "4",
                                    },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots
                                className="text_color hover_dots text-white ms-1"
                                style={{ cursor: "pointer", fontSize: "14px" }}
                              />
                            </Dropdown>
                          </div>

                          <div
                            className="d-flex align-items-center justify-content-center gap-3"
                            style={{ marginTop: "1.8rem" }}
                          >
                            {isLoadingtreatmentAcceptanceData ? (
                              <Loader paramsHeight={7} imgSize={"60px"} />
                            ) : (
                              <>
                                {/* Progress Circle */}

                                {/* Value beside progress */}
                                <h6
                                  className=" cursors amt_data"
                                  style={{
                                    marginBottom: "30px",
                                  }}
                                  onClick={() => setShowTxAccept(true)}
                                >
                                  {treatmentAcceptanceData?.txAcceptance
                                    ? treatmentAcceptanceData.txAcceptance.toFixed(
                                        2,
                                      )
                                    : "0.00"}{" "}
                                  %
                                </h6>
                                <Progress
                                  type="dashboard"
                                  percent={
                                    treatmentAcceptanceData?.txAcceptance
                                      ? Number(
                                          treatmentAcceptanceData.txAcceptance.toFixed(
                                            2,
                                          ),
                                        )
                                      : 0
                                  }
                                  width={60}
                                  gapDegree={180}
                                  strokeColor="rgb(69, 210, 185)"
                                  showInfo={false}
                                />
                              </>
                            )}
                          </div>
                        </div>

                        {/* Right */}
                        <div className="text-center progress_cardd">
                          <div className="d-flex align-items-center justify-content-center mb-1">
                            <span
                              className="mb-0 TxAccept"
                              style={{
                                fontSize: "14px",
                                fontWeight: "550",
                                color: "rgb(141 144 147 / 75%)",
                              }}
                            >
                              Pt Accept %
                            </span>
                            <Dropdown
                              className="mt-2"
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    {
                                      label: <span>Add to Home Page</span>,
                                      key: "1",
                                    },
                                    {
                                      label: <span>Show Detail Panel</span>,
                                      key: "3",
                                    },
                                    {
                                      label: (
                                        <div
                                          onClick={() =>
                                            helpMsg(ptAcceptHelpText)
                                          }
                                        >
                                          Help{" "}
                                        </div>
                                      ),
                                      key: "4",
                                    },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots className="text_color hover_dots text-white" />
                            </Dropdown>
                          </div>
                          <div
                            className="d-flex align-items-center justify-content-center gap-3"
                            style={{ marginTop: "1.8rem" }}
                          >
                            {isLoadingptAcceptData ? (
                              <Loader paramsHeight={7} imgSize={"60px"} />
                            ) : (
                              <>
                                <h6
                                  className=" cursors amt_data"
                                  style={{
                                    marginBottom: "30px",
                                  }}
                                  onClick={() => setShowPtAccept(true)}
                                >
                                  {ptAcceptData?.ptAcceptance
                                    ? ptAcceptData.ptAcceptance.toFixed(2)
                                    : "0.00"}{" "}
                                  %
                                </h6>

                                <Progress
                                  type="dashboard"
                                  percent={
                                    ptAcceptData?.ptAcceptance
                                      ? Number(
                                          ptAcceptData.ptAcceptance.toFixed(2),
                                        )
                                      : 0
                                  }
                                  width={60}
                                  gapDegree={180}
                                  strokeColor="rgb(69, 210, 185)"
                                  showInfo={false}
                                />
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Patients Seen
                        </Col>
                        <Col xs={3} className="text-center">
                          <div>
                            {isLoadingptAcceptData ? (
                              <Loader paramsHeight={2} imgSize={"30px"} />
                            ) : (
                              <h6 style={{ textAlign: "left" }}>
                                {ptAcceptData?.patientSeen || 0}
                              </h6>
                            )}
                          </div>
                        </Col>
                      </Row>

                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Diag %
                        </Col>
                        <Col xs={3} className="text-center">
                          <div>
                            {isLoadingptAcceptData ? (
                              <Loader paramsHeight={2} imgSize={"30px"} />
                            ) : (
                              <h6 style={{ textAlign: "left" }}>
                                {(ptAcceptData?.diag ?? 0).toFixed(2)}%
                              </h6>
                            )}
                          </div>
                        </Col>
                      </Row>

                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Same Day Treatment
                        </Col>
                        <Col xs={3}>
                          {" "}
                          {isLoadingRestoration ? (
                            <Loader paramsHeight={7} imgSize={"60px"} />
                          ) : (
                            <>
                              <h6 className="m-0">{totalAmountFixed}%</h6>
                            </>
                          )}
                        </Col>
                        <Col xs={3} className="text-start pe-4">
                          <div className="d-flex justify-content-end icon-container">
                            <Dropdown
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    {
                                      label: (
                                        <div
                                          onClick={() =>
                                            navigate("/dashboard/Goal-Settings")
                                          }
                                        >
                                          Set Goal
                                        </div>
                                      ),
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
                                    { label: <div>Help</div>, key: "4" },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots className="cursor-pointer three-dots-icon" />
                            </Dropdown>
                          </div>
                        </Col>
                      </Row>
                      {/* <div style={{ height: "61px" }} /> */}
                    </div>
                  </>
                )}
                {activeTab === "NP" && (
                  <>
                    <div className=" py-1  ">
                      <div className="d-flex justify-content-around align-items-center py-3 border-bottom">
                        <div className="text-center progress_card">
                          {/* Label + Dots Row */}
                          <div className="d-flex align-items-center justify-content-center mb-1">
                            <span
                              className="mb-0 TxAccept"
                              style={{
                                fontSize: "13px",
                                fontWeight: "550",
                                color: "rgb(141 144 147 / 75%)",
                              }}
                            >
                              Tx Acceptance
                            </span>

                            <Dropdown
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    {
                                      label: <span>Add to Home Page</span>,
                                      key: "1",
                                    },
                                    {
                                      label: <span>Show Detail Panel</span>,
                                      key: "3",
                                    },
                                    {
                                      label: (
                                        <div
                                          onClick={() =>
                                            helpMsg(txPlanAcceptedNPHelpText)
                                          }
                                        >
                                          Help{" "}
                                        </div>
                                      ),
                                      key: "4",
                                    },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots
                                className="text_color hover_dots text-white ms-1"
                                style={{ cursor: "pointer", fontSize: "14px" }}
                              />
                            </Dropdown>
                          </div>

                          <div
                            className="d-flex align-items-center justify-content-center gap-3"
                            style={{ marginTop: "1.8rem" }}
                          >
                            {isLoadingNpTxAccept ? (
                              <Loader paramsHeight={7} imgSize={"60px"} />
                            ) : (
                              <>
                                {/* Progress Circle */}

                                {/* Value beside progress */}
                                <h6
                                  className=" cursors amt_data"
                                  style={{
                                    marginBottom: "30px",
                                  }}
                                  onClick={() => setShowNpTxAccept(true)}
                                >
                                  {NpTxAcceptData?.txAcceptance
                                    ? NpTxAcceptData?.txAcceptance.toFixed(2)
                                    : "0.00"}{" "}
                                  %
                                </h6>
                                <Progress
                                  type="dashboard"
                                  percent={
                                    NpTxAcceptData?.txAcceptance
                                      ? Number(
                                          NpTxAcceptData?.txAcceptance.toFixed(
                                            2,
                                          ),
                                        )
                                      : 0
                                  }
                                  width={60}
                                  gapDegree={180}
                                  strokeColor="rgb(69, 210, 185)"
                                  showInfo={false}
                                />
                              </>
                            )}
                          </div>
                        </div>

                        {/* Right */}
                        <div className="text-center progress_cardd">
                          <div className="d-flex align-items-center justify-content-center mb-1">
                            <span
                              className="mb-0 TxAccept"
                              style={{
                                fontSize: "13px",
                                fontWeight: "550",
                                color: "rgb(141 144 147 / 75%)",
                              }}
                            >
                              Pt Acceptance
                            </span>
                            <Dropdown
                              className="mt-2"
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    {
                                      label: <span>Add to Home Page</span>,
                                      key: "1",
                                    },
                                    {
                                      label: <span>Show Detail Panel</span>,
                                      key: "3",
                                    },
                                    {
                                      label: (
                                        <div
                                        // onClick={() =>
                                        //   helpMsg(ptAcceptHelpText)
                                        // }
                                        >
                                          Help{" "}
                                        </div>
                                      ),
                                      key: "4",
                                    },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots className="text_color hover_dots text-white" />
                            </Dropdown>
                          </div>
                          <div
                            className="d-flex align-items-center justify-content-center gap-3"
                            style={{ marginTop: "1.8rem" }}
                          >
                            {isLoadingPtAcceptance ? (
                              <Loader paramsHeight={7} imgSize={"60px"} />
                            ) : (
                              <>
                                <h6
                                  className=" cursors amt_data"
                                  style={{
                                    marginBottom: "30px",
                                  }}
                                  onClick={() => setNPShowPtAccept(true)}
                                >
                                  {PtAcceptanceData?.ptAcceptance
                                    ? PtAcceptanceData.ptAcceptance.toFixed(2)
                                    : "0.00"}
                                  % {/* % 0.00 */}
                                </h6>

                                <Progress
                                  type="dashboard"
                                  percent={
                                    PtAcceptanceData?.ptAcceptance
                                      ? Number(
                                          PtAcceptanceData?.ptAcceptance.toFixed(
                                            2,
                                          ),
                                        )
                                      : 0
                                  }
                                  width={60}
                                  gapDegree={180}
                                  strokeColor="rgb(69, 210, 185)"
                                  showInfo={false}
                                />
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Pts Presented
                        </Col>
                        <Col xs={3} className="text-center">
                          <div>
                            {isLoadingPtAcceptance ? (
                              <Loader paramsHeight={2} imgSize={"30px"} />
                            ) : (
                              <h6 style={{ textAlign: "left" }}>
                                {PtAcceptanceData?.ptsPresented || 0}
                              </h6>
                            )}
                          </div>
                        </Col>
                      </Row>

                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Pts Accepted
                        </Col>
                        <Col xs={3} className="text-center">
                          <div>
                            {isLoadingPtAcceptance ? (
                              <Loader paramsHeight={2} imgSize={"30px"} />
                            ) : (
                              <h6 style={{ textAlign: "left" }}>
                                {(PtAcceptanceData?.ptsAccepted ?? 0).toFixed(
                                  2,
                                )}
                              </h6>
                            )}
                          </div>
                        </Col>
                      </Row>

                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Comp Exams
                        </Col>
                        <Col xs={3}>
                          {" "}
                          <div>
                            {isLoadingPtAcceptance ? (
                              <Loader paramsHeight={2} imgSize={"30px"} />
                            ) : (
                              <h6 style={{ textAlign: "left" }}>
                                {(PtAcceptanceData?.compExams ?? 0).toFixed(2)}
                              </h6>
                            )}
                          </div>
                        </Col>
                        <Col xs={3} className="text-start pe-4">
                          <div className="d-flex justify-content-end icon-container">
                            <Dropdown
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    {
                                      label: (
                                        <div
                                          onClick={() =>
                                            navigate("/dashboard/Goal-Settings")
                                          }
                                        >
                                          Set Goal
                                        </div>
                                      ),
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
                                    { label: <div>Help</div>, key: "4" },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots className="cursor-pointer three-dots-icon" />
                            </Dropdown>
                          </div>
                        </Col>
                      </Row>
                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Diag %
                        </Col>
                        <Col xs={3}>
                          <div>
                            {isLoadingPtAcceptance ? (
                              <Loader paramsHeight={2} imgSize={"30px"} />
                            ) : (
                              <h6 style={{ textAlign: "left" }}>
                                {(PtAcceptanceData?.diag ?? 0).toFixed(2)}%
                              </h6>
                            )}
                          </div>
                        </Col>
                        <Col xs={3} className="text-start pe-4">
                          <div className="d-flex justify-content-end icon-container">
                            <Dropdown
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    {
                                      label: (
                                        <div
                                          onClick={() =>
                                            navigate("/dashboard/Goal-Settings")
                                          }
                                        >
                                          Set Goal
                                        </div>
                                      ),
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
                                    { label: <div>Help</div>, key: "4" },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots className="cursor-pointer three-dots-icon" />
                            </Dropdown>
                          </div>
                        </Col>
                      </Row>
                      <div style={{ height: "64px" }} />
                    </div>
                  </>
                )}
                {activeTab === "Recall" && (
                  <>
                    <div className=" py-1  ">
                      <div className="d-flex justify-content-around align-items-center py-3 border-bottom">
                        <div className="text-center progress_card">
                          {/* Label + Dots Row */}
                          <div className="d-flex align-items-center justify-content-center mb-1">
                            <span
                              className="mb-0 TxAccept"
                              style={{
                                fontSize: "13px",
                                fontWeight: "550",
                                color: "rgb(141 144 147 / 75%)",
                              }}
                            >
                              Tx Acceptance
                            </span>

                            <Dropdown
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    {
                                      label: <span>Add to Home Page</span>,
                                      key: "1",
                                    },
                                    {
                                      label: <span>Show Detail Panel</span>,
                                      key: "3",
                                    },
                                    {
                                      label: (
                                        <div
                                          onClick={() =>
                                            helpMsg(
                                              txPlanAcceptedRecallHelpText,
                                            )
                                          }
                                        >
                                          Help{" "}
                                        </div>
                                      ),
                                      key: "4",
                                    },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots
                                className="text_color hover_dots text-white ms-1"
                                style={{ cursor: "pointer", fontSize: "14px" }}
                              />
                            </Dropdown>
                          </div>

                          <div
                            className="d-flex align-items-center justify-content-center gap-3"
                            style={{ marginTop: "1.8rem" }}
                          >
                            {isLoadingrecallPtAcceptance ? (
                              <Loader paramsHeight={7} imgSize={"60px"} />
                            ) : (
                              <>
                                {/* Progress Circle */}

                                {/* Value beside progress */}
                                <h6
                                  className=" cursors amt_data"
                                  style={{
                                    marginBottom: "30px",
                                  }}
                                  onClick={() => seRecallTxAccept(true)}
                                >
                                  {RecallTxAcceptData?.txAcceptance
                                    ? RecallTxAcceptData?.txAcceptance.toFixed(
                                        2,
                                      )
                                    : "0.00"}{" "}
                                  %
                                </h6>
                                <Progress
                                  type="dashboard"
                                  percent={
                                    RecallTxAcceptData?.txAcceptance
                                      ? Number(
                                          RecallTxAcceptData?.txAcceptance.toFixed(
                                            2,
                                          ),
                                        )
                                      : 0
                                  }
                                  width={60}
                                  gapDegree={180}
                                  strokeColor="rgb(69, 210, 185)"
                                  showInfo={false}
                                />
                              </>
                            )}
                          </div>
                        </div>

                        {/* Right */}
                        <div className="text-center progress_cardd">
                          <div className="d-flex align-items-center justify-content-center mb-1">
                            <span
                              className="mb-0 TxAccept"
                              style={{
                                fontSize: "13px",
                                fontWeight: "550",
                                color: "rgb(141 144 147 / 75%)",
                              }}
                            >
                              Pt Acceptance
                            </span>
                            <Dropdown
                              className="mt-2"
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    {
                                      label: <span>Add to Home Page</span>,
                                      key: "1",
                                    },
                                    {
                                      label: <span>Show Detail Panel</span>,
                                      key: "3",
                                    },
                                    {
                                      label: (
                                        <div
                                          onClick={() =>
                                            helpMsg(recallPtAcceptHelpText)
                                          }
                                        >
                                          Help{" "}
                                        </div>
                                      ),
                                      key: "4",
                                    },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots className="text_color hover_dots text-white" />
                            </Dropdown>
                          </div>
                          <div
                            className="d-flex align-items-center justify-content-center gap-3"
                            style={{ marginTop: "1.8rem" }}
                          >
                            {isLoadingrecallPtAcceptance ? (
                              <Loader paramsHeight={7} imgSize={"60px"} />
                            ) : (
                              <>
                                {/* Progress Circle */}

                                {/* Value beside progress */}
                                <h6
                                  className=" cursors amt_data"
                                  style={{
                                    marginBottom: "30px",
                                  }}
                                  onClick={() => setShowRecallPtAccept(true)}
                                >
                                  {recallPtAcceptanceData?.ptAcceptance
                                    ? recallPtAcceptanceData?.ptAcceptance.toFixed(
                                        2,
                                      )
                                    : "0.00"}{" "}
                                  %
                                </h6>
                                <Progress
                                  type="dashboard"
                                  percent={
                                    recallPtAcceptanceData?.ptAcceptance
                                      ? Number(
                                          recallPtAcceptanceData?.ptAcceptance.toFixed(
                                            2,
                                          ),
                                        )
                                      : 0
                                  }
                                  width={60}
                                  gapDegree={180}
                                  strokeColor="rgb(69, 210, 185)"
                                  showInfo={false}
                                />
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Pts Presented
                        </Col>
                        <Col xs={3} className="text-center">
                          <div>
                            {isLoadingrecallPtAcceptance ? (
                              <Loader paramsHeight={2} imgSize={"30px"} />
                            ) : (
                              <h6 style={{ textAlign: "left" }}>
                                {recallPtAcceptanceData?.ptsPresented || 0}
                              </h6>
                            )}
                          </div>
                        </Col>
                      </Row>

                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Pts Accepted
                        </Col>
                        <Col xs={3} className="text-center">
                          <div>
                            {isLoadingrecallPtAcceptance ? (
                              <Loader paramsHeight={2} imgSize={"30px"} />
                            ) : (
                              <h6 style={{ textAlign: "left" }}>
                                {(
                                  recallPtAcceptanceData?.ptsAccepted ?? 0
                                ).toFixed(2)}
                                %
                              </h6>
                            )}
                          </div>
                        </Col>
                      </Row>

                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Recall Exams
                        </Col>
                        <Col xs={3}>
                          {" "}
                          <div>
                            {isLoadingrecallPtAcceptance ? (
                              <Loader paramsHeight={2} imgSize={"30px"} />
                            ) : (
                              <h6 style={{ textAlign: "left" }}>
                                {(
                                  recallPtAcceptanceData?.compExams ?? 0
                                ).toFixed(2)}
                                %
                              </h6>
                            )}
                          </div>
                        </Col>
                        <Col xs={3} className="text-start pe-4">
                          <div className="d-flex justify-content-end icon-container">
                            <Dropdown
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    {
                                      label: (
                                        <div
                                          onClick={() =>
                                            navigate("/dashboard/Goal-Settings")
                                          }
                                        >
                                          Set Goal
                                        </div>
                                      ),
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
                                    { label: <div>Help</div>, key: "4" },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots className="cursor-pointer three-dots-icon" />
                            </Dropdown>
                          </div>
                        </Col>
                      </Row>
                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Diag %
                        </Col>
                        <Col xs={3}>
                          {" "}
                          {isLoadingrecallPtAcceptance ? (
                            <Loader paramsHeight={2} imgSize={"30px"} />
                          ) : (
                            <h6 style={{ textAlign: "left" }}>
                              {(recallPtAcceptanceData?.diag ?? 0).toFixed(2)}%
                            </h6>
                          )}
                        </Col>
                        <Col xs={3} className="text-start pe-4">
                          <div className="d-flex justify-content-end icon-container">
                            <Dropdown
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    {
                                      label: (
                                        <div
                                          onClick={() =>
                                            navigate("/dashboard/Goal-Settings")
                                          }
                                        >
                                          Set Goal
                                        </div>
                                      ),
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
                                    { label: <div>Help</div>, key: "4" },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots className="cursor-pointer three-dots-icon" />
                            </Dropdown>
                          </div>
                        </Col>
                      </Row>
                      <div style={{ height: "64px" }} />
                    </div>
                  </>
                )}
                {activeTab === "Emergency" && (
                  <>
                    <div className=" py-1  ">
                      <div className="d-flex justify-content-around align-items-center py-3 border-bottom">
                        <div className="text-center progress_card">
                          {/* Label + Dots Row */}
                          <div className="d-flex align-items-center justify-content-center mb-1">
                            <span
                              className="mb-0 TxAccept"
                              style={{
                                fontSize: "13px",
                                fontWeight: "550",
                                color: "rgb(141 144 147 / 75%)",
                              }}
                            >
                              Tx Acceptance
                            </span>

                            <Dropdown
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    {
                                      label: <span>Add to Home Page</span>,
                                      key: "1",
                                    },
                                    {
                                      label: <span>Show Detail Panel</span>,
                                      key: "3",
                                    },
                                    {
                                      label: (
                                        <div
                                          onClick={() =>
                                            helpMsg(
                                              txPlanAcceptedEmergencyHelpText,
                                            )
                                          }
                                        >
                                          Help{" "}
                                        </div>
                                      ),
                                      key: "4",
                                    },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots
                                className="text_color hover_dots text-white ms-1"
                                style={{ cursor: "pointer", fontSize: "14px" }}
                              />
                            </Dropdown>
                          </div>

                          <div
                            className="d-flex align-items-center justify-content-center gap-3"
                            style={{ marginTop: "1.8rem" }}
                          >
                            {isLoadingEmergencyTxAccept ? (
                              <Loader paramsHeight={7} imgSize={"60px"} />
                            ) : (
                              <>
                                {/* Progress Circle */}

                                {/* Value beside progress */}
                                <h6
                                  className=" cursors amt_data"
                                  style={{
                                    marginBottom: "30px",
                                  }}
                                  onClick={() => setShowEmergencyTxAccept(true)}
                                >
                                  {EmergencyTxAcceptData?.txAcceptance
                                    ? EmergencyTxAcceptData?.txAcceptance.toFixed(
                                        2,
                                      )
                                    : "0.00"}{" "}
                                  %
                                </h6>
                                <Progress
                                  type="dashboard"
                                  percent={
                                    RecallTxAcceptData?.txAcceptance
                                      ? Number(
                                          RecallTxAcceptData?.txAcceptance.toFixed(
                                            2,
                                          ),
                                        )
                                      : 0
                                  }
                                  width={60}
                                  gapDegree={180}
                                  strokeColor="rgb(69, 210, 185)"
                                  showInfo={false}
                                />
                              </>
                            )}
                          </div>
                        </div>

                        {/* Right */}
                        <div className="text-center progress_cardd">
                          <div className="d-flex align-items-center justify-content-center mb-1">
                            <span
                              className="mb-0 TxAccept"
                              style={{
                                cursor: "pointer",
                                fontSize: "13px",
                                fontWeight: "550",
                                color: "rgb(141 144 147 / 75%)",
                              }}
                            >
                              Pt Acceptance
                            </span>
                            <Dropdown
                              className="mt-2"
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    {
                                      label: <span>Add to Home Page</span>,
                                      key: "1",
                                    },
                                    {
                                      label: <span>Show Detail Panel</span>,
                                      key: "3",
                                    },
                                    {
                                      label: (
                                        <div
                                          onClick={() =>
                                            helpMsg(emergencyPtAcceptHelpText)
                                          }
                                        >
                                          Help{" "}
                                        </div>
                                      ),
                                      key: "4",
                                    },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots className="text_color hover_dots text-white" />
                            </Dropdown>
                          </div>
                          <div
                            className="d-flex align-items-center justify-content-center gap-3"
                            style={{ marginTop: "1.8rem" }}
                          >
                            {isLoadingEmergencyPtAcceptance ? (
                              <Loader paramsHeight={7} imgSize={"60px"} />
                            ) : (
                              <>
                                {/* Progress Circle */}

                                {/* Value beside progress */}
                                <h6
                                  className=" cursors amt_data"
                                  style={{
                                    marginBottom: "30px",
                                  }}
                                  onClick={() => setShowEmergencyPtAccept(true)}
                                >
                                  {EmergencyPtAcceptanceData?.ptAcceptance
                                    ? EmergencyPtAcceptanceData?.ptAcceptance.toFixed(
                                        2,
                                      )
                                    : "0.00"}{" "}
                                  %
                                </h6>
                                <Progress
                                  type="dashboard"
                                  percent={
                                    EmergencyPtAcceptanceData?.ptAcceptance
                                      ? Number(
                                          EmergencyPtAcceptanceData?.ptAcceptance.toFixed(
                                            2,
                                          ),
                                        )
                                      : 0
                                  }
                                  width={60}
                                  gapDegree={180}
                                  strokeColor="rgb(69, 210, 185)"
                                  showInfo={false}
                                />
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Pts Presented
                        </Col>
                        <Col xs={3} className="text-center">
                          <div>
                            {isLoadingEmergencyPtAcceptance ? (
                              <Loader paramsHeight={2} imgSize={"30px"} />
                            ) : (
                              <h6 style={{ textAlign: "left" }}>
                                {EmergencyPtAcceptanceData?.ptsPresented || 0}
                              </h6>
                            )}
                          </div>
                        </Col>
                      </Row>

                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Pts Accepted
                        </Col>
                        <Col xs={3} className="text-center">
                          <div>
                            {isLoadingEmergencyPtAcceptance ? (
                              <Loader paramsHeight={2} imgSize={"30px"} />
                            ) : (
                              <h6 style={{ textAlign: "left" }}>
                                {(
                                  EmergencyPtAcceptanceData?.ptsAccepted ?? 0
                                ).toFixed(2)}
                                %
                              </h6>
                            )}
                          </div>
                        </Col>
                      </Row>

                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Emergency Exams
                        </Col>
                        <Col xs={3}>
                          {" "}
                          <div>
                            {isLoadingEmergencyPtAcceptance ? (
                              <Loader paramsHeight={2} imgSize={"30px"} />
                            ) : (
                              <h6 style={{ textAlign: "left" }}>
                                {(
                                  EmergencyPtAcceptanceData?.compExams ?? 0
                                ).toFixed(2)}
                                %
                              </h6>
                            )}
                          </div>
                        </Col>
                        <Col xs={3} className="text-start pe-4">
                          <div className="d-flex justify-content-end icon-container">
                            <Dropdown
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    {
                                      label: (
                                        <div
                                          onClick={() =>
                                            navigate("/dashboard/Goal-Settings")
                                          }
                                        >
                                          Set Goal
                                        </div>
                                      ),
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
                                    { label: <div>Help</div>, key: "4" },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots className="cursor-pointer three-dots-icon" />
                            </Dropdown>
                          </div>
                        </Col>
                      </Row>
                      <Row className="border-bottom py-1 d-flex align-items-center hover-row">
                        <Col
                          xs={6}
                          className="px-3"
                          style={{
                            fontSize: "13px",
                          }}
                        >
                          Diag %
                        </Col>
                        <Col xs={3}>
                          {" "}
                          {isLoadingEmergencyPtAcceptance ? (
                            <Loader paramsHeight={2} imgSize={"30px"} />
                          ) : (
                            <h6 style={{ textAlign: "left" }}>
                              {(EmergencyPtAcceptanceData?.diag ?? 0).toFixed(
                                2,
                              )}
                              %
                            </h6>
                          )}
                        </Col>
                        <Col xs={3} className="text-start pe-4">
                          <div className="d-flex justify-content-end icon-container">
                            <Dropdown
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                <Menu
                                  items={[
                                    {
                                      label: (
                                        <div
                                          onClick={() =>
                                            navigate("/dashboard/Goal-Settings")
                                          }
                                        >
                                          Set Goal
                                        </div>
                                      ),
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
                                    { label: <div>Help</div>, key: "4" },
                                  ]}
                                />
                              )}
                            >
                              <BsThreeDots className="cursor-pointer three-dots-icon" />
                            </Dropdown>
                          </div>
                        </Col>
                      </Row>
                      <div style={{ height: "64px" }} />
                    </div>
                  </>
                )}
              </div>
            </Col>
            <Col lg={8} md={12}>
              <Card
                className="p-3 mt-3"
                style={{
                  height: "75vh",
                }}
              >
                <strong className="mb-3">Top Production Codes</strong>
                {/* <div className='d-flex justify-content-between'>
                  <Select
                    // mode="multiple"
                    style={{ width: '30%' }}
                    placeholder='Select Any'
                    // defaultValue={['a10', 'c12']}
                    onChange={handleChange}
                  >
                    {children}
                  </Select>
                  <Search
                    placeholder='input search text'
                    onSearch={onSearch}
                    style={{ width: 200 }}
                  />
                </div> */}
                <div
                  className="ag-theme-alpine mt-2"
                  style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
                >
                  {isLoadinggrossData ? (
                    <Skeleton
                      count={12}
                      style={{ height: "2rem", marginBottom: "0.5rem" }}
                      baseColor="#f7f7f7"
                      highlightColor="#D4D4D8"
                      width="100%"
                    />
                  ) : (
                    <AgGridReact
                      ref={gridRef}
                      rowData={grossData}
                      columnDefs={columnDefs}
                      defaultColDef={defaultColDef}
                      animateRows={true}
                      rowSelection="multiple"
                      onGridReady={onGridReady}
                      enableBrowserTooltips={true}
                      pagination={true}
                      paginationPageSize={50}
                      debounceVerticalScrollbar={true}
                    />
                  )}
                </div>
              </Card>
            </Col>
          </Row>
          <Card className="p-3 mt-3">
            <PatientSeen />
          </Card>
        </div>
      </Container>
      <HelpMessage
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        msg={msg}
      />
      <Gross setGrossOpen={setGrossOpen} grossOpen={grossOpen} />
      <Collectioin
        setcollectionOpen={setcollectionOpen}
        collectionOpen={collectionOpen}
      />
      <UnCollectioin
        setUnCollectionOpen={setUnCollectionOpen}
        UnCollectionOpen={UnCollectionOpen}
      />
      <Restoration restoration={restoration} setRestoration={setRestoration} />
      <NpTxAcceptanceModaldoctor
        setShowNpTxAccept={setShowNpTxAccept}
        showNpTxAccept={showNpTxAccept}
      />
      <TxAcceptanceModaldoctor
        showTxAccept={showTxAccept}
        setShowTxAccept={setShowTxAccept}
      />
      <PtAcceptanceModaldoctor
        showPtAccept={showPtAccept}
        setShowPtAccept={setShowPtAccept}
      />
      <RecallTxAcceptanceModaldoctor
        seRecallTxAccept={seRecallTxAccept}
        showRecallTxAccept={showRecallTxAccept}
      />
      <RecallPtAcceptanceModaldoctor
        setShowRecallPtAccept={setShowRecallPtAccept}
        showRecallPtAccept={showRecallPtAccept}
      />
      <Adjusted setAdjustedOpen={setAdjustedOpen} adjustedOpen={adjustedOpen} />
      <EmergencyTxAcceptanceModaldoctor
        setShowEmergencyTxAccept={setShowEmergencyTxAccept}
        showEmergencyTxAccept={showEmergencyTxAccept}
      />
      <EmergencyPtAcceptanceModaldoctor
        setShowEmergencyPtAccept={setShowEmergencyPtAccept}
        showEmergencyPtAccept={showEmergencyPtAccept}
      />
      <PtAcceptanceModalNp
        setNPShowPtAccept={setNPShowPtAccept}
        showNPPtAccept={showNPPtAccept}
      />
    </>
  );
};

export default Doctor;
