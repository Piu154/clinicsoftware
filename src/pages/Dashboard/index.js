import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BsFilterLeft } from "react-icons/bs";
import { AiOutlineUser } from "react-icons/ai";
import Sidebar from "../../components/common/Sidebar";
import SwitchLink from "../../components/common/SwitchLink";
import { Dropdown } from "react-bootstrap";
import { defaultLogOut } from "../../services";
import { useDispatch, useSelector } from "react-redux";
import { IoIosLogOut } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import EditUser from "./users/EditUser";
import { fetchUsers } from "../../redux/getUsers/getUsersSlice";
import { serverUrl } from "../../config";
import { useContext } from "react";
import { Context } from "../../components/common/AppCentralisedDataStore";
import moment from "moment-timezone";
import PatientSearch from "../../components/common/PatientSearch";
import ClinicSearch from "../../components/common/ClinicSearch";
import PagesRoutes from "./PagesRoutes";
import { FaRegCopy } from "react-icons/fa6";
import { Tooltip } from "antd";
import { toast } from "react-toastify";
import { GoSearch } from "react-icons/go";
import { audittrial } from "../../redux/AudittrailSlice/AudittrailSlice";
import PatientSearchByOpd from "../../components/common/PatientSearchByOpd";

const Dashboard = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { setKPIAddAccess, setDefaultDate, user, inputFields } =
    useContext(Context);
  const [toggle, setToggle] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [modifyId, setModifyId] = useState(null);
  const [title, setTitle] = useState("");
  const { userName } = useSelector((state) => state.OtpSlices);
  // const { users } = useSelector((state) => state.usersList);
  const { pathname } = location;
  const [showSearch, setShowSearch] = useState(false);
  // const token = localStorage.getItem("_t");
  // console.log("userName", userName);
  /////////////////////////////////////////////
  useEffect(() => {
    if (
      pathname !== "/PracticeIQ" &&
      pathname !== "/dashboard/campaigns/Campaign-Edit" &&
      pathname !== "/dashboard/roles/role-Access" &&
      pathname !== "/dashboard/payments/payments-Details" &&
      pathname !== "/dashboard/patients/patient-Details" &&
      pathname !== "/dashboard/users/user-Audit"
    ) {
      localStorage.setItem("lastRoute", pathname);
    }
    if (
      userName[
        "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
      ] === "Super Admin"
    ) {
      setKPIAddAccess(true);
    }
  }, [pathname, userName, setKPIAddAccess]);

  // useEffect(() => {
  //   dispatch(fetchUsers());
  // }, [dispatch]);

  ///////// TO RELOAD THE PAGE AT MIDNIGHT 12 AM AS PER CDT TIMEZONE /////////////////
  useEffect(() => {
    const reloadAtMidnight = () => {
      const currentDateTimeCDT = moment().tz("America/Menominee");
      const currentCDTTime = currentDateTimeCDT.format("HH:mm:ss");

      if (currentCDTTime === "00:00:00") {
        // It's midnight, trigger a reload
        window.location.reload();
      }
    };
    // Calculate the time until midnight
    const now = moment().tz("America/Menominee");
    const midnight = now.clone().startOf("day").add(1, "day"); // Next midnight
    const timeUntilMidnight = midnight.diff(now);

    // Set a timeout to trigger the reload at midnight
    const timeout = setTimeout(reloadAtMidnight, timeUntilMidnight);

    return () => {
      clearTimeout(timeout); // Clear the timeout when the component is unmounted
    };
  }, []);
  ///////// TO RELOAD THE PAGE AT MIDNIGHT 12 AM AS PER CDT TIMEZONE /////////////////

  //////////////////// BROWSER TAB TITLE ////////////////////////////////
  useEffect(() => {
    // Split the pathname and remove any empty strings
    const segments = pathname.split("/").filter(Boolean);
    // Take the last segment for the title
    const lastSegment = segments[segments.length - 1] || "";
    // Replace underscores with spaces and capitalize the first letter of each word
    const formattedTitle = lastSegment
      .replace("_", " ")
      .split(" ")
      ?.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");

    document.title = formattedTitle
      ? `${formattedTitle} - Dental Booking Online`
      : "Dental Booking Online";
  }, [pathname]);
  //////////////////// BROWSER TAB TITLE ////////////////////////////////

  const nameClaim =
    userName?.["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"];
  const displayName = Array.isArray(nameClaim) ? nameClaim[0] : nameClaim;
  // console.log("displayName", displayName);
  const Logout = async () => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `
        Logged Out`,
      })
    );
    navigate("/logout");
  };

  const email =
    userName[
      "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
    ];

  //************AS IN TOKEN RESPONSE WE ARE GETTING EMAIL ID IN THE FIELD OF NAME */
  const getUsers = user.filter((e) => e.email === email);

  //************ ******************************************************************//

  const myProfile = () => {
    const allFruits = Object.assign({}, ...getUsers);
    // console.log('allFruits', allFruits)
    setModifyId({ ...allFruits, roles: allFruits.roleName.toString() });
    setShowEdit(true);
    setTitle("My Profile");
  };

  const logoutUrl = `${window.location.origin}/logout`;

  const handleCopy = () => {
    navigator.clipboard
      .writeText(logoutUrl)
      .then(() => {
        toast.success("Copied Successfully!", {
          position: "top-right",
        });
      })
      .catch((err) => {
        toast.error("Failed to copy URL", {
          position: "top-right",
        });
        console.error("Error copying to clipboard:", err);
      });
  };
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setShowSearch(false); // auto-hide mobile dropdown on desktop view
      }
    };

    // Initial check
    handleResize();

    // Listen for resize
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <>
      <div className="dashboard  d-flex">
        <Sidebar toggle={toggle} setToggle={setToggle} />
        <div
          onClick={() => setToggle(false)}
          className={`sidebar_warper ${toggle && "sidebar_warper_not"}`}
        ></div>
        <div className="view w-100">
          <div className="view_container">
            <div className="pr-5 pl-3 py-3 mb-3 view_navbar shadow top-0 w-100">
              <div className="navbar_container">
                <div className="search_bars">
                  <div className="nav_toggle">
                    <BsFilterLeft
                      className="bar_btn"
                      onClick={() => setToggle(!toggle)}
                    />
                    <span className="server">
                      {serverUrl !== "production" && "Staging"}
                    </span>
                  </div>

                  <div
                    className="d-none d-md-flex align-items-center  "
                    style={{
                      gap: "2rem",
                    }}
                  >
                    <ClinicSearch />
                    <PatientSearch />
                    <PatientSearchByOpd />
                  </div>
                </div>

                <div className="d-flex align-items-center">
                  <GoSearch
                    className="search_icon d-md-none "
                    style={{ fontSize: "1.2rem", cursor: "pointer" }}
                    onClick={() => setShowSearch(!showSearch)}
                  />

                  {/* User Dropdown */}
                  <Dropdown className="custom-dropdown">
                    <Dropdown.Toggle
                      className="dropdown-basic shadow-none d-flex align-items-center"
                      variant="Primary"
                    >
                      <AiOutlineUser
                        style={{ fontSize: "1rem" }}
                        className="mr-1"
                      />
                      <span
                        style={{
                          fontSize: "12.33px",
                        }}
                      >
                        Hi,&nbsp;
                        {userName &&
                          userName[
                            "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"
                          ][0].split(" ")[0]}
                      </span>
                    </Dropdown.Toggle>
                    <Dropdown.Menu className="profile_menu">
                      <Dropdown
                        onClick={() => myProfile()}
                        className="px-3 py-1 border-bottom cursors d-flex align-items-center"
                      >
                        <CgProfile
                          className="mr-1 text-color"
                          style={{ fontSize: "1.2rem", color: "gray" }}
                        />
                        <p style={{ marginBottom: "0.3rem" }}>My Profile</p>
                      </Dropdown>

                      <Dropdown
                        onClick={() => Logout()}
                        className="px-3 py-1 cursors d-flex align-items-center"
                      >
                        <IoIosLogOut
                          className="mr-1 text-color"
                          style={{ fontSize: "1.2rem", color: "gray" }}
                        />
                        <p style={{ marginBottom: "0.3rem", color: "#000" }}>
                          Logout
                        </p>
                      </Dropdown>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>

              {/* Search Dropdown for Mobile */}
              {showSearch && (
                <div className="mobile_search_dropdown">
                  <ClinicSearch />
                  <PatientSearch />
                  <PatientSearchByOpd />
                </div>
              )}
            </div>
            <div className="px-3 pt-1 overflow-hidden  switch_class ">
              <SwitchLink />
              <PagesRoutes />
            </div>
          </div>
        </div>
        <EditUser
          showEdit={showEdit}
          setShowEdit={setShowEdit}
          modifyId={modifyId}
          title={title}
        />
      </div>
    </>
  );
};

export default Dashboard;
