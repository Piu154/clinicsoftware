import React, { useEffect, useMemo, useState, useRef } from "react";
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

import NotificationBell from "./PracticeIQ/Notificationbell";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";
import connection from "../../services/signalrService";

const Dashboard = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const {
    setKPIAddAccess,
    setDefaultDate,
    user,
    inputFields,
    startDate,
    endDate,
    notifications,
    setNotifications,
  } = useContext(Context);
  const [toggle, setToggle] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [modifyId, setModifyId] = useState(null);
  const [title, setTitle] = useState("");
  const { userName } = useSelector((state) => state.OtpSlices);
  const { pathname } = location;
  const [showSearch, setShowSearch] = useState(false);
  const { authData } = useSelector((state) => state.OtpSlices);
  const [isLoadingNotif, setIsLoadingNotif] = useState(false);

  // ── Flag to block SignalR individual updates during bulk mark-all ──
  const isBulkMarkingRef = useRef(false);

  const permissions = useMemo(() => {
    if (!authData || !Array.isArray(authData)) {
      return { notificationShow: false };
    }
    return {
      notificationShow: authData.includes("/dashboard/Notification"),
    };
  }, [authData]);

  const loadNotifications = async () => {
    if (!inputFields) return;
    setIsLoadingNotif(true);
    try {
      const { data } = await axiosInstance.get(
        `/api/Notification/GetNotifications/${inputFields}`,
        { params: { startDate, endDate } },
      );
      setNotifications(
        data?.status?.isSuccess === true
          ? data.data
          : Array.isArray(data)
            ? data
            : [],
      );
    } catch {
      setNotifications([]);
    } finally {
      setIsLoadingNotif(false);
    }
  };

  useEffect(() => {
    loadNotifications();
  }, [inputFields, startDate, endDate]);

  useEffect(() => {
    let cancelled = false;

    const onReceived = (newNotification) => {
      setNotifications((prev) => [
        { ...newNotification, isRead: false },
        ...prev,
      ]);
    };

    const onRead = (notificationId) => {
      if (isBulkMarkingRef.current) return;
      setNotifications((prev) =>
        prev.map((n) => (n.id === notificationId ? { ...n, isRead: true } : n)),
      );
    };

    const onAllRead = () => {
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    };

    // clear any stale/duplicate handlers first
    connection.off("NotificationReceived");
    connection.off("NotificationRead");
    connection.off("AllNotificationsRead");

    connection.on("NotificationReceived", onReceived);
    connection.on("NotificationRead", onRead);
    connection.on("AllNotificationsRead", onAllRead);

    connection.onreconnecting((err) =>
      console.warn("SignalR reconnecting:", err),
    );
    connection.onreconnected((id) => console.log("SignalR reconnected:", id));
    connection.onclose((err) => console.warn("SignalR closed:", err));

    const startConnection = async () => {
      while (!cancelled && connection.state === "Disconnected") {
        try {
          await connection.start();
          console.log("SignalR connected, id:", connection.connectionId);
          return;
        } catch (err) {
          console.error("SignalR start failed, retrying in 5s:", err);
          await new Promise((r) => setTimeout(r, 5000));
        }
      }
    };

    startConnection();

    // return () => {
    //   cancelled = true;
    //   connection.off("NotificationReceived", onReceived);
    //   connection.off("NotificationRead", onRead);
    //   connection.off("AllNotificationsRead", onAllRead);
    // };
  }, []);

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

  // Reload at midnight CDT
  useEffect(() => {
    const reloadAtMidnight = () => {
      const currentDateTimeCDT = moment().tz("America/Menominee");
      const currentCDTTime = currentDateTimeCDT.format("HH:mm:ss");
      if (currentCDTTime === "00:00:00") {
        window.location.reload();
      }
    };
    const now = moment().tz("America/Menominee");
    const midnight = now.clone().startOf("day").add(1, "day");
    const timeUntilMidnight = midnight.diff(now);
    const timeout = setTimeout(reloadAtMidnight, timeUntilMidnight);
    return () => clearTimeout(timeout);
  }, []);

  // Browser tab title
  useEffect(() => {
    const segments = pathname.split("/").filter(Boolean);
    const lastSegment = segments[segments.length - 1] || "";
    const formattedTitle = lastSegment
      .replace("_", " ")
      .split(" ")
      ?.map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
    document.title = formattedTitle
      ? `${formattedTitle} - Dental Booking Online`
      : "Dental Booking Online";
  }, [pathname]);

  const nameClaim =
    userName?.["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"];
  const displayName = Array.isArray(nameClaim) ? nameClaim[0] : nameClaim;

  const Logout = async () => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Logged Out`,
      }),
    );
    navigate("/logout");
  };

  const email =
    userName[
      "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
    ];

  const getUsers = user.filter((e) => e.email === email);

  const myProfile = () => {
    const allFruits = Object.assign({}, ...getUsers);
    setModifyId({ ...allFruits, roles: allFruits.roleName.toString() });
    setShowEdit(true);
    setTitle("My Profile");
  };

  const logoutUrl = `${window.location.origin}/logout`;

  const handleCopy = () => {
    navigator.clipboard
      .writeText(logoutUrl)
      .then(() => {
        toast.success("Copied Successfully!", { position: "top-right" });
      })
      .catch((err) => {
        toast.error("Failed to copy URL", { position: "top-right" });
        console.error("Error copying to clipboard:", err);
      });
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setShowSearch(false);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ── Mark single notification as read ──────────────────────
  const handleMarkRead = async (id) => {
    try {
      await axiosInstance.put(`/api/Notification/${inputFields}/IsRead/${id}`);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n)),
      );
    } catch {
      // silent
    }
  };

  // ── Mark ALL notifications as read ────────────────────────
  const handleMarkAllRead = async () => {
    const unreadIds = notifications.filter((n) => !n.isRead).map((n) => n.id);
    if (!unreadIds.length) return;

    // 1. Block SignalR from firing 100 individual toasts/updates
    isBulkMarkingRef.current = true;

    // 2. Optimistic UI update — mark all read instantly
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));

    try {
      // 3. Fire all API calls silently in background
      await Promise.all(
        unreadIds.map((id) =>
          axiosInstance.put(`/api/Notification/${inputFields}/IsRead/${id}`),
        ),
      );
    } catch {
      // 4. On failure, revert optimistic update
      setNotifications((prev) =>
        prev.map((n) =>
          unreadIds.includes(n.id) ? { ...n, isRead: false } : n,
        ),
      );
    } finally {
      // 5. Unblock SignalR updates
      isBulkMarkingRef.current = false;
    }
  };

  // ── Tick: Status=Completed (also sets IsRead=true server-side) ───────────
  // Throws on failure so NotificationBell can revert its optimistic override.
  const handleCompleteNotification = async (id, notif) => {
    await axiosInstance.put(
      `/api/Notification/${inputFields}/Status/${id}`,
      null,
      {
        params: { status: "Completed" },
      },
    );
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, isRead: true, status: "Completed" } : n,
      ),
    );
  };

  // ── Cross: Status=Ignored (also sets IsRead=true server-side) ────────────
  // Throws on failure so NotificationBell can revert its optimistic override.
  const handleIgnoreNotification = async (id, notif) => {
    await axiosInstance.put(
      `/api/Notification/${inputFields}/Status/${id}`,
      null,
      {
        params: { status: "Ignored" },
      },
    );
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, isRead: true, status: "Ignored" } : n,
      ),
    );
  };

  return (
    <>
      <div className="dashboard d-flex">
        <Sidebar toggle={toggle} setToggle={setToggle} />
        <div
          onClick={() => setToggle(false)}
          className={`sidebar_warper ${toggle && "sidebar_warper_not"}`}
        ></div>
        <div className="view w-100">
          <div className="view_container">
            <div
              className=" pl-3 py-3 mb-3 view_navbar shadow top-0 w-100"
              style={{
                paddingRight: "65px",
              }}
            >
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
                    className="d-none d-md-flex align-items-center"
                    style={{ gap: "2rem" }}
                  >
                    <ClinicSearch />
                    <PatientSearch />
                    <PatientSearchByOpd />
                  </div>
                </div>

                <div
                  className="d-flex align-items-center"
                  style={{ gap: "8px" }}
                >
                  <GoSearch
                    className="search_icon d-md-none"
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
                      <span style={{ fontSize: "12.33px" }}>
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

                  {/* ── Bell with notification dropdown ── */}
                  {permissions.notificationShow && (
                    <NotificationBell
                      notifications={notifications}
                      isLoading={isLoadingNotif}
                      onMarkRead={(id) =>
                        setNotifications((prev) =>
                          prev.map((n) =>
                            n.id === id ? { ...n, isRead: true } : n,
                          ),
                        )
                      }
                      onMarkAllRead={() =>
                        setNotifications((prev) =>
                          prev.map((n) => ({ ...n, isRead: true })),
                        )
                      }
                      onComplete={handleCompleteNotification}
                      onIgnore={handleIgnoreNotification}
                    />
                  )}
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
            <div className="px-3 pt-1 overflow-hidden switch_class">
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
