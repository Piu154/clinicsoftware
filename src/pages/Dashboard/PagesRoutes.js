import React, { useContext, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { Context } from "../../components/common/AppCentralisedDataStore";
// import ProductionLeaderBoard from './Payments/ProductionLeaderBoard';
import { useSelector } from "react-redux";

import TreatmentCoordinator from "./PracticeIQ/RoleBased/TreatmentCoordinator";
import { Loader } from "../../UI/Loader/Loader";

import AddEditEmailTemplate from "./EmailTemplate/AddEditEmailTemplate";
import TreatmentIQ from "./RevenueIQ/TreatMentIQ";
import TestSMS from "./setting/GHL/TestSMS";
import Activity from "./Activity/Activity";
import { lazyWithTracking } from "../../lazyWithRetry";
import Patient_Mix from "../../components/appt/Insurance/Patient_Mix";
import AdminListReport from "./Payments/AdminListReport";
import EnterPriseViewReport from "./Payments/EnterpriseView";
import OnlineForms from "./Payments/OnlineForms";
import PatientFollowUp from "./PracticeIQ/PatientFollowUp";
import InsuranceNPs from "./others/Insurance/Insurance-NPs";
import PatientReport from "./PatientRport";

const TraetmentCoordinator = lazyWithTracking(
  () =>
    import(
      /* webpackPrefetch: true */ "./TreatementCoOrdinator/TraetmentCoordinator"
    ),
  "TraetmentCoordinator",
  "./TreatementCoOrdinator/TraetmentCoordinator",
);

const ProductionLeaderBoard = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./Payments/Production Leaderboard"),
  "ProductionLeaderBoard",
  "./Payments/Production Leaderboard",
);

const Logout = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "../../components/Auth/Logout"),
  "Logout",
  "../../components/Auth/Logout",
);

const BookingReport = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./Payments/Booking Report"),
  "BookingReport",
  "./Payments/Booking Report",
);

const Availability = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./availability"),
  "Availability",
  "./availability",
);

const Organizations = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./Organizations"),
  "Organizations",
  "./Organizations",
);

const Clinics = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./Clinics"),
  "Clinics",
  "./Clinics",
);

const DataSync = lazyWithTracking(
  () => import("./dataSync/DataSync"),
  "DataSync",
  "./dataSync/DataSync",
);

const GoalSettings = lazyWithTracking(
  () => import("./goalSettings/GoalSettings"),
  "GoalSettings",
  "./goalSettings/GoalSettings",
);

const Appointment = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./AppointmentList"),
  "Appointment",
  "./AppointmentList",
);

const Schedule = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./schedule"),
  "Schedule",
  "./schedule",
);

const Patients = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./patients"),
  "Patients",
  "./patients",
);

const Users = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./users"),
  "Users",
  "./users",
);

const Roles = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./roles"),
  "Roles",
  "./roles",
);

const SMSTemplate = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./SmsTemplate"),
  "SMSTemplate",
  "./SmsTemplate",
);

const EmailTemplate = lazyWithTracking(
  () => import("./EmailTemplate/EmailTemplate"),
  "EmailTemplate",
  "./EmailTemplate/EmailTemplate",
);

const Tags = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "../../pages/tags/MasterTags"),
  "Tags",
  "../../pages/tags/MasterTags",
);

const Employees = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./masters/Employees"),
  "Employees",
  "./masters/Employees",
);

const Payments = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./Payments"),
  "Payments",
  "./Payments",
);

const AdminReport = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./Payments/AdminReport"),
  "AdminReport",
  "./Payments/AdminReport",
);

const PlReport = lazyWithTracking(
  () => import("./Payments/MonthlyPlReport"),
  "PlReport",
  "./Payments/MonthlyPlReport",
);

const EmployeeAdminReport = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./Payments/EmployeeProdVal"),
  "EmployeeAdminReport",
  "./Payments/EmployeeProdVal",
);

const PatientDetails = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./patients/PatientDetails"),
  "PatientDetails",
  "./patients/PatientDetails",
);

const ServiceCodeSetting = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./setting/ServiceCodeSetting"),
  "ServiceCodeSetting",
  "./setting/ServiceCodeSetting",
);

const KPISetting = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./setting/KPISetting"),
  "KPISetting",
  "./setting/KPISetting",
);

const GHLContact = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./setting/GHL/GHLContact"),
  "GHLContact",
  "./setting/GHL/GHLContact",
);

const ProviderHours = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./setting/ProviderHours"),
  "ProviderHours",
  "./setting/ProviderHours",
);

const ProviderHoursWorked = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./setting/ProviderHoursWorked"),
  "ProviderHoursWorked",
  "./setting/ProviderHoursWorked",
);

///RevenueIQ Tabs
/// RevenueIQ Tabs
const RevenueIQ = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/Summary"),
  "RevenueIQ",
  "./RevenueIQ/Summary",
);

const CancelledAppointment = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/CancelledAppointment"),
  "CancelledAppointment",
  "./RevenueIQ/CancelledAppointment",
);

const PatientFinder = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/PatientFinder"),
  "PatientFinder",
  "./RevenueIQ/PatientFinder",
);

const Performance = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/Performance"),
  "Performance",
  "./RevenueIQ/Performance",
);

const Preappointments = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/Preappointments"),
  "Preappointments",
  "./RevenueIQ/Preappointments",
);

const Reactivation = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/Reactivation"),
  "Reactivation",
  "./RevenueIQ/Reactivation",
);

const Recall = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/Recall"),
  "Recall",
  "./RevenueIQ/Recall",
);

const Treatment = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/Treatmentt"),
  "Treatment",
  "./RevenueIQ/Treatmentt",
);

const AutoTaskSettings = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/AutoTaskSettings"),
  "AutoTaskSettings",
  "./RevenueIQ/AutoTaskSettings",
);

const FollowUpCampaigns = lazyWithTracking(
  () =>
    import(
      /* webpackPrefetch: true */ "./RevenueIQ/Campaign/FollowUpCampaigns"
    ),
  "FollowUpCampaigns",
  "./RevenueIQ/Campaign/FollowUpCampaigns",
);

const CampaignEdit = lazyWithTracking(
  () =>
    import(/* webpackPrefetch: true */ "./RevenueIQ/Campaign/CampaignEditPage"),
  "CampaignEdit",
  "./RevenueIQ/Campaign/CampaignEditPage",
);

const Claims = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "../Dashboard/others/Claims/Claim"),
  "Claims",
  "../Dashboard/others/Claims/Claim",
);

const ClaimsDetails = lazyWithTracking(
  () =>
    import(
      /* webpackPrefetch: true */ "../Dashboard/others/Claims/ClaimsDetails"
    ),
  "ClaimsDetails",
  "../Dashboard/others/Claims/ClaimsDetails",
);

/// PracticeIQ Tabs
const DashboardHome = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/index"),
  "DashboardHome",
  "./PracticeIQ/index",
);

const Financial = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/Financial"),
  "Financial",
  "./PracticeIQ/Financial",
);

const Doctor = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/Doctor"),
  "Doctor",
  "./PracticeIQ/Doctor",
);

const Hygienists = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/Hygienists"),
  "Hygienists",
  "./PracticeIQ/Hygienists",
);

const Enterprise = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./EnterPrise/EnterPrise"),
  "Enterprise",
  "./EnterPrise/EnterPrise",
);

const EnterpriseAr = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./EnterPrise/EnterpriseAr"),
  "EnterpriseAr",
  "./EnterPrise/EnterpriseAr",
);

const CollectionReport = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./EnterPrise/CollectionReport"),
  "CollectionReport",
  "./EnterPrise/CollectionReport",
);

const EnterprisePaymentReport = lazyWithTracking(
  () =>
    import(/* webpackPrefetch: true */ "./EnterPrise/EnterprisePaymentReport"),
  "EnterprisePaymentReport",
  "./EnterPrise/EnterprisePaymentReport",
);

const TagPerformence = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./EnterPrise/TagPerformence"),
  "TagPerformence",
  "./EnterPrise/TagPerformence",
);

const Doctors = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./Doctor/Doctor"),
  "Doctors",
  "./Doctor/Doctor",
);

const Home = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/YourDashBoard/index"),
  "Home",
  "./PracticeIQ/YourDashBoard/index",
);

const RoleBased = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/RoleBased"),
  "RoleBased",
  "./PracticeIQ/RoleBased",
);

const Advanced = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/Advanced"),
  "Advanced",
  "./PracticeIQ/Advanced",
);

const DashboardLib = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/DashboardLib"),
  "DashboardLib",
  "./PracticeIQ/DashboardLib",
);

const CustomDashboard = lazyWithTracking(
  () =>
    import(
      /* webpackPrefetch: true */ "./PracticeIQ/CustomDashBoards/CustomDashboard"
    ),
  "CustomDashboard",
  "./PracticeIQ/CustomDashBoards/CustomDashboard",
);

/// Sub-Tabs
const Revenue = lazyWithTracking(
  () => import("./others/Revenue"),
  "Revenue",
  "./others/Revenue",
);

const Payment = lazyWithTracking(
  () => import("./others/payment"),
  "Payment",
  "./others/payment",
);

const Insurance = lazyWithTracking(
  () => import("./others/Insurance"),
  "Insurance",
  "./others/Insurance",
);

const Tasks = lazyWithTracking(
  () => import("./others/tasks"),
  "Tasks",
  "./others/tasks",
);

const Huddle = lazyWithTracking(
  () => import("./others/huddle"),
  "Huddle",
  "./others/huddle",
);

const CallLogs = lazyWithTracking(
  () => import("./others/callLogs"),
  "CallLogs",
  "./others/callLogs",
);

const Contacts = lazyWithTracking(
  () => import("./others/contacts"),
  "Contacts",
  "./others/contacts",
);

const Opportunities = lazyWithTracking(
  () => import("./others/oppotunities"),
  "Opportunities",
  "./others/oppotunities",
);

const Analytics = lazyWithTracking(
  () => import("./others/analytics"),
  "Analytics",
  "./others/analytics",
);

const Analytics2 = lazyWithTracking(
  () => import("./others/analytics2"),
  "Analytics2",
  "./others/analytics2",
);

// const Forms = lazyWithTracking(
//   () => import("./others/forms"),
//   "Forms",
//   "./others/forms",
// );

const Reputation = lazyWithTracking(
  () => import("./others/reputation"),
  "Reputation",
  "./others/reputation",
);

const MarketingIQ = lazyWithTracking(
  () => import("./others/marketing/index"),
  "MarketingIQ",
  "./others/marketing/index",
);

const PhoneIQ = lazyWithTracking(
  () => import("./others/phoneIQ"),
  "PhoneIQ",
  "./others/phoneIQ",
);

const Role = lazyWithTracking(
  () => import("./roles/RoleAccess"),
  "Role",
  "./roles/RoleAccess",
);

const Exception = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./Exception/Exception"),
  "Exception",
  "./Exception/Exception",
);

const PaymentDetails = lazyWithTracking(
  () => import(/* webpackPrefetch: true */ "./Payments/PaymentDetails"),
  "PaymentDetails",
  "./Payments/PaymentDetails",
);

// EnterPrisePaymentDetails
const EnterPrisePaymentDetails = lazyWithTracking(
  () =>
    import(/* webpackPrefetch: true */ "./Payments/EnterPrisePaymentDetails"),
  "EnterPrisePaymentDetails",
  "./Payments/EnterPrisePaymentDetails",
);

const EnterPrisePaymentReportByPaymentSource = lazyWithTracking(
  () =>
    import(
      /* webpackPrefetch: true */ "./Payments/EnterPrisePaymentReportByPaymentSource"
    ),
  "EnterPrisePaymentReportByPaymentSource",
  "./Payments/EnterPrisePaymentReportByPaymentSource",
);

const CollectionReportDetails = lazyWithTracking(
  () =>
    import(/* webpackPrefetch: true */ "./Payments/CollectionReportDetails"),
  "CollectionReportDetails",
  "./Payments/CollectionReportDetails",
);

const UserAudit = lazyWithTracking(
  () => import("./users/UserAudit"),
  "UserAudit",
  "./users/UserAudit",
);

const MarketingRoi = lazyWithTracking(
  () => import("./others/marketingRoi"),
  "MarketingRoi",
  "./others/marketingRoi",
);

const PagesRoutes = () => {
  const { selectedCustomDashboard } = useContext(Context);
  const { userName } = useSelector((state) => state.OtpSlices);
  return (
    <div>
      <Routes>
        {/* <Route exact path="/" element={<DashboardHome />} /> */}
        <Route
          exact
          path="/PracticeIQ"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <DashboardHome />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Patient_Mix"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Patient_Mix />
            </Suspense>
          }
        />
        <Route
          path="logout"
          element={
            <Suspense
              fallback={
                <div>
                  {" "}
                  <Loader />
                </div>
              }
            >
              <Logout />
            </Suspense>
          }
        />
        <Route
          exact
          path={`/${selectedCustomDashboard?.name
            .replace(/\s+/g, "-")
            .toLowerCase()}`}
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <CustomDashboard />
            </Suspense>
          }
        />
        {/* <Route path="revenue" element={<Revenue />} /> */}
        <Route
          exact
          path="/Call_Logs"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <CallLogs />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Contacts"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Contacts />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Analytics2"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Analytics2 />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Analytics"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Analytics />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Opportunities"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Opportunities />
            </Suspense>
          }
        />
        <Route
          exact
          path="/revenue"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Revenue />
            </Suspense>
          }
        />
        {/* <Route path="phone" element={<PhoneIQ />} /> */}
        <Route
          exact
          path="/phone"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <PhoneIQ />
            </Suspense>
          }
        />
        {/* <Route path="marketing" element={<MarketingIQ />} /> */}
        <Route
          exact
          path="/marketing"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <MarketingIQ />
            </Suspense>
          }
        />

        {/* <Route path="marketingRoi" element={<MarketingRoi />} /> */}
        <Route
          exact
          path="/marketingRoi"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <MarketingRoi />
            </Suspense>
          }
        />
        {/* <Route path="reputation" element={<Reputation />} /> */}
        <Route
          exact
          path="/reputation"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Reputation />
            </Suspense>
          }
        />

        <Route
          exact
          path="/huddle"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Huddle />
            </Suspense>
          }
        />

        {/* <Route path="insurance" element={<Insurance />} /> */}
        <Route
          exact
          path="/insurance"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Insurance />
            </Suspense>
          }
        />
          <Route
          exact
          path="/Insurance-NPs"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <InsuranceNPs />
            </Suspense>
          }
        />
        {/* <Route path="payment" element={<Payment />} /> */}
        <Route
          exact
          path="/payment"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Payment />
            </Suspense>
          }
        />
        {/* <Route path="updateForms" element={<updateForms />} /> */}
        <Route
          exact
          path="/Service-codes"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <ServiceCodeSetting />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Test-sms"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <TestSMS />
            </Suspense>
          }
        />
        {/* <Route path="setting" element={<Setting />} /> */}
        <Route
          exact
          path="/KPI-settings"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <KPISetting />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Provider-Hours"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <ProviderHours />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Provider-Hours-Worked"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <ProviderHoursWorked />
            </Suspense>
          }
        />
        <Route
          exact
          path="/GHL-Contact"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <GHLContact />
            </Suspense>
          }
        />
        {/* <Route path="tasks" element={<Tasks />} /> */}
        <Route
          exact
          path="/tasks"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Tasks />
            </Suspense>
          }
        />
        {/* <Route path="organizations" element={<Organizations />} /> */}
        <Route
          exact
          path="/organizations"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Organizations />
            </Suspense>
          }
        />
        {/* <Route path="clinics" element={<Clinics />} /> */}
        <Route
          exact
          path="/clinics"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Clinics />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Data-Sync"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <DataSync />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Goal-Settings"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <GoalSettings />
            </Suspense>
          }
        ></Route>
        <Route
          exact
          path="/Activity"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Activity />
            </Suspense>
          }
        ></Route>
        {/* <Route path="appointments" element={<Appointment />} /> */}
        <Route
          exact
          path="/appointments"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Appointment />
            </Suspense>
          }
        />
        {/* <Route path="patients" element={<Patients />} /> */}
        <Route
          exact
          path="/patients"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Patients />
            </Suspense>
          }
        />
         <Route
          exact
          path="/patient-report"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <PatientReport />
            </Suspense>
          }
        />
        {/* <Route path="/patient-Details" element={<PatientDetails />} /> */}
        <Route
          exact
          path="/patients/patient-Details"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <PatientDetails />
            </Suspense>
          }
        />
        {/* <Route path="availability" element={<Availability />} /> */}
        <Route
          exact
          path="/availability"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Availability />
            </Suspense>
          }
        />
        {/* <Route path="/SMS_Template" element={<SMSTemplate />} /> */}
        <Route
          exact
          path="/SMS-Templates"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <SMSTemplate />
            </Suspense>
          }
        />
        <Route
          exact
          path="/EMAIL-Templates"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <EmailTemplate />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Tags"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Tags />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Treatment-Coordinator"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <TraetmentCoordinator />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Employees"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Employees />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Doctor-Dashboard"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Doctors />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Enterprise-Dashboard"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Enterprise />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Enterprise-Dashboard(Ar)"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <EnterpriseAr />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Collection-Report"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <CollectionReport />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Enterprise-Payment-Report"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <EnterprisePaymentReport />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Tag-Performance"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <TagPerformence />
            </Suspense>
          }
        />
        {/* <Route path="users" element={<Users />} /> */}
        <Route
          exact
          path="/users"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Users />
            </Suspense>
          }
        />
        {userName[
          "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
        ] == "dentalinfotech94@gmail.com" && (
          <Route
            exact
            path="/Exceptions"
            element={
              <Suspense
                fallback={
                  <div>
                    <Loader />
                  </div>
                }
              >
                <Exception />
              </Suspense>
            }
          />
        )}

        {/* <Route path="roles" element={<Roles />} /> */}
        <Route
          exact
          path="/roles"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Roles />
            </Suspense>
          }
        />
        {/* <Route path="scheduler" element={<Schedule />} /> */}
        <Route
          exact
          path="/scheduler"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Schedule />
            </Suspense>
          }
        />
        {/* <Route path="/role_Access" element={<Role />} /> */}
        <Route
          exact
          path="/roles/role-Access"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Role />
            </Suspense>
          }
        />
        {/* <Route path="/payments" element={<Payments />} /> */}
        <Route
          exact
          path="/payments"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Payments />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Admin-Report"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <AdminReport />
            </Suspense>
          }
        />
          <Route
          exact
          path="/critical-action-dashboard"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <PatientFollowUp />
            </Suspense>
          }
        />
        <Route
          exact
          path="/appointment-summary"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <AdminListReport />
            </Suspense>
          }
        />
        <Route
          exact
          path="/enterprise-appointment-summary"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <EnterPriseViewReport />
            </Suspense>
          }
        />
        <Route
          exact
          path="/forms"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <OnlineForms />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Production-Leaderboard"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <ProductionLeaderBoard />
            </Suspense>
          }
        />
        <Route
          exact
          path="/P-L-Report"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <PlReport />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Booking-Report"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <BookingReport />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Sales-Report"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <EmployeeAdminReport />
            </Suspense>
          }
        />
        {/* <Route path="/payments-Details" element={<PaymentDetails />} /> */}
        <Route
          exact
          path="/payments/payments-Details"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <PaymentDetails />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Enterprise-Payment-Report/EnterPrise-Payment-Details"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <EnterPrisePaymentDetails />
            </Suspense>
          }
        />

        <Route
          exact
          path="/Enterprise-Payemnt-Report/EnterPrise-Payment-Report-By-PaymentSource"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <EnterPrisePaymentReportByPaymentSource />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Collection-Report/Collection-Report-Details"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <CollectionReportDetails />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Claims/Claims-Details"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <ClaimsDetails />
            </Suspense>
          }
        />
        {/* <Route path="/user-Audit" element={<UserAudit />} /> */}
        <Route
          exact
          path="/users/user-Audit"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <UserAudit />
            </Suspense>
          }
        />
        {/* //////////////////////////    REVENUE IQ     ///////////////////////// */}
        {/* <Route path="/revenueIQ" element={<RevenueIQ />} /> */}
        <Route
          exact
          path="/summary"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <RevenueIQ />
            </Suspense>
          }
        />
        <Route
          exact
          path="/cancelled-Appointments"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <CancelledAppointment />
            </Suspense>
          }
        />
        <Route
          exact
          path="/patient-Finder"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <PatientFinder />
            </Suspense>
          }
        />
        <Route
          exact
          path="/TreatmentIQ"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <TreatmentIQ />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Recall"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Recall />
            </Suspense>
          }
        />
        <Route
          exact
          path="/performance"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Performance />
            </Suspense>
          }
        />
        <Route
          exact
          path="/preappointments"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Preappointments />
            </Suspense>
          }
        />
        <Route
          exact
          path="/reactivation"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Reactivation />
            </Suspense>
          }
        />
        <Route
          exact
          path="/recall"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Recall />
            </Suspense>
          }
        />
        <Route
          exact
          path="/treatment"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Treatment />
            </Suspense>
          }
        />
        <Route
          exact
          path="/automatic-Tasks"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <AutoTaskSettings />
            </Suspense>
          }
        />
        <Route
          exact
          path="/campaigns"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <FollowUpCampaigns />
            </Suspense>
          }
        />
        <Route
          exact
          path="/campaigns/Campaign-Edit"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <CampaignEdit />
            </Suspense>
          }
        />

        {/* //////////////////////////    REVENUE IQ     ///////////////////////// */}

        {/* //////////////////////////    PRACTICE IQ     ///////////////////////// */}

        <Route
          exact
          path="/Finance"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Financial />
            </Suspense>
          }
        />
        <Route
          exact
          path="/doctor"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Doctor />
            </Suspense>
          }
        />
        <Route
          exact
          path="/hygienists"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Hygienists />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Email-Templates/AddEditEmailTemplate"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <AddEditEmailTemplate />
            </Suspense>
          }
        />
        <Route
          exact
          path="/home"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Home />
            </Suspense>
          }
        />
        <Route
          exact
          path="/role-based"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <RoleBased />
            </Suspense>
          }
        />
        <Route
          exact
          path="/advanced"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Advanced />
            </Suspense>
          }
        />
        <Route
          exact
          path="/dashboard-lib"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <DashboardLib />
            </Suspense>
          }
        />
        <Route
          exact
          path="/Claims"
          element={
            <Suspense
              fallback={
                <div>
                  <Loader />
                </div>
              }
            >
              <Claims />
            </Suspense>
          }
        />
        {/* //////////////////////////    PRACTICE IQ     ///////////////////////// */}

        <Route path="*" element={<Navigate to="PracticeIQ" replace />} />
        <Route path="" element={<navigate to="PracticeIQ" />} />
      </Routes>
    </div>
  );
};

export default PagesRoutes;
