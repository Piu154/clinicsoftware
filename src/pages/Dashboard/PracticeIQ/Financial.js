import React, { useEffect, useState } from "react";
import { Dropdown, Menu, Progress } from "antd";
import {
  Card,
  Col,
  Container,
  ProgressBar,
  Row,
  Table,
  Button,
} from "react-bootstrap";
import { BsFillCalendar2CheckFill, BsThreeDots } from "react-icons/bs";
import { FaPercentage } from "react-icons/fa";
import { MdOutlineAttachMoney } from "react-icons/md";
import { RiMoneyDollarBoxFill } from "react-icons/ri";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useContext, useRef } from "react";
import Search from "antd/lib/input/Search";
import { useDispatch, useSelector } from "react-redux";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { Loader } from "../../../UI/Loader/Loader";
import Help from "../../../components/common/HelpMessage";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import ARurrentModal from "../dashboardHome/ARurrentModal";
import InsurenceArModal from "../dashboardHome/InsurenceArModal";
import {
  fetchARDataFinancial,
  fetchARDataFinanciall,
  fetchInsurenceArReportDataFinancial,
} from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import ARurrentModalFinance from "../dashboardHome/ARurrentModalFinance";
import InsurenceArModalfinancial from "../dashboardHome/InsurenceArModalfinancial";
import PatientArModal from "../dashboardHome/PatientArModal";
import patientcraeditModal from "../dashboardHome/patientcraeditModal";
import PatientcraeditModal from "../dashboardHome/patientcraeditModal";
const Financial = () => {
  const dispatch = useDispatch();
  const {
    InsurenceArReportEnterpriseDataFinancial,
    isLoadingInsurenceArReportEnterpriseFinancial,
  } = useSelector((state) => state.practiceIQData);
  const {
    accountsReceivablesDataFinancial,
    isLoadingaccountsReceivablesDataFinancial,
    InsurenceArReportData,
    isLoadingInsurenceArReportData,
  } = useSelector((state) => state.practiceIQData);
  const { inputFields } = useContext(Context);

  // console.log(
  //   "accountsReceivablesDataFinancial",
  //   accountsReceivablesDataFinancial
  // );
  const { totalsAndAverages } =
    InsurenceArReportEnterpriseDataFinancial?.data || {};

  const [ARurrentShow, setARurrentShow] = useState(false);
  const [patientARurrentShow, setPatientARurrentShow] = useState(false);
  const [patientcraedittShow, setPatientcraeditShow] = useState(false);
  const [InsurenceARShow, setInsurenceARShow] = useState(false);
  const items = accountsReceivablesDataFinancial?.data?.[0];
  useEffect(() => {
    dispatch(fetchInsurenceArReportDataFinancial({ inputFields }));
    dispatch(fetchARDataFinanciall({ inputFields }));
  }, [inputFields]);
  // useEffect(() => {
  //   // dispatch(fechRecall({ inputFields }));
  //   // dispatch(fetchNotOnRecallData({ inputFields }));
  // }, [inputFields]);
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
  ////////////////////
  const curArInsPayEst = accountsReceivablesDataFinancial?.data
    ? (accountsReceivablesDataFinancial.data[0].total_InsPayEst /
        accountsReceivablesDataFinancial.data[0].total_BalTotal) *
      100
    : 0;

  const PatinetRefund = accountsReceivablesDataFinancial?.data
    ? (accountsReceivablesDataFinancial.data[0].total_PatientOwes /
        accountsReceivablesDataFinancial.data[0].total_BalTotal) *
      100
    : 0;
  const totals =
    InsurenceArReportEnterpriseDataFinancial?.data?.totalsAndAverages;

  const percent0to30Finance = totals?.total_Total
    ? (totals.total_Ins0to30 / totals.total_Total) * 100
    : 0;

  const percent31to60Finance = totals?.total_Total
    ? (totals.total_Ins30to60 / totals.total_Total) * 100
    : 0;

  const percent61to90Finance = totals?.total_Total
    ? (totals.total_Ins60to90 / totals.total_Total) * 100
    : 0;

  const percentOver90Finance = totals?.total_Total
    ? (totals.total_InsOver90 / totals.total_Total) * 100
    : 0;
  const percentCurArPatient = totals?.total_Total
    ? (totals.total_InsOver90 / totals.total_Total) * 100
    : 0;

  const insuranceData = InsurenceArReportData?.data || [];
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
          : item.total
      ) || 0;
    return sum + value;
  }, 0);

  const roundedTotal = parseFloat(totalSum.toFixed(2));

  const totalPatientRefundHelpText = (
    <>
      <h5>Total Patient Refund – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> This KPI measures the total refund amount
        that is due back to patients.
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
        Total Patient Refund = (-50) + (-30) + (-20) = <strong>- $100</strong>
      </div>
    </>
  );

  const totalPatientARHelpText = (
    <>
      <h5>Total Patient AR – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> This KPI measures the total amount of
        money (in dollars) that patients owe to the dental office.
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
    </>
  );

  const totalInsuranceAR30_60_90HelpText = (
    <>
      <h5>Total Insurance AR (30, 60, 90 Days) – Help Guide</h5>

      <div style={{ marginTop: "4px" }}>
        <strong>Description:</strong> Accounts receivables in dollars due from
        insurance companies. This KPI represents the total amount of money (in
        dollars) expected to be received from insurance companies.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Categories:</strong>
      </div>
      <ul style={{ marginLeft: "16px", marginTop: "4px" }}>
        <li>
          <strong>30 Days:</strong> Total Insurance Outstanding due for 30 days
          or less.
        </li>
        <li>
          <strong>60 Days:</strong> Total Insurance Outstanding due for 31 to 60
          days.
        </li>
        <li>
          <strong>90 Days:</strong> Total Insurance Outstanding due for 61 to 90
          days.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
        <br />
        Total Insurance AR = Sum of all outstanding claim amounts from insurance
        companies.
      </div>

      <div style={{ marginTop: "8px" }}>
        This means adding up the amounts of all claims that have been submitted
        to insurance companies but have not yet been paid.
      </div>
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
  const onFinanceGrossHelpText = (
    <>
      <h5>Finance (Gross) – Help Guide</h5>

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
      <div style={{ marginTop: "8px" }}>
        <ul style={{ marginLeft: "16px" }}>
          <li>
            Filters all procedure records where <em>ProcStatus = 'C'</em>{" "}
            (Completed).
          </li>
          <li>
            Includes only procedures whose <em>ProcDate</em> falls within the
            selected date range.
          </li>
          <li>
            Sums the <em>ProcFee</em> values of these completed procedures.
          </li>
        </ul>
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Example Calculation:</strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        If three completed procedures within the selected time range have fees
        of:
        <br />- $100
        <br />- $200
        <br />- $150
      </div>
      <p>
        <strong>Finance (Gross) = $100 + $200 + $150 = $450</strong>
      </p>
    </>
  );
  const onFinanceAppointmentAdjHelpText = (
    <>
      <h5>Finance / Appointment (adj) – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This KPI is useful for evaluating how much adjusted production (i.e.,
        revenue after adjustments) is being generated per appointment over a
        specified time range. It helps assess the efficiency and revenue output
        of each scheduled appointment.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Definitions:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        <ul style={{ marginLeft: "16px" }}>
          <li>
            <strong>Adjusted Production:</strong> Revenue after accounting for
            adjustments such as discounts, write-offs, or non-billable
            procedures.
            <br />
            <em>
              Formula: Adjusted Production = Gross Production − Adjustments −
              Write-Offs + Credits
            </em>
          </li>
          <li>
            <strong>Total Appointments:</strong> The count of all completed or
            scheduled appointments within the selected date range.
          </li>
        </ul>
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Formula:</strong>
      </div>
      <p style={{ marginLeft: "16px" }}>
        Finance / Appointment (adj) = Adjusted Production ÷ Total Appointments
      </p>
    </>
  );
  const onCollectionsHelpText = (
    <>
      <h5>Collections – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This KPI tracks the total amount collected by the dental office within a
        selected time range. It includes all payments received directly from
        patients (via payment splits) and insurance reimbursements (via
        processed insurance claims).
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>KPI Calculation Explanation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        Collections are calculated by summing the following components:
        <ul style={{ marginLeft: "16px" }}>
          <li>
            <strong>Patient Payments:</strong> Payments collected directly from
            patients through payment splits (<em>SplitAmt</em>).
          </li>
          <li>
            <strong>Insurance Payments:</strong> Reimbursements received from
            insurance providers through processed claims (<em>InsPayAmt</em>).
          </li>
        </ul>
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Formula:</strong>
      </div>
      <p style={{ marginLeft: "16px" }}>
        Total Collections = Patient Payments (<em>SplitAmt</em>) + Insurance
        Payments (<em>InsPayAmt</em>)
      </p>

      <div style={{ marginTop: "8px" }}>
        <strong>Example:</strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        Patient Payments = $30,000
        <br />
        Insurance Payments = $20,000
        <br />
        <strong>Collections = $30,000 + $20,000 = $50,000</strong>
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Purpose:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        This KPI is vital for understanding actual cash inflow into the
        practice. It provides a clear view of financial performance and supports
        informed decisions related to budgeting, forecasting, and operational
        planning.
      </div>
    </>
  );
  const onCollectionRatioHelpText = (
    <>
      <h5>Collection Ratio – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        The Collection Ratio KPI measures how effectively the dental office is
        converting its Gross Production into actual cash inflows. It compares
        the total Collections against the Gross Production for a given time
        range.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>KPI Calculation Explanation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        The Collection Ratio is calculated by dividing:
        <ul style={{ marginLeft: "16px" }}>
          <li>
            <strong>Gross Production:</strong> The total revenue generated from
            all completed dental procedures within the selected time range
            before any adjustments, discounts, or write-offs.
          </li>
          <li>
            <strong>Collections:</strong> Total payments received by the office
            from patients (<em>via payment splits</em>) and insurance
            reimbursements (<em>via processed insurance claims</em>).
          </li>
        </ul>
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Formula:</strong>
      </div>
      <p style={{ marginLeft: "16px" }}>
        Collection Ratio = <em>( Gross Production ÷ Collections) × 100%</em>
      </p>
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

  const dueThisWeek = [
    {
      claimAge: "Current",
      overdue: "180",
      primaryEst: "957.54",
      secondaryEst: "1245",
      // deuSoon: "",
      // all: "xx",
    },
    {
      claimAge: "30days",
      overdue: "113",
      primaryEst: "9874.3",
      secondaryEst: "46875",
      // deuSoon: "",
      // all: "xx",
    },
    {
      claimAge: "60days",
      overdue: "87",
      primaryEst: "9654",
      secondaryEst: "5462.11",
      // deuSoon: "",
      // all: "xx",
    },
    {
      claimAge: "90-180 days",
      overdue: "128",
      primaryEst: "4578.6",
      secondaryEst: "9856.1",
      // deuSoon: "",
      // all: "xxxx",
    },
    {
      claimAge: "180-365 days",
      overdue: "96",
      primaryEst: "7845.2",
      secondaryEst: "12345.2",
      // deuSoon: "",
      // all: "xxxx",
    },
    {
      claimAge: "> 1Years",
      overdue: "20",
      primaryEst: "4562.3",
      secondaryEst: "4578.225",
      // deuSoon: "",
      // all: "xx",
    },
  ];
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const { isModalOpen, setIsModalOpen, msg, setMsg } = useContext(Context);
  const { FinancialBasic, isLoadingFinancialBasic } = useSelector(
    (state) => state.PracticeFinancial
  );

  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };
  const onSearch = (value) => console.log(value);

  // useEffect(() => {
  //    { window.location.pathname === "/dashboard/financial" && dispatch(fetchFinancialBasic({ startDate, endDate, inputFields })) }
  // }, [])

  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "firstName",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors head_td ">{params.value}</p>;
      },
    },
    {
      headerName: "Current",
      field: "email",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "30 Days",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    {
      headerName: "60 Days",
      field: "city",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "90 Days",
      field: "zipCode",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Due Now",
      field: "zipCode",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Last Seen",
      field: "zipCode",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Last Payment",
      field: "zipCode",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
  ]);

  const defaultColDef = {
    //  filter: true,
    //  sortable: true,
    //  floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
  };

  const onGridReady = (params) => {
    // gridApi = params.api;
    setRowData([]);
  };

  return (
    <>
      <div className="mt-3">
        <FilterDashboard />
        <Container className="dashboard_section">
          <div className="mb-3">
            <h5 className="text_color">Basics</h5>
            <Row className="justify-content-center mt-2">
              <Col lg={3} md={6} className="">
                <div className="p-3 mb-2   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                  <div className="w-100" style={{ minHeight: "7rem" }}>
                    <BsFillCalendar2CheckFill className="clock_icon dash_icon" />
                    <div className="d-flex justify-content-between my-3">
                      <strong className=" text_color">Gross</strong>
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
                                      helpMsg(onFinanceGrossHelpText)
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
                    <div className="mt-2">
                      <h4 className="d-flex justify-content-center amt_data mb-1">
                        {isLoadingFinancialBasic ? (
                          <Loader paramsHeight={4} imgSize={"60px"} />
                        ) : (
                          FinancialBasic?.gross?.toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD",
                          })
                        )}
                      </h4>
                    </div>
                  </div>
                </div>
              </Col>
              <Col lg={3} md={6} className="">
                <div className="p-3 mb-2   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                  <div className="w-100" style={{ minHeight: "7rem" }}>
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
                                      helpMsg(onFinanceAppointmentAdjHelpText)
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
                    <div className="mt-2">
                      <h4 className="d-flex justify-content-center amt_data mb-1">
                        {isLoadingFinancialBasic ? (
                          <Loader paramsHeight={4} imgSize={"60px"} />
                        ) : (
                          FinancialBasic?.adjusted?.toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD",
                          })
                        )}
                      </h4>
                    </div>
                  </div>
                </div>
              </Col>
              <Col lg={3} md={6} className="">
                <div className="p-3 mb-2   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                  <div className="w-100" style={{ minHeight: "7rem" }}>
                    <MdOutlineAttachMoney className="clock_icon dash_icon" />
                    <div className="d-flex justify-content-between my-3">
                      <strong className=" text_color">Collection</strong>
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
                                      helpMsg(onCollectionsHelpText)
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
                    <div className="mt-2">
                      <h4 className="d-flex justify-content-center amt_data mb-1">
                        {isLoadingFinancialBasic ? (
                          <Loader paramsHeight={4} imgSize={"60px"} />
                        ) : (
                          FinancialBasic?.collections?.toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD",
                          })
                        )}
                      </h4>
                    </div>
                  </div>
                </div>
              </Col>
              <Col lg={3} md={6} className="">
                <div className="p-3 mb-2   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                  <div className="w-100" style={{ minHeight: "7rem" }}>
                    <FaPercentage className="clock_icon dash_icon" />
                    <div className="d-flex justify-content-between my-3">
                      <strong className=" text_color">Collections %</strong>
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
                                      helpMsg(onCollectionRatioHelpText)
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
                    <div className="">
                      <h4 className="d-flex justify-content-center amt_data mb-1">
                        {isLoadingFinancialBasic ? (
                          <Loader paramsHeight={4} imgSize={"60px"} />
                        ) : (
                          (() => {
                            const gross = FinancialBasic?.gross ?? 0;
                            const collections =
                              FinancialBasic?.collections ?? 0;

                            // avoid division by 0
                            const ratio =
                              collections !== 0
                                ? (gross / collections) * 100
                                : 0;

                            return (
                              ratio.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              }) + "%"
                            );
                          })()
                        )}
                      </h4>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
          {/* -------------FINANCIAL-------------------------- */}
          <div className="mb-3">
            <h5 className="text_color">Financial</h5>
            <Row className="justify-content-center mt-2">
              <Col lg={4} md={6}>
                <div className="big_cards_card m-1 p-3 bg-white shadow-sm">
                  {/*card heading  */}
                  {/*end card heading  */}
                  {/* rounded progress  */}
                  <div className="border-bottom py-1 progress_card">
                    <div className="d-flex align-items-center justify-content-between px-2 ">
                      <p className="progress_heading  text_color text-center">
                        Collection Ratio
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
                                      helpMsg(onCollectionRatioHelpText)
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
                      <h4 className="amt_data">
                        {" "}
                        {isLoadingFinancialBasic ? (
                          <Loader paramsHeight={4} imgSize={"60px"} />
                        ) : (
                          (() => {
                            const gross = FinancialBasic?.gross ?? 0;
                            const collections =
                              FinancialBasic?.collections ?? 0;

                            // avoid division by 0
                            const ratio =
                              collections !== 0
                                ? (gross / collections) * 100
                                : 0;

                            return (
                              ratio.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              }) + "%"
                            );
                          })()
                        )}
                      </h4>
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
                  {/* rounded progress  */}
                  <div className="border-bottom py-1 progress_card">
                    <div className="d-flex align-items-center justify-content-between px-2 ">
                      <p className="progress_heading text_color text-center">
                        Adjustments
                      </p>
                      <Dropdown
                        placement="topRight"
                        className="mt-4"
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
                                        "Total Adjustments for the time range being viewed"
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
                      <h4 className="amt_data">
                        {isLoadingFinancialBasic ? (
                          <Loader paramsHeight={7} />
                        ) : (
                          <>
                            {" "}
                            {FinancialBasic?.totalAdj?.toLocaleString("en-US", {
                              style: "currency",
                              currency: "USD",
                            })}
                          </>
                        )}
                      </h4>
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
                      Adj Credits
                    </Col>
                    <Col xs={6} className="d-flex align-items-center">
                      {isLoadingFinancialBasic ? (
                        <Loader paramsHeight={2} imgSize={"25px"} />
                      ) : (
                        FinancialBasic?.adjCredits?.toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                        })
                      )}
                    </Col>
                  </Row>
                  <Row className="border-bottom py-2">
                    <Col xs={6} style={{ textAlign: "right" }}>
                      Adj Debits
                    </Col>
                    <Col xs={6} className="d-flex align-items-center">
                      {isLoadingFinancialBasic ? (
                        <Loader paramsHeight={2} imgSize={"25px"} />
                      ) : (
                        FinancialBasic?.adjDebits?.toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                        })
                      )}
                    </Col>
                  </Row>
                  <Row className="border-bottom py-2">
                    <Col xs={6} style={{ textAlign: "right" }}>
                      Collections
                    </Col>
                    <Col xs={6} className="d-flex align-items-center">
                      {isLoadingFinancialBasic ? (
                        <Loader paramsHeight={2} imgSize={"25px"} />
                      ) : (
                        FinancialBasic?.collections?.toLocaleString("en-US", {
                          style: "currency",
                          currency: "USD",
                        })
                      )}
                    </Col>
                  </Row>
                  <Row className="border-bottom py-2">
                    <Col xs={6} style={{ textAlign: "right" }}>
                      OTC Collections
                    </Col>
                    <Col xs={6} className="d-flex align-items-center">
                      XXX
                    </Col>
                  </Row>
                  <Row className="border-bottom py-2">
                    <Col xs={6} style={{ textAlign: "right" }}>
                      Other Collections
                    </Col>
                    <Col xs={6} className="d-flex align-items-center">
                      XXX
                    </Col>
                  </Row>
                  <Row className="border-bottom py-2">
                    <Col xs={6} style={{ textAlign: "right" }}>
                      Financed Collections
                    </Col>
                    <Col xs={6} className="d-flex align-items-center">
                      XXX
                    </Col>
                  </Row>
                </div>
              </Col>
              <Col lg={4} md={6}>
                <div className="big_cards_card mt-1 p-3 bg-white shadow-sm">
                  {/*card heading  */}
                  {/* <div className="d-flex px-2 justify-content-between ">
              <h6 className="font_bold">Accounts Receivables</h6>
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
            </div> */}
                  {/*end card heading  */}
                  {/* progress  */}
                  <div className="border-bottom py-1 progress_card">
                    <div className="d-flex align-items-center justify-content-between py-2 ">
                      <p className="progress_heading text_color">AR Days</p>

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
                        <BsThreeDots className="text_color hover_dots text-white" />
                      </Dropdown>
                    </div>
                    <div>
                      <span className="d-flex justify-content-center ">
                        {/* $<h4 className="amt_data">XXXX</h4> */}
                        <h4 className="amt_data">
                          {" "}
                          <strong className="mb-1 ">
                            {isLoadingaccountsReceivablesDataFinancial ? (
                              <Loader paramsHeight={10} />
                            ) : (
                              <>
                                {" "}
                                {accountsReceivablesDataFinancial?.data?.[0]
                                  ?.arDays || 0}
                              </>
                            )}
                          </strong>
                        </h4>
                      </span>

                      <ProgressBar
                        now={0}
                        label={`${0}%`}
                        className="mt-3"
                        style={{ height: "1rem", fontSize: "0.7rem" }}
                      />
                    </div>
                  </div>
                  {/* end progress  */}
                  {/* progresses  */}
                  <div className="border-bottom py-1 progress_card">
                    <div className="d-flex align-items-center justify-content-between py-2 ">
                      <p className="progress_heading text_color">
                        AR (Current)
                      </p>
                      <div
                        className={`mb-1 ${
                          accountsReceivablesDataFinancial?.data?.[0]
                            ?.total_BalTotal > 0
                            ? "cursors"
                            : ""
                        }`}
                        onClick={() => {
                          const totalBal =
                            accountsReceivablesDataFinancial?.data?.[0]
                              ?.total_BalTotal || 0;
                          if (totalBal > 0) {
                            setARurrentShow(true);
                          }
                        }}
                      >
                        {isLoadingaccountsReceivablesDataFinancial ? (
                          <Loader paramsHeight={10} />
                        ) : (
                          <>
                            {(
                              accountsReceivablesDataFinancial?.data?.[0]
                                ?.total_BalTotal || 0
                            ).toFixed(2)}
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
                              {
                                label: <span>Add to Home Page</span>,
                                key: "1",
                              },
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

                  <Row className="border-bottom  py-1 d-flex align-items-center hover-row">
                    <Col xs={6} className="px-3">
                      AR Ratio
                    </Col>
                    <Col xs={3} className="text-center ">
                      <span>
                        {isLoadingaccountsReceivablesDataFinancial ? (
                          <Loader paramsHeight={4} imgSize="40px" />
                        ) : (
                          <>
                            {accountsReceivablesDataFinancial?.data?.[0]
                              ?.arRatio || 0}{" "}
                            %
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
                                        helpMsg(totalArRatioHelpTextKpi)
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
                  <Row className="border-bottom  py-1 d-flex align-items-center hover-row">
                    <Col xs={6} className="px-3">
                      Total AR
                    </Col>
                    <Col xs={3} className="text-center ">
                      <span>
                        {isLoadingaccountsReceivablesDataFinancial ? (
                          <Loader paramsHeight={4} imgSize="40px" />
                        ) : (
                          <>
                            $
                            {accountsReceivablesDataFinancial?.data?.[0]
                              ? Number(
                                  accountsReceivablesDataFinancial.data[0]
                                    .total_BalTotal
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
                  <Row className="border-bottom  py-1 d-flex align-items-center hover-row">
                    <Col xs={6} className="px-3">
                      Insurance AR
                    </Col>
                    <Col xs={3} className="text-center">
                      <span
                        onClick={() => setInsurenceARShow(true)}
                        className="cursors"
                      >
                        {isLoadingInsurenceArReportEnterpriseFinancial ? (
                          <Loader paramsHeight={4} imgSize="40px" />
                        ) : (
                          <>
                            ${totalsAndAverages?.total_Total?.toFixed(2) || 0}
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
                  <Row className="border-bottom  py-1 d-flex align-items-center hover-row">
                    <Col xs={6} className="px-3">
                      Patient AR
                    </Col>
                    <Col xs={3} className="text-center ">
                      <span
                        onClick={() => setPatientARurrentShow(true)}
                        className="cursors"
                      >
                        {isLoadingaccountsReceivablesDataFinancial ? (
                          <Loader paramsHeight={4} imgSize="40px" />
                        ) : (
                          <>
                            $
                            {(
                              accountsReceivablesDataFinancial?.data?.[0]
                                ?.total_InsPayEst || 0
                            ).toFixed(2)}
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
                  <Row className="border-bottom  py-1 d-flex align-items-center hover-row">
                    <Col xs={6} className="px-3">
                      Patient Credits
                    </Col>
                    <Col xs={3} className="text-center ">
                      <span
                        onClick={() => setPatientcraeditShow(true)}
                        className="cursors"
                      >
                        {isLoadingaccountsReceivablesDataFinancial ? (
                          <Loader paramsHeight={4} imgSize="40px" />
                        ) : (
                          <>
                            $
                            {accountsReceivablesDataFinancial?.data?.[0]
                              ? Number(
                                  accountsReceivablesDataFinancial.data[0]
                                    .total_PatientOwes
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
                  <div style={{ height: "74px" }} />
                </div>
              </Col>
              <Col lg={4} md={6}>
                <div className="big_cards_card m-1 p-3 bg-white shadow-sm">
                  {/*card heading  */}
                  {/*end card heading  */}
                  {/* rounded progress  */}
                  <div className="border-bottom py-1 progress_card">
                    {/* <div className="d-flex align-items-center justify-content-between px-2 ">
                      <p className="progress_heading  text_color text-center">
                        AR(Insurance)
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
                                        "Total AR(Insurance) for the time range being viewed"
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
                    </div> */}
                    <div className="d-flex align-items-center justify-content-between py-2 ">
                      <p className="progress_heading text_color">
                        AR(Insurance)
                      </p>
                      <span
                        onClick={() => setInsurenceARShow(true)}
                        className="cursors"
                      >
                        {isLoadingInsurenceArReportEnterpriseFinancial ? (
                          <Loader paramsHeight={10} />
                        ) : (
                          <>{totalsAndAverages?.total_Total?.toFixed(2) || 0}</>
                        )}
                      </span>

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
                                      helpMsg(totalInsuranceAR30_60_90HelpText)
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
                        percent={
                          InsurenceArReportEnterpriseDataFinancial?.data
                            ?.totalsAndAverages.total_Ins0to30 / 10000
                        }
                        width={60}
                        gapDegree={180}
                        strokeColor="rgb(69, 210, 185)"
                        format={() =>
                          `${
                            totals?.total_Ins0to30
                              ? (totals.total_Ins0to30 / 10000).toFixed(1)
                              : 0
                          }k`
                        }
                      />
                    </div>

                    <div className="d-flex align-items-center">
                      <span className="mr-2">30Days</span>
                      <Progress
                        percent={
                          InsurenceArReportEnterpriseDataFinancial?.data
                            ?.totalsAndAverages.total_Ins30to60 / 10000
                        }
                        format={() =>
                          `${
                            totals?.total_Ins30to60
                              ? (totals.total_Ins30to60 / 10000).toFixed(1)
                              : 0
                          }k`
                        }
                        width={60}
                        gapDegree={180}
                        strokeColor="rgb(69, 210, 185)"
                      />
                    </div>

                    <div className="d-flex align-items-center">
                      <span className="mr-2">60Days</span>
                      <Progress
                        percent={
                          InsurenceArReportEnterpriseDataFinancial?.data
                            ?.totalsAndAverages.total_Ins60to90 / 10000
                        }
                        format={() =>
                          `${
                            totals?.total_Ins60to90
                              ? (totals.total_Ins60to90 / 10000).toFixed(1)
                              : 0
                          }k`
                        }
                        width={60}
                        gapDegree={180}
                        strokeColor="rgb(69, 210, 185)"
                      />
                    </div>

                    <div className="d-flex align-items-center">
                      <span className="mr-2">90Days</span>
                      <Progress
                        percent={
                          InsurenceArReportEnterpriseDataFinancial?.data
                            ?.totalsAndAverages.total_InsOver90 / 10000
                        }
                        size="small"
                        format={() =>
                          `${
                            totals?.total_InsOver90
                              ? (totals.total_InsOver90 / 10000).toFixed(1)
                              : 0
                          }k`
                        }
                        width={60}
                        gapDegree={180}
                        strokeColor="rgb(69, 210, 185)"
                      />
                    </div>
                  </div>
                  {/* end rounded progress  */}
                  {/* rounded progress  */}
                  <div className=" py-1 progress_card">
                    <div className="d-flex align-items-center justify-content-between py-2 ">
                      <p className="progress_heading text_color">AR(Patient)</p>
                      <span>
                        {isLoadingaccountsReceivablesDataFinancial ? (
                          <Loader paramsHeight={4} imgSize="40px" />
                        ) : (
                          <>
                            {(
                              accountsReceivablesDataFinancial?.data?.[0]
                                ?.total_InsPayEst || 0
                            ).toFixed(2)}
                          </>
                        )}
                      </span>
                      <Dropdown
                        placement="topRight"
                        // className="mt-4"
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
                                      helpMsg(totalPatientARHelpText)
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
                    <div className="d-flex align-items-center border-bottom ">
                      <span className="mr-2">Current</span>
                      <Progress
                        percent={
                          accountsReceivablesDataFinancial?.data?.[0]
                            ?.total_InsPayEst / 1000
                        }
                        width={60}
                        gapDegree={180}
                        strokeColor="rgb(69, 210, 185)"
                        format={() =>
                          `${
                            accountsReceivablesDataFinancial?.data
                              ? (
                                  accountsReceivablesDataFinancial?.data?.[0]
                                    ?.total_InsPayEst / 1000
                                ).toFixed(1)
                              : 0
                          }k`
                        }
                      />
                    </div>
                  </div>
                  <div className=" py-1 progress_card">
                    <div className="d-flex align-items-center justify-content-between py-2 ">
                      <p className="progress_heading text_color">
                        Patient Refunds
                      </p>
                      <span>
                        {isLoadingaccountsReceivablesDataFinancial ? (
                          <Loader paramsHeight={4} imgSize="40px" />
                        ) : (
                          <>
                            {accountsReceivablesDataFinancial?.data
                              ? Number(
                                  accountsReceivablesDataFinancial.data[0]
                                    .total_PatientOwes
                                ).toFixed(2)
                              : "0.00"}
                          </>
                        )}
                      </span>
                      <Dropdown
                        placement="topRight"
                        // className="mt-4"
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
                                      helpMsg(totalPatientRefundHelpText)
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

                    <div className="d-flex align-items-center border-bottom ">
                      <span className="mr-2">Current</span>
                      <Progress
                        percent={
                          accountsReceivablesDataFinancial?.data?.[0]
                            ?.total_PatientOwes / 1000
                        }
                        width={60}
                        gapDegree={180}
                        strokeColor="rgb(69, 210, 185)"
                        format={() =>
                          `${
                            accountsReceivablesDataFinancial?.data
                              ? (
                                  accountsReceivablesDataFinancial?.data?.[0]
                                    ?.total_PatientOwes / 10000
                                ).toFixed(1)
                              : 0
                          }k`
                        }
                      />
                    </div>
                  </div>

                  <div style={{ height: "200px" }}></div>
                  {/* end rounded progress  */}
                  {/* <Row className="border-bottom py-2">
                    <Col xs={6} style={{ textAlign: "right" }}>
                      AR Ratio
                    </Col>
                    <Col xs={6}>XXX</Col>
                  </Row>
                  <Row className="border-bottom py-2">
                    <Col xs={6} style={{ textAlign: "right" }}>
                      Total Ratio
                    </Col>
                    <Col xs={6}>XX%</Col>
                  </Row>
                  <Row className="border-bottom py-2">
                    <Col xs={6} style={{ textAlign: "right" }}>
                      Insurance
                    </Col>
                    <Col xs={6}>$XXX</Col>
                  </Row>
                  <Row className="border-bottom py-2">
                    <Col xs={6} style={{ textAlign: "right" }}>
                      Patient AR
                    </Col>
                    <Col xs={6}>XXX</Col>
                  </Row>
                  <Row className="border-bottom py-2">
                    <Col xs={6} style={{ textAlign: "right" }}>
                      Patient Credits
                    </Col>
                    <Col xs={6}>XX%</Col>
                  </Row>
                  <Row className="border-bottom py-2">
                    <Col xs={6} style={{ textAlign: "right" }}>
                      Insurance Over 90
                    </Col>
                    <Col xs={6}>$XXX</Col>
                  </Row> */}
                </div>
              </Col>
            </Row>
          </div>
          {/* ----------------------AR DETAIL--------------------------- */}
          <div className="mb-3">
            <h5 className="text_color">AR Detail</h5>
            <Card className="p-3 mt-2">
              <strong className="mb-3">AR Detail Negative Balances only</strong>
              <div className="d-flex justify-content-between">
                <Dropdown
                  placement="rightTop"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Campaigns</span>, key: "0" },
                        { label: <span>Tasks</span>, key: "1" },
                      ]}
                    />
                  )}
                >
                  <Button className="addOne mb-2" style={{ width: "115px" }}>
                    <strong>Create +</strong>
                  </Button>
                </Dropdown>
                <div className="search_wrapper">
                  <Search
                    placeholder="input search text search_financial"
                    onSearch={onSearch}
                  />
                </div>
              </div>
              <div
                className="ag-theme-alpine mt-1"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
              >
                <AgGridReact
                  ref={gridRef}
                  rowData={rowData}
                  columnDefs={columnDefs}
                  defaultColDef={defaultColDef}
                  animateRows={true}
                  rowSelection="multiple"
                  onGridReady={onGridReady}
                  enableBrowserTooltips={true}
                  pagination={true}
                  paginationPageSize={50}
                  debounceVerticalScrollbar={true}
                  // paginationAutoPageSize={true}
                />
              </div>
            </Card>
          </div>
          {/* ------------------------Claims Data------------------------ */}
          <div className="mb-3">
            <h5 className="text_color">Claims Data</h5>
            <div className="open_claims_wrapper">
              {" "}
              <Card className="p-3 mt-2">
                <strong className="mb-3">Open Claims Avg Age</strong>
                <div className="d-flex justify-content-between">
                  <div className="financial_text">
                    <h5 className=" text_color">Open Claims Avg Age</h5>
                    <h5 className="text-center">104</h5>
                    <ProgressBar
                      now={75}
                      label={`${75}%`}
                      className="my-2"
                      style={{ height: "0.6rem" }}
                    />
                  </div>
                  <div className="financial_text">
                    <h5 className=" text_color">No. of Open Claims </h5>
                    <h5 className="text-center">615</h5>
                    <ProgressBar
                      now={75}
                      label={`${75}%`}
                      className="my-2"
                      style={{ height: "0.6rem" }}
                    />
                  </div>
                  <div style={{ width: "50%" }} className="financial_text">
                    <h5 className=" text_color">Open Claims Summary</h5>
                    {/* <h5 className='text-center'>615</h5> */}
                    <Table
                      responsive="sm"
                      className="mt-3"
                      style={{ color: "#1b2a55", width: "100%" }}
                    >
                      <thead
                        className="table_head"
                        style={{
                          backgroundColor: "#e0e1e5",
                          border: "none !impotent",
                        }}
                      >
                        <tr>
                          <th>Claims Age</th>
                          <th>#</th>
                          <th>Primary Est</th>
                          <th>Secondary Est</th>
                          {/* <th>Due Soon</th>
                                 <th>All</th> */}
                        </tr>
                      </thead>
                      <tbody>
                        {dueThisWeek?.map((e, indx) => (
                          <tr key={indx}>
                            <td>{e.claimAge}</td>
                            <td>{e.overdue}</td>
                            <td>{e.primaryEst}</td>
                            <td>{e.secondaryEst}</td>
                            {/* {/* <td>{e.deuSoon}</td> */}
                            {/* <td>{e.all}</td> */}
                          </tr>
                        ))}
                        <tr style={{ fontWeight: "bold" }}>
                          <td>Totals</td>
                          <td>xxxx</td>
                          <td>xxxx</td>
                          <td>xxxx</td>
                        </tr>
                      </tbody>
                    </Table>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-3 mt-2">
              <strong className="mb-3">Open Claims Avg Age</strong>
              <div
                className="d-flex justify-content-between"
                style={{ width: "50%" }}
              >
                <div className="financial_text">
                  <h5 className=" text_color">Unsubmitted</h5>
                  <h5 className="text-center">63</h5>
                  <ProgressBar
                    now={75}
                    label={`${75}%`}
                    className="my-2"
                    style={{ height: "0.6rem" }}
                  />
                </div>
                <div className="financial_text">
                  <h5 className=" text_color">Unsubmitted $</h5>
                  <h5 className="text-center">$4163</h5>
                  <ProgressBar
                    now={75}
                    label={`${75}%`}
                    className="my-2"
                    style={{ height: "0.6rem" }}
                  />
                </div>
              </div>
              <div className="d-flex justify-content-between mt-4">
                <Dropdown
                  placement="rightTop"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Campaigns</span>, key: "0" },
                        { label: <span>Tasks</span>, key: "1" },
                      ]}
                    />
                  )}
                >
                  <Button className="addOne mb-2" style={{ width: "115px" }}>
                    <strong>Create +</strong>
                  </Button>
                </Dropdown>
                <div className="search_wrapper">
                  <Search
                    placeholder="input search text search_financial"
                    onSearch={onSearch}
                  />
                </div>
              </div>
              <div
                className="ag-theme-alpine mt-1"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
              >
                <AgGridReact
                  ref={gridRef}
                  rowData={rowData}
                  columnDefs={columnDefs}
                  defaultColDef={defaultColDef}
                  animateRows={true}
                  rowSelection="multiple"
                  onGridReady={onGridReady}
                  enableBrowserTooltips={true}
                  pagination={true}
                  paginationPageSize={50}
                  debounceVerticalScrollbar={true}
                  // paginationAutoPageSize={true}
                />
              </div>
            </Card>
          </div>
        </Container>
      </div>
      <Help
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        msg={msg}
      />
      <ARurrentModalFinance
        ARurrentShow={ARurrentShow}
        setARurrentShow={setARurrentShow}
      />
      <InsurenceArModalfinancial
        setInsurenceARShow={setInsurenceARShow}
        InsurenceARShow={InsurenceARShow}
      />
      <PatientcraeditModal
        setPatientcraeditShow={setPatientcraeditShow}
        patientcraedittShow={patientcraedittShow}
      />
      <PatientArModal
        setPatientARurrentShow={setPatientARurrentShow}
        patientARurrentShow={patientARurrentShow}
      />
    </>
  );
};

export default Financial;
