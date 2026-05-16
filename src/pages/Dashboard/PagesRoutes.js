import React, { useContext, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import { Context } from "../../components/common/AppCentralisedDataStore";
// import ProductionLeaderBoard from './Payments/ProductionLeaderBoard';
import { useSelector } from "react-redux";

import TreatmentCoordinator from "./PracticeIQ/RoleBased/TreatmentCoordinator";
import { Loader } from "../../UI/Loader/Loader";
import lazyWithRetry from "../../lazyWithRetry";
import AddEditEmailTemplate from "./EmailTemplate/AddEditEmailTemplate";
import TreatmentIQ from "./RevenueIQ/TreatMentIQ";
import TestSMS from "./setting/GHL/TestSMS";
import Activity from "./Activity/Activity";

const TraetmentCoordinator = lazyWithRetry(
  () =>
    import(
      /* webpackPrefetch: true */ "./TreatementCoOrdinator/TraetmentCoordinator"
    ),
);
const ProductionLeaderBoard = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./Payments/Production Leaderboard"),
);

const Logout = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "../../components/Auth/Logout"),
);
const BookingReport = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./Payments/Booking Report"),
);
const Availability = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./availability"),
);
const Organizations = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./Organizations"),
);
const Clinics = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./Clinics"),
);
const DataSync = lazyWithRetry(() => import("./dataSync/DataSync"));
const GoalSettings = lazyWithRetry(() => import("./goalSettings/GoalSettings"));
const Appointment = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./AppointmentList"),
);
const Schedule = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./schedule"),
);
const Patients = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./patients"),
);
const Users = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./users"),
);
const Roles = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./roles"),
);
const SMSTemplate = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./SmsTemplate"),
);
const EmailTemplate = lazyWithRetry(
  () => import("./EmailTemplate/EmailTemplate"),
);
const Tags = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "../../pages/tags/MasterTags"),
);
const Employees = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./masters/Employees"),
);
const Payments = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./Payments"),
);
const AdminReport = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./Payments/AdminReport"),
);
const PlReport = lazyWithRetry(() => import("./Payments/MonthlyPlReport"));
const EmployeeAdminReport = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./Payments/EmployeeProdVal"),
);
const PatientDetails = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./patients/PatientDetails"),
);
const ServiceCodeSetting = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./setting/ServiceCodeSetting"),
);
const KPISetting = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./setting/KPISetting"),
);
const GHLContact = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./setting/GHL/GHLContact"),
);
const ProviderHours = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./setting/ProviderHours"),
);
const ProviderHoursWorked = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./setting/ProviderHoursWorked"),
);

///RevenueIQ Tabs
const RevenueIQ = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/Summary"),
);
const CancelledAppointment = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/CancelledAppointment"),
);
const PatientFinder = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/PatientFinder"),
);
const Performance = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/Performance"),
);
const Preappointments = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/Preappointments"),
);
const Reactivation = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/Reactivation"),
);
const Recall = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/Recall"),
);
const Treatment = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/Treatmentt"),
);
const AutoTaskSettings = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./RevenueIQ/AutoTaskSettings"),
);
const FollowUpCampaigns = lazyWithRetry(
  () =>
    import(
      /* webpackPrefetch: true */ "./RevenueIQ/Campaign/FollowUpCampaigns"
    ),
);
const CampaignEdit = lazyWithRetry(
  () =>
    import(/* webpackPrefetch: true */ "./RevenueIQ/Campaign/CampaignEditPage"),
);
const Claims = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "../Dashboard/others/Claims/Claim"),
);
const ClaimsDetails = lazyWithRetry(
  () =>
    import(
      /* webpackPrefetch: true */ "../Dashboard/others/Claims/ClaimsDetails"
    ),
);
///PracticeIQ Tabs
const DashboardHome = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/index"),
);
const Financial = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/Financial"),
);
const Doctor = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/Doctor"),
);
const Hygienists = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/Hygienists"),
);
const Enterprise = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./EnterPrise/EnterPrise"),
);
const EnterpriseAr = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./EnterPrise/EnterpriseAr"),
);
const CollectionReport = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./EnterPrise/CollectionReport"),
);
const EnterprisePaymentReport = lazyWithRetry(
  () =>
    import(/* webpackPrefetch: true */ "./EnterPrise/EnterprisePaymentReport"),
);
const TagPerformence = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./EnterPrise/TagPerformence"),
);
const Doctors = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./Doctor/Doctor"),
);
const Home = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/YourDashBoard/index"),
);
const RoleBased = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/RoleBased"),
);
const Advanced = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/Advanced"),
);
const DashboardLib = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./PracticeIQ/DashboardLib"),
);
const CustomDashboard = lazyWithRetry(
  () =>
    import(
      /* webpackPrefetch: true */ "./PracticeIQ/CustomDashBoards/CustomDashboard"
    ),
);

// Sub-Tabs
const Revenue = lazyWithRetry(() => import("./others/Revenue"));
const Payment = lazyWithRetry(() => import("./others/payment"));
const Insurance = lazyWithRetry(() => import("./others/Insurance"));
const Tasks = lazyWithRetry(() => import("./others/tasks"));
const Huddle = lazyWithRetry(() => import("./others/huddle"));
const CallLogs = lazyWithRetry(() => import("./others/callLogs"));
const Contacts = lazyWithRetry(() => import("./others/contacts"));
const Opportunities = lazyWithRetry(() => import("./others/oppotunities"));
const Analytics = lazyWithRetry(() => import("./others/analytics"));
const Analytics2 = lazyWithRetry(() => import("./others/analytics2"));
const Forms = lazyWithRetry(() => import("./others/forms"));
const Reputation = lazyWithRetry(() => import("./others/reputation"));
const MarketingIQ = lazyWithRetry(() => import("./others/marketing/index"));
const PhoneIQ = lazyWithRetry(() => import("./others/phoneIQ"));
const Role = lazyWithRetry(() => import("./roles/RoleAccess"));
const Exception = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./Exception/Exception"),
);
const PaymentDetails = lazyWithRetry(
  () => import(/* webpackPrefetch: true */ "./Payments/PaymentDetails"),
);
//EnterPrisePaymentDetails
const EnterPrisePaymentDetails = lazyWithRetry(
  () =>
    import(/* webpackPrefetch: true */ "./Payments/EnterPrisePaymentDetails"),
);
const EnterPrisePaymentReportByPaymentSource = lazyWithRetry(
  () =>
    import(
      /* webpackPrefetch: true */ "./Payments/EnterPrisePaymentReportByPaymentSource"
    ),
);
const CollectionReportDetails = lazyWithRetry(
  () =>
    import(/* webpackPrefetch: true */ "./Payments/CollectionReportDetails"),
);
const UserAudit = lazyWithRetry(() => import("./users/UserAudit"));
const MarketingRoi = lazyWithRetry(() => import("./others/marketingRoi"));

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
        {/* <Route path="forms" element={<Forms />} /> */}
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
              <Forms />
            </Suspense>
          }
        />
        {/* <Route path="huddle" element={<Huddle />} /> */}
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
