import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AiOutlineUsergroupDelete, AiOutlineSchedule } from "react-icons/ai";
import { MdDomain, MdOutlineAddBox, MdOutlineComputer } from "react-icons/md";
import {
  RiArrowDropDownLine,
  RiArrowDropUpLine,
  RiListSettingsLine,
  RiPlantFill,
} from "react-icons/ri";
import { FiUsers } from "react-icons/fi";
import { BiClinic } from "react-icons/bi";
import { MdEventAvailable, MdDevicesOther } from "react-icons/md";
import { TbListDetails, TbReportSearch, TbSocial } from "react-icons/tb";
import { FaUserInjured } from "react-icons/fa";
import { CgWebsite } from "react-icons/cg";
import { useDispatch, useSelector } from "react-redux";
import { GoGraph } from "react-icons/go";
import {
  fetchCustomDashboard,
  fetchCustomDashboardData,
} from "../../redux/CustomDashboardSlice/CustomDashSlice";
import { Context } from "./AppCentralisedDataStore";
import DashboardModal from "../../pages/Dashboard/PracticeIQ/CustomDashBoards/NewDasboard";
import { Tooltip } from "antd";
import { IoMdRemoveCircleOutline } from "react-icons/io";
import DashboardDelConfirm from "./../../pages/Dashboard/PracticeIQ/CustomDashBoards/DashboardDelConfirm";
import { Loader } from "../../UI/Loader/Loader";
import { SpaceContext } from "antd/lib/space";
import { SiEnterprisedb } from "react-icons/si";
import logo from "../../assets/img/logo/logo-1.png";
const Sidebar = ({ toggle, setToggle }) => {
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const {
    inputFields,
    startDate,
    endDate,
    selectedCustomDashboard,
    setSelectedCustomDashboard,
  } = useContext(Context);
  // OtpSlices;
  const { authData, userName } = useSelector((state) => state.OtpSlices);
  const [newDashboardModal, setNewDashboardModal] = useState(false);
  const [dashDelConfirm, setDashDelConfirm] = useState(false);
  const [delCustomBoard, setDelCustomBoard] = useState({});
  const [isMobile, setIsMobile] = useState(false);
  const { CustomDashBoard, isLoadingCustomDashBoard } = useSelector(
    (state) => state.CustomDashboardSlice
  );

  const [showDropdowns, setShowDropdowns] = useState({
    showReports: true,
    showEnterprise: false,
  });

  const toggleDropdown = (dropdown) => {
    setShowDropdowns((prevState) => ({
      ...prevState,

      [dropdown]: !prevState[dropdown],
    }));
  };

  ////////////////PAGES//////////////////////
  const [pageVisibility, setPageVisibility] = useState({
    appointment: true,
    organizations: true,
    clinics: true,
    user: true,
    role: true,
    scheduler: true,
    availability: true,
    patients: true,

    smsTemplate: true,
    finance: true,
    revenueIQ: true,
    settings: true,
    reputation: true,
    insurance: true,
    campaigns: true,
    KPISettings: true,
    serviceCodeSettings: true,
    payments: true,
    adminReport: true,
    prodLeaderBoard: true,
    bookingReport: true,
    salesReport: true,
    EnterpriseDashboard: true,
    EnterpriseDashboardAR: true,
    DoctorDashboard: true,
    DataSync: true,
    Tags: true,
    Employees: true,

    GoalSettings: true,
    patientFinder: true,
    GHLContact: true,
    Exceptions: true,
    Doctor: true,
    Finance: true,
    TreatmentCoordinator: true,
    Home: true,
    Dashboard: true,
    userEdit: false,
    userAudit: false,
    userCreate: false,
    ClinicsOperatories: false,
    Clinicsprovider: false,
    ClinicsEdit: false,
  });

  // console.log("pageVisibility", pageVisibility);
  const updatePageVisibility = () => {
    // Mapping of page keys to their respective URLs in authData
    const pageURLs = {
      appointment: "/dashboard/appointments",
      organizations: "/dashboard/organizations",
      clinics: "/dashboard/clinics",
      user: "/dashboard/users",
      role: "/dashboard/roles",
      scheduler: "/dashboard/scheduler",
      availability: "/dashboard/availability",
      patients: "/dashboard/patients",
      smsTemplate: "/dashboard/SMSTemplate",
      finance: "/dashboard/PracticeIQ/Finance",
      revenueIQ: "/dashboard/RevenueIQ",
      serviceCodeSettings: "/dashboard/Settings",
      KPISettings: "/dashboard/Settings/KPISettings",
      reputation: "/dashboard/Reputation",
      insurance: "/dashboard/Insurance",
      campaigns: "/dashboard/RevenueIQ/Campaigns",
      payments: "/dashboard/payments",
      adminReport: "/dashboard/admin-report",
      prodLeaderBoard: "/dashboard/Production-Leaderboard",
      bookingReport: "/dashboard/Booking-Report",
      salesReport: "/dashboard/Sales-Report",
      EnterpriseDashboard: "/dashboard/Enterprise-Dashboard",
      EnterpriseDashboardAR: "/dashboard/Enterprise-Dashboard(AR)",
      DoctorDashboard: "/dashboard/Doctor-Dashboard",
      DataSync: "/dashboard/Data-Sync",
      Tags: "/dashboard/Tags",
      Employees: "/dashboard/Employees",

      GoalSettings: "/dashboard/Goal-Settings",
      patientFinder: "/dashboard/patient-Finder",
      GHLContact: "/dashboard/GHL-Contact",
      Exceptions: "/dashboard/Exceptions",
      Doctor: "/dashboard/doctor",
      Finance: "/dashboard/PracticeIQ/Finance",
      TreatmentCoordinator: "/dashboard/Treatment-Coordinator",
      Home: "/dashboard/home",
      Dashboard: "/dashboard/PracticeIQ",
      userEdit: "/dashboard/users/Edit",
      userAudit: "/dashboard/UserAudit",
      userCreate: "/dashboard/users/Create",
      ClinicsOperatories: "/dashboard/clinics/operatories",
      Clinicsprovider: "/dashboard/clinics/providers",
      ClinicsEdit: "/dashboard/clinics/Edit",
    };

    // Create a new visibility object based on authData
    const newVisibility = Object.keys(pageVisibility).reduce((acc, key) => {
      const authArray = Array.isArray(authData) ? authData : [];
      acc[key] = authArray.includes(pageURLs[key]);
      return acc;
    }, {});

    // Update state with the new visibility
    setPageVisibility(newVisibility);
  };

  useEffect(() => {
    updatePageVisibility();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Re-run when authData changes

  const mastersMenu =
    pageVisibility.organizations ||
    pageVisibility.clinics ||
    pageVisibility.role ||
    pageVisibility.user ||
    pageVisibility.availability ||
    pageVisibility.smsTemplate
      ? true
      : false;
  const practiceIQMenu =
    pageVisibility.TreatmentCoordinator ||
    pageVisibility.Finance ||
    pageVisibility.Doctor ||
    pageVisibility.Dashboard
      ? true
      : false;
  const revenueIQMenu =
    pageVisibility.revenueIQ || pageVisibility.campaigns ? true : false;

  const reportMenu =
    pageVisibility.payments ||
    pageVisibility.adminReport ||
    pageVisibility.prodLeaderBoard ||
    pageVisibility.bookingReport ||
    pageVisibility.salesReport
      ? true
      : false;
  // PracticeIQMenu: ,
  // OthersMenu: ,
  const settingsMenu =
    pageVisibility.KPISettings || pageVisibility.serviceCodeSettings
      ? true
      : false;
  const enterpriseMenu =
    pageVisibility.EnterpriseDashboard ||
    pageVisibility.EnterpriseDashboardAR ||
    pageVisibility.DoctorDashboard
      ? true
      : false;
  ////////////////PAGES//////////////////////
  const [hidden, setHidden] = useState(null);
  const [showDropdown, setDropdown] = useState({
    show: false,
    active: false,
  });
  const [showMasterDropdown, setShowMasterDropdown] = useState({
    showMaster: false,
    activeMaster: false,
  });
  const [showReportsDropdown, setShowReportsDropdown] = useState({
    showReports: false,
    activeReports: false,
  });

  const [showRevenueIQDropdown, setShowRevenueIQDropdown] = useState({
    showRevenue: false,
    activeRevenue: false,
  });
  const [showPracticeIQDropdown, setPracticeIQDropdown] = useState({
    showPractice: false,
    activePractice: false,
  });
  const [showSettingsDropdown, setShowSettingsDropdown] = useState({
    showSettings: false,
    activeSettings: false,
  });
  const [showEnterPriseDropDown, setShowEnterPriseDropDown] = useState({
    showEnterPrise: false,
    activeEnterPrise: false,
  });
  const [activeIndex, setActiveIndex] = useState(0);
  // const [activeSettingsIndex, setActiveSettingsIndex] = useState(0);
  const location = useLocation();
  const curPathOne =
    window.location.pathname === "/dashboard/PracticeIQ"
      ? location.pathname.split("/")[1]
      : location.pathname.split("/")[2];

  useEffect(() => {
    // dispatch(fetchCustomDashboard());
    const email =
      userName[
        "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
      ];

    if (
      email === "drmikepham@gmail.com" ||
      email === "dentalinfotech@gmail.com" ||
      email === "dentalInfotech@gmail.com" ||
      email === "dentalinfotech94@gmail.com"
    ) {
      setHidden(null);
    } else {
      setHidden(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isActive = (item) => {
    if (item.link && location.pathname.includes(item.link)) {
      return true; // Active if the parent link matches
    }

    // Check if any child items are active (recursively)
    if (item.items) {
      return item.items.some((childItem) => isActive(childItem));
    }

    return false;
  };

  const handleClick = async (subItem) => {
    const matchedCustomBoard = await CustomDashBoard.data.find(
      (x) => x.id === subItem.id
    );
    // In order to avoid the rerendering of same dashboard and api call
    if (
      `/dashboard/${matchedCustomBoard?.name
        .replace(/\s+/g, "-")
        .toLowerCase()}` !== window.location.pathname
    ) {
      setSelectedCustomDashboard(matchedCustomBoard);

      navigation(
        `/dashboard/${matchedCustomBoard.name
          .replace(/\s+/g, "-")
          .toLowerCase()}`
      );
    }
  };

  useEffect(() => {
    if (
      inputFields !== "" &&
      inputFields !== 0 &&
      selectedCustomDashboard.id !== 0
    )
      dispatch(
        fetchCustomDashboardData({
          dashID: selectedCustomDashboard.id,
          clinicID: inputFields,
          startDate: startDate,
          endDate: endDate,
        })
      );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputFields, selectedCustomDashboard.id]);

  const handleDelete = async (subItem) => {
    const matchedCustomBoard = await CustomDashBoard.data.find(
      (x) => x.id === subItem.id
    );
    // console.log('matchedCustomBoard', matchedCustomBoard)
    setDelCustomBoard(matchedCustomBoard);
    setDashDelConfirm(true);
  };

  const customDashesStyle = (subItem) => {
    // Apply conditions only if the current pathname matches
    if (
      window.location.pathname ===
        `/dashboard/${selectedCustomDashboard.name
          .replace(/\s+/g, "-")
          .toLowerCase()}` &&
      selectedCustomDashboard.id
    ) {
      // Combine conditions to dynamically set class names
      return `w-100 d-flex ${
        selectedCustomDashboard.id === subItem.id
          ? "text-primary"
          : "text-secondary"
      } ${subItem.role ? "showTabs" : "d-none"}`;
    } else {
      return `w-100 d-flex text-secondary ${
        subItem.role ? "showTabs" : "d-none"
      }`;
    }
  };
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 420); // Mobile if width <= 420px
    };

    handleResize(); // set initially
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navItems = [
    {
      display: "website",
      icon: <CgWebsite />,
      path: "/",
      role: true,
      targe: "_blank",
    },
    // {
    //   display: "dashboard",
    //   icon: <MdOutlineDashboard />,
    //   path: "",
    //   role: true,
    //   targe: "_self",
    // },
    {
      display: "appointments",
      icon: <TbListDetails />,
      path: "/dashboard/appointments",
      targe: "_self",
      role: pageVisibility.appointment,
    },
    {
      display: "patients",
      icon: <FaUserInjured />,
      path: "/dashboard/patients",
      role: pageVisibility.patients,
      targe: "_self",
    },

    {
      display: "scheduler",
      icon: <AiOutlineSchedule />,
      path: "/dashboard/scheduler",
      role: pageVisibility.scheduler,
      targe: "_self",
    },

    // {
    //   display: "settings",
    //   icon: <GoSettings />,
    //   targe: "_self",
    //   path: "/dashboard/settings",
    //   role: true,
    // },
    {
      display: "reputation",
      icon: <TbSocial />,
      targe: "_self",
      path: "/dashboard/reputation",
      role: pageVisibility.reputation,
    },
    {
      display: "insurance",
      icon: <RiPlantFill />,
      targe: "_self",
      path: "/dashboard/insurance",
      role: pageVisibility.insurance,
    },
  ];

  const mastersDropDown = [
    {
      display: "Masters",
      icon: <MdDomain onClick={() => navigation("/dashboard/organizations")} />,
      items: [
        {
          display: "organizations",
          // icon: <RiOrganizationChart />,
          link: "organizations",
          // path: "/dashboard/organizations",
          targe: "_self",
          role: pageVisibility.organizations,
          disable: false,
        },
        {
          display: "clinics",
          icon: <BiClinic />,
          link: "clinics",
          // path: "/dashboard/clinics",
          role:
            pageVisibility.clinics ||
            pageVisibility.ClinicsOperatories ||
            pageVisibility.Clinicsprovider ||
            pageVisibility.ClinicsEdit,
          targe: "_self",
          disable: false,
        },
        {
          display: "Data-Sync",
          link: "Data-Sync",
          targe: "_self",
          role: pageVisibility.DataSync,
          disable: false,
        },

        {
          display: "availability",
          icon: <MdEventAvailable />,
          link: "availability",
          // path: "/dashboard/availability",
          role: pageVisibility.availability,
          targe: "_self",
          disable: true,
          hidden: hidden,
        },
        {
          display: "users",
          icon: <FiUsers />,
          link: "users",
          // path: "/dashboard/users",
          role:
            pageVisibility.user ||
            pageVisibility.userEdit ||
            pageVisibility.userAudit ||
            pageVisibility.userCreate,
          targe: "_self",
          disable: false,
        },
        {
          display: "roles",
          icon: <AiOutlineUsergroupDelete />,
          link: "roles",
          // path: "/dashboard/role",
          role: pageVisibility.role,
          targe: "_self",
          disable: false,
        },
        {
          display: "SMS-Templates",
          // icon: <MdOutlineSms />,
          link: "SMS-Templates",
          // path: `/dashboard/Sms_Template`,
          role: pageVisibility.smsTemplate,
          targe: "_self",
          disable: false,
        },
        {
          display: "Tags",
          link: "Tags",
          target: "_self",
          role: pageVisibility.Tags,
          disable: false,
        },
        {
          display: "Employees",
          link: "Employees",
          target: "_self",
          role: pageVisibility.Employees,
          disable: false,
        },

        ...(userName[
          "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
        ] === "dentalinfotech94@gmail.com"
          ? [
              {
                display: "Exceptions",
                icon: <AiOutlineUsergroupDelete />,
                link: "Exceptions",
                // path: "/dashboard/role",
                role: pageVisibility.Exceptions,
                targe: "_self",
                disable: false,
              },
            ]
          : []),
      ],
    },
  ];

  const reportsDropDown = [
    {
      display: "Reports",

      icon: (
        <TbReportSearch onClick={() => navigation("/dashboard/payments")} />
      ),
      role: reportMenu,
      items: [
        {
          display: "Payments",
          target: "_self",
          link: "payments",
          role: true,
          role: pageVisibility.payments,
        },
        {
          display: "Enterprise",
          role: true,
          items: [
            {
              display: "Admin-Report",
              link: "admin-report",
              target: "_self",
              role: pageVisibility.adminReport,
              disable: false,
            },
            {
              display: "Prod Leaderboard",
              link: "Production-Leaderboard",
              target: "_self",
              role: true,
              disable: false,
              role: pageVisibility.prodLeaderBoard,
            },
            {
              display: "P&L Report",
              link: "P-L-Report",
              target: "_self",
              role: true,
              disable: true,
              // role: pageVisibility.prodLeaderBoard,
            },
            {
              display: "Booking Report",
              link: "Booking-Report",
              target: "_self",
              role: pageVisibility.bookingReport,
              disable: false,
            },
            {
              display: "Sales Report",
              link: "Sales-Report",
              target: "_self",
              role: pageVisibility.salesReport,
              disable: false,
            },
          ],
        },
      ],
    },
  ];

  const dropDown = [
    {
      display: "others",
      icon: <MdDevicesOther onClick={() => navigation("/dashboard/revenue")} />,
      items: [
        {
          display: "Analytics",
          targe: "_self",
          link: "Analytics",
          role: true,
          disable: true,
          hidden: hidden,
        },

        {
          display: "Analytics2",
          targe: "_self",
          link: "Analytics2",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "call_Logs",
          targe: "_self",
          link: "call_Logs",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "Contacts",
          targe: "_self",
          link: "Contacts",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "Opportunities",
          targe: "_self",
          link: "Opportunities",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "revenue",
          targe: "_self",
          link: "revenue",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "tasks",
          targe: "_self",
          link: "tasks",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "phone",
          targe: "_self",
          link: "phone",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "marketing",
          targe: "_self",
          link: "marketing",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "Marketing-ROI",
          targe: "_self",
          link: "marketingRoi",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "huddle",
          targe: "_self",
          link: "huddle",
          role: true,
          disable: true,
          hidden: hidden,
        },

        {
          display: "forms",
          targe: "_self",
          link: "forms",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "payment",
          targe: "_self",
          link: "payment",
          role: true,
          disable: true,
          hidden: hidden,
        },
      ],
    },
  ];

  const revenueIQDropDown = [
    {
      display: "RevenueIQ",
      icon: <GoGraph onClick={() => navigation("/dashboard/campaigns")} />,
      role: pageVisibility.revenueIQ,
      items: [
        {
          display: "campaigns",
          targe: "_self",
          link: "campaigns",
          role: pageVisibility.campaigns,
          // hidden: false,
        },
        {
          display: "summary",
          targe: "_self",
          link: "summary",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "performance",
          targe: "_self",
          link: "performance",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "treatment",
          targe: "_self",
          link: "treatment",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "recall",
          targe: "_self",
          link: "recall",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "reactivation",
          targe: "_self",
          link: "reactivation",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "cancelled-Appointments",
          targe: "_self",
          link: "cancelled-Appointments",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "preappointments",
          targe: "_self",
          link: "preappointments",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "patient-Finder",
          targe: "_self",
          link: "patient-Finder",
          role: pageVisibility.patientFinder,
          disable: false,
          hidden: hidden,
        },
        {
          display: "automatic-Tasks",
          targe: "_self",
          link: "automatic-Tasks",
          role: true,
          disable: true,
          hidden: hidden,
        },
      ],
    },
  ];
  const enterPriseDropDowm = [
    {
      display: "Enterprise",

      icon: (
        <SiEnterprisedb
          onClick={() => navigation("/dashboard/Enterprise-Dashboard")}
        />
      ),
      role: enterpriseMenu,
      items: [
        {
          display: "Enterprise-Dashboard",
          targe: "_self",
          link: "Enterprise-Dashboard",
          role: pageVisibility.EnterpriseDashboard,
        },
        {
          display: "Enterprise-Dashboard(AR)",
          targe: "_self",
          link: "Enterprise-Dashboard(AR)",
          role: pageVisibility.EnterpriseDashboardAR,
        },
        {
          display: "Doctor-Dashboard",
          targe: "_self",
          link: "Doctor-Dashboard",
          role: pageVisibility.DoctorDashboard,
          // hidden: hidden,
          // disable: true,
        },
      ],
    },
  ];

  const practiceIQDropDown = [
    {
      display: "PracticeIQ",
      icon: (
        <MdOutlineComputer
          onClick={() => navigation("/dashboard/PracticeIQ")}
        />
      ),
      role: practiceIQMenu,
      items: [
        {
          display: "dashboard",
          targe: "_self",
          link: "PracticeIQ",
          role: pageVisibility.Dashboard,
          // hidden: hidden,
        },
        {
          display: "financial",
          targe: "_self",
          link: "Finance",
          role: pageVisibility.Finance,
          // hidden: hidden,
        },
        {
          display: "home",
          targe: "_self",
          link: "home",
          role: true,
          role: pageVisibility.Home,
          icon: (
            <Tooltip placement="top" title="Create Dashboard">
              <MdOutlineAddBox
                className="addDashIcon"
                onClick={(e) => {
                  e.preventDefault();
                  setNewDashboardModal(true);
                }}
              />
            </Tooltip>
          ),
          // hidden: hidden,
          // Define tabs here for the "home" item
          subItems: CustomDashBoard?.data
            ? CustomDashBoard.data?.map((item) => ({
                display: item.name,
                targe: "_self",
                link: item.name.replace(/\s+/g, "_").toLowerCase(),
                role: true,
                id: item.id,
              }))
            : [],
        },
        {
          display: "doctor",
          targe: "_self",
          link: "doctor",
          role: pageVisibility.Doctor,
          disable: false,
          hidden: hidden,
        },

        {
          display: "hygienists",
          targe: "_self",
          link: "hygienists",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "role-based",
          targe: "_self",
          link: "role-based",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "Treatment-Coordinator",
          link: "Treatment-Coordinator",
          target: "-self",
          role: pageVisibility.TreatmentCoordinator,
          disable: false,
        },
        {
          display: "advanced",
          targe: "_self",
          link: "advanced",
          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "dashboard-lib",
          targe: "_self",
          link: "dashboard-lib",
          role: true,
          disable: true,
          hidden: hidden,
        },
      ],
    },
  ];

  const settingsDropDown = [
    {
      display: "Settings",
      icon: <RiListSettingsLine />,
      items: [
        {
          display: "Goal-Settings",
          link: "Goal-Settings",
          targe: "_self",
          role: pageVisibility.GoalSettings,
          disable: false,
        },
        {
          display: "Provider-Hours",
          link: "Provider-Hours",

          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "Provider-Hours-Worked",
          link: "Provider-Hours-Worked",

          role: true,
          disable: true,
          hidden: hidden,
        },
        {
          display: "Service-codes",
          link: "Service-codes",
          target: "_self",
          role: pageVisibility.serviceCodeSettings,
          disable: false,
        },
        {
          display: "KPI-settings",
          link: "KPI-settings",
          target: "_self",
          role: pageVisibility.KPISettings,
          disable: false,
        },
        ...(userName[
          "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
        ] === "Super Admin"
          ? [
              {
                display: "GHL-Contact",
                link: "GHL-Contact",
                target: "_self",
                role: pageVisibility.GHLContact,
                disable: false,
              },
            ]
          : []),
      ],
    },
  ];

  useEffect(() => {
    // When the component mounts, check if the initial path is "/dashboard"
    // and set the appropriate sidebar state accordingly.
    if (window.location.pathname === "/dashboard/PracticeIQ") {
      setPracticeIQDropdown({
        showPractice: true,
        activePractice: true,
        active: true,
        show: true,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [window.location.pathname]);

  useEffect(() => {
    const curPath =
      location.pathname.split("/")[2] || location.pathname.split("/")[1];
    // console.log('curPath', curPath)
    const activeItem = navItems.findIndex((item) => item.display === curPath);
    setActiveIndex(curPath.length === 0 ? 0 : activeItem);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  const activeBar = dropDown
    ?.map((items) => items.items.filter((i) => i.display === curPathOne))[0]
    .toString();
  const activeRevenueBar = revenueIQDropDown
    ?.map((items) => items.items.filter((i) => i.display === curPathOne))[0]
    .toString();
  const activePracticeBar = practiceIQDropDown
    ?.map((items) => items.items.filter((i) => i.display === curPathOne))[0]
    .toString();
  const activeMasterBar = mastersDropDown
    ?.map((items) => items.items.filter((i) => i.display === curPathOne))[0]
    .toString();
  const activeReportsBar = reportsDropDown
    ?.map((items) => items.items.filter((i) => i.display === curPathOne))[0]
    .toString();
  const activeSettingsBar = settingsDropDown
    ?.map((items) => items.items.filter((i) => i.display === curPathOne))[0]
    .toString();
  const activeEnterPriseBar = enterPriseDropDowm
    ?.map((items) => items.items.filter((i) => i.display === curPathOne))[0]
    .toString();

  return (
    <>
      <div
        style={{ paddingBottom: "80px" }}
        className={`sidebar shadow ${
          toggle ? "sidebar_active " : "sidebar_not"
        }`}
      >
        <div className="sidebar_logo mt-2 p-3 ">
          <img src={logo} alt="" />
        </div>
        <div className="sidebar_menu mt-2  ">
          <div>
            {isLoadingCustomDashBoard ? (
              <div style={{ marginTop: "15rem" }}>
                <Loader paramsHeight={10} imgSize={"60px"} />
              </div>
            ) : (
              <>
                {/* 1. Scheduler */}
                {navItems
                  ?.filter((item) => item.display === "scheduler")
                  .map((item, index) => (
                    <Link
                      to={item.path}
                      key={index}
                      target={item.targe}
                      className={`${
                        item.role === true ? "showTabs" : "d-none"
                      }`}
                    >
                      <div
                        onClick={() => {
                          if (isMobile) {
                            setToggle(!toggle); // In mobile, toggle open/close
                          } else {
                            setToggle(false); // In desktop, just close
                          }
                          setDropdown({
                            ...showDropdown,
                            active: false,
                            show: false,
                          });
                        }}
                        className={`sidebar_menu_item d-flex pb-3 align-items-center mb-6 ${
                          activeIndex === index ? "active" : ""
                        }`}
                        style={{ marginBottom: "7px" }}
                      >
                        <div className="menu_item_icon text-secondary">
                          {item.icon}
                        </div>
                        <div className="sidebar_menu_item_text ml-2">
                          {item.display}
                        </div>
                      </div>
                    </Link>
                  ))}

                {/* 2. PracticeIQ Dropdown */}
                {practiceIQDropDown?.map((item, index) => (
                  <div
                    key={index}
                    className={`${
                      item.role === true ? "showTabs" : "d-none"
                    } sidebar_menu_item w-100  ${
                      activePracticeBar &&
                      showPracticeIQDropdown.active &&
                      "active"
                    }`}
                  >
                    <div
                      onClick={() => {
                        setPracticeIQDropdown({
                          ...showPracticeIQDropdown,
                          active: true,
                          show: !showPracticeIQDropdown.show,
                        });
                      }}
                      className="d-flex w-100 align-items-center"
                    >
                      <div className="menu_item_icon text-secondary">
                        {item.icon}
                      </div>
                      <div className="sidebar_menu_item_text ml-2">
                        {item.display.replace("-", " ")}
                      </div>
                      <div className="ml-1">
                        {showPracticeIQDropdown.show ? (
                          <RiArrowDropUpLine />
                        ) : (
                          <RiArrowDropDownLine />
                        )}
                      </div>
                    </div>

                    <div
                      className={`my-2 ${
                        showPracticeIQDropdown.show
                          ? "dropdown_show"
                          : "dropdown_s"
                      }`}
                    >
                      <ul>
                        {item.items?.map((dItems, index) => (
                          <li
                            key={index}
                            className={`w-100 dropdown_list px-2 py-1 ml-4 ${
                              dItems.role === true ? "showTabs" : "d-none"
                            } ${dItems.hidden ? "hidden" : ""}`}
                          >
                            <Link
                              to={dItems.link}
                              className={`w-100 p-0 m-0 d-flex ${
                                curPathOne === dItems.display
                                  ? "text-primary"
                                  : "text-secondary"
                              }  ${dItems.disable ? "disable" : ""}`}
                              target={dItems.targe}
                              onClick={() => {
                                if (isMobile) {
                                  setToggle(!toggle);
                                }
                              }}
                            >
                              <div className="w-100 d-flex justify-content-between align-items-center">
                                {dItems.display.replace("-", " ")}
                                {dItems.icon}
                              </div>
                            </Link>
                            {/* Render subItems if they exist */}
                            <>
                              {dItems.subItems && (
                                <ul className="sub-menu pt-1">
                                  {dItems.subItems?.map((subItem, subIndex) => (
                                    <div
                                      key={subIndex}
                                      className="d-flex justify-content-between align-items-center"
                                      style={{ padding: "0.35rem 0rem" }}
                                    >
                                      <li
                                        className={`w-100 p-0 sub-menu-item ${
                                          subItem.hidden ? "hidden" : ""
                                        }`}
                                      >
                                        <Link
                                          to={subItem.link}
                                          className={customDashesStyle(subItem)}
                                          target={subItem.targe}
                                          onClick={(e) => {
                                            e.preventDefault();

                                            handleClick(subItem);
                                            // if (isMobile) {
                                            //   setToggle(!toggle);
                                            // }
                                          }}
                                        >
                                          {subItem.display.replace("-", " ")}
                                        </Link>
                                      </li>
                                      <Tooltip
                                        placement="top"
                                        title="Remove Dashboard"
                                      >
                                        <IoMdRemoveCircleOutline
                                          className="h5 cursors remove_icon"
                                          onClick={(e) => {
                                            e.preventDefault();
                                            handleDelete(subItem);
                                          }}
                                        />
                                      </Tooltip>
                                    </div>
                                  ))}
                                </ul>
                              )}
                            </>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}

                {/* 3. Appointments */}
                {navItems
                  ?.filter((item) => item.display === "appointments")
                  .map((item, index) => (
                    <Link
                      to={item.path}
                      key={index}
                      target={item.targe}
                      className={`${
                        item.role === true ? "showTabs" : "d-none"
                      }`}
                    >
                      <div
                        onClick={() => {
                          if (isMobile) {
                            setToggle(!toggle); // In mobile, toggle open/close
                          } else {
                            setToggle(false); // In desktop, just close
                          }
                          setDropdown({
                            ...showDropdown,
                            active: false,
                            show: false,
                          });
                        }}
                        className={`sidebar_menu_item d-flex pb-3 align-items-center ${
                          activeIndex === index ? "active" : ""
                        }`}
                      >
                        <div className="menu_item_icon text-secondary">
                          {item.icon}
                        </div>
                        <div className="sidebar_menu_item_text ml-2">
                          {item.display}
                        </div>
                      </div>
                    </Link>
                  ))}

                {/* 4. Reports Dropdown */}
                {reportMenu &&
                  reportsDropDown?.map((item, index) => {
                    const parentIsActive = isActive(item);

                    return (
                      <div
                        key={index}
                        className={`sidebar_menu_item w-100 ${
                          parentIsActive ? "active" : ""
                        }`}
                        style={{ marginTop: "6px", marginBottom: "17px" }}
                      >
                        <div
                          onClick={() => {
                            toggleDropdown(item.display);
                          }}
                          className="d-flex w-100 align-items-center "
                          style={{ marginBottom: "6px !important" }}
                        >
                          <div className="menu_item_icon text-secondary">
                            {item.icon || null}
                          </div>
                          <div className="sidebar_menu_item_text ml-2">
                            {item.display}
                          </div>
                          <div className="ml-1">
                            {showDropdowns[item.display] ? (
                              <RiArrowDropUpLine />
                            ) : (
                              <RiArrowDropDownLine />
                            )}
                          </div>
                        </div>

                        {showDropdowns[item.display] && (
                          <div className="my-2 dropdown_show">
                            <ul>
                              {item.items?.map((dItems, index) => {
                                const childIsActive = isActive(dItems);

                                return (
                                  <li
                                    key={index}
                                    className={`w-100 dropdown_list px-2 py-1 ml-4 ${
                                      childIsActive ? "active" : ""
                                    } ${dItems.role ? "showTabs" : "d-none"}`}
                                  >
                                    {dItems.items ? (
                                      // Sub-menu for nested items like 'Enterprise'
                                      <div>
                                        <div
                                          onClick={() =>
                                            toggleDropdown(
                                              `${item.display}-${dItems.display}`
                                            )
                                          }
                                          className="d-flex align-items-center "
                                        >
                                          <div className="sidebar_menu_item p-0">
                                            {dItems.display}
                                          </div>
                                          <div className="ml-1">
                                            {showDropdowns[
                                              `${item.display}-${dItems.display}`
                                            ] ? (
                                              <RiArrowDropUpLine />
                                            ) : (
                                              <RiArrowDropDownLine />
                                            )}
                                          </div>
                                        </div>

                                        {showDropdowns[
                                          `${item.display}-${dItems.display}`
                                        ] && (
                                          <ul className="ml-4">
                                            {dItems.items?.map(
                                              (subItem, subIndex) => (
                                                <li
                                                  key={subIndex}
                                                  className={`w-100 dropdown_list px-2 py-1 ${
                                                    isActive(subItem)
                                                      ? "active"
                                                      : ""
                                                  } ${
                                                    subItem.role
                                                      ? "showTabs"
                                                      : "d-none"
                                                  }`}
                                                >
                                                  <Link
                                                    to={subItem.link}
                                                    className={`w-100 p-0 m-0 d-flex ${
                                                      isActive(subItem)
                                                        ? "text-primary"
                                                        : "text-secondary"
                                                    } ${
                                                      subItem.disable
                                                        ? "disable"
                                                        : ""
                                                    }`}
                                                    target={subItem.target}
                                                    onClick={() => {
                                                      if (isMobile) {
                                                        setToggle(!toggle);
                                                      }
                                                    }}
                                                  >
                                                    {subItem.display.replace(
                                                      "-",
                                                      " "
                                                    )}
                                                  </Link>
                                                </li>
                                              )
                                            )}
                                          </ul>
                                        )}
                                      </div>
                                    ) : (
                                      <Link
                                        to={dItems.link}
                                        className={`w-100 p-0 m-0 d-flex ${
                                          isActive(dItems)
                                            ? "text-primary"
                                            : "text-secondary"
                                        } ${dItems.disable ? "disable" : ""}`}
                                        target={dItems.target}
                                        onClick={() => {
                                          if (isMobile) {
                                            setToggle(!toggle);
                                          }
                                        }}
                                      >
                                        {dItems.display.replace("-", " ")}
                                      </Link>
                                    )}
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        )}
                      </div>
                    );
                  })}

                {/* 5. Enterprise Dropdown */}
                {enterPriseDropDowm?.map((item, index) => (
                  <div
                    key={index}
                    className={`mt-2 ${
                      item.role === true ? "showTabs" : "d-none"
                    } sidebar_menu_item w-100  ${
                      activeEnterPriseBar &&
                      showEnterPriseDropDown.active &&
                      "active"
                    }`}
                    style={{ marginTop: "8px" }}
                  >
                    <div
                      onClick={() => {
                        setShowEnterPriseDropDown({
                          ...showEnterPriseDropDown,
                          active: true,
                          show: !showEnterPriseDropDown.show,
                        });
                      }}
                      className="d-flex w-100 align-items-center"
                    >
                      <div className="menu_item_icon text-secondary">
                        {item.icon}
                      </div>
                      <div className="sidebar_menu_item_text ml-2">
                        {item.display.replace("-", " ")}
                      </div>
                      <div className="ml-1">
                        {showEnterPriseDropDown.show ? (
                          <RiArrowDropUpLine />
                        ) : (
                          <RiArrowDropDownLine />
                        )}
                      </div>
                    </div>

                    <div
                      className={`my-2 ${
                        showEnterPriseDropDown.show
                          ? "dropdown_show"
                          : "dropdown_s"
                      }`}
                    >
                      <ul>
                        {item.items?.map((dItems, index) => (
                          <li
                            key={index}
                            className={`w-100 dropdown_list px-2 py-1 ml-4 ${
                              dItems.role === true ? "showTabs" : "d-none"
                            } ${dItems.hidden ? "hidden" : ""}`}
                          >
                            <Link
                              to={dItems.link}
                              className={`w-100 p-0 m-0 d-flex ${
                                curPathOne === dItems.display
                                  ? "text-primary"
                                  : "text-secondary"
                              }  ${dItems.disable ? "disable" : ""}`}
                              target={dItems.targe}
                              onClick={() => {
                                if (isMobile) {
                                  setToggle(!toggle);
                                }
                              }}
                            >
                              <div
                                className="w-100 d-flex justify-content-between align-items-center"
                                style={{ fontSize: "14px" }}
                              >
                                {dItems.display.replace("-", " ")}
                                {dItems.icon}
                              </div>
                            </Link>
                            {/* Render subItems if they exist */}
                            <>
                              {dItems.subItems && (
                                <ul className="sub-menu pt-1">
                                  {dItems.subItems?.map((subItem, subIndex) => (
                                    <div
                                      key={subIndex}
                                      className="d-flex justify-content-between align-items-center"
                                      style={{
                                        padding: "0.35rem 0rem",
                                      }}
                                    >
                                      <li
                                        className={`w-100 p-0 sub-menu-item ${
                                          subItem.hidden ? "hidden" : ""
                                        }`}
                                      >
                                        <Link
                                          to={subItem.link}
                                          className={customDashesStyle(subItem)}
                                          target={subItem.targe}
                                          onClick={(e) => {
                                            e.preventDefault();
                                            handleClick(subItem);
                                            if (isMobile) {
                                              setToggle(!toggle);
                                            }
                                          }}
                                        >
                                          {subItem.display.replace("-", " ")}
                                        </Link>
                                      </li>
                                      <Tooltip
                                        placement="top"
                                        title="Remove Dashboard"
                                      >
                                        <IoMdRemoveCircleOutline
                                          className="h5 cursors remove_icon"
                                          onClick={(e) => {
                                            e.preventDefault();
                                            handleDelete(subItem);
                                          }}
                                        />
                                      </Tooltip>
                                    </div>
                                  ))}
                                </ul>
                              )}
                            </>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
                {/* 10. RevenueIQ Dropdown */}
                {revenueIQMenu &&
                  revenueIQDropDown?.map((item, index) => (
                    <div
                      key={index}
                      className={`${
                        item.role === pageVisibility.revenueIQ
                          ? "showTabs"
                          : "d-none"
                      } sidebar_menu_item w-100  ${
                        activeRevenueBar &&
                        showRevenueIQDropdown.active &&
                        "active"
                      }`}
                    >
                      <div
                        onClick={() => {
                          setShowRevenueIQDropdown({
                            ...showRevenueIQDropdown,
                            active: true,
                            show: !showRevenueIQDropdown.show,
                          });
                        }}
                        className="d-flex  w-100 align-items-center "
                      >
                        <div className="menu_item_icon  text-secondary ">
                          {item.icon}
                        </div>
                        <div className="sidebar_menu_item_text  ml-2 ">
                          {item.display.replace("-", " ")}
                        </div>
                        <div className="ml-1">
                          {showRevenueIQDropdown.show ? (
                            <RiArrowDropUpLine />
                          ) : (
                            <RiArrowDropDownLine />
                          )}
                        </div>
                      </div>

                      <div
                        className={` my-2  ${
                          showRevenueIQDropdown.show
                            ? "dropdown_show"
                            : "dropdown_s"
                        }`}
                      >
                        <ul>
                          {item.items?.map((dItems, index) => (
                            <li
                              key={index}
                              className={`w-100  dropdown_list px-2 py-1 ml-4 ${
                                dItems.role === true ? "showTabs" : "d-none"
                              }
                        ${dItems.hidden ? "hidden" : ""} `}
                            >
                              <Link
                                to={dItems.link}
                                className={`w-100 p-0 m-0   d-flex ${
                                  curPathOne === dItems.display
                                    ? "text-primary"
                                    : "text-secondary"
                                } ${dItems.disable ? "disable" : ""}`}
                                target={dItems.targe}
                                onClick={() => {
                                  if (isMobile) {
                                    setToggle(!toggle);
                                  }
                                }}
                              >
                                {dItems.display.replace("-", " ")}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                {/* 6. Patients */}
                {navItems
                  ?.filter((item) => item.display === "patients")
                  .map((item, index) => (
                    <Link
                      to={item.path}
                      key={index}
                      target={item.targe}
                      className={`${
                        item.role === true ? "showTabs" : "d-none"
                      }`}
                      style={{ marginBottom: "6px" }}
                    >
                      <div
                        onClick={() => {
                          if (isMobile) {
                            setToggle(!toggle); // In mobile, toggle open/close
                          } else {
                            setToggle(false); // In desktop, just close
                          }
                          setDropdown({
                            ...showDropdown,
                            active: false,
                            show: false,
                          });
                        }}
                        className={`sidebar_menu_item d-flex pb-3 align-items-center ${
                          activeIndex === index ? "active" : ""
                        }`}
                      >
                        <div className="menu_item_icon text-secondary">
                          {item.icon}
                        </div>
                        <div className="sidebar_menu_item_text ml-2">
                          {item.display}
                        </div>
                      </div>
                    </Link>
                  ))}
                {/* 9. Masters Dropdown */}
                {mastersMenu &&
                  mastersDropDown?.map((item, index) => (
                    <div
                      key={index}
                      className={` sidebar_menu_item w-100  ${
                        activeMasterBar && showMasterDropdown.active && "active"
                      }`}
                    >
                      <div
                        onClick={() => {
                          setShowMasterDropdown({
                            ...showMasterDropdown,
                            active: true,
                            show: !showMasterDropdown.show,
                          });
                        }}
                        className="d-flex  w-100 align-items-center "
                      >
                        <div className="menu_item_icon  text-secondary ">
                          {item.icon}
                        </div>
                        <div className="sidebar_menu_item_text  ml-2 ">
                          {item.display}
                        </div>
                        <div className="ml-1">
                          {showMasterDropdown.show ? (
                            <RiArrowDropUpLine />
                          ) : (
                            <RiArrowDropDownLine />
                          )}
                        </div>
                      </div>

                      <div
                        className={` my-2  ${
                          showMasterDropdown.show
                            ? "dropdown_show"
                            : "dropdown_s"
                        }`}
                      >
                        <ul>
                          {item.items?.map((dItems, index) => (
                            <li
                              key={index}
                              className={`w-100  dropdown_list px-2 py-1 ml-4 ${
                                dItems.role === true ? "showTabs" : "d-none"
                              }`}
                            >
                              <Link
                                to={dItems.link}
                                className={`w-100 p-0 m-0 d-flex ${
                                  curPathOne === dItems.display
                                    ? "text-primary"
                                    : "text-secondary"
                                } ${dItems.disable ? "disable" : ""}`}
                                target={dItems.targe}
                                onClick={() => {
                                  if (isMobile) {
                                    setToggle(!toggle);
                                  }
                                }}
                              >
                                {dItems.display.replace("-", " ")}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                {/* 12. Website */}
                {navItems
                  ?.filter((item) => item.display === "website")
                  .map((item, index) => (
                    <Link
                      to={item.path}
                      key={index}
                      target={item.targe}
                      className={`${
                        item.role === true ? "showTabs" : "d-none"
                      }`}
                      style={{ marginBottom: "7px" }}
                    >
                      <div
                        onClick={() => {
                          if (isMobile) {
                            setToggle(!toggle); // In mobile, toggle open/close
                          } else {
                            setToggle(false); // In desktop, just close
                          }
                          setDropdown({
                            ...showDropdown,
                            active: false,
                            show: false,
                          });
                        }}
                        className={`sidebar_menu_item d-flex pb-3 align-items-center ${
                          activeIndex === index ? "active" : ""
                        }`}
                      >
                        <div className="menu_item_icon text-secondary">
                          {item.icon}
                        </div>
                        <div className="sidebar_menu_item_text ml-2">
                          {item.display}
                        </div>
                      </div>
                    </Link>
                  ))}

                {/* 7. Reputation */}
                {navItems
                  ?.filter((item) => item.display === "reputation")
                  .map((item, index) => (
                    <Link
                      to={item.path}
                      key={index}
                      target={item.targe}
                      className={`${
                        item.role === true ? "showTabs" : "d-none"
                      }`}
                    >
                      <div
                        onClick={() => {
                          if (isMobile) {
                            setToggle(!toggle); // In mobile, toggle open/close
                          } else {
                            setToggle(false); // In desktop, just close
                          }
                          setDropdown({
                            ...showDropdown,
                            active: false,
                            show: false,
                          });
                        }}
                        className={`sidebar_menu_item d-flex pb-3 align-items-center ${
                          activeIndex === index ? "active" : ""
                        }`}
                        style={{ marginBottom: "4px" }}
                      >
                        <div className="menu_item_icon text-secondary">
                          {item.icon}
                        </div>
                        <div className="sidebar_menu_item_text ml-2">
                          {item.display}
                        </div>
                      </div>
                    </Link>
                  ))}

                {/* 8. Insurance */}
                {navItems
                  ?.filter((item) => item.display === "insurance")
                  .map((item, index) => (
                    <Link
                      to={item.path}
                      key={index}
                      target={item.targe}
                      className={`${
                        item.role === true ? "showTabs" : "d-none"
                      }`}
                    >
                      <div
                        onClick={() => {
                          if (isMobile) {
                            setToggle(!toggle); // In mobile, toggle open/close
                          } else {
                            setToggle(false); // In desktop, just close
                          }
                          setDropdown({
                            ...showDropdown,
                            active: false,
                            show: false,
                          });
                        }}
                        className={`sidebar_menu_item d-flex pb-3 align-items-center ${
                          activeIndex === index ? "active" : ""
                        }`}
                        style={{ marginBottom: "4px" }}
                      >
                        <div className="menu_item_icon text-secondary">
                          {item.icon}
                        </div>
                        <div className="sidebar_menu_item_text ml-2">
                          {item.display}
                        </div>
                      </div>
                    </Link>
                  ))}

                {/* 11. Others Dropdown */}
                {dropDown?.map((item, index) => (
                  <div
                    key={index}
                    className={` sidebar_menu_item w-100  ${
                      activeBar && showDropdown.active && "active"
                    }`}
                  >
                    <div
                      onClick={() => {
                        setDropdown({
                          ...showDropdown,
                          active: true,
                          show: !showDropdown.show,
                        });
                      }}
                      className="d-flex  w-100 align-items-center "
                    >
                      <div className="menu_item_icon  text-secondary ">
                        {item.icon}
                      </div>
                      <div className="sidebar_menu_item_text  ml-2 ">
                        {item.display}
                      </div>
                      <div className="ml-1">
                        {showDropdown.show ? (
                          <RiArrowDropUpLine />
                        ) : (
                          <RiArrowDropDownLine />
                        )}
                      </div>
                    </div>

                    <div
                      className={` my-2  ${
                        showDropdown.show ? "dropdown_show" : "dropdown_s"
                      }`}
                    >
                      <ul>
                        {item.items?.map((dItems, index) => (
                          <li
                            key={index}
                            className={` w-100  dropdown_list px-2 py-1 ml-4  ${
                              dItems.role === true ? "showTabs" : "d-none"
                            } ${dItems.hidden ? "hidden" : ""}`}
                          >
                            <Link
                              to={dItems.link}
                              className={`w-100 p-0 m-0   d-flex  ${
                                curPathOne === dItems.display
                                  ? "text-primary"
                                  : "text-secondary"
                              }  ${dItems.disable ? "disable" : ""}`}
                              target={dItems.targe}
                              onClick={() => {
                                if (isMobile) {
                                  setToggle(!toggle);
                                }
                              }}
                            >
                              {dItems.display}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}

                {/* 13. Settings Dropdown */}
                {settingsMenu &&
                  settingsDropDown?.map((item, index) => (
                    <div
                      key={index}
                      className={` sidebar_menu_item w-100  ${
                        activeSettingsBar &&
                        showSettingsDropdown.active &&
                        "active"
                      }`}
                    >
                      <div
                        onClick={() => {
                          setShowSettingsDropdown({
                            ...showSettingsDropdown,
                            active: true,
                            show: !showSettingsDropdown.show,
                          });
                        }}
                        className="d-flex  w-100 align-items-center "
                      >
                        <div className="menu_item_icon  text-secondary ">
                          {item.icon}
                        </div>
                        <div className="sidebar_menu_item_text  ml-2 ">
                          {item.display}
                        </div>
                        <div className="ml-1">
                          {showSettingsDropdown.show ? (
                            <RiArrowDropUpLine />
                          ) : (
                            <RiArrowDropDownLine />
                          )}
                        </div>
                      </div>
                      <div
                        className={` my-2  ${
                          showSettingsDropdown.show
                            ? "dropdown_show"
                            : "dropdown_s"
                        }`}
                      >
                        <ul>
                          {item.items?.map((dItems, index) => (
                            <li
                              key={index}
                              className={`w-100  dropdown_list px-2 py-1 ml-4  ${
                                dItems.role === true ? "showTabs" : "d-none"
                              }
                         `}
                            >
                              <Link
                                to={dItems.link}
                                className={`w-100 p-0 m-0 d-flex  ${
                                  curPathOne === dItems.display
                                    ? "text-primary"
                                    : "text-secondary"
                                }  ${dItems.disable ? "disable" : ""}`}
                                target={dItems.targe}
                                onClick={() => {
                                  if (isMobile) {
                                    setToggle(!toggle);
                                  }
                                }}
                              >
                                {dItems.display.replace("-", " ")}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
              </>
            )}
          </div>
        </div>
      </div>
      <DashboardModal
        newDashboardModal={newDashboardModal}
        setNewDashboardModal={setNewDashboardModal}
      />
      <DashboardDelConfirm
        dashDelConfirm={dashDelConfirm}
        setDashDelConfirm={setDashDelConfirm}
        delCustomBoard={delCustomBoard}
        setDelCustomBoard={setDelCustomBoard}
      />
    </>
  );
};

export default Sidebar;
