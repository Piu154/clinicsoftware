import { Dropdown, Menu, Progress } from "antd";
import React, { useContext } from "react";
import { Col, ProgressBar, Row } from "react-bootstrap";
import { BsThreeDots } from "react-icons/bs";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Loader } from "../../../UI/Loader/Loader";
import NPSeen from "../../../components/Popup_Modals/NPSeen";
import TxAcceptanceModal from "../../../components/Popup_Modals/TxAcceptanceModal";
import PtAcceptance from "../../../components/Popup_Modals/PtAcceptanceModal";
import CollectionModal from "../../../components/Popup_Modals/Collections";
import AdjProductionModal from "../../../components/Popup_Modals/AdjProduction";
import { Context } from "../../../components/common/AppCentralisedDataStore";

const BigCards = () => {
  const [showModal, setShowModal] = useState(false);
  const [showTxAccept, setShowTxAccept] = useState(false);
  const [showPtAccept, setShowPtAccept] = useState(false);
  const [showCollectionModal, setShowCollectionModal] = useState(false);
  const [showAdjProductionModal, setShowAdjProductionModal] = useState(false);
  const { practiceIQBasic, isLoadingPracticeIQBasic } = useSelector(
    (state) => state.practiceIQList
  );
  const { TxAccept, isLoadingTxAccept } = useSelector(
    (state) => state.practiceIQData
  );
  const { PtAccept, isLoadingPtAccept } = useSelector(
    (state) => state.practiceIQData
  );
  const { setIsModalOpen, setMsg } = useContext(Context);
  const { NPSeenList, isLoadingNPSeen } = useSelector(
    (state) => state.practiceIQData
  );
  const grosspercent = practiceIQBasic?.totalProcFeePer || 0;
  const collectionPer = practiceIQBasic?.prodCollPer || 0;
  // console.log("practiceIQBasic", practiceIQBasic);

  // console.log("grosspercent", grosspercent);
  // console.log("collectionPer", collectionPer);
  const npSeenPercent = NPSeenList?.[0]?.npSeenPer || 0;
  // console.log("npSeenPercent", npSeenPercent);
  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };
  const productionGrossHelpText = (
    <>
      <h5>Production (Gross) – Help Guide</h5>

      <strong>Description:</strong>
      <br />
      <div style={{ marginTop: "8px" }}>
        This section calculates the total revenue generated from all completed
        dental procedures performed during the selected time range. It
        represents the gross production value before any deductions such as
        adjustments, write-offs, or discounts.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Logic and Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        <ol>
          <li>
            <strong>Filter Procedure Records:</strong>
            <br />
            <div style={{ marginTop: "8px" }}>
              <b>
                The system filters all procedure records (Procedurelog) where:
              </b>
            </div>
            <div style={{ marginTop: "8px" }}>
              <ul>
                <li>
                  The procedure status (<em>ProcStatus</em>) is marked as
                  <strong> 'C'</strong> (Completed).
                </li>
                <br />
                <li>
                  The procedure date (<em>ProcDate</em>) falls within the
                  selected time range.
                </li>
                <li>
                  The total production amount is then derived by summing up the
                  ProcFee values of these completed procedures.
                </li>
              </ul>
            </div>
          </li>
        </ol>
      </div>

      <p>
        <strong>Purpose:</strong>
      </p>
      <p>
        This metric provides a clear understanding of the gross revenue
        generated from clinical services, offering insight into the practice’s
        productivity and financial performance.
      </p>

      <p>
        <strong>Example Calculation:</strong>
      </p>
      <p>
        If three completed procedures within the selected time range have fees
        of:
        <br />
        $100, $200, and $150
      </p>

      <p>
        <strong>Production (Gross) = $100 + $200 + $150 = $450</strong>
      </p>

      <p>
        This allows the practice to evaluate income flow, set financial goals,
        and optimize operational planning.
      </p>
    </>
  );
  const txAcceptHelpText = (
    <>
      <h5>Tx Accept % – Help Guide</h5>

      <p>
        This report provides key performance indicators to help assess your
        clinic’s treatment planning, acceptance, and completion metrics. Each
        metric is derived from patient procedures recorded in the system during
        the selected date range.
      </p>

      <div style={{ marginTop: "8px" }}>
        <strong>Plan (Treatment Planned)</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The total value of all procedures that
          are either Treatment Planned (TP) or Completed (C) for patients during
          the selected date range.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Purpose:</strong> Represents the total amount of treatment
          presented to patients, whether accepted or not.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Accepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The total value of all Treatment Planned
          (TP) or Completed (C) procedures that have been linked to an
          appointment.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Purpose:</strong> Indicates the portion of the presented
          treatment that was accepted by the patient, demonstrated by scheduling
          the procedures.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Completed</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The total value of procedures marked as
          Completed (C) that are associated with an appointment within the
          selected date range.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Purpose:</strong> Measures the actual production—procedures
          that were completed and contribute directly to clinic revenue.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Scheduled</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The total value of procedures with a
          Treatment Planned (TP) status that are already scheduled for a future
          appointment.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Purpose:</strong> Helps track pending treatments that have
          been accepted and are awaiting completion.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Tx Presented</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Placeholder for tracking the total number
          or value of treatments presented to patients.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Tx Accepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Placeholder for tracking the total number
          or value of treatments accepted by patients.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Tx Acceptance (%)</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Percentage of accepted treatment value
          compared to total treatment presented.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Formula:</strong> <em>(Accepted ÷ Plan) × 100</em>
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Avg Tx Presented</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Average dollar value of treatment plans
          presented per patient.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Avg Tx Accepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Average dollar value of accepted
          treatment plans per patient.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Pts Accepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Number of patients who accepted at least
          part of their treatment plan (i.e., accepted &gt; $0).
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Pts Presented</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Number of patients who were presented
          with a treatment plan (i.e., plan &gt; $0).
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Pt Acceptance (%)</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The percentage of patients who accepted
          treatment out of those who were presented with a treatment plan.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Formula:</strong>{" "}
          <em>(Pts Accepted ÷ Pts Presented) × 100</em>
        </div>
      </div>
    </>
  );
  const ptAcceptHelpText = (
    <>
      <h5>PtAccept Report – Help Guide</h5>

      <p>
        This report provides a detailed view of patient-level treatment plan
        acceptance. It focuses on patients who have had a comprehensive exam
        (D0150) completed and evaluates how much of the planned treatment has
        been accepted and completed, offering both individual and overall clinic
        performance metrics.
      </p>

      <div style={{ marginTop: "8px" }}>
        <strong>Plan</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The total value of all procedures
          (Completed or Treatment Planned) within the treatment plan.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Accepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The total value of procedures in the plan
          that were accepted by the patient, indicated by being linked to an
          appointment.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Completed</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The value of procedures from the plan
          that have been fully completed.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Scheduled</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The value of procedures that are planned
          and scheduled for a future date (not yet completed).
        </div>
      </div>

      <h6 style={{ marginTop: "16px" }}>Aggregate & Performance Metrics</h6>
      <p>
        These values represent overall clinic-level performance based on the
        data returned:
      </p>

      <div style={{ marginTop: "8px" }}>
        <strong>TotalPlan</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Sum of the total treatment value
          presented across all patients during the date range.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>TotalAccepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Sum of accepted treatment value across
          all patients.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>AvgPlan</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Average treatment plan value per patient.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>AvgAccepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Average accepted treatment value per
          patient.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>CompExams</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Total number of completed comprehensive
          exams (D0150) during the date range.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>PtsPresented</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Number of patients who were presented
          with a treatment plan (plan &gt; $0).
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>PtsAccepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Number of patients who accepted at least
          some part of their treatment plan (accepted &gt; $0).
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Diag (%)</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Diagnosis Rate – the percentage of
          patients who were presented with a treatment plan out of all patients
          with completed exams.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Formula:</strong> <em>(PtsPresented ÷ CompExams) × 100</em>
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>PtAcceptance (%)</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Patient Acceptance Rate – the percentage
          of patients who accepted treatment out of those who were presented
          with a plan.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Formula:</strong> <em>(PtsAccepted ÷ PtsPresented) × 100</em>
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>TxAcceptance (%)</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Treatment Acceptance Rate – total dollar
          value of accepted treatment compared to the total planned treatment.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Formula:</strong> <em>(TotalAccepted ÷ TotalPlan) × 100</em>
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>PtsUnAccepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Number of patients who were presented
          with treatment but did not accept any portion of it.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Formula:</strong> <em>PtsPresented - PtsAccepted</em>
        </div>
      </div>
    </>
  );
  const npSeenHelpText = (
    <>
      <h5>NP Seen (New Patient Seen) – Help Guide</h5>

      <p>
        This section identifies patients who completed a dental procedure for
        the first time on the selected date. These patients may have had
        previous appointments, but those appointments were either broken,
        missed, or did not result in a completed procedure.
      </p>

      <h6 style={{ marginTop: "16px" }}>Logic and Calculation</h6>
      <p>The computation is done in two main phases:</p>

      <div style={{ marginTop: "12px" }}>
        <strong>1 – Identify First-Time Treatment Patients</strong>

        <div style={{ marginTop: "8px" }}>
          <u>Appointments & Procedures Filter:</u>
          <ul style={{ marginTop: "4px", paddingLeft: "20px" }}>
            <li>Only includes appointments on the selected date</li>
            <li>
              Excludes appointments with status <strong>'Broken'</strong>
            </li>
            <li>
              Considers only completed procedures with{" "}
              <strong>ProcStatus = 'C'</strong> on the same date as the
              appointment
            </li>
          </ul>
        </div>

        <div style={{ marginTop: "8px" }}>
          <u>First-Time Visit Validation:</u>
          <ul style={{ marginTop: "4px", paddingLeft: "20px" }}>
            <li>
              Uses <strong>NOT EXISTS</strong> to ensure the patient has no
              prior completed procedures (<strong>ProcStatus = 'C'</strong>)
              before the selected date
            </li>
            <li>
              Filters out procedures with codes <strong>D9986</strong> or{" "}
              <strong>D9987</strong> (Missed Appointments)
            </li>
          </ul>
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>2 – Aggregate Procedure Details</strong>

        <div style={{ marginTop: "8px" }}>
          <u>Aggregate Info:</u>
          <ul style={{ marginTop: "4px", paddingLeft: "20px" }}>
            <li>
              Sums up the total value of completed procedures (
              <strong>ProcFee</strong>)
            </li>
            <li>
              Concatenates the list of procedure codes and provider
              abbreviations
            </li>
            <li>
              Returns patient details including contact information and address
            </li>
          </ul>
        </div>
      </div>

      <h6 style={{ marginTop: "16px" }}>Result Output</h6>
      <ul style={{ paddingLeft: "20px" }}>
        <li>
          Patients who had their{" "}
          <strong>first completed dental treatment</strong> during the selected
          date
        </li>
        <li>
          Patients who had <strong>no prior completed procedure history</strong>{" "}
          at the clinic
        </li>
        <li>
          Patients who may have had previous appointments, but{" "}
          <strong>none resulted in completed treatments</strong>
        </li>
      </ul>

      <h6 style={{ marginTop: "16px" }}>Purpose</h6>
      <p>
        This section helps clinics track how many new patients were actually{" "}
        <strong>Seen</strong> (not just scheduled). It supports assessment of
        clinic outreach, patient conversion, and onboarding effectiveness.
      </p>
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
    <>
      <h5>Adjusted Production – Help Guide</h5>

      <p>
        This KPI reflects the net production after subtracting relevant
        deductions such as write-offs and negative adjustments, while also
        accounting for positive adjustments. It gives a realistic view of the
        revenue that is actually expected to be collected.
      </p>

      <h6 style={{ marginTop: "16px" }}>KPI Calculation Explanation</h6>
      <p>Adjusted Production is derived from the following components:</p>
      <ul style={{ paddingLeft: "20px" }}>
        <li>
          <strong>Gross Production:</strong> The total billed or procedural
          value generated by the clinic.
        </li>
        <li>
          <strong>Write-Offs:</strong> Insurance write-offs or provider
          discounts that reduce the collectible amount.
        </li>
        <li>
          <strong>Negative Adjustments:</strong> Manual financial reductions,
          such as refunds or corrections.
        </li>
        <li>
          <strong>Positive Adjustments:</strong> Manual financial additions,
          such as extra charges or re-applied fees.
        </li>
      </ul>

      <p>
        <strong>Formula:</strong>
        <br />
        Adjusted Production = Gross Production - Write-Offs - Negative
        Adjustments + Positive Adjustments
      </p>

      <p>
        <br />
        <b>TotalAmount</b> = Gross Production (Patient + Insurance Payments)
        <br />
        <b>WriteOff</b> = Insurance Write-Offs
        <br />
        <b>Adj</b> = Negative Adjustments
        <br />
        <b>AdjDebits</b> = Positive Adjustments
        <br />
        <b>TotalAdjustment</b> = Write-Offs + Negative Adjustments - Positive
        Adjustments
        <br />
        <strong>
          Final Adjusted Production = TotalAmount - TotalAdjustment
        </strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Example</h6>
      <ul style={{ paddingLeft: "20px" }}>
        <li>Gross Production = $50,000</li>
        <li>Write-Offs = $3,000</li>
        <li>Negative Adjustments = $2,000</li>
        <li>Positive Adjustments = $1,000</li>
      </ul>
      <p>
        <strong>Total Adjustment = $3,000 + $2,000 - $1,000 = $4,000</strong>
      </p>
      <p>
        <strong>Adjusted Production = $50,000 - $4,000 = $46,000</strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Purpose</h6>
      <p>
        This metric provides an accurate measure of net production after
        factoring in all adjustments. It is crucial for evaluating true revenue
        performance and helps in making informed financial decisions.
      </p>
    </>
  );
  const collectionsHelpTextKpi = (
    <>
      <h5>Collections – Help Guide</h5>

      <p>
        This KPI tracks the total amount of money collected by the dental office
        within the selected date range. It includes both patient payments and
        insurance reimbursements, offering a clear picture of actual cash
        inflow.
      </p>

      <h6 style={{ marginTop: "16px" }}>KPI Calculation Explanation</h6>
      <p>Collections are calculated by summing the following sources:</p>
      <ul style={{ paddingLeft: "20px" }}>
        <li>
          <strong>Patient Payments:</strong> Payments made directly by patients,
          typically recorded as split payments.
        </li>
        <li>
          <strong>Insurance Payments:</strong> Payments made by insurance
          companies for covered procedures, processed via insurance claims.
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
        <strong>Total Collections = $30,000 + $20,000 = $50,000</strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Purpose</h6>
      <p>
        Collections are essential for understanding the actual revenue brought
        into the practice. This metric helps assess financial health, manage
        cash flow, and track income against production metrics.
      </p>
    </>
  );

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
                      { label: <span>Set Goal</span>, key: "0" },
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
                        { label: <span>Set Goal</span>, key: "0" },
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
                          }
                        )}
                      </>
                    )}
                  </h4>
                </span>
                <ProgressBar
                  now={grosspercent}
                  label={`${grosspercent}%`}
                  className="my-2"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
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
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total By Provider(gross) for the time range being viewed."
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
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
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
                  <h4 className="amt_data">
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
                  style={{ height: "1rem", fontSize: "0.7rem" }}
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
                      practiceIQBasic?.adjustmentCollection || 0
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
                          { label: <span>Set Goal</span>, key: "0" },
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

            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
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
                          { label: <span>Set Goal</span>, key: "0" },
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
            </Row>
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={5} className="px-4 ">
                Projection
              </Col>
              <Col xs={4} className="text-center cursors">
                $xxxxx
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
                          { label: <span>Set Goal</span>, key: "0" },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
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
            <Row className="border-bottom  py-2 d-flex align-items-center hover-row">
              <Col xs={5} className="px-4 ">
                Appmt
              </Col>
              <Col
                xs={4}
                className="text-center cursors"
                onClick={() => setShowCollectionModal(true)}
              >
                $xxxxx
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
                          { label: <span>Set Goal</span>, key: "0" },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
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
                      { label: <span>Set Goal</span>, key: "0" },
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
                        { label: <span>Set Goal</span>, key: "0" },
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
                  style={{ height: "1rem", fontSize: "0.7rem" }}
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
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total Active Pts for the time range being viewed."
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
                <span className="d-flex justify-content-center text_color">
                  $xxxx
                </span>
                <ProgressBar
                  now={75}
                  label={`${75}%`}
                  className="mt-3"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}

            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Retention %
              </Col>
              <Col xs={6}>XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Going Inactive
              </Col>
              <Col xs={6}>XX</Col>
            </Row>

            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Pt Growth 12M{" "}
              </Col>
              <Col xs={6}>XXX</Col>
            </Row>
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
                      { label: <span>Set Goal</span>, key: "0" },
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
                        { label: <span>Set Goal</span>, key: "0" },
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
            <Row className="border-bottom py-2 d-flex align-items-center">
              <Col xs={6} style={{ textAlign: "right" }}>
                Patients Seen{" "}
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  PtAccept?.patientSeen || 0
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2 d-flex align-items-center">
              <Col xs={6} style={{ textAlign: "right" }}>
                Diag %
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  PtAccept?.diag?.toFixed(2)
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2 d-flex align-items-center ">
              <Col xs={6} style={{ textAlign: "right" }}>
                Tx Presented
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  (PtAccept?.txPresented || 0)?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2 d-flex align-items-center ">
              <Col xs={6} style={{ textAlign: "right" }}>
                Tx Accepted
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  (PtAccept?.txAccepted || 0)?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2 d-flex align-items-center">
              <Col xs={6} style={{ textAlign: "right" }}>
                Pts Presented
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  PtAccept?.ptsPresented || 0
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2 d-flex align-items-center">
              <Col xs={6} style={{ textAlign: "right" }}>
                Pts Accepted
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  PtAccept?.ptsAccepted || 0
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2 d-flex align-items-center">
              <Col xs={6} style={{ textAlign: "right" }}>
                Avg Tx Presented
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  (PtAccept?.avgTxPresented || 0)?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2 d-flex align-items-center">
              <Col xs={6} style={{ textAlign: "right" }}>
                Avg Tx Accepted
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  (PtAccept?.avgTxAccepted || 0)?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Same Day Treatment
              </Col>
              <Col xs={6}>$XXX</Col>
            </Row>
          </div>
        </Col>
        {/* 4th Cards *************************************************************************************** */}
        <Col lg={4} md={6}>
          <div className="big_cards_card  mt-3  p-3 bg-white shadow-sm">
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
                      { label: <span>Set Goal</span>, key: "0" },
                      { label: <span>Add to Home Page</span>, key: "1" },
                      { label: <span>Show Detail Panel</span>, key: "3" },
                      {
                        label: (
                          <div
                            onClick={() =>
                              helpMsg(
                                "Total Hyg Retention for the time range being viewed."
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
            <div className="d-flex mt-2 align-items-center">
              <div
                className=" px-4   py-2 shadow mr-2 bg-white"
                style={{ borderRadius: "16px", cursor: "pointer" }}
              >
                Hyg
              </div>
              <div
                className="  px-4   py-2  mr-2 bg-white"
                style={{ borderRadius: "16px", cursor: "pointer" }}
              >
                Recall
              </div>
            </div>
            {/* rounded progress  */}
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
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total Hyp Pre-appmt for the time range being viewed."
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
              <div className="d-flex justify-content-around align-items-center">
                <span className="d-flex justify-content-center text_color">
                  $<h4 className="amt_data">XXXX</h4>
                </span>
                <Progress
                  type="dashboard"
                  percent={75}
                  width={80}
                  gapDegree={180}
                  strokeColor="rgb(69, 210, 185)"
                />
              </div>
            </div>
            {/* end rounded progress  */}

            <Row className="border-bottom py-2">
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
                Hyg Pts Re-appntd.
              </Col>
              <Col xs={6}>XX</Col>
            </Row>
          </div>
        </Col>
        {/* 5th Cards *************************************************************************************** */}
        <Col lg={4} md={6}>
          <div className="big_cards_card mt-3 p-3 bg-white shadow-sm">
            {/*card heading  */}
            <div className="d-flex px-2 justify-content-between ">
              <h6 className="font_bold">Accounts Receivables</h6>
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
                                "Total Accounts Receivables for the time range being viewed."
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
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Total AR Ratio</p>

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
                                  "Total Total AR Ratio for the time range being viewed."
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
                <span className="d-flex justify-content-center text_color">
                  $<h4 className="amt_data">XXXX</h4>
                </span>
                <ProgressBar
                  now={35}
                  label={`${35}%`}
                  className="mt-3"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            {/* progresses  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">AR (Current)</p>
                <div>X.XM</div>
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
                                  "Total AR(Current) for the time range being viewed."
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
                  percent={134}
                  format={(percent) => `${percent}k`}
                  steps={1}
                  strokeColor="blue"
                />
              </div>
              <div className="d-flex align-items-center">
                <span className="mr-2">30Days</span>
                <Progress
                  percent={234}
                  format={(percent) => `${percent}k`}
                  steps={2}
                  strokeColor="blue"
                />
              </div>
              <div className="d-flex align-items-center">
                <span className="mr-2">60Days</span>
                <Progress
                  percent={534}
                  format={(percent) => `${percent}k`}
                  steps={3}
                  strokeColor="blue"
                />
              </div>
              <div className="d-flex align-items-center">
                <span className="mr-2">90Days</span>
                <Progress
                  percent={42.4}
                  size="small"
                  format={(percent) => `${percent}M`}
                  width={10}
                  gapDegree={180}
                  strokeColor="rgb(69, 210, 185)"
                />
              </div>
            </div>
            {/* end progresses  */}
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Total AR</p>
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
                                  "Total Total AR for the time range being viewed."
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
                <span className="d-flex justify-content-center text_color">
                  $XXM
                </span>
                <ProgressBar
                  now={35}
                  label={`${35}%`}
                  className="mt-3"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            {/* <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                AR Ratio
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Total AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Insurance AR
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient Credits
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row> */}
          </div>
        </Col>
        {/* 6h Cards *************************************************************************************** */}
        <Col lg={4} md={6}>
          <div className="big_cards_card mt-3 p-3 bg-white shadow-sm">
            {/*card heading  */}
            <div className="d-flex px-2 justify-content-between ">
              <h6 className="font_bold">Revenue Lost</h6>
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
                                "Total Revenue Lost for the time range being viewed."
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

            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Lost $$s</p>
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
                                  "Total Lost $$ for the time range being viewed"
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
                <span className=" py-2 text_color">$XX</span>
                <ProgressBar
                  now={55}
                  label={`${55}%`}
                  className="mt-3"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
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
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total Failed or Cancelled $$ for the time range being viewed"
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
                <span className="text_color py-2">$XXX</span>
                <ProgressBar
                  now={0}
                  label={`${0}%`}
                  className="mt-3"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Rescheduled $$s</p>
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
                                  "Total Rescheduled for the time range being viewed"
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
                <span className=" py-2 text_color">$XXX</span>
                <ProgressBar
                  now={30}
                  label={`${30}%`}
                  className="mt-3"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Lost Appmts
              </Col>
              <Col xs={6}>XX%</Col>
            </Row>
          </div>
        </Col>
      </Row>
      <NPSeen showModal={showModal} setShowModal={setShowModal} />
      <TxAcceptanceModal
        showTxAccept={showTxAccept}
        setShowTxAccept={setShowTxAccept}
      />
      <PtAcceptance
        showPtAccept={showPtAccept}
        setShowPtAccept={setShowPtAccept}
      />
      <CollectionModal
        showCollectionModal={showCollectionModal}
        setShowCollectionModal={setShowCollectionModal}
      />
      <AdjProductionModal
        showAdjProductionModal={showAdjProductionModal}
        setShowAdjProductionModal={setShowAdjProductionModal}
      />
    </div>
  );
};

export default BigCards;
