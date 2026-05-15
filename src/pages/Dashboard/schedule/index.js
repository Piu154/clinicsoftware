import React, {
  useEffect,
  useState,
  useContext,
  useRef,
  useCallback,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { Calendar, momentLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import Skeleton from "react-loading-skeleton";

import {
  fetchAppoitmnetchedular,
  fetchSchedular,
  fetchSchedularData,
} from "../../../redux/schedularSlice/schedularSlice";
import {
  fetchOperatories,
  fetchOperatoriesSchedular,
  fetchProviders,
  fetchProvidersSchedular,
  updateLocalAppointmentStatus,
} from "../../../redux/operatoriesSlice/OperatoriesSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import ApptBookingModal from "./ApptBookingModal";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import { useLocation } from "react-router-dom";
import { fetchTreatmentPlan } from "../../../redux/PracticeIQSlice/PracticeIQSlice";
import { fetchMonthsData } from "../../../redux/monthDateSlice/MonthDateSlice";
import { containerClasses, TextareaAutosize } from "@mui/material";
import { FaFilter } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import { Popover, Switch, Tooltip } from "antd";
import FilterModal from "./FilterModal";
import DateScroll from "./DateScroll";
import { Dropdown, Button, Menu } from "antd";
import {
  getCloseDayData,
  submitBlockDay,
} from "../../../redux/BlockDaySlice/BlockDaySlice";
import { Col, Container, Modal, ModalBody, Row } from "react-bootstrap";
import { toast } from "react-toastify";
import BlockoutModal from "../../../components/PatientOverviews/BlockoutModal";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";
import AppointmentNoteModal from "./AppointmentNoteModal";

moment.locale("America/Menominee");
const localizer = momentLocalizer(moment);

const eventStyleGetter = (event, view) => {
  const backgroundColor = event.hexColor;

  let borderColor;
  if (event?.providerId == 0) {
    borderColor = "#94a3b8";
  } else {
    const confirmStatus = String(event?.confirmStatus)?.toLowerCase().trim();

    if (
      confirmStatus === "confirmed" ||
      confirmStatus === "confirm" ||
      event?.confirmed === 21
    ) {
      borderColor = "#22c55e";
    } else if (
      confirmStatus === "unconfirm" ||
      confirmStatus === "unconfirmed" ||
      event?.confirmed === 19
    ) {
      borderColor = "#eab308";
    } else {
      borderColor = backgroundColor; // default color
    }
  }

  const style = {
    backgroundColor:
      event?.providerId == 0 ? "rgba(212, 212, 212, 0.7)" : "#c7d2fe",
    borderRadius: "12px",
    color: "#1e3a8a",
    fontWeight: "bold",
    borderLeft: `6px solid ${borderColor}`,
    borderRight: "none",
    borderBottom: "none",
    borderTop: "none",
    display: "block",
  };

  if (view === "month") {
    style.backgroundColor = "#3174ad";
    style.borderRadius = "8px";
    style.textAlign = "center";
  }

  const className = event?.providerId == 0 ? "" : "hover_enabled";

  return { style, className };
};

const Schedule = () => {
  const [noteModal, setNoteModal] = useState({ visible: false, event: null });
  const [selectAll, setSelectAll] = useState(true);
  const dispatch = useDispatch();
  const location = useLocation();

  // Redux selectors
  const {
    schedularData,
    isLoading,
    appoitmentSchedularData,
    isLoadingAppoitmentSchedular,
  } = useSelector((state) => state.schedular);
  const { operatoriesSchedular, providersSchedular } = useSelector(
    (state) => state.operatoriesList,
  );
  const { clinics } = useSelector((state) => state.clinics);
  const { monthsData, isLoadingMonthsData } = useSelector(
    (state) => state.monthsDataSlices,
  );
  const { closeDayData, isLoadingCloseDayData } = useSelector(
    (state) => state.blockDaySlices,
  );
  // console.log("schedularData", schedularData);
  // State variables
  const [events, setEvents] = useState([]);
  const [originalEvents, setOriginalEvents] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState([]);
  const [showLoading, setShowLoading] = useState(false);
  const [updateOperatories, setUpdateOperatories] =
    useState(operatoriesSchedular);
  const [toggledOperatories, setToggledOperatories] = useState([]);
  const [resourceMap, setResourceMap] = useState([]);
  const [allOratories, setAllOratories] = useState([]);

  // New loading states to prevent concurrent API calls
  const [isDataLoading, setIsDataLoading] = useState(false);
  const [isSchedulerLoading, setIsSchedulerLoading] = useState(false);

  let childRef = useRef(null);

  const {
    inputFields,
    inputFieldsValue,
    startDate,
    patientInputFields,
    setPatientInputFields,
  } = useContext(Context);

  const [currentDate, setCurrentDate] = useState(
    location.state
      ? moment(location.state).tz("America/Menominee").format("YYYY-MM-DD")
      : moment().tz("America/Menominee").format("YYYY-MM-DD HH:mm:ss"),
  );
  const [view, setView] = useState("day");
  const [isApptBookOpen, setIsApptBookOpen] = useState(false);
  const [slotInfo, setSlotInfo] = useState({});
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [open, setOpen] = useState(false);
  const [isDayClosed, setIsDayClosed] = useState(false);
  const [close, setClosed] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [prevMonth, setPrevMonth] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [originalOrder, setOriginalOrder] = useState([]);
  const [alternateModal, setAlternateModalVisible] = useState(false);
  const { authData } = useSelector((state) => state.OtpSlices);
  const [showMonthView, setShowMonthView] = useState();
  const getMonthView = () => {
    const matchSendFormUrl = authData.includes(
      "/dashboard/scheduler/Monthview",
    );

    setShowMonthView(matchSendFormUrl);
  };

  useEffect(() => {
    getMonthView();
  }, []);

  const debouncedFetchSchedulerData = useCallback(
    (() => {
      let timeoutId;
      return (inputFields, currentDate) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(async () => {
          if (inputFields == 0 || isSchedulerLoading) return;

          setIsSchedulerLoading(true);

          try {
            await dispatch(
              fetchSchedularData({
                inputFields,
                currentDate: moment(currentDate).format("YYYY-MM-DD"),
              }),
            );

            // Small delay between calls
            await new Promise((resolve) => setTimeout(resolve, 150));

            await dispatch(
              fetchAppoitmnetchedular({
                inputFields,
                currentDate: moment(currentDate).format("YYYY-MM-DD"),
              }),
            );

            await new Promise((resolve) => setTimeout(resolve, 150));

            const closeDayResult = await dispatch(
              getCloseDayData({
                clinicid: inputFields,
                startDate: moment(currentDate).format("YYYY-MM-DD"),
              }),
            );

            if (closeDayResult?.payload?.status?.isSuccess) {
              setIsDayClosed(closeDayResult.payload.data.iscloseday);
            } else {
              setIsDayClosed(false);
            }
          } catch (error) {
            console.error("Error fetching scheduler data:", error);
            // Don't throw error, just log it to prevent UI crashes
          } finally {
            setIsSchedulerLoading(false);
          }
        }, 300); // 300ms debounce
      };
    })(),
    [dispatch, isSchedulerLoading],
  );

  // Debounced initial data fetch
  const debouncedInitialDataFetch = useCallback(
    (() => {
      let timeoutId;
      return async (inputFields) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(async () => {
          if (inputFields == 0 || isDataLoading) return;

          setIsDataLoading(true);

          try {
            // Fetch providers and operatories in sequence
            await dispatch(fetchProvidersSchedular(inputFields));
            await new Promise((resolve) => setTimeout(resolve, 200));

            await dispatch(fetchOperatoriesSchedular(inputFields));
          } catch (error) {
            console.error("Error fetching initial data:", error);
          } finally {
            setIsDataLoading(false);
          }
        }, 200);
      };
    })(),
    [dispatch, isDataLoading],
  );

  // Handle Yes for block/unblock day
  const handleYes = async () => {
    try {
      const values = {
        clinicid: inputFields,
        startDate: moment(currentDate).format("YYYY-MM-DD"),
        isClosed: !isDayClosed,
      };

      const res = await dispatch(submitBlockDay(values));

      if (res?.payload?.data?.status?.isSuccess) {
        // Refresh scheduler data after blocking/unblocking
        debouncedFetchSchedulerData(inputFields, currentDate);
      }
    } catch (error) {
      console.error("Error while submitting block day:", error);
    }
    setDropdownVisible(false);
  };

  const handleNo = () => {
    setDropdownVisible(false);
  };

  // Initial data fetch when inputFields changes
  useEffect(() => {
    if (inputFields && inputFields !== 0) {
      debouncedInitialDataFetch(inputFields);
      debouncedFetchSchedulerData(inputFields, currentDate);
    }
  }, [inputFields]);

  // Fetch data when currentDate changes
  useEffect(() => {
    if (inputFields && inputFields !== 0) {
      debouncedFetchSchedulerData(inputFields, currentDate);
    }
  }, [currentDate]);

  // Handle month view data fetching
  useEffect(() => {
    if (view === "month" && inputFields && inputFields !== 0) {
      const startOfMonth = moment(currentDate)
        .startOf("month")
        .format("YYYY-MM-DD");

      if (prevMonth !== startOfMonth) {
        const values = {
          OperatoryIds: [],
          ProviderIds: [],
          Status: [],
          Services: [],
          StartTime: "",
          EndTime: "",
        };

        // Add delay before month data fetch
        setTimeout(() => {
          dispatch(
            fetchMonthsData({
              inputFields,
              currentDate: startOfMonth,
              IsFilter: false,
              values,
            }),
          );
        }, 250);

        setPrevMonth(startOfMonth);
      }
    }
  }, [inputFields, view, currentDate, prevMonth]);

  // Set original order for operatories
  useEffect(() => {
    if (operatoriesSchedular.length > 0 && originalOrder.length === 0) {
      setOriginalOrder(operatoriesSchedular.map((op) => op.dentalOperatoryId));
    }
  }, [operatoriesSchedular]);

  // Time options arrays (keeping original)
  const fromTimeOptions = [
    { id: "06:00 AM", name: "06:00 AM" },
    { id: "06:30 AM", name: "06:30 AM" },
    { id: "07:00 AM", name: "07:00 AM" },
    { id: "07:30 AM", name: "07:30 AM" },
    { id: "08:00 AM", name: "08:00 AM" },
    { id: "08:30 AM", name: "08:30 AM" },
    { id: "09:00 AM", name: "09:00 AM" },
    { id: "09:30 AM", name: "09:30 AM" },
    { id: "10:00 AM", name: "10:00 AM" },
    { id: "10:30 AM", name: "10:30 AM" },
    { id: "11:00 AM", name: "11:00 AM" },
    { id: "11:30 AM", name: "11:30 AM" },
    { id: "12:00 PM", name: "12:00 PM" },
    { id: "12:30 PM", name: "12:30 PM" },
    { id: "01:00 PM", name: "01:00 PM" },
    { id: "01:30 PM", name: "01:30 PM" },
    { id: "02:00 PM", name: "02:00 PM" },
    { id: "02:30 PM", name: "02:30 PM" },
    { id: "03:00 PM", name: "03:00 PM" },
    { id: "03:30 PM", name: "03:30 PM" },
    { id: "04:00 PM", name: "04:00 PM" },
    { id: "04:30 PM", name: "04:30 PM" },
    { id: "05:00 PM", name: "05:00 PM" },
    { id: "05:30 PM", name: "05:30 PM" },
    { id: "06:00 PM", name: "06:00 PM" },
    { id: "06:30 PM", name: "06:30 PM" },
    { id: "07:00 PM", name: "07:00 PM" },
    { id: "07:30 PM", name: "07:30 PM" },
  ];

  const toTimeOptions = [
    { id: "06:30 AM", name: "06:30 AM" },
    { id: "07:00 AM", name: "07:00 AM" },
    { id: "07:30 AM", name: "07:30 AM" },
    { id: "08:00 AM", name: "08:00 AM" },
    { id: "08:30 AM", name: "08:30 AM" },
    { id: "09:00 AM", name: "09:00 AM" },
    { id: "09:30 AM", name: "09:30 AM" },
    { id: "10:00 AM", name: "10:00 AM" },
    { id: "10:30 AM", name: "10:30 AM" },
    { id: "11:00 AM", name: "11:00 AM" },
    { id: "11:30 AM", name: "11:30 AM" },
    { id: "12:00 PM", name: "12:00 PM" },
    { id: "12:30 PM", name: "12:30 PM" },
    { id: "01:00 PM", name: "01:00 PM" },
    { id: "01:30 PM", name: "01:30 PM" },
    { id: "02:00 PM", name: "02:00 PM" },
    { id: "02:30 PM", name: "02:30 PM" },
    { id: "03:00 PM", name: "03:00 PM" },
    { id: "03:30 PM", name: "03:30 PM" },
    { id: "04:00 PM", name: "04:00 PM" },
    { id: "04:30 PM", name: "04:30 PM" },
    { id: "05:00 PM", name: "05:00 PM" },
    { id: "05:30 PM", name: "05:30 PM" },
    { id: "06:00 PM", name: "06:00 PM" },
    { id: "06:30 PM", name: "06:30 PM" },
    { id: "07:00 PM", name: "07:00 PM" },
    { id: "07:30 PM", name: "07:30 PM" },
    { id: "08:00 PM", name: "08:00 PM" },
    { id: "08:30 PM", name: "08:30 PM" },
  ];

  // Options for filters
  const chairsOptions = Array.isArray(operatoriesSchedular)
    ? operatoriesSchedular?.map((el) => ({
        id: el.dentalOperatoryId,
        name: el.operatoryName,
      }))
    : [];

  const statusOptions = Array.isArray(schedularData)
    ? view === "month"
      ? [
          { id: "Scheduled", name: "Scheduled" },
          { id: "Broken", name: "Broken" },
          { id: "Completed", name: "Completed" },
        ]
      : [
          ...new Map(
            schedularData
              ?.filter((el) => el.status && el.status.trim() !== "")
              ?.map((el) => [el.status, { id: el.status, name: el.status }]),
          ).values(),
        ]
    : [];

  const providerOptions = Array.isArray(providersSchedular)
    ? providersSchedular
        .filter(
          (el) => el.dentalProviderId !== 0 && el.providerName.trim() !== "",
        )
        ?.map((el) => ({
          id: el.dentalProviderId,
          name: el.providerName,
        }))
    : [];

  const serviceCodeOptions = Array.isArray(schedularData)
    ? [
        ...new Map(
          schedularData
            ?.filter((el) => el.procCodes && el.procCodes.trim() !== "")
            ?.map((el) => [
              el.procCodes.trim(),
              { id: el.procCodes, name: el.procCodes },
            ]),
        ).values(),
      ]
    : [];

  const formatNumber = (amount) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

  // Update events when data changes
  useEffect(() => {
    const updateEvents = () => {
      if (view === "month") {
        if (monthsData && monthsData?.length > 0) {
          setShowLoading(true);
          const updatedEvents = monthsData?.map((item) => ({
            id: item.id,
            appointmentdate: item.appointmentDate,
            appointments: item.appointments,
            patients: item.patients,
            newPatients: item.newPatients,
            totalProcFee: item.totalProcFees,
            providerId: item.providerId,
            resourceId: item.operatoryId,
            newPtShowed: item.newPtShowed,
            status: item.status,
            procCode: item.procCodes,
            collection: item.collection,
            showedAppointments: item.showedAppointments,
            title: `Appointments: ${item.appointments}, Patients: ${item.patients}`,
            start: new Date(item.appointmentDate),
            end: new Date(item.appointmentDate),
            allDay: true,
            hexColor: "#3174ad",
          }));
          setEvents(updatedEvents);
          setOriginalEvents(updatedEvents);
          setShowLoading(false);
        } else {
          setEvents([]);
          setOriginalEvents([]);
        }
      } else {
        if (schedularData && schedularData?.length > 0) {
          setShowLoading(true);
          const updatedEvents = schedularData?.map((item, index) => ({
            patientId: item.patientId,
            id: item.id,
            title: item.name,
            procCode: item.procCodes,
            totalProcFee: item.totalProcFee,
            note: item.howHeard,
            status: item.status,
            allDay: false,
            resourceId: item.operatoryId,
            realtime: moment(item.startTime)
              .tz("America/Menominee")
              .format("MM/DD/YYYY, hh:mm A"),
            operatoryName: item.operatoryName,
            start: new Date(item.startTime),
            end: new Date(item.endTime),
            hexColor: "#93c5fd",
            providerName: item.providerName,
            newPatients: item.newPatients,
            providerId: item.providerId,
            status: item.status,
            confirmStatus: item?.confirmStatus,
          }));
          setEvents(updatedEvents);
          setOriginalEvents(updatedEvents);
          setShowLoading(false);
        } else {
          setEvents([]);
          setOriginalEvents([]);
        }
      }
    };

    updateEvents();
  }, [view, schedularData, monthsData]);

  const checkInput = () => {
    const clinicsName = clinics?.map((x) => x?.clinicName);
    const fieldValue = clinicsName?.filter((item) => item === inputFieldsValue);
    return fieldValue;
  };

  const calendarStyle = () => ({
    style: {
      backgroundColor: "#fff",
      color: "#000",
      width: "80%",
    },
  });

  // Improved date change handler with debouncing
  const onDateChange = (date, newView) => {
    const formattedDate = moment(date).format("YYYY-MM-DD");
    setCurrentDate(moment(date).format("YYYY-MM-DD HH:mm:ss"));
    setSelectAll(true);
    setView(newView);
  };

const handleSlotClick = (slotInfo) => {
  const { start, action } = slotInfo;

  const clickedDate = moment(start).format("YYYY-MM-DD");
  
  // ✅ America/Menominee ka actual aaj ka date
  const americaToday = moment().tz("America/Menominee").format("YYYY-MM-DD");

  if (moment(clickedDate).day() === 6 || moment(clickedDate).day() === 0) {
    return;
  }

  // ✅ Sirf past DATES block karo, same day ke time slots nahi
  if (moment(clickedDate).isBefore(americaToday, "day")) {
    // toast.warning("Cannot book appointments for past dates.");
    return;
  }

  if (isDayClosed) {
    toast.warning("This day is closed. Cannot book appointments.");
    return;
  }

  setSlotInfo(slotInfo);

  if (view !== "month") setIsApptBookOpen(true);

  if (action === "click" && view !== "day") {
    debouncedFetchSchedulerData(inputFields, clickedDate);
    setCurrentDate(moment(clickedDate).format("YYYY-MM-DD HH:mm:ss"));
    if (view !== "day") setView("day");
  }
};
  const Event = React.memo(
    ({
      event,
      view,
      onStatusChange,
      openPatientOverView,
      setAlternateModalVisible,
    }) => {
      const [isConfirmed, setIsConfirmed] = useState(() => {
        const status = String(event?.confirmStatus)?.toLowerCase().trim();
        return (
          status === "confirm" ||
          status === "confirmed" ||
          event?.confirmed === 21
        );
      });

      useEffect(() => {
        const status = String(event?.confirmStatus)?.toLowerCase().trim();
        const confirmed =
          status === "confirm" ||
          status === "confirmed" ||
          event?.confirmed === 21;
        setIsConfirmed(confirmed);
      }, [event?.confirmStatus, event?.confirmed]);

      const [isLoading, setIsLoading] = useState(false);
      const [hover, setHover] = useState(false);

      const formatNumber = (num) =>
        num != null
          ? num.toLocaleString("en-US", { style: "currency", currency: "USD" })
          : "$0.00";

      if (view === "month") {
        return (
          <div className="event-container">
            <p
              style={{ color: "#fff", fontSize: "0.7rem", marginBottom: "0px" }}
            >
              #Appts: {event?.appointments}
            </p>
            <p
              style={{ color: "#fff", fontSize: "0.7rem", marginBottom: "0px" }}
            >
              #Pt Showed: {event?.patients}
            </p>
            <p
              style={{ color: "#fff", fontSize: "0.7rem", marginBottom: "0px" }}
            >
              #New Pt: {event?.newPatients}
            </p>
            <p
              style={{
                color: "#fff",
                fontSize: "0.7rem",
                marginBottom: "0px",
                whiteSpace: "pre-line",
              }}
            >
              #New Pt Showed: {event?.newPtShowed}
            </p>
            <p
              style={{ color: "#fff", fontSize: "0.7rem", marginBottom: "0px" }}
            >
              Proc Fee: {formatNumber(event.totalProcFee)}
            </p>
            <p
              style={{ color: "#fff", fontSize: "0.7rem", marginBottom: "0px" }}
            >
              Collection: {formatNumber(event.collection)}
            </p>
          </div>
        );
      }

      const handleTogglee = async (newStatus) => {
        if (isLoading) return;

        const now = Date.now();
        if (now - (window.lastToggleTime || 0) < 500) return;
        window.lastToggleTime = now;

        const previousStatus = isConfirmed;
        setIsLoading(true);

        const confirmStatusValue = newStatus ? 21 : 19;

        try {
          const res = await axiosInstance.post(
            `/api/Scheduler/post-confirmstatus/${event.id}/${confirmStatusValue}`,
          );

          if (res?.data?.status?.isSuccess === true) {
            const { id, confirmstatus } = res.data.data;

            setIsConfirmed(newStatus);

            setTimeout(() => {
              if (onStatusChange && typeof onStatusChange === "function") {
                try {
                  onStatusChange(id, confirmstatus);
                } catch (callbackError) {
                  console.error(
                    "Error in onStatusChange callback:",
                    callbackError,
                  );
                }
              }
            }, 0);

            toast.success(
              `Status ${newStatus ? "confirmed" : "unconfirmed"} successfully`,
              { position: "top-right" },
            );
          } else {
            setIsConfirmed(previousStatus);
            toast.error("Failed to update status", { position: "top-right" });
          }
        } catch (err) {
          console.error("❌ Error updating confirm status:", err);
          setIsConfirmed(previousStatus);
          toast.error("Error updating status", { position: "top-right" });
        } finally {
          setIsLoading(false);
        }
      };

      const procCodeArray =
        typeof event.procCode === "string"
          ? event.procCode.split(",")
          : Array.isArray(event.procCode)
            ? event.procCode
            : [];

      const truncatedProcCode =
        procCodeArray.length > 3
          ? procCodeArray.slice(0, 3).join(", ") + "..."
          : procCodeArray.join(", ");

      const fullProcCode = procCodeArray.join(", ");

      return (
        <div
          className="event-container"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            position: "relative",
            overflow: "visible",
            padding: "4px",
            borderRadius: "4px",
          }}
        >
          <p
            className="title event-title cursors"
            style={{ color: "#000", fontSize: "0.8rem", marginBottom: "2px" }}
            onClick={(e) => {
              e.stopPropagation();
              if (event?.procCode === 0) {
                setAlternateModalVisible(event);
              } else {
                openPatientOverView(event);
              }
            }}
          >
            {event.title}
          </p>

          {hover && event?.providerId !== 0 && event?.confirmStatus != " " && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "3px",
                margin: "1px 0",
                backgroundColor: "#f1f5f9",
                borderRadius: "10px",
                padding: "1px",
                width: "fit-content",
                position: "relative",
                zIndex: 1,
              }}
            >
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  handleTogglee(true);
                }}
                style={{
                  backgroundColor: isConfirmed ? "#22c55e" : "transparent",
                  color: isConfirmed ? "#fff" : "#64748b",
                  fontWeight: "600",
                  fontSize: "0.45rem",
                  cursor: isLoading ? "not-allowed" : "pointer",
                  padding: "0.5px 4px",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  gap: "2px",
                  minWidth: "50px",
                  justifyContent: "center",
                  transition: "all 0.2s ease",
                  pointerEvents: isLoading ? "none" : "auto",
                }}
              >
                {isLoading && isConfirmed
                  ? "Confirming..."
                  : isConfirmed
                    ? "Confirmed"
                    : "Confirm"}
              </span>

              <span
                onClick={(e) => {
                  e.stopPropagation();
                  handleTogglee(false);
                }}
                style={{
                  backgroundColor: !isConfirmed ? "#ef4444" : "transparent",
                  color: !isConfirmed ? "#fff" : "#64748b",
                  fontWeight: "600",
                  fontSize: "0.45rem",
                  cursor: isLoading ? "not-allowed" : "pointer",
                  padding: "0.5px 4px",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  gap: "2px",
                  minWidth: "55px",
                  justifyContent: "center",
                  transition: "all 0.2s ease",
                  pointerEvents: isLoading ? "none" : "auto",
                }}
              >
                {isLoading && !isConfirmed
                  ? "Unconfirming..."
                  : !isConfirmed
                    ? "Unconfirmed"
                    : "Unconfirm"}
              </span>
            </div>
          )}

          <p
            className="mt-2 note event-note"
            style={{
              color: "#000",
              fontSize: "0.6rem",
              marginTop: "4px",
              cursor: "pointer",
            }}
            onClick={(e) => {
              e.stopPropagation();
              setNoteModal({ visible: true, event: event });
            }}
          >
            {event.note ? (
              event.note
            ) : (
              <button
                style={{
                  background: "#eff6ff",
                  color: "#3b82f6",
                  border: "1px  #93c5fd",
                  borderRadius: "4px",
                  padding: "1px 6px",
                  fontSize: "0.55rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  pointerEvents: "none", // let the parent <p> handle the click
                }}
              >
                + Add Note
              </button>
            )}
          </p>
          <p
            className="procCode truncated-procCode"
            style={{ color: "#6b747c", fontSize: "0.6rem" }}
          >
            {truncatedProcCode}
          </p>
          <p
            className="procCode full-procCode"
            style={{ color: "#6b747c", fontSize: "0.6rem" }}
          >
            {fullProcCode}
          </p>
          <p
            className="totalProcFee event-totalProcFee"
            style={{ color: "#000", fontSize: "0.6rem" }}
          >
            {formatNumber(event.totalProcFee)}
          </p>
        </div>
      );
    },

    (prevProps, nextProps) => {
      return (
        prevProps.event.id === nextProps.event.id &&
        prevProps.event.confirmStatus === nextProps.event.confirmStatus &&
        prevProps.event.confirmed === nextProps.event.confirmed &&
        prevProps.view === nextProps.view
      );
    },
  );

  const updateLocalAppointmentStatus = useCallback(
    (appointmentId, newConfirmStatus) => {
      setEvents((prevEvents) =>
        prevEvents.map((event) =>
          event.id === appointmentId
            ? {
                ...event,
                confirmStatus:
                  newConfirmStatus === 21 ? "Confirmed" : "Unconfirm",
                confirmed: newConfirmStatus,
              }
            : event,
        ),
      );

      // Update originalEvents (for filters)
      setOriginalEvents((prevEvents) =>
        prevEvents.map((event) =>
          event.id === appointmentId
            ? {
                ...event,
                confirmStatus:
                  newConfirmStatus === 21 ? "Confirmed" : "Unconfirm",
                confirmed: newConfirmStatus,
              }
            : event,
        ),
      );

      // Update Redux store
      dispatch(
        updateAppointmentConfirmStatus({
          id: appointmentId,
          confirmStatus: newConfirmStatus,
        }),
      );
    },
    [dispatch],
  );

  const openPatientOverView = (event) => {
    if (view !== "month") {
      const patientId = event?.patientId;
      setPatientInputFields(patientId);
      setPatientOverViewData(patientId);

      const payload = { patientOverViewData: patientId };

      if (event?.providerId === 0) {
        setAlternateModalVisible(true);
        setPatientOverViewData(patientId);
      } else {
        setPatientOverViewModal(true);
      }
    }
  };

  function getDateTimeForSelectedTime(selectedTime, currentDate) {
    const [time, period] = selectedTime?.split(" ");
    let [hours, minutes] = time?.split(":")?.map(Number);

    if (period.toUpperCase() === "PM" && hours !== 12) {
      hours += 12;
    }
    if (period.toUpperCase() === "AM" && hours === 12) {
      hours = 0;
    }

    const nowl = new Date(
      moment(currentDate).format("YYYY-MM-DDTHH:mm:ss.SSS"),
    );
    nowl.setHours(hours);
    nowl.setMinutes(minutes);
    nowl.setSeconds(0);
    nowl.setMilliseconds(0);

    const formattedDate = nowl.toISOString().replace(".000", "");
    return formattedDate;
  }

  const handleApply = (value, isMonthView = false) => {
    const {
      selectedChairsItems,
      selectedServiceItems,
      selectedProviderItems,
      selectStatusItems,
      selectedFromTime,
      selectedToTime,
    } = value;

    const appointmentStartTime = getDateTimeForSelectedTime(
      selectedFromTime,
      currentDate,
    );
    const appointmentEndTime = getDateTimeForSelectedTime(
      selectedToTime,
      currentDate,
    );

    const isChairsSelected = selectedChairsItems.length > 0;
    const isServicesSelected = selectedServiceItems.length > 0;
    const isProviderSelected = selectedProviderItems.length > 0;
    const isStatusSelected = selectStatusItems.length > 0;

    if (
      !isChairsSelected ||
      !isServicesSelected ||
      !isProviderSelected ||
      !isStatusSelected
    ) {
      setEvents([]);
      return;
    }

    if (isMonthView === "month") {
      const startTime = moment(selectedFromTime, ["h:mm A"]).format("HH:mm");
      const endTime = moment(selectedToTime, ["h:mm A"]).format("HH:mm");

      const filterValues = {
        OperatoryIds: isChairsSelected ? selectedChairsItems : [],
        ProviderIds: isProviderSelected
          ? selectedProviderItems.map(Number)
          : [],
        Status: isStatusSelected ? selectStatusItems : [],
        Services: isServicesSelected ? selectedServiceItems : [],
        StartTime: startTime,
        EndTime: endTime,
      };

      const startOfMonth = moment(currentDate)
        .startOf("month")
        .format("YYYY-MM-DD");

      dispatch(
        fetchMonthsData({
          inputFields,
          currentDate: startOfMonth,
          IsFilter: true,
          values: filterValues,
        }),
      );
    } else {
      const filterEvents = originalEvents.filter((appointment) => {
        const chairCondition = isChairsSelected
          ? selectedChairsItems.some((chair) =>
              Array.isArray(appointment.resourceId)
                ? appointment.resourceId.includes(chair)
                : appointment.resourceId === chair,
            )
          : true;

        const serviceCondition = isServicesSelected
          ? appointment.procCode
            ? selectedServiceItems.some((service) =>
                appointment.procCode.includes(service),
              )
            : true
          : true;

        const providerCondition = isProviderSelected
          ? selectedProviderItems.some((provider) =>
              Array.isArray(appointment.providerId)
                ? appointment.providerId.includes(provider)
                : appointment.providerId === provider,
            )
          : true;

        const statusCondition = isStatusSelected
          ? selectStatusItems.some((status) => appointment?.status == status)
          : true;

        const startTimeCondition =
          new Date(appointment.start) >= new Date(appointmentStartTime);
        const endTimeCondition =
          new Date(appointment.end) <= new Date(appointmentEndTime);

        return (
          chairCondition &&
          serviceCondition &&
          providerCondition &&
          statusCondition &&
          startTimeCondition &&
          endTimeCondition
        );
      });

      setEvents(filterEvents);
    }
  };

  const HandleRest = () => {
    if (view === "month") {
      const startOfMonth = moment(currentDate)
        .startOf("month")
        .format("YYYY-MM-DD");
      const values = {
        OperatoryIds: [],
        ProviderIds: [],
        Status: [],
        Services: [],
        StartTime: "",
        EndTime: "",
      };

      dispatch(
        fetchMonthsData({
          inputFields,
          currentDate: startOfMonth,
          IsFilter: false,
          values,
        }),
      );
    } else {
      setEvents(originalEvents);
    }
  };

  const menu = (
    <div
      style={{
        padding: "10px",
        background: "#fff",
        borderRadius: "10px",
        boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
        textAlign: "center",
        width: "150px",
      }}
    >
      <p style={{ margin: "0 0 10px", color: "#333", fontSize: "14px" }}>
        Are you sure?
      </p>
      <div
        style={{
          display: "flex",
          gap: 5,
        }}
      >
        <div>
          <Button
            type="default"
            onClick={handleNo}
            style={{
              borderRadius: "20px",
              padding: "0 20px",
              height: "35px",
              marginBottom: "10px",
              display: "block",
              width: "4rem",
              border: "1px solid #ddd",
              background: "#f5f5f5",
              color: "#333",
            }}
          >
            No
          </Button>
        </div>

        <div>
          <Button
            type="primary"
            danger
            onClick={handleYes}
            style={{
              borderRadius: "20px",
              padding: "0 20px",
              height: "35px",
              display: "block",
              width: "4rem",
            }}
          >
            Yes
          </Button>
        </div>
      </div>
    </div>
  );

  const handleFilterClick = (e) => {
    e.stopPropagation();
    setOpen((prev) => !prev);
  };

  const handlePopoverVisibility = (visible) => {
    setTimeout(() => {
      setOpen(visible);
    }, 80);
  };

  const onChangeDateScroll = (date) => {
    setCurrentDate(date);
  };

  // Update operatories effect
  useEffect(() => {
    setUpdateOperatories(operatoriesSchedular);
  }, [operatoriesSchedular]);

  const handleToggle = (id) => {
    setToggledOperatories((prevToggled) => {
      const existingOp = prevToggled.find(
        (item) => item.dentalOperatoryId === id,
      );

      if (existingOp) {
        return prevToggled.map((item) =>
          item.dentalOperatoryId === id
            ? { ...item, active: !item.active }
            : item,
        );
      } else {
        const originalOp = operatoriesSchedular.find(
          (op) => op.dentalOperatoryId === id,
        );
        return [...prevToggled, { ...originalOp, active: !originalOp.active }];
      }
    });
  };

  const handleSave = () => {
    setUpdateOperatories((prev) => {
      const existingIds = new Set(prev.map((op) => op.dentalOperatoryId));

      let updatedList = [
        ...prev.map((op) => {
          const toggledOp = toggledOperatories.find(
            (toggled) => toggled.dentalOperatoryId === op.dentalOperatoryId,
          );
          return toggledOp ? { ...op, active: toggledOp.active } : op;
        }),
        ...toggledOperatories.filter(
          (op) => !existingIds.has(op.dentalOperatoryId) && op.active,
        ),
      ].filter((op) => op.active);

      updatedList.sort(
        (a, b) =>
          originalOrder.indexOf(a.dentalOperatoryId) -
          originalOrder.indexOf(b.dentalOperatoryId),
      );

      return updatedList;
    });

    setOpenModal(false);
    toast.success("Successfully saved chairs setting", {
      position: "top-right",
    });
  };

  // Update resource map
  useEffect(() => {
    if (Array.isArray(updateOperatories)) {
      const updatedResourceMap = updateOperatories?.map((item) => {
        const matchingFee = appoitmentSchedularData?.find(
          (data) => data?.operatoryId == item?.dentalOperatoryId,
        );

        return {
          resourceId: item?.dentalOperatoryId,
          resourceTitle: (
            <div>
              <p className="p-0 m-0" style={{ padding: 0 }}>
                {item?.operatoryName}
              </p>
              <span
                style={{
                  color: "gray",
                  fontSize: "0.7rem",
                  marginTop: "6px",
                  display: "block",
                }}
              >
                ${matchingFee ? matchingFee?.totalFee : 0}
              </span>
            </div>
          ),
        };
      });
      setResourceMap(updatedResourceMap);
    }
  }, [updateOperatories, appoitmentSchedularData]);

  const handleReset = () => {
    setToggledOperatories([]);
    setUpdateOperatories(operatoriesSchedular);
  };

  const refreshScheduler = () => {
    debouncedFetchSchedulerData(inputFields, currentDate);
  };

  return (
    <>
      <div className="p-3 rounded_md" style={{ backgroundColor: "#fff" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "1.2rem",
            position: "relative",
          }}
        >
          <div className="scheduler_date">
            <DateScroll
              selectAll={selectAll}
              setSelectAll={setSelectAll}
              dateBySelect={currentDate}
              selectedDate={(date) => {
                onChangeDateScroll(date);
              }}
              openPatientOverView={openPatientOverView}
            />
          </div>

          <div
            style={{ marginLeft: "auto", display: "flex", gap: "1rem" }}
            className={`Schedular_dropdown ${
              dropdownVisible ? "dropdown-active" : ""
            }`}
          >
            <Dropdown
              overlay={menu}
              trigger={["click"]}
              placement="bottomCenter"
              visible={dropdownVisible}
              onVisibleChange={(visible) => setDropdownVisible(visible)}
              style={{
                width: "160px",
              }}
              getPopupContainer={() => document.body}
            >
              <span className="hoverable-span">
                {isDayClosed ? "Open Day" : "Close Day"}
              </span>
            </Dropdown>

            <IoSettingsSharp
              size={20}
              style={{ marginTop: "2px", cursor: "pointer" }}
              onClick={() => setOpenModal(true)}
            />

            <Modal
              show={openModal}
              onHide={() => setOpenModal(false)}
              dialogClassName="custom-modal-width"
            >
              <Modal.Header closeButton>
                <Modal.Title>Settings</Modal.Title>
              </Modal.Header>

              <Modal.Body className="modal-body-scroll">
                <div className="scrollable-content">
                  <Row className="align-items-center justify-content-end settings-header">
                    <Col xs="auto">
                      <Button
                        style={{ backgroundColor: "#1B4385", color: "white" }}
                        onClick={handleReset}
                      >
                        Reset
                      </Button>
                    </Col>
                  </Row>

                  <Row className="mt-3 fw-bold">
                    <Col xs={5} className="mb-2">
                      Chair/Operatory
                    </Col>
                  </Row>

                  <Row>
                    <Col xs={5}>
                      {operatoriesSchedular?.map((val, index) => (
                        <div
                          key={val?.id || index}
                          className="d-flex align-items-center mb-2"
                        >
                          <Tooltip>
                            <Switch
                              size="small"
                              checked={
                                toggledOperatories.find(
                                  (op) =>
                                    op.dentalOperatoryId ===
                                    val.dentalOperatoryId,
                                )?.active ?? val.active
                              }
                              onChange={() =>
                                handleToggle(val?.dentalOperatoryId)
                              }
                            />
                          </Tooltip>
                          <span className="chair-name ms-2">
                            {val?.operatoryName}
                          </span>
                        </div>
                      ))}
                    </Col>
                  </Row>
                </div>
              </Modal.Body>

              <Modal.Footer className="fixed-footer d-flex justify-content-end">
                <Button
                  variant="light"
                  className="me-2"
                  onClick={() => setOpenModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="dark"
                  style={{ backgroundColor: "#1B4385", color: "white" }}
                  onClick={handleSave}
                >
                  Save
                </Button>
              </Modal.Footer>
            </Modal>

            <div>
              <FaFilter
                size={20}
                style={{ cursor: "pointer" }}
                onClick={(e) => handleFilterClick(e)}
              />
              <Popover
                style={{
                  maxHeight: "500px",
                }}
                color="#fff"
                borderRadiusXS={6}
                open={open}
                onOpenChange={handlePopoverVisibility}
                getPopupContainer={() => document.body}
                className="filter_popover"
                content={
                  <FilterModal
                    open={open}
                    currentDate={currentDate}
                    chairsOptions={chairsOptions}
                    serviceOptions={serviceCodeOptions}
                    providersOptions={providerOptions}
                    statusOptions={statusOptions}
                    fromTimeOptions={fromTimeOptions}
                    toTimeOptions={toTimeOptions}
                    handleApply={handleApply}
                    HandleRest={HandleRest}
                    handleClose={() => setOpen(false)}
                    selectAll={selectAll}
                    setSelectAll={setSelectAll}
                    view={view}
                  />
                }
                trigger="click"
                placement="bottomLeft"
              ></Popover>
            </div>
          </div>
        </div>

        {isLoading ||
        showLoading ||
        isLoadingMonthsData ||
        isLoadingAppoitmentSchedular ||
        isDataLoading ||
        isSchedulerLoading ? (
          <div className="mt-2" style={{ height: "80vh", width: "100%" }}>
            <Skeleton
              count={15}
              style={{ height: "3rem" }}
              baseColor="#f7f7f7"
              highlightColor="#D4D4D8"
              width="100%"
            />
          </div>
        ) : (
          <div className="ag-theme-alpine mt-1">
            <div className="calendar-scroll-wrapper">
              {checkInput() && checkInput().length > 0 ? (
                <Calendar
                  min={new Date(2023, 0, 1, 6, 0, 0)}
                  max={new Date(2023, 0, 1, 20, 0, 0)}
                  defaultDate={currentDate}
                  dayLayoutAlgorithm="no-overlap"
                  timeslots={1}
                  step={30}
                  onNavigate={(date, view) => {
                    onDateChange(date, view);
                  }}
                  events={events || []}
                  localizer={localizer}
                  resourceIdAccessor="resourceId"
                  resources={resourceMap || []}
                  resourceTitleAccessor="resourceTitle"
                  defaultView={view} // fallback if month is hidden
                  views={showMonthView ? ["month", "day"] : ["day"]}
                  onView={(e) => setView(e)}
                  selectable={true}
                  onSelectSlot={handleSlotClick}
                  eventPropGetter={(event) => eventStyleGetter(event, view)}
                  BackgroundWrapper="white"
                  style={{ height: "100vh" }}
                  dayPropGetter={calendarStyle}
                  components={{
                    event: (props) => (
                      <Event
                        key={`event-${props.event.id}`}
                        {...props}
                        view={view}
                        onStatusChange={updateLocalAppointmentStatus}
                        openPatientOverView={openPatientOverView}
                        setAlternateModalVisible={setAlternateModalVisible}
                      />
                    ),
                  }}
                />
              ) : null}
            </div>
          </div>
        )}
      </div>

      <ApptBookingModal
        isApptBookOpen={isApptBookOpen}
        setIsApptBookOpen={setIsApptBookOpen}
        slotInfo={slotInfo}
        inputFields={inputFields}
        startDate={startDate}
      />

      {patientOverViewModal && (
        <SelectedPatientOverview
          patientOverViewModal={patientOverViewModal}
          setPatientOverViewModal={setPatientOverViewModal}
          patientOverViewData={patientOverViewData}
          isOpd={false}
        />
      )}
      <AppointmentNoteModal
        visible={noteModal.visible}
        event={noteModal.event}
        currentDate={currentDate}
        onClose={() => setNoteModal({ visible: false, event: null })}
        onOpenPatient={(event) => openPatientOverView(event)}
      />
      {alternateModal && (
        <BlockoutModal
          setAlternateModalVisible={setAlternateModalVisible}
          alternateModal={alternateModal}
          onRefresh={refreshScheduler}
          patientOverViewData={patientOverViewData}
          currentDate={currentDate}
        />
      )}
    </>
  );
};

export default Schedule;
