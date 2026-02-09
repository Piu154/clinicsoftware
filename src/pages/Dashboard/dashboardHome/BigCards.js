import { Dropdown, Menu, Progress } from "antd";
import React, { useContext, useEffect } from "react";
import { Col, ProgressBar, Row } from "react-bootstrap";
import { BsThreeDots } from "react-icons/bs";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Loader } from "../../../UI/Loader/Loader";
import NPSeen from "../../../components/Popup_Modals/NPSeen";
import TxAcceptanceModal from "../../../components/Popup_Modals/TxAcceptanceModal";
import PtAcceptance from "../../../components/Popup_Modals/PtAcceptanceModal";
import CollectionModal from "../../../components/Popup_Modals/Collections";
import AdjProductionModal from "../../../components/Popup_Modals/AdjProduction";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import {
  fechRecall,
  fetchARData,
  fetchARReportData,
  fetchHygPtsReAppmt,
  fetchHygPtsSeenModal,
  fetchInsurenceArReportData,
  fetchNotOnRecallData,
  fetchRecallOverduePts,
} from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import RecallPtsModal from "./RecallPtsModal";
import HygPtsModal from "./HygPtsModal";
import RecallOverduePtsModal from "./RecalloverduePtsModal";
import CurrentRecallPtsModal from "./CurrentRecallPtsModal";
import NotOnRecallPts from "./NotOnRecallModal";
import { useNavigate } from "react-router-dom";
import ARurrentModal from "./ARurrentModal";
import InsurenceArModal from "./InsurenceArModal";
import { fetchAppmt } from "../../../redux/PracticeIQSlice/PracticeIQSlice";
import moment from "moment";
import RevenueLostModal from "./RevenueLostModal";
import {
  fetchArClaimData,
  fetchARClaimDataDashboard,
} from "../../../redux/FinancialArSlice";
import ClaimsdataModalDashboard from "../PracticeIQ/ClaimsdataModalDashboard";
import HygptsModalShow from "./HygPtsModalShow";
import HygPtsReAppmtModal from "./HygPtsReAppmtModal";
const BigCards = ({ addTagData }) => {
  // console.log("addTagData", addTagData);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);
  const [showTxAccept, setShowTxAccept] = useState(false);
  const [showPtAccept, setShowPtAccept] = useState(false);
  const [showCollectionModal, setShowCollectionModal] = useState(false);
  const [showAdjProductionModal, setShowAdjProductionModal] = useState(false);
  const {
    practiceIQBasic,
    isLoadingPracticeIQBasic,
    appmtData,
    isLoadingAppmt,
  } = useSelector((state) => state.practiceIQList);
  const { arClaimDataDashboard, isLoadingarClaimDataDashboard } = useSelector(
    (state) => state.financialArSlices,
  );
  // console.log("practiceIQBasic", practiceIQBasic);
  const { TxAccept, isLoadingTxAccept } = useSelector(
    (state) => state.practiceIQData,
  );
  const { HygPtsSeenData, isLoadingHygPtsSeen } = useSelector(
    (state) => state.hygPtsSeenSlices,
  );
  const {
    HygPtsReAppmtData,
    isLoadingHygPtsReAppmtData,
    HygPtsSeenModalData,
    isLoadingHygPtsSeenModalData,
    PtAccept,
    isLoadingPtAccept,
    HygNotReappntdData,
    isLoadingHygNotReappntdData,
    PatientRetentionBasicData,
    isLoadingPatientRetentionBasicData,
  } = useSelector((state) => state.practiceIQData);
  const [activeTab, setActiveTab] = useState("total");
  // console.log("PatientRetentionBasicData", PatientRetentionBasicData);

  const {
    sameDayPlanData,
    isLoadingSameDayPlan,
    recallData,
    isLoadingRecall,
    accountsReceivablesData,
    isLoadingaccountsReceivablesData,
    notOnRecalldata,
    isLoadingnotOnRecall,
    revenueLostData,
    isLoadingRevenueLost,
    recallOverduePtsData,

    isLoadingrecallOverduePtsDatas,
    ARReportdata,
    InsurenceArReportData,
    isLoadingInsurenceArReportData,
  } = useSelector((state) => state.practiceIQData);
  const { setIsModalOpen, setMsg, inputFields, endDate, startDate } =
    useContext(Context);
  const { NPSeenList, isLoadingNPSeen } = useSelector(
    (state) => state.practiceIQData,
  );

  const [recallPtaShow, setrecallPtsShow] = useState(false);
  const [hygPtsShow, sethygPtsShow] = useState(false);
  const [HygPtsSeenShow, setHygPtsSeenShow] = useState(false);
  const [HygPtsReAppmtShow, setHygPtsReAppmtShow] = useState(false);
  const [recallOverduePtsShow, setRecallOverduePtsShow] = useState(false);
  const [currentRecallPtsShow, setcurrentRecallPtsShow] = useState(false);
  const [ARurrentShow, setARurrentShow] = useState(false);
  const [noOfClaimsOpen, setnoOfClaimsOpen] = useState(false);
  const [revenueLostShow, setRevenueLost] = useState(false);
  const [InsurenceARShow, setInsurenceARShow] = useState(false);
  const [notOnRecallPtsShow, setNotOnRecallPtsShow] = useState(false);
  const grosspercent = practiceIQBasic?.totalProcFeePer || 0;
  const collectionPer = practiceIQBasic?.prodCollPer || 0;
  const [currentDate, setCurrentDate] = useState("");
  useEffect(() => {
    const myInterval = setInterval(() => {
      const now = moment(new Date()).tz("America/Menominee");

      setCurrentDate(now.format("YYYY-MM-DD"));
    }, 1000);

    return () => clearInterval(myInterval);
  }, []);
  // console.log("InsurenceArReportData", InsurenceArReportData);
  const insuranceData = InsurenceArReportData?.data || [];
  const { patients, totalsAndAverages } = InsurenceArReportData?.data || {};
  const safeInsuranceData = Array.isArray(insuranceData)
    ? insuranceData
    : Array.isArray(insuranceData?.data)
      ? insuranceData.data
      : [];

  const totalSum = safeInsuranceData.reduce((sum, item) => {
    const value =
      parseFloat(
        typeof item.total === "string"
          ? item.total.replace(/,/g, "")
          : item.total,
      ) || 0;
    return sum + value;
  }, 0);

  const roundedTotal = parseFloat(totalSum.toFixed(2));

  // console.log("Rounded Total:", roundedTotal);

  // console.log("accountsReceivablesData", accountsReceivablesData);
  useEffect(() => {
    dispatch(fechRecall({ inputFields }));

    dispatch(fetchARData({ inputFields }));

    // dispatch(fetchNotOnRecallData({ inputFields }));
  }, [inputFields]);

  useEffect(() => {
    if (currentDate) {
      dispatch(fetchAppmt({ inputFields, currentDate }));
    }
    dispatch(fetchARClaimDataDashboard({ inputFields }));
  }, [inputFields, currentDate]);

  // console.log("revenueLostData", revenueLostData);
  const npSeenPercent = NPSeenList?.[0]?.npSeenPer || 0;
  // console.log("NPSeenList?.[0]?.npSeenPer", NPSeenList?.[0]?.npSeenPer);

  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };
  const formatCurrency = (amount) => {
    const num = parseFloat(amount);
    if (isNaN(num)) return "$0";

    if (num >= 1_000_000) {
      return `$${(num / 1_000_000).toFixed(2)}M`;
    } else if (num >= 1_000) {
      return `$${num.toLocaleString()}`;
    } else {
      return `$${num}`;
    }
  };

  const items = accountsReceivablesData;

  const percent31to60 = items?.total_BalTotal
    ? (items.total_Bal_31_60 / items.total_BalTotal) * 100
    : 0;

  const percent61to90 = items?.total_BalTotal
    ? (items.total_Bal_61_90 / items.total_BalTotal) * 100
    : 0;

  const percentOver90 = items?.total_BalTotal
    ? (items.total_BalOver90 / items.total_BalTotal) * 100
    : 0;

  const percent0to30 = items?.total_BalTotal
    ? (items.total_Bal_0_30 / items.total_BalTotal) * 100
    : 0;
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

  const accountsReceivableHelpText = (
    <>
      <h5>Accounts Receivable (30, 60, 90 Days) – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This report provides an analysis of accounts receivable over{" "}
        <strong>30, 60, and 90 days</strong>, aiding dental practices in
        understanding the aging of their outstanding balances for effective
        financial management.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Categories:</strong>
      </div>
      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>30 Days:</strong> Outstanding receivables due for 30 days or
          less.
        </li>
        <li>
          <strong>60 Days:</strong> Outstanding receivables due for 31 to 60
          days.
        </li>
        <li>
          <strong>90 Days:</strong> Outstanding receivables due for 61 to 90
          days.
        </li>
      </ul>

      <h5 style={{ marginTop: "12px" }}>Total Insurance AR</h5>
      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Accounts receivables in dollars due from
        insurance companies.
      </div>
      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        Total Insurance AR = Sum of all outstanding claim amounts from insurance
        companies.
      </div>

      <h5 style={{ marginTop: "12px" }}>Total Patient AR</h5>
      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Total AR due directly from patients.
      </div>
      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        Total Patient AR = Sum of all outstanding invoices from patients.
      </div>
      <div style={{ marginTop: "8px" }}>
        <strong>Calculation Example:</strong>
        <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
          <li>Patient 1 owes $200</li>
          <li>Patient 2 owes $500</li>
          <li>Patient 3 owes $300</li>
        </ul>
        Total Patient AR = 200 + 500 + 300 = <strong>$1000</strong>
      </div>

      <h5 style={{ marginTop: "12px" }}>Total Patient Refund</h5>
      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Total refund amount due back to patients.
      </div>
      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        Total Patient Refund = Sum of all negative account balances.
      </div>
      <div style={{ marginTop: "8px" }}>
        <strong>Calculation Example:</strong>
        <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
          <li>Patient A balance: -$50</li>
          <li>Patient B balance: -$30</li>
          <li>Patient C balance: -$20</li>
        </ul>
        Total Patient Refund = -50 + -30 + -20 = <strong>- $100</strong>
      </div>

      <div style={{ marginTop: "12px" }}>
        Tracking these KPIs enables the dental office to{" "}
        <strong>assess financial health</strong>, monitor insurance payments,
        patient dues, and refunds more effectively for better{" "}
        <strong>cash flow management</strong>.
      </div>
    </>
  );

  const productionGrossHelpText = (
    <>
      <h5>Production (Gross) – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This section calculates the total revenue generated from all completed
        dental procedures performed during the selected time range. It
        represents the gross production value before any deductions such as
        adjustments, write-offs, or discounts.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>
          Filters all procedure records where <strong>ProcStatus = 'C'</strong>{" "}
          (Completed).
        </li>
        <li>
          Includes only procedures whose <strong>ProcDate</strong> falls within
          the selected date range.
        </li>
        <li>
          Sums the <code>ProcFee</code> values of these completed procedures.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Example Calculation:</strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        If three completed procedures within the selected time range have fees
        of:
        <br />
        - $100
        <br />
        - $200
        <br />
        - $150
        <br />
        <br />
        <strong>Production (Gross) = $100 + $200 + $150 = $450</strong>
      </div>
    </>
  );
  const txAcceptHelpText = (
    <div style={{ lineHeight: "1.6", fontSize: "14px" }}>
      <h5>Tx Plan Accepted %</h5>
      <p>
        Percentage of the Total Treatment Plan Accepted by All Patients
        (Provider)
      </p>

      <h6 style={{ marginTop: "16px" }}>Overview</h6>
      <p>
        The Tx Plan Accepted % tracks the percentage of the dollar amount of
        treatment plan items that have been accepted (either completed or
        scheduled) out of the total dollar amount of all treatment plans
        presented to patients.
      </p>

      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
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

      <h6 style={{ marginTop: "16px" }}>Calculation</h6>
      <p>To calculate the Tx Plan Accepted %, follow these steps:</p>
      <ol style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>
          Step 1: Determine the Accepted Treatment Plan Amount for a specific
          provider.
        </li>
        <li>
          Step 2: Determine the Total Treatment Plan Amount for the same
          provider.
        </li>
        <li>
          Step 3: Use the following formula:
          <br />
          <br />
          <strong>
            Tx Plan Accepted % = (Accepted Treatment Plan Amount / Total
            Treatment Plan Amount) * 100
          </strong>
        </li>
      </ol>
    </div>
  );
  const ptAcceptHelpText = (
    <div style={{ lineHeight: "1.6", fontSize: "14px" }}>
      <h5>PtAccept Report – Help Guide</h5>
      <p>
        Percentage of patients where at least one plan item was accepted
        (completed or scheduled) out of all patients presented a treatment plan.
      </p>

      <h6 style={{ marginTop: "16px" }}>Description</h6>
      <p>
        This KPI measures the percentage of patients who have accepted (either
        completed or scheduled) at least one item from their treatment plan
        after being presented with it. The calculation is specific to each
        provider. To appropriately allocate a treatment plan to a provider, the
        patient must have undergone an exam within the 30 days leading up to the
        creation of the treatment plan.
      </p>

      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>
          <strong>Exam Code:</strong> The specific codes for the types of exams
          can be edited in the Settings - Service Code Sets page.
        </li>
        <li>
          <strong>Timeline:</strong> The exam must be performed within 30 days
          before the creation of the treatment plan.
        </li>
      </ul>

      <h6 style={{ marginTop: "16px" }}>Calculation</h6>
      <p>To calculate the KPI:</p>
      <ol style={{ paddingLeft: "20px", marginBottom: "16px" }}>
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
      </ol>
    </div>
  );
  const npSeenHelpText = (
    <>
      <h5>NP Seen (New Patient Seen) – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This section shows patients who had their first completed dental
        procedure on the selected date. These patients might have visited the
        clinic before, but those earlier appointments were missed, broken, or
        did not result in any completed treatment.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation Steps:</strong>
      </div>
      <ol style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>
          Find patients who completed a dental procedure for the first time on
          the selected date.
        </li>
        <li>
          Ensure they have no history of completed procedures before this date.
        </li>
        <li>Add up the total procedure fees for each qualifying patient.</li>
      </ol>

      <div style={{ marginTop: "8px" }}>
        <strong>Final Output:</strong>
      </div>
      <ul style={{ marginTop: "8px", padding: "8px" }}>
        <li>Completed their first dental procedure on the selected date.</li>
        <li>Have no prior completed procedures in their patient history.</li>
        <li>
          May have had earlier appointments, but none with completed procedures.
        </li>
      </ul>
    </>
  );
  const collectionsHelpText = (
    <>
      <h5>Collections – Help Guide</h5>

      <p>
        This KPI tracks the total amount collected by the dental office within a
        selected time range. It includes all payments received directly from
        patients (via payment splits) and insurance reimbursements (via
        processed insurance claims).
      </p>

      <h6 style={{ marginTop: "16px" }}>KPI Calculation Explanation</h6>
      <p>Collections are calculated by summing the following components:</p>
      <ul style={{ paddingLeft: "20px" }}>
        <li>
          <strong>Patient Payments:</strong> Payments collected directly from
          patients through payment splits (<code>SplitAmt</code>)
        </li>
        <li>
          <strong>Insurance Payments:</strong> Reimbursements received from
          insurance providers through processed claims (<code>InsPayAmt</code>)
        </li>
      </ul>

      <p>
        <strong>Formula:</strong>
        <br />
        Total Collections = Patient Payments (<code>SplitAmt</code>) + Insurance
        Payments (<code>InsPayAmt</code>)
      </p>

      <h6 style={{ marginTop: "16px" }}>Example</h6>
      <ul style={{ paddingLeft: "20px" }}>
        <li>Patient Payments = $30,000</li>
        <li>Insurance Payments = $20,000</li>
      </ul>
      <p>
        <strong>Collections = $30,000 + $20,000 = $50,000</strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Purpose</h6>
      <p>
        This KPI is vital for understanding actual cash inflow into the
        practice. It provides a clear view of financial performance and supports
        informed decisions related to budgeting, forecasting, and operational
        planning.
      </p>
    </>
  );
  const adjustedProductionHelpText = (
    <div style={{ lineHeight: "1.6", fontSize: "14px" }}>
      <h5>Production Adjusted</h5>

      <h6 style={{ marginTop: "16px" }}>Description</h6>
      <p>Total adjusted (net) production for the time range being viewed.</p>

      <h6 style={{ marginTop: "16px" }}>Calculation Explanation</h6>
      <p>
        This measures the total net production by subtracting adjustments from
        the gross production for a specific time period. The formula is
        straightforward:
      </p>

      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>
          <strong>Gross Production</strong> - The total production amount before
          any adjustments.
        </li>
        <li>
          <strong>Adjustments</strong> - Any deductions or modifications applied
          to the gross production amount.
        </li>
      </ul>

      <h6 style={{ marginTop: "16px" }}>Simple Math Calculation</h6>
      <p>
        To find the Adjusted Production, you simply subtract the Adjustments
        from the Gross Production:
      </p>

      <p style={{ marginTop: "12px" }}>
        <strong>Example:</strong>
        <br />
        If the Gross Production is $50,000 and the Adjustments are $5,000:
        <br />
        Adjusted Production = $50,000 - $5,000 = $45,000
      </p>

      <p style={{ marginTop: "16px" }}>
        This is crucial for understanding the net revenue after accounting for
        any adjustments such as discounts, refunds, or write-offs.
      </p>
    </div>
  );
  const goingInactiveHelpText = (
    <div style={{ lineHeight: "1.6", fontSize: "14px" }}>
      <h5>Going Inactive – Help Guide</h5>

      <h6 style={{ marginTop: "16px" }}>Description</h6>
      <p>
        The InActive Patients (18 M) KPI is calculated by performing the
        following steps:
      </p>

      <h6 style={{ marginTop: "16px" }}>Calculation Explanation</h6>

      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>List all patient visits over the last 18 months.</li>
        <li>Idenify Inactive Patients.</li>
        <li>
          Count the number of unique Inactive patients identified in the
          previous step.
        </li>
      </ul>
    </div>
  );

  const notOnRecallHelpText = (
    <>
      <h5>Not on Recall % – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This section tracks the percentage of active patients who are not
        currently enrolled in any recall program. It helps in identifying
        patients who may not be receiving regular dental care, allowing for
        targeted follow-up to improve patient health outcomes.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation Logic:</strong>
      </div>
      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>
          <strong>Identify Not on Recall Patients:</strong> Count all active
          patients who are not currently enrolled in any recall program.
        </li>
        <li>
          <strong>Total Active Patients:</strong> Count all patients marked as
          active in the system.
        </li>
        <li>
          <strong>Calculate Percentage:</strong> (Not on Recall Patients / Total
          Active Patients) × 100
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Example:</strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        If there are 200 active patients and 150 are not enrolled in any recall
        program, the calculation would be:
        <br />
        <br />
        <strong>(150 / 200) × 100 = 75%</strong>
      </div>
    </>
  );

  const notOnRecallPtsHelpText = (
    <>
      <h5>Not on Recall Pts – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This section tracks the count of active patients who are not currently
        enrolled in any recall program. It helps in identifying patients who may
        not be receiving regular dental care, allowing for targeted follow-up to
        improve patient health outcomes.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation Logic:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        <ul style={{ marginLeft: "16px" }}>
          <li>
            <strong>Identify Not on Recall Patients:</strong> Count all active
            patients who are not currently enrolled in any recall program.
          </li>
        </ul>
      </div>
    </>
  );

  const productionPerAppointmentHelpTextKpi = (
    <div style={{ lineHeight: "1.6", fontSize: "14px" }}>
      <h5>Production / Appointment (adj) – Help Guide</h5>

      <p>
        This KPI is useful for evaluating how much adjusted production (i.e.,
        revenue after adjustments) is being generated per appointment over a
        specified time range. It helps assess the efficiency and revenue output
        of each scheduled appointment.
      </p>

      <h6 style={{ marginTop: "16px" }}>Definitions</h6>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>
          <strong>Adjusted Production:</strong> Revenue after accounting for
          adjustments such as discounts, write-offs, or non-billable procedures.
          <br />
          <strong>Formula:</strong> Adjusted Production = Gross Production −
          Adjustments − Write-Offs + Credits
        </li>
        <li>
          <strong>Total Appointments:</strong> The count of all completed or
          scheduled appointments within the selected date range.
        </li>
      </ul>

      <p>
        <strong>Formula:</strong>
        <br />
        Production / Appointment (adj) = Adjusted Production ÷ Total
        Appointments
      </p>
    </div>
  );

  const sameDayTreatmentHelpText = (
    <>
      <h5>Same Day Treatment – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        The dollar amount of all treatment items completed on the same day the
        treatment plan was created.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Scope:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        Includes all treatment procedures that are completed on the same day
        they are planned, covering various dental services.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        To calculate Same Day Treatment, you need to sum up the dollar amounts
        of all treatment items that are finalized on the same day the treatment
        plan is established.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Example:</strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        Treatment A: $300
        <br />
        Treatment B: $150
        <br />
        Treatment C: $200
      </div>
      <p style={{ marginTop: "8px" }}>
        <strong>Total Same Day Treatment = $300 + $150 + $200 = $650</strong>
      </p>
    </>
  );

  const activePatientsHelpText = (
    <>
      <h5>Active Patients – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        The Active Patients (18 M) KPI is calculated by performing the following
        steps:
      </div>

      <div style={{ marginTop: "8px" }}>
        <ul style={{ marginLeft: "16px" }}>
          <li>List all patient visits over the last 18 months.</li>
          <li>
            Identify unique patients within this list, ensuring each patient is
            only counted once, even if they have multiple visits.
          </li>
          <li>
            Count the number of unique patients identified in the previous step.
          </li>
        </ul>
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Example:</strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        In simple math: if Patient A, Patient B, and Patient C each had multiple
        visits in the last 18 months, they would all be counted as individual
        unique patients, resulting in a count of 3 active patients.
      </div>
    </>
  );
  const recallCurrentHelpText = (
    <>
      <h5>Recall Pts – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This section tracks the count of active patients who are up-to-date with
        their recall appointments. It helps monitor how well your practice is
        maintaining regular patient checkups.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation Logic:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        <ul style={{ marginLeft: "16px" }}>
          <li>
            <strong>Identify Recall Patients:</strong> Count all active patients
            who have a recall date before today (i.e., due or overdue).
          </li>
        </ul>
      </div>
    </>
  );
  const currentRecallPtsHelpText = (
    <>
      <h5>Current Recall Pts – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This section tracks the count of active patients who are up-to-date with
        their recall appointments. It helps monitor how well your practice is
        maintaining regular patient checkups.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation Logic:</strong>
      </div>
      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>
          <strong>Identify Current Recall Patients:</strong> Count all active
          patients who have a recall date after today (i.e., they are not due
          yet).
        </li>
      </ul>
    </>
  );

  const recallOverduePercentegaeHelpText = (
    <>
      <h5>Recall Overdue % – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This section tracks the percentage of active patients who are up-to-date
        with their recall appointments. It helps monitor how well your practice
        is maintaining regular patient checkups.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation Logic:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        <ul style={{ marginLeft: "16px" }}>
          <li>
            <strong>Identify Recall Patients:</strong> Count all active patients
            who have a recall date before today (i.e., due or overdue).
          </li>
          <li>
            <strong>Total Active Patients:</strong> Count all patients marked as
            active in the system.
          </li>
          <li>
            <strong>Calculate Percentage:</strong> Use the formula:
            <br />
            <code>(Recall Patients / Total Active Patients) × 100</code>
          </li>
        </ul>
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Example:</strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        If there are 200 active patients and 150 have a recall date before
        today, the recall percentage is:
        <br />
        <br />
        <strong>(150 / 200) × 100 = 75%</strong>
      </div>
    </>
  );
  const totalArRatioHelpTextKpi = (
    <div style={{ lineHeight: "1.6", fontSize: "14px" }}>
      <h5>Total AR Ratio – Help Guide</h5>

      <p>
        The Total AR Ratio helps evaluate how well the practice is collecting
        revenue by comparing outstanding accounts receivables to average
        production. A high AR ratio may indicate delays in collections or
        billing inefficiencies.
      </p>

      <h6 style={{ marginTop: "16px" }}>KPI Calculation Explanation</h6>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>
          <strong>Total Accounts Receivables:</strong> The total amount of money
          owed by patients to the dental practice for services already provided.
        </li>
        <li>
          <strong>Average Monthly Production (Last 12 Months):</strong> The
          average revenue generated per month based on the last 12 months of
          production data.
        </li>
      </ul>

      <p>
        <strong>Formula:</strong>
        <br />
        Total AR Ratio = Total Accounts Receivables ÷ Average Monthly Production
        (last 12 months)
      </p>

      <h6 style={{ marginTop: "16px" }}>In Simple Terms:</h6>
      <ol style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>Sum up all outstanding Accounts Receivables.</li>
        <li>
          Calculate production for each of the last 12 months and divide the
          total by 12 to get the average.
        </li>
        <li>
          Divide the total Accounts Receivables by the calculated average
          monthly production.
        </li>
      </ol>

      <h6 style={{ marginTop: "16px" }}>Example</h6>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>Total Accounts Receivables = $120,000</li>
        <li>Total Production (last 12 months) = $960,000</li>
        <li>Average Monthly Production = $960,000 ÷ 12 = $80,000</li>
      </ul>
      <p>
        <strong>Total AR Ratio = $120,000 ÷ $80,000 = 1.5</strong>
      </p>
    </div>
  );
  const failedAppointmentsHelpTextKpi = (
    <div style={{ lineHeight: "1.6", fontSize: "14px" }}>
      <h5>Failed Appointments % – Help Guide</h5>

      <p>
        The Failed Appointments % indicates the proportion of appointments that
        were removed from the schedule due to a <strong>Failed</strong> status.
        This KPI helps assess the reliability and success rate of appointment
        scheduling within the dental office.
      </p>

      <h6 style={{ marginTop: "16px" }}>KPI Calculation Explanation</h6>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>
          <strong>Number of Failed Appointments:</strong> The total count of
          appointments marked with a <em>Failed</em> status during the selected
          time period.
        </li>
        <li>
          <strong>Total Scheduled Appointments:</strong> The total count of all
          appointments that were scheduled during the same time period.
        </li>
      </ul>

      <p>
        <strong>Formula:</strong>
        <br />
        Failed Appointments % = (Number of Failed Appointments ÷ Total Scheduled
        Appointments) × 100
      </p>

      <h6 style={{ marginTop: "16px" }}>In Simple Terms:</h6>
      <ol style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>Count how many appointments were marked as Failed.</li>
        <li>Count the total number of scheduled appointments.</li>
        <li>Divide the failed count by the total scheduled count.</li>
        <li>Multiply the result by 100 to get a percentage.</li>
      </ol>

      <h6 style={{ marginTop: "16px" }}>Example</h6>
      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>Failed Appointments = 25</li>
        <li>Total Scheduled Appointments = 500</li>
      </ul>
      <p>
        <strong>Failed Appointments % = (25 ÷ 500) × 100 = 5%</strong>
      </p>
    </div>
  );

  const appmtsLostHelpText = (
    <>
      <h5>Appmts Lost $ – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        The total amount of lost for all <strong>Cancelled</strong> and{" "}
        <strong>Failed</strong> appointment.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        <ul style={{ marginLeft: "16px" }}>
          <li>
            Identify all cancelled and failed appointments within the given time
            range.
          </li>
          <li>
            Sum the monetary value assigned to each of these appointments.
          </li>
        </ul>
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation Example:</strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        If a dental office had:
        <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
          <li>
            5 cancelled appointments worth: $200, $150, $300, $100, and $250
          </li>
          <li>3 failed appointments worth: $400, $350, and $200</li>
        </ul>
        Then the calculation would be:
        <div style={{ marginTop: "4px" }}>
          <strong>Appmts Lost $</strong> = (200 + 150 + 300 + 100 + 250) + (400
          + 350 + 200)
          <br />
          <strong>Appmts Lost $</strong> = $1000 + $950 = <strong>$1950</strong>
        </div>
      </div>

      <div style={{ marginTop: "8px" }}>
        Tracking the <strong>'Appmts Lost $'</strong> KPI enables the dental
        office to gauge the financial consequences of appointment cancellations
        and no-shows, and to implement measures to mitigate these issues.
      </div>
    </>
  );
  const openClaimsAvgAgeHelpText = (
    <>
      <h5>Open Claims Avg Age</h5>

      <strong>Details:</strong>
      <div style={{ marginTop: "8px" }}>
        Purpose: To track and reduce the time taken to settle claims.
      </div>

      <div style={{ marginTop: "8px" }}>
        The Open Claims Average Age is calculated by adding up the total number
        of days all open claims have been unresolved and then dividing this sum
        by the number of open claims.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Steps:</strong>
      </div>
      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>Step 1: Identify all open claims.</li>
        <li>Step 2: Calculate the number of days each claim has been open.</li>
        <li>Step 3: Sum the number of days for all open claims.</li>
        <li>
          Step 4: Divide the total number of days by the total number of open
          claims.
        </li>
      </ul>

      <h5 style={{ marginTop: "12px" }}>Formula</h5>
      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Total Days of Open Claims / Number of Open
        Claims
      </div>
    </>
  );
  const hygPatientsSeenHelpText = (
    <>
      <h5>Hyg Patients Seen – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        Unique Patients Seen in Hygienist(s)
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Unique Counts:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        Each patient is counted once, regardless of the number of procedures
        they undergo.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        Identify all hygiene procedures performed in the period.
        <br />
        List all patients who underwent these procedures.
        <br />
        Remove duplicate entries of any patient to ensure each patient is
        counted only once.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Example:</strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        If 10 patients visited the hygienist and 2 of them visited twice,
        <br />
        you would count only 10 unique patients, not 12.
      </div>
    </>
  );
  const hygPreAppointmentHelpText = (
    <>
      <h5>Hyg Pre-Apptd – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>Hyg Pre-Appointment</div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        Step 1: Identify the total number of unique patients seen for any
        hygiene procedure within the time range.
        <br />
        Step 2: Among these patients, count those who have booked another
        appointment of any kind after their initial hygiene procedure.
      </div>

      <p style={{ marginTop: "8px" }}>
        <strong>
          Final Calculation: The count from Step 2 represents the value for Hyg
          Pre-Appointment Any.
        </strong>
      </p>
    </>
  );
  const hygPreAppointmentAnyPercentHelpText = (
    <>
      <h5>Hyg Pre-Apptd Any % – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>Hyg Pre-Appointment Any %</div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation Overview:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        The calculation for this KPI is simple arithmetic. Here's how it's done:
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Numerator:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        The number of patients who had any hygiene procedure and scheduled
        another appointment within the time range.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Denominator:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        The total number of patients who had any hygiene procedure within the
        time range.
      </div>

      <p style={{ marginTop: "8px" }}>
        <strong>
          Divide the numerator by the denominator and then multiply by 100.
        </strong>
      </p>
    </>
  );
  const npPreAppointmentHelpText = (
    <>
      <h5>NP Pre Appointment % – Help Guide</h5>

      <p>
        This KPI measures the percentage of new patients who scheduled another
        visit within the selected time range.
      </p>

      <h6 style={{ marginTop: "16px" }}>KPI Calculation Explanation</h6>
      <p>The calculation is based on the following components:</p>

      <ul style={{ paddingLeft: "20px" }}>
        <li>
          <strong>Numerator:</strong> Number of new patients who scheduled
          another visit during the time range.
        </li>
        <li>
          <strong>Denominator:</strong> Total number of new patients during the
          time range.
        </li>
      </ul>

      <h6 style={{ marginTop: "16px" }}>Calculation</h6>
      <p>
        The percentage is calculated by dividing the number of new patients who
        scheduled another visit by the total number of new patients, and then
        multiplying the result by 100 to get a percentage.
      </p>

      <p>
        <strong>Formula:</strong>
        <br />
        (Number of new patients who scheduled another visit / Total number of
        new patients) × 100
      </p>
    </>
  );

  useEffect(() => {
    dispatch(fetchInsurenceArReportData({ inputFields }));
  }, [inputFields]);
  const handleHygPtsSeenClick = () => {
    setHygPtsSeenShow(true);

    // Dispatch the API call
    dispatch(
      fetchHygPtsSeenModal({
        inputFields: inputFields,
        startDate: startDate,
        endDate: endDate,
      }),
    );
  };

  const handleHygPtsReAppmtClick = () => {
    setHygPtsReAppmtShow(true);

    // Dispatch the API call
    dispatch(
      fetchHygPtsReAppmt({
        inputFields: inputFields,
        startDate: startDate,
        endDate: endDate,
      }),
    );
  };
  const retentionData = PatientRetentionBasicData?.data?.[0];

  return (
    <div className="big_cards mt-2">
      <Row className="justify-content-center mt-3">
        {/* second section 1st item  */}
        {/* 1st card *****************************************************************888 */}
        <Col lg={4} md={6}>
          <div className="big_cards_card m-1 p-3 bg-white shadow-sm">
            {/*card heading  */}
            <div className="d-flex px-2 justify-content-between ">
              <h6 className="font_bold">Production</h6>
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
                            onClick={() => navigate("/dashboard/Goal-Settings")}
                          >
                            Set Goal
                          </div>
                        ),
                        key: "0",
                      },
                      { label: <span>Add to Home Page</span>, key: "1" },
                      { label: <span>Show Detail Panel</span>, key: "3" },
                      {
                        label: (
                          <div onClick={() => helpMsg(productionGrossHelpText)}>
                            Help{" "}
                          </div>
                        ),
                        key: "4",
                      },
                    ]}
                  />
                )}
              >
                <BsThreeDots className="text_color" />
              </Dropdown>
            </div>
            {/*end card heading  */}
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Gross</p>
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
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <div
                              onClick={() => helpMsg(productionGrossHelpText)}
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
              <div>
                <span className="d-flex justify-content-center text_color">
                  <h4 className="amt_data">
                    {isLoadingPracticeIQBasic ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <>
                        {" "}
                        {(practiceIQBasic?.totalProcFee || 0)?.toLocaleString(
                          "en-US",
                          {
                            style: "currency",
                            currency: "USD",
                          },
                        )}
                      </>
                    )}
                  </h4>
                </span>
                <ProgressBar
                  now={grosspercent}
                  label={`${grosspercent}%`}
                  className="my-2"
                  style={{ height: "0.7rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">
                  By Provider (gross)
                </p>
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
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <div
                            // onClick={() =>
                            //   helpMsg(
                            //     "Total By Provider(gross) for the time range being viewed."
                            //   )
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
              <Row>
                <Col lg={4} className=" d-flex justify-content-center m-auto">
                  <Progress
                    type="circle"
                    percent={100}
                    strokeColor="#2AADF3"
                    strokeWidth={15}
                  />
                </Col>
              </Row>
            </div>
            {/* end progress  */}
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Collections</p>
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
                        { label: <span>Add to Home Page</span>, key: "1" },
                        {
                          label: (
                            <span onClick={() => setShowCollectionModal(true)}>
                              Show Detail Panel
                            </span>
                          ),
                          key: "3",
                        },
                        {
                          label: (
                            <div onClick={() => helpMsg(collectionsHelpText)}>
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
              <div>
                <span className="d-flex justify-content-center text_color">
                  <h4
                    className="amt_data cursors"
                    onClick={() => setShowCollectionModal(true)}
                  >
                    {(
                      practiceIQBasic?.productionCollection || 0
                    )?.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })}
                  </h4>
                </span>
                <ProgressBar
                  now={collectionPer}
                  label={`${collectionPer}%`}
                  className="mt-3"
                  style={{ height: "0.7rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            {/* <div className="border-bottom pb-4 pt-2 section_card">
              <div className="font_bold text_color">By Provider (Gross)</div>
              <div className="font_bold text-center my-3">0.00</div>
            </div> */}
            <Row className="border-bottom py-2 align-items-center  hover-row">
              <Col xs={5} className="px-4 ">
                Adj Production
              </Col>

              <Col
                xs={4}
                className="text-center cursors"
                onClick={() => setShowAdjProductionModal(true)}
              >
                {isLoadingPracticeIQBasic ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  <span className="">
                    {(
                      appmtData?.[0]?.adjustedCollectionPerMonth || 0
                    ).toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })}
                  </span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                                onClick={() =>
                                  helpMsg(adjustedProductionHelpText)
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

            {/* <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={5} className="px-4 ">
                Collections
              </Col>
              <Col
                xs={4}
                className="text-center cursors"
                onClick={() => setShowCollectionModal(true)}
              >
                {isLoadingPracticeIQBasic ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  <>
                    {" "}
                    {(
                      practiceIQBasic?.productionCollection || 0
                    )?.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })}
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                                onClick={() => helpMsg(collectionsHelpTextKpi)}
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
            </Row> */}
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={5} className="px-4 ">
                Projection
              </Col>
              <Col xs={4} className="text-center ">
                {isLoadingPracticeIQBasic ? (
                  <Loader paramsHeight={4} imgSize={"60px"} />
                ) : (
                  <>
                    {" "}
                    {(practiceIQBasic?.projectionAmount || 0)?.toLocaleString(
                      "en-US",
                      {
                        style: "currency",
                        currency: "USD",
                      },
                    )}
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div onClick={() => helpMsg(projectionHelpText)}>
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={5} className="px-4 ">
                Appmt
              </Col>
              <Col
                xs={4}
                className="text-center "
                // onClick={() => setShowCollectionModal(true)}
              >
                {isLoadingAppmt ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  <span className="">
                    {(appmtData[0]?.adjustmentCollection || 0).toLocaleString(
                      "en-US",
                      {
                        style: "currency",
                        currency: "USD",
                      },
                    )}
                  </span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },

                          {
                            label: (
                              <div
                                onClick={() =>
                                  helpMsg(productionPerAppointmentHelpTextKpi)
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
                    <BsThreeDots className="cursor-pointer three-dots-icon" />
                  </Dropdown>
                </div>
              </Col>
            </Row>
            <div style={{ height: "120px" }} />
          </div>
        </Col>
        {/* 2nd card  *******************************************************************8*/}
        <Col lg={4} md={6}>
          <div className="big_cards_card m-1 p-3 bg-white shadow-sm">
            {/*card heading  */}
            <div className="d-flex px-2 justify-content-between ">
              <h6 className="font_bold">Patient Retention</h6>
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
                            onClick={() => navigate("/dashboard/Goal-Settings")}
                          >
                            Set Goal
                          </div>
                        ),
                        key: "0",
                      },
                      { label: <span>Add to Home Page</span>, key: "1" },
                      { label: <span>Show Detail Panel</span>, key: "3" },
                      {
                        label: (
                          <div onClick={() => helpMsg(npSeenHelpText)}>
                            Help{" "}
                          </div>
                        ),
                        key: "4",
                      },
                    ]}
                  />
                )}
              >
                <BsThreeDots className="text_color" />
              </Dropdown>
            </div>
            {/*end card heading  */}
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between  py-2">
                <p className="progress_heading text_color">NP Seen </p>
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
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <div onClick={() => helpMsg(npSeenHelpText)}>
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
              <div className="">
                <span className="d-flex justify-content-center text_color">
                  <h4
                    className="amt_data cursors"
                    onClick={() => setShowModal(true)}
                  >
                    {isLoadingNPSeen ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      NPSeenList?.[0]?.totalCount || 0
                    )}
                  </h4>
                </span>
                <ProgressBar
                  now={npSeenPercent}
                  label={`${npSeenPercent.toFixed(2)}%`}
                  className="my-2"
                  style={{ height: "0.7rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Active Pts</p>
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
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <div
                              onClick={() => helpMsg(activePatientsHelpText)}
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
              <div>
                <h4 className="d-flex justify-content-center mb-1">
                  {" "}
                  {isLoadingRecall ? (
                    <Loader paramsHeight={10} />
                  ) : (
                    <>
                      <strong className=" mb-1">
                        {recallData?.data?.activePtsCount}
                      </strong>
                    </>
                  )}
                </h4>
                <ProgressBar
                  now={Number(recallData?.data?.activePtsCount || 0)}
                  label={`${Number(recallData?.data?.activePtsCount || 0)}%`}
                  className="mt-3"
                  style={{ height: "0.7rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            <Row className="border-bottom py-2">
              <Col xs={5} style={{ textAlign: "right" }}>
                NP Pre-Appmnt
              </Col>
              <Col xs={4}>
                {" "}
                {isLoadingPatientRetentionBasicData ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  <>
                    <span>{retentionData?.followUpPercentage || 0}%</span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                                onClick={() =>
                                  helpMsg(npPreAppointmentHelpText)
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
                    <BsThreeDots className="cursor-pointer " />
                  </Dropdown>
                </div>
              </Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={5} style={{ textAlign: "right" }}>
                Retention %
              </Col>
              <Col xs={4}>
                {" "}
                {isLoadingPatientRetentionBasicData ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  <>
                    <span>{retentionData?.RetentionPer || 0}%</span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                              // onClick={() => helpMsg(goingInactiveHelpText)}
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
                    <BsThreeDots className="cursor-pointer " />
                  </Dropdown>
                </div>
              </Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={5} style={{ textAlign: "right" }}>
                Going Inactive
              </Col>
              <Col xs={4}>
                {" "}
                {isLoadingRecall ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  <>
                    <span>{recallData?.data?.goingInactivePts || 0}</span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                                onClick={() => helpMsg(goingInactiveHelpText)}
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
                    <BsThreeDots className="cursor-pointer " />
                  </Dropdown>
                </div>
              </Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={5} style={{ textAlign: "right" }}>
                Active Scheduled %
              </Col>
              <Col xs={4}>
                {" "}
                {isLoadingPatientRetentionBasicData ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  <>
                    <span>{retentionData?.activeScheduledPer || 0}%</span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                              // onClick={() => helpMsg(goingInactiveHelpText)}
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
                    <BsThreeDots className="cursor-pointer " />
                  </Dropdown>
                </div>
              </Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={5} style={{ textAlign: "right" }}>
                Reactivated
              </Col>
              <Col xs={4}>
                {" "}
                {isLoadingPatientRetentionBasicData ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  <>
                    <span>{retentionData?.reactivated || 0}</span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                              // onClick={() => helpMsg(goingInactiveHelpText)}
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
                    <BsThreeDots className="cursor-pointer " />
                  </Dropdown>
                </div>
              </Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={5} style={{ textAlign: "right" }}>
                Pt Growth{" "}
              </Col>
              <Col xs={4}>
                {" "}
                {isLoadingPatientRetentionBasicData ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  <>
                    <span>{retentionData?.ptGrowth || 0}</span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                              // onClick={() => helpMsg(goingInactiveHelpText)}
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
                    <BsThreeDots className="cursor-pointer " />
                  </Dropdown>
                </div>
              </Col>
            </Row>
            <div style={{ height: "331px" }} />
          </div>
        </Col>
        {/* 3rd card ***********************************************************************************8 */}
        <Col lg={4} md={6}>
          <div className="big_cards_card m-1 p-3 bg-white shadow-sm">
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
                      {
                        label: (
                          <div
                            onClick={() => navigate("/dashboard/Goal-Settings")}
                          >
                            Set Goal
                          </div>
                        ),
                        key: "0",
                      },
                      { label: <span>Add to Home Page</span>, key: "1" },
                      { label: <span>Show Detail Panel</span>, key: "3" },
                      {
                        label: (
                          <div onClick={() => helpMsg(txAcceptHelpText)}>
                            Help{" "}
                          </div>
                        ),
                        key: "4",
                      },
                    ]}
                  />
                )}
              >
                <BsThreeDots className="text_color" />
              </Dropdown>
            </div>
            {/*end card heading  */}
            {/* rounded progress  */}
            <div className="border-bottom py-1 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading  text_color text-center">
                  Tx Accept %
                </p>
                <Dropdown
                  className="mt-4"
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
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <div onClick={() => helpMsg(txAcceptHelpText)}>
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
                <span className="d-flex justify-content-center text_color">
                  <h4
                    className="amt_data cursors"
                    onClick={() => setShowTxAccept(true)}
                  >
                    {isLoadingTxAccept ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <>
                        {(TxAccept?.txAcceptance || 0)?.toFixed(2)}
                        <span>%</span>
                      </>
                    )}
                  </h4>
                </span>
                <Progress
                  type="dashboard"
                  percent={TxAccept?.txAcceptance?.toFixed(2)}
                  width={80}
                  gapDegree={180}
                  strokeColor="rgb(69, 210, 185)"
                />
              </div>
            </div>
            {/* end rounded progress  */}
            {/* rounded progress  */}
            <div className="border-bottom py-1 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Pt Accept %</p>
                <Dropdown
                  placement="topRight"
                  className="mt-4"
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
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown>
              </div>
              <div className="d-flex justify-content-around align-items-center">
                <span className="d-flex justify-content-center text_color">
                  <h4
                    className="amt_data cursors"
                    onClick={() => setShowPtAccept(true)}
                  >
                    {isLoadingPtAccept ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <>
                        {(PtAccept?.ptAcceptance || 0)?.toFixed(2)}
                        <span>%</span>
                      </>
                    )}
                  </h4>
                </span>
                <Progress
                  type="dashboard"
                  percent={PtAccept?.ptAcceptance?.toFixed(2)}
                  width={80}
                  gapDegree={180}
                  strokeColor="rgb(69, 210, 185)"
                />
              </div>
            </div>
            {/* end rounded progress  */}
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-4 ">
                Patients Seen{" "}
              </Col>
              <Col xs={3} className="text-center ">
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  PtAccept?.patientSeen || 0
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                              // onClick={() =>
                              //   helpMsg(sameDayTreatmentHelpText)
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-4 ">
                Diag %
              </Col>
              <Col xs={3} className="text-center ">
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  PtAccept?.diag?.toFixed(2)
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                              // onClick={() =>
                              //   helpMsg(sameDayTreatmentHelpText)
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-4 ">
                Tx Presented
              </Col>
              <Col xs={3} className="text-center ">
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  (PtAccept?.txPresented || 0)?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                              // onClick={() =>
                              //   helpMsg(sameDayTreatmentHelpText)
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-4 ">
                Tx Accepted
              </Col>
              <Col xs={3} className="text-center ">
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  (PtAccept?.txAccepted || 0)?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                              // onClick={() =>
                              //   helpMsg(sameDayTreatmentHelpText)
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col x xs={6} className="px-4 ">
                Pts Presented
              </Col>
              <Col xs={3} className="text-center ">
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  PtAccept?.ptsPresented || 0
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                              // onClick={() =>
                              //   helpMsg(sameDayTreatmentHelpText)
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-4 ">
                Pts Accepted
              </Col>
              <Col xs={3} className="text-center ">
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  PtAccept?.ptsAccepted || 0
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
                          ,
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                              // onClick={() =>
                              //   helpMsg(sameDayTreatmentHelpText)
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-4 ">
                Avg Tx Presented
              </Col>
              <Col xs={3} className="text-center ">
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  (PtAccept?.avgTxPresented || 0)?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                              // onClick={() =>
                              //   helpMsg(sameDayTreatmentHelpText)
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-4 ">
                Avg Tx Accepted
              </Col>
              <Col xs={3} className="text-center ">
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  (PtAccept?.avgTxAccepted || 0)?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                              // onClick={() =>
                              //   helpMsg(sameDayTreatmentHelpText)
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-4 ">
                Same Day Treatment
              </Col>
              <Col xs={3} className="text-center ">
                {isLoadingSameDayPlan ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  (
                    sameDayPlanData?.data?.[0]?.totalAmount || 0
                  )?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                                onClick={() =>
                                  helpMsg(sameDayTreatmentHelpText)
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
                    <BsThreeDots className="cursor-pointer three-dots-icon" />
                  </Dropdown>
                </div>
              </Col>
            </Row>
          </div>
        </Col>
        {/* 4th Cards *************************************************************************************** */}
        <Col lg={4} md={6} className="mt-4 mb-4">
          <div className="big_cards_cardd  mt-3  p-3 bg-white shadow-sm">
            {/*card heading  */}
            <div className="d-flex px-2 justify-content-between ">
              <h6 className="font_bold">Hyg Retention</h6>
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
                            onClick={() => navigate("/dashboard/Goal-Settings")}
                          >
                            Set Goal
                          </div>
                        ),
                        key: "0",
                      },
                      { label: <span>Add to Home Page</span>, key: "1" },
                      { label: <span>Show Detail Panel</span>, key: "3" },
                      {
                        label: (
                          <div
                            onClick={() =>
                              helpMsg(
                                "Total Hyg Retention for the time range being viewed.",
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
                <BsThreeDots className="text_color" />
              </Dropdown>
            </div>
            {/*end card heading  */}
            <div className="d-flex mt-2 align-items-center"></div>
            {/* rounded progress  */}
            <div className="border-bottom py-1 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading  text_color text-center">
                  Recall Current
                </p>
                <Dropdown
                  className="mt-4"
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
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <div
                            // onClick={() => helpMsg(recallCurrentHelpText)}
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
                <span className="d-flex justify-content-center text_color">
                  <h4 className="amt_data">
                    {" "}
                    <strong className=" mb-1">
                      {isLoadingRecall ? (
                        <Loader paramsHeight={10} />
                      ) : (
                        <>
                          {(recallData?.data?.currentRecallPer || 0)?.toFixed(
                            2,
                          )}
                          <span>%</span>
                        </>
                      )}
                    </strong>
                  </h4>
                </span>
                <Progress
                  type="dashboard"
                  percent={recallData?.data?.currentRecallPer || 0}
                  width={80}
                  gapDegree={180}
                  strokeColor="rgb(69, 210, 185)"
                />
              </div>
            </div>
            {/* end rounded progress  */}
            <div className="border-bottom py-1 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading  text_color text-center">
                  Recall Pts
                </p>
                <Dropdown
                  className="mt-4"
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
                        { label: <span>Add to Home Page</span>, key: "1" },
                        {
                          label: (
                            <div onClick={() => setRecallOverduePtsShow(true)}>
                              Show Detail Panel
                            </div>
                          ),
                          key: "3",
                        },
                        {
                          label: (
                            <div onClick={() => helpMsg(recallCurrentHelpText)}>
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
                <span className="d-flex justify-content-center text_color">
                  <h4 className="amt_data">
                    {" "}
                    <strong
                      className=" mb-1 cursors"
                      onClick={() => setRecallOverduePtsShow(true)}
                    >
                      {isLoadingRecall ? (
                        <Loader paramsHeight={10} />
                      ) : (
                        <>{recallData?.data?.recallOverduePtsCount || 0}</>
                      )}
                    </strong>
                  </h4>
                </span>
              </div>
            </div>
            <div className="border-bottom py-1 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading  text_color text-center">
                  Current Recall Pts
                </p>
                <Dropdown
                  className="mt-4"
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
                        { label: <span>Add to Home Page</span>, key: "1" },
                        {
                          label: (
                            <div onClick={() => setcurrentRecallPtsShow(true)}>
                              Show Detail Panel
                            </div>
                          ),
                          key: "3",
                        },
                        {
                          label: (
                            <div
                              onClick={() => helpMsg(currentRecallPtsHelpText)}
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
                <span className="d-flex justify-content-center text_color">
                  <h4 className="amt_data">
                    {" "}
                    <strong
                      className=" mb-1 cursors"
                      onClick={() => setcurrentRecallPtsShow(true)}
                    >
                      {isLoadingRecall ? (
                        <Loader paramsHeight={10} />
                      ) : (
                        <>{recallData?.data?.currentRecallCount || 0}</>
                      )}
                    </strong>
                  </h4>
                </span>
              </div>
            </div>
            <div className="border-bottom py-1 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading  text_color text-center">
                  Hyg Pre-appmt
                </p>
                <Dropdown
                  className="mt-4"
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
                        { label: <span>Add to Home Page</span>, key: "1" },
                        {
                          // label: (
                          //   <div onClick={() => setcurrentRecallPtsShow(true)}>
                          //     Show Detail Panel
                          //   </div>
                          // ),
                          key: "3",
                        },
                        {
                          label: (
                            <div
                              onClick={() =>
                                helpMsg(hygPreAppointmentAnyPercentHelpText)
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
                <span className="d-flex justify-content-center text_color">
                  <h4 className="amt_data">
                    {" "}
                    <strong
                      className=" mb-1 "
                      // onClick={() => setcurrentRecallPtsShow(true)}
                    >
                      {isLoadingHygNotReappntdData ? (
                        <Loader paramsHeight={10} />
                      ) : (
                        <>
                          {HygNotReappntdData?.data?.[0]
                            ?.completion_Percentage ?? 0}
                          %
                        </>
                      )}
                    </strong>
                  </h4>
                </span>
              </div>
            </div>
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-3">
                Hyg Pts Seen
              </Col>
              <Col xs={3} className="text-center cursors">
                <span onClick={handleHygPtsSeenClick}>
                  {isLoadingHygNotReappntdData ? (
                    <Loader paramsHeight={4} imgSize="40px" />
                  ) : (
                    <>
                      <>{HygNotReappntdData?.data?.[0]?.hyg_Pts_Seen ?? 0}</>
                    </>
                  )}
                </span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          {
                            label: (
                              <div onClick={() => sethygPtsShow(true)}>
                                Show Detail Panel
                              </div>
                            ),
                            key: "3",
                          },
                          {
                            label: (
                              <div
                                onClick={() => helpMsg(hygPatientsSeenHelpText)}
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-3 ">
                Hyg Pts Re-Appntd
              </Col>
              <Col
                xs={3}
                className="text-center cursors"
                onClick={handleHygPtsReAppmtClick}
              >
                {isLoadingHygNotReappntdData ? (
                  <Loader paramsHeight={4} imgSize="40px" />
                ) : (
                  <>{HygNotReappntdData?.data?.[0]?.hyg_Pts_Completed ?? 0}</>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                                onClick={() =>
                                  helpMsg(hygPreAppointmentHelpText)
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
                    <BsThreeDots className="cursor-pointer three-dots-icon" />
                  </Dropdown>
                </div>
              </Col>
            </Row>
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-3">
                Recall Overdue %
              </Col>
              <Col xs={3} className="text-center ">
                <span>
                  {isLoadingRecall ? (
                    <Loader paramsHeight={4} imgSize="40px" />
                  ) : (
                    <>
                      <>{recallData?.data?.recallOverduePercentage || 0} %</>
                    </>
                  )}
                </span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          {
                            label: <div>Show Detail Panel</div>,
                            key: "3",
                          },
                          {
                            label: (
                              <div
                                onClick={() =>
                                  helpMsg(recallOverduePercentegaeHelpText)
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
                    <BsThreeDots className="cursor-pointer three-dots-icon" />
                  </Dropdown>
                </div>
              </Col>
            </Row>
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-3">
                Not on Recall Pts
              </Col>
              <Col xs={3} className="text-center cursors">
                <span onClick={() => setNotOnRecallPtsShow(true)}>
                  {isLoadingRecall ? (
                    <Loader paramsHeight={4} imgSize="40px" />
                  ) : (
                    <>
                      <>{recallData?.data?.noRecallPtsCount || 0}</>
                    </>
                  )}
                </span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          {
                            label: (
                              <div onClick={() => setNotOnRecallPtsShow(true)}>
                                Show Detail Panel
                              </div>
                            ),
                            key: "3",
                          },
                          {
                            label: (
                              <div
                                onClick={() => helpMsg(notOnRecallPtsHelpText)}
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-3">
                Not on Recall %
              </Col>
              <Col xs={3} className="text-center ">
                <span>
                  {isLoadingRecall ? (
                    <Loader paramsHeight={4} imgSize="40px" />
                  ) : (
                    <>
                      <>{recallData?.data?.noRecallPer || 0}%</>
                    </>
                  )}
                </span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div onClick={() => helpMsg(notOnRecallHelpText)}>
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

            <Row className="  py-2 d-flex align-items-center hover-row big_cards_cardd">
              {/* <Col xs={6} className="px-3 ">
                Hyg Pts Re-appntd.
              </Col>
              <Col xs={3} className="text-center ">
                XX
              </Col> */}
              {/* <Col xs={3} className="text-start pe-4">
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <div
                              // onClick={() =>
                              //   helpMsg(sameDayTreatmentHelpText)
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
              </Col> */}
              {/* <div style={{ height: "30px" }} /> */}
            </Row>
          </div>
        </Col>
        {/* 5th Cards *************************************************************************************** */}
        <Col lg={4} md={6} className="mt-4 mb-4">
          <div className="big_cards_cardd mt-3 p-3 bg-white shadow-sm">
            {/*card heading  */}
            <div className="px-2">
              <h6
                className="font_bold"
                style={{
                  marginLeft: "-8px",
                  marginBottom: "15px",
                }}
              >
                Accounts Receivables
              </h6>

              <div
                className="progress_heading mb-0 text-muted d-flex align-items-start"
                style={{
                  fontSize: "12px",
                  textAlign: "right",
                  wordBreak: "break-word",
                  // maxWidth: "70%",
                  lineHeight: "1.3",
                  marginLeft: "-7px",
                }}
              >
                <span style={{ color: "#0687deff" }}>Last Updated: </span>
                <span style={{ fontWeight: "650" }}>
                  {accountsReceivablesData?.lastupdate
                    ? moment(accountsReceivablesData.lastupdate)
                        .tz("America/Menominee")
                        .fromNow()
                    : "—"}
                </span>
                <br />
                {/* {isLoadingaccountsReceivablesData ? (
      <Loader paramsHeight={10} />
    ) : null} */}
              </div>
            </div>

            {/*end card heading  */}
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-start justify-content-between flex-wrap py-2">
                <p
                  className="progress_heading text_color mb-0"
                  style={{
                    marginLeft: "-15px !important",
                  }}
                >
                  AR Days
                </p>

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
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <div
                              onClick={() =>
                                helpMsg(accountsReceivableHelpText)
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
                    className="text_color hover_dots text-white"
                    style={{
                      marginRight: "12px",
                    }}
                  />
                </Dropdown>
              </div>

              <div>
                <span className="d-flex justify-content-center ">
                  {/* $<h4 className="amt_data">XXXX</h4> */}
                  <h4 className="amt_data">
                    {" "}
                    <strong className="mb-1 ">
                      {isLoadingaccountsReceivablesData ? (
                        <Loader paramsHeight={10} />
                      ) : (
                        <> {accountsReceivablesData?.arDays || 0} </>
                      )}
                    </strong>
                  </h4>
                </span>

                <ProgressBar
                  now={0}
                  label={`${0}%`}
                  className="mt-3"
                  style={{ height: "0.7rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            {/* progresses  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">AR (Current)</p>
                <div
                  className={`mb-1 ${
                    accountsReceivablesData?.total_BalTotal > 0 ? "cursors" : ""
                  }`}
                  onClick={() => {
                    const totalBal =
                      accountsReceivablesData?.total_BalTotal || 0;
                    if (totalBal > 0) {
                      setARurrentShow(true);
                    }
                  }}
                >
                  {isLoadingaccountsReceivablesData ? (
                    <Loader paramsHeight={10} />
                  ) : (
                    <>
                      {(accountsReceivablesData?.total_BalTotal || 0).toFixed(
                        2,
                      )}
                    </>
                  )}
                </div>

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
                        { label: <span>Add to Home Page</span>, key: "1" },
                        {
                          label: (
                            <span onClick={() => setARurrentShow(true)}>
                              Show Detail Panel
                            </span>
                          ),
                          key: "3",
                        },

                        {
                          label: (
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total AR(Current) for the time range being viewed.",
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
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown>
              </div>
              <div className="d-flex align-items-center">
                <span className="mr-2">Current</span>
                <Progress
                  percent={percent0to30}
                  width={60}
                  gapDegree={180}
                  strokeColor="rgb(69, 210, 185)"
                  format={() =>
                    `${
                      items?.total_Bal_0_30
                        ? (items.total_Bal_0_30 / 1000).toFixed(1)
                        : 0
                    }k`
                  }
                />
              </div>
              <div className="d-flex align-items-center">
                <span className="mr-2">30Days</span>

                <Progress
                  percent={percent31to60}
                  format={() =>
                    `${
                      items?.total_Bal_31_60
                        ? (items?.total_Bal_31_60 / 1000).toFixed(1)
                        : 0
                    }k`
                  }
                  width={60} // circle size (not stroke width)
                  gapDegree={180} // gap at the bottom
                  strokeColor="rgb(69, 210, 185)"
                />
              </div>
              <div className="d-flex align-items-center">
                <span className="mr-2">60Days</span>
                <Progress
                  percent={percent61to90}
                  format={() =>
                    `${
                      items?.total_Bal_61_90
                        ? (items?.total_Bal_61_90 / 1000).toFixed(1)
                        : 0
                    }k`
                  }
                  width={60}
                  gapDegree={180} // gap at the bottom
                  strokeColor="rgb(69, 210, 185)"
                />
              </div>
              <div className="d-flex align-items-center">
                <span className="mr-2">90Days</span>
                <Progress
                  percent={percentOver90}
                  size="small"
                  format={() =>
                    `${
                      items?.total_BalOver90
                        ? (items?.total_BalOver90 / 1_000_000).toFixed(1)
                        : 0
                    }M`
                  }
                  width={60} // circle size (not stroke width)
                  gapDegree={180} // gap at the bottom
                  strokeColor="rgb(69, 210, 185)"
                />
              </div>
            </div>
            {/* end progresses  */}
            {/* progress  */}

            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-3">
                AR Ratio
              </Col>
              <Col xs={3} className="text-center ">
                <span className="arRatioText">
                  {isLoadingaccountsReceivablesData ? (
                    <Loader paramsHeight={4} imgSize="40px" />
                  ) : (
                    <>{accountsReceivablesData?.arRatio || 0} %</>
                  )}
                </span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          {
                            label: (
                              <div
                              // onClick={() => sethygPtsShow(true)}
                              >
                                Show Detail Panel
                              </div>
                            ),
                            key: "3",
                          },
                          {
                            label: (
                              <div
                                onClick={() => helpMsg(totalArRatioHelpTextKpi)}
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-3">
                Total AR
              </Col>
              <Col xs={3} className="text-center ">
                <span>
                  {isLoadingaccountsReceivablesData ? (
                    <Loader paramsHeight={4} imgSize="40px" />
                  ) : (
                    <>
                      {formatCurrency(
                        accountsReceivablesData?.total_BalTotal || 0,
                      )}
                    </>
                  )}
                </span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          {
                            label: (
                              <div
                              // onClick={() => sethygPtsShow(true)}
                              >
                                Show Detail Panel
                              </div>
                            ),
                            key: "3",
                          },
                          {
                            label: (
                              <div
                              // onClick={() => helpMsg(hygPatientsSeenHelpText)}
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-3">
                Insurance AR
              </Col>
              <Col xs={3} className="text-center">
                <span
                  onClick={() => setInsurenceARShow(true)}
                  className="cursors"
                >
                  {isLoadingInsurenceArReportData ? (
                    <Loader paramsHeight={4} imgSize="40px" />
                  ) : (
                    <>${totalsAndAverages?.total_Total?.toFixed(2) || 0}</>
                  )}
                </span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          {
                            label: (
                              <div
                              // onClick={() => sethygPtsShow(true)}
                              >
                                Show Detail Panel
                              </div>
                            ),
                            key: "3",
                          },
                          {
                            label: (
                              <div
                              // onClick={() => helpMsg(hygPatientsSeenHelpText)}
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-3">
                Patient AR
              </Col>
              <Col xs={3} className="text-center ">
                <span
                // onClick={() => setInsurenceARShow(true)}
                // className="cursors"
                >
                  {isLoadingaccountsReceivablesData ? (
                    <Loader paramsHeight={4} imgSize="40px" />
                  ) : (
                    <>
                      $
                      {accountsReceivablesData?.total_InsPayEst
                        ? parseFloat(
                            accountsReceivablesData?.total_InsPayEst,
                          ).toFixed(2)
                        : "0.00"}
                    </>
                  )}
                </span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          {
                            label: (
                              <div
                              // onClick={() => sethygPtsShow(true)}
                              >
                                Show Detail Panel
                              </div>
                            ),
                            key: "3",
                          },
                          {
                            label: (
                              <div
                              // onClick={() => helpMsg(hygPatientsSeenHelpText)}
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={6} className="px-3">
                Patient Credits
              </Col>
              <Col xs={3} className="text-center ">
                <span>
                  {isLoadingaccountsReceivablesData ? (
                    <Loader paramsHeight={4} imgSize="40px" />
                  ) : (
                    <>
                      {formatCurrency(
                        accountsReceivablesData?.total_PatientOwes || 0,
                      )}
                    </>
                  )}
                </span>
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
                          { label: <span>Add to Home Page</span>, key: "1" },
                          {
                            label: (
                              <div
                              // onClick={() => sethygPtsShow(true)}
                              >
                                Show Detail Panel
                              </div>
                            ),
                            key: "3",
                          },
                          {
                            label: (
                              <div
                              // onClick={() => helpMsg(hygPatientsSeenHelpText)}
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
            <div style={{ height: "117px" }} />
          </div>
        </Col>
        {/* 6h Cards *************************************************************************************** */}
        <Col lg={4} md={6} className="mt-4 mb-4">
          <div className="big_cards_cardd mt-3 p-3 bg-white shadow-sm">
            {/*card heading  */}
            <div className="d-flex px-2 justify-content-between ">
              <h6 className="font_bold">Revenue Lost</h6>
            </div>
            <div className="d-flex mb-3">
              <div
                className={`px-4 py-2 mr-2 ${
                  activeTab === "total" ? "active-tab-pill shadow" : "bg-white"
                }`}
                style={{ borderRadius: "16px", cursor: "pointer" }}
                onClick={() => setActiveTab("total")}
              >
                Total
              </div>

              <div
                className={`px-4 py-2 ${
                  activeTab === "detailed"
                    ? "active-tab-pill shadow"
                    : "bg-white"
                }`}
                style={{ borderRadius: "16px", cursor: "pointer" }}
                onClick={() => setActiveTab("detailed")}
              >
                Detailed $$
              </div>
            </div>
            <>
              {activeTab === "total" ? (
                <div className=" py-2 progress_card">
                  <div className="d-flex align-items-center justify-content-between py-2border-bottom ">
                    <p className="progress_heading text_color">
                      Failed or Cancelled $$s
                    </p>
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
                            { label: <span>Add to Home Page</span>, key: "1" },
                            {
                              label: (
                                <span onClick={() => setRevenueLost(true)}>
                                  Show Detail Panel
                                </span>
                              ),
                              key: "3",
                            },
                            {
                              label: (
                                <div
                                  onClick={() => helpMsg(appmtsLostHelpText)}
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
                      <BsThreeDots className="text_color hover_dots text-white" />
                    </Dropdown>
                  </div>
                  <div
                    onClick={() => setRevenueLost(true)}
                    className="border-bottom"
                  >
                    <span className="d-flex justify-content-center cursors">
                      <h4 className="amt_data">
                        <strong className="mb-1 ">
                          {isLoadingRevenueLost ? (
                            <Loader paramsHeight={10} />
                          ) : (
                            <> ${revenueLostData?.data?.totalAmount || 0}</>
                          )}
                        </strong>
                      </h4>
                    </span>
                  </div>
                  {/* progress  */}
                  <div className="border-bottom py-2 progress_card">
                    <div className="d-flex align-items-center justify-content-between py-2 ">
                      <p className="progress_heading text_color">
                        Rescheduled $$s
                      </p>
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
                                      helpMsg(
                                        "Total Rescheduled for the time range being viewed",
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
                        <BsThreeDots className="text_color hover_dots text-white" />
                      </Dropdown>
                    </div>
                    <div>
                      <span className="d-flex justify-content-center ">
                        {/* $<h4 className="amt_data">XXXX</h4> */}
                        <h4 className="amt_data">
                          {" "}
                          <strong className="mb-1 ">
                            {isLoadingRevenueLost ? (
                              <Loader paramsHeight={10} />
                            ) : (
                              <> ${revenueLostData?.data?.totalReamount || 0}</>
                            )}
                          </strong>
                        </h4>
                      </span>
                      <ProgressBar
                        now={revenueLostData?.data?.totalReamount || 0}
                        label={`${revenueLostData?.data?.totalReamount || 0}%`}
                        className="mt-3"
                        style={{ height: "0.7rem", fontSize: "0.7rem" }}
                      />
                    </div>
                  </div>
                  <div className="border-bottom py-2 progress_card icon-container">
                    <div className="d-flex align-items-center justify-content-between py-2 icon-container">
                      <p className="progress_heading text_color">
                        Open Claims Avg Age
                      </p>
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
                                      helpMsg(openClaimsAvgAgeHelpText)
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
                        <BsThreeDots className="cursor-pointer hover_dots " />
                      </Dropdown>
                    </div>
                    <div>
                      <span className="d-flex justify-content-center ">
                        {/* $<h4 className="amt_data">XXXX</h4> */}
                        <h4 className="amt_data">
                          {" "}
                          <strong className="mb-1 ">
                            {isLoadingarClaimDataDashboard ? (
                              <Loader paramsHeight={10} />
                            ) : (
                              <>
                                {" "}
                                {arClaimDataDashboard?.totalsAndAverages
                                  ?.avgAge || 0}
                              </>
                            )}
                          </strong>
                        </h4>
                      </span>
                      {/* <ProgressBar
                        now={
                          arClaimDataDashboard?.totalsAndAverages?.avgAge || 0
                        }
                        label={`${
                          arClaimDataDashboard?.totalsAndAverages?.avgAge || 0
                        }%`}
                        className="mt-3"
                        style={{ height: "1rem", fontSize: "0.7rem" }}
                      /> */}
                    </div>
                  </div>
                  <div className="border-bottom py-2 progress_card">
                    <div className="d-flex align-items-center justify-content-between py-2 ">
                      <p className="progress_heading text_color">
                        No. of Open Claims
                      </p>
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
                                      helpMsg(
                                        "Total Rescheduled for the time range being viewed",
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
                        <BsThreeDots className="text_color hover_dots text-white" />
                      </Dropdown>
                    </div>
                    <div>
                      <span
                        className="d-flex justify-content-center "
                        onClick={() => setnoOfClaimsOpen(true)}
                        style={{ cursor: "pointer" }}
                      >
                        {/* $<h4 className="amt_data">XXXX</h4> */}
                        <h4 className="amt_data">
                          {" "}
                          <strong className="mb-1 ">
                            {isLoadingarClaimDataDashboard ? (
                              <Loader paramsHeight={10} />
                            ) : (
                              <>
                                {" "}
                                {arClaimDataDashboard?.totalsAndAverages
                                  ?.totalOpenClaims || 0}
                              </>
                            )}
                          </strong>
                        </h4>
                      </span>
                      {/* <ProgressBar
                        now={
                          arClaimDataDashboard?.totalsAndAverages
                            ?.totalOpenClaims || 0
                        }
                        label={`${
                          arClaimDataDashboard?.totalsAndAverages
                            ?.totalOpenClaims || 0
                        }%`}
                        className="mt-3"
                        style={{ height: "1rem", fontSize: "0.7rem" }}
                      /> */}
                    </div>
                  </div>
                  {/* end progress  */}
                  <Row className=" py-2  hover-row">
                    <Col xs={6} className="px-3">
                      Lost Appmts %
                    </Col>
                    <Col xs={3} className="text-center ">
                      <span className="  ">
                        {/* $<h4 className="amt_data">XXXX</h4> */}{" "}
                        {isLoadingRevenueLost ? (
                          <Loader paramsHeight={4} imgSize="40px" />
                        ) : (
                          <> {revenueLostData?.data?.lostApptPer || 0} %</>
                        )}
                      </span>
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
                                  label: (
                                    <div
                                    // onClick={() => sethygPtsShow(true)}
                                    >
                                      Show Detail Panel
                                    </div>
                                  ),
                                  key: "3",
                                },
                                {
                                  label: (
                                    <div
                                      onClick={() =>
                                        helpMsg(failedAppointmentsHelpTextKpi)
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
                          <BsThreeDots className="cursor-pointer three-dots-icon" />
                        </Dropdown>
                      </div>
                    </Col>
                  </Row>
                  <div style={{ height: "330px" }} />
                </div>
              ) : (
                <div className="container-fluid ">
                  <div className="row text-center border-bottom">
                    <div className="col-6 ">
                      <p className="mb-1 text-muted">Failed Lost $$s</p>
                      <h4 className="">
                        <strong>
                          {isLoadingRevenueLost ? (
                            <Loader paramsHeight={10} />
                          ) : (
                            <>
                              $
                              {Math.max(
                                (revenueLostData?.data?.totalAmount || 0) -
                                  (revenueLostData?.data?.totalReamount || 0),
                                0,
                              ).toLocaleString()}
                            </>
                          )}
                        </strong>
                      </h4>
                      {/* <ProgressBar
                        now={Math.max(
                          (revenueLostData?.data?.totalAmount || 0) -
                            (revenueLostData?.data?.totalReamount || 0),
                          0
                        )}
                        label={`${Math.max(
                          (revenueLostData?.data?.totalAmount || 0) -
                            (revenueLostData?.data?.totalReamount || 0),
                          0
                        ).toLocaleString()}%`}
                        className="mt-3"
                        style={{ height: "0.7rem", fontSize: "0.5rem" }}
                      /> */}
                    </div>
                    <div className="col-6 mb-3">
                      <p className="mb-1 text-muted">Cancelled Lost $$s</p>
                      <h4 className="">$ 0</h4>
                      {/* <div
                        className="progress bg-light"
                        style={{ height: "6px" }}
                      >
                        <div
                          className="progress-bar bg-info"
                          style={{ width: "0%" }}
                        ></div>
                      </div> */}
                    </div>
                  </div>

                  <div className="row text-center  ">
                    <div className="col-6   border-bottom ">
                      <p className=" text-muted mb-1 ">Failed $$s</p>
                      <span>
                        <h4 className=" ">
                          {" "}
                          <strong>
                            {isLoadingRevenueLost ? (
                              <Loader paramsHeight={10} />
                            ) : (
                              <> ${revenueLostData?.data?.totalAmount || 0}</>
                            )}
                          </strong>
                        </h4>
                      </span>

                      {/* <ProgressBar
                        now={revenueLostData?.data?.totalAmount || 0}
                        label={`${revenueLostData?.data?.totalAmount || 0}%`}
                        style={{ height: "12px", fontSize: "0.5rem" }}
                      /> */}
                    </div>

                    <div className="col-6  border-bottom ">
                      <p className="mb-1 text-muted">Cancelled $$s</p>
                      <h4 className="">$ 0</h4>
                      {/* <div
                        className="progress bg-light"
                        style={{ height: "6px" }}
                      >
                        <div
                          className="progress-bar bg-info"
                          style={{ width: "0%" }}
                        ></div>
                      </div> */}
                    </div>
                    <Row className="border-bottom  py-2 d-flex align-items-center hover-row ">
                      <Col xs={6} className="px-3">
                        Failed Recovered
                      </Col>
                      <Col xs={3} className="text-center ">
                        <span className=" ">
                          {/* $<h4 className="amt_data">XXXX</h4> */}{" "}
                          {isLoadingRevenueLost ? (
                            <Loader paramsHeight={4} imgSize="40px" />
                          ) : (
                            <> ${revenueLostData?.data?.totalReamount || 0}</>
                          )}
                        </span>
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
                                      // onClick={() =>
                                      //   navigate("/dashboard/Goal-Settings")
                                      // }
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
                                    label: (
                                      <div
                                      // onClick={() => sethygPtsShow(true)}
                                      >
                                        Show Detail Panel
                                      </div>
                                    ),
                                    key: "3",
                                  },
                                  {
                                    label: (
                                      <div
                                      // onClick={() =>
                                      //   helpMsg(totalArRatioHelpTextKpi)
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
                    <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
                      <Col xs={6} className="px-3">
                        Cancelled Recovered
                      </Col>
                      <Col xs={3} className="text-center ">
                        <span>$ 0</span>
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
                                      // onClick={() =>
                                      //   navigate("/dashboard/Goal-Settings")
                                      // }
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
                                    label: (
                                      <div
                                      // onClick={() => sethygPtsShow(true)}
                                      >
                                        Show Detail Panel
                                      </div>
                                    ),
                                    key: "3",
                                  },
                                  {
                                    label: (
                                      <div
                                      // onClick={() => helpMsg(hygPatientsSeenHelpText)}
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
                    <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
                      <Col xs={6} className="px-3">
                        Failed %
                      </Col>
                      <Col xs={3} className="text-center ">
                        <span
                          // onClick={() => setInsurenceARShow(true)}
                          className=""
                        >
                          {isLoadingRevenueLost ? (
                            <Loader paramsHeight={4} imgSize="40px" />
                          ) : (
                            <> {revenueLostData?.data?.lostApptPer || 0} %</>
                          )}
                        </span>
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
                                      // onClick={() =>
                                      //   navigate("/dashboard/Goal-Settings")
                                      // }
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
                                    label: (
                                      <div
                                      // onClick={() => sethygPtsShow(true)}
                                      >
                                        Show Detail Panel
                                      </div>
                                    ),
                                    key: "3",
                                  },
                                  {
                                    label: (
                                      <div
                                      // onClick={() => helpMsg(hygPatientsSeenHelpText)}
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
                    <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
                      <Col xs={6} className="px-3">
                        Cancelled %
                      </Col>
                      <Col xs={3} className="text-center ">
                        <span>0 %</span>
                        {/* <span>
                  {isLoadingaccountsReceivablesData ? (
                    <Loader paramsHeight={4} imgSize="40px" />
                  ) : (
                    <>
                      {accountsReceivablesData?.data?.[0]?.total_PatientOwes ||
                        0}
                    </>
                  )}
                </span> */}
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
                                      // onClick={() =>
                                      //   navigate("/dashboard/Goal-Settings")
                                      // }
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
                                    label: (
                                      <div
                                      // onClick={() => sethygPtsShow(true)}
                                      >
                                        Show Detail Panel
                                      </div>
                                    ),
                                    key: "3",
                                  },
                                  {
                                    label: (
                                      <div
                                      // onClick={() => helpMsg(hygPatientsSeenHelpText)}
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
                    <div style={{ height: "251px" }} />
                  </div>
                </div>
              )}
            </>

            {/* end progress  */}
          </div>
        </Col>
      </Row>
      <NPSeen
        showModal={showModal}
        setShowModal={setShowModal}
        clinicId={inputFields}
        addTagData={addTagData}
      />
      <TxAcceptanceModal
        showTxAccept={showTxAccept}
        setShowTxAccept={setShowTxAccept}
        sameDayPlanData={sameDayPlanData}
        isLoadingSameDayPlan={isLoadingSameDayPlan}
      />
      <PtAcceptance
        showPtAccept={showPtAccept}
        setShowPtAccept={setShowPtAccept}
        sameDayPlanData={sameDayPlanData}
        isLoadingSameDayPlan={isLoadingSameDayPlan}
      />
      <CurrentRecallPtsModal
        // recallData={recallData}
        currentRecallPtsShow={currentRecallPtsShow}
        setcurrentRecallPtsShow={setcurrentRecallPtsShow}
      />
      <ARurrentModal
        ARurrentShow={ARurrentShow}
        setARurrentShow={setARurrentShow}
      />
      <RevenueLostModal
        revenueLostShow={revenueLostShow}
        setRevenueLost={setRevenueLost}
        revenueLostData={revenueLostData}
        isLoadingRevenueLost={isLoadingRevenueLost}
      />
      <InsurenceArModal
        setInsurenceARShow={setInsurenceARShow}
        InsurenceARShow={InsurenceARShow}
      />
      <RecallPtsModal
        recallData={recallData}
        recallPtaShow={recallPtaShow}
        setrecallPtsShow={setrecallPtsShow}
      />
      <HygptsModalShow
        HygPtsSeenShow={HygPtsSeenShow}
        setHygPtsSeenShow={setHygPtsSeenShow}
        HygPtsSeenModalData={HygPtsSeenModalData}
      />
      <NotOnRecallPts
        notOnRecalldata={notOnRecalldata}
        isLoadingnotOnRecall={isLoadingnotOnRecall}
        notOnRecallPtsShow={notOnRecallPtsShow}
        setNotOnRecallPtsShow={setNotOnRecallPtsShow}
      />
      <RecallOverduePtsModal
        clinicId={inputFields}
        // recallData={recallOverduePtsData}
        recallOverduePtsShow={recallOverduePtsShow}
        setRecallOverduePtsShow={setRecallOverduePtsShow}
        addTagData={addTagData}
      />
      <HygPtsModal
        HygPtsSeenData={HygPtsSeenData}
        hygPtsShow={hygPtsShow}
        sethygPtsShow={sethygPtsShow}
      />
      <HygPtsReAppmtModal
        HygPtsReAppmtData={HygPtsReAppmtData}
        HygPtsReAppmtShow={HygPtsReAppmtShow}
        setHygPtsReAppmtShow={setHygPtsReAppmtShow}
      />
      <CollectionModal
        showCollectionModal={showCollectionModal}
        setShowCollectionModal={setShowCollectionModal}
      />
      <AdjProductionModal
        showAdjProductionModal={showAdjProductionModal}
        setShowAdjProductionModal={setShowAdjProductionModal}
      />
      <ClaimsdataModalDashboard
        setnoOfClaimsOpen={setnoOfClaimsOpen}
        noOfClaimsOpen={noOfClaimsOpen}
        // inputFields={inputFields}
      />
    </div>
  );
};

export default BigCards;
