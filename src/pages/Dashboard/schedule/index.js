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
} from "../../../redux/schedularSlice/schedularSlice";
import {
  fetchOperatories,
  fetchProviders,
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
// import { Button } from 'react-bootstrap';
import { error } from "highcharts";
import DateScroll from "./DateScroll";
import { Dropdown, Button, Menu } from "antd";
import {
  getCloseDayData,
  submitBlockDay,
} from "../../../redux/BlockDaySlice/BlockDaySlice";
import { changeConfirmLocale } from "antd/lib/modal/locale";
import { Col, Container, Modal, ModalBody, Row } from "react-bootstrap";
import { toast } from "react-toastify";
import BlockoutModal from "../../../components/PatientOverviews/BlockoutModal";

moment.locale("America/Menominee");

const localizer = momentLocalizer(moment);

const eventStyleGetter = (event, view) => {
  // console.log("event", event);
  const backgroundColor = event.hexColor;
  const style = {
    backgroundColor:
      event?.providerId == 0 ? "rgba(212, 212, 212, 0.7)" : "#c7d2fe",
    borderRadius: "12px",
    color: "#1e3a8a",
    fontWeight: "bold",
    borderLeft:
      event?.providerId == 0
        ? `6px solid #94a3b8`
        : `6px solid ${backgroundColor}`,
    borderRight: "none",
    borderBottom: "none",
    borderTop: "none",
    display: "block",
    // height:'600px'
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
  const [selectAll, setSelectAll] = useState(true);
  const dispatch = useDispatch();
  const location = useLocation();
  const {
    schedulars,
    isLoading,
    appoitmentSchedularData,
    isLoadingAppoitmentSchedular,
  } = useSelector((state) => state.schedular);
  const { operatories, providers } = useSelector(
    (state) => state.operatoriesList
  );
  // console.log("----", schedulars);
  const { clinics } = useSelector((state) => state.clinics);

  const { monthsData, isLoadingMonthsData } = useSelector(
    (state) => state.monthsDataSlices
  );

  const { closeDayData, isLoadingCloseDayData } = useSelector(
    (state) => state.blockDaySlices
  );

  const [events, setEvents] = useState([]);
  const [originalEvents, setOriginalEvents] = useState([]);
  const [selectedProvider, setSelectedProvider] = useState([]);
  // const [resetTrigger, setResetTrigger] = useState(false);

  const [showLoading, setShowLoading] = useState();
  const [updateOperatories, setUpdateOperatories] = useState(operatories);
  const [toggledOperatories, setToggledOperatories] = useState([]);
  let childRef = useRef(null);
  const {
    inputFields,
    inputFieldsValue,
    startDate,
    patientInputFields,
    setPatientInputFields,
  } = useContext(Context);
  const [resourceMap, setResourceMap] = useState([]);
  const [allOratories, setAllOratories] = useState([]);
  const [currentDate, setCurrentDate] = useState(
    location.state
      ? moment(location.state).tz("America/Menominee").format("YYYY-MM-DD")
      : moment().tz("America/Menominee").format("YYYY-MM-DD HH:mm:ss")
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
  const handleYes = async () => {
    try {
      const values = {
        clinicid: inputFields,
        startDate: moment(currentDate).format("YYYY-MM-DD"),
        isClosed: !isDayClosed,
      };

      const res = await dispatch(submitBlockDay(values))
        .unwrap()
        .then((res) => {
          // console.log("111111111111");
          if (res?.data?.status?.isSuccess) {
            dispatch(
              fetchSchedular({
                inputFields,
                currentDate: moment(currentDate).format("YYYY-MM-DD"),
              })
            );
            dispatch(
              getCloseDayData({
                clinicid: inputFields,
                startDate: moment(currentDate).format("YYYY-MM-DD"),
              })
            )
              .unwrap()
              .then((res) => {
                if (res?.status?.isSuccess) {
                  setIsDayClosed(res?.data?.iscloseday);
                }
              })
              .catch((er) => console.log("er", er));
          }
        })
        .catch((er) => console.log("er", er));
    } catch (error) {
      console.error("Error while submitting block day:", error);
    }
    setDropdownVisible(false);
  };
  useEffect(() => {
    if (operatories.length > 0 && originalOrder.length === 0) {
      setOriginalOrder(operatories.map((op) => op.dentalOperatoryId));
    }
  }, [operatories]);
  const handleNo = () => {
    setDropdownVisible(false);
  };
  const handleOpenChange = (newOpen) => {
    setOpen(newOpen);
  };

  useEffect(() => {
    if (inputFields == 0) {
      return;
    }
    if (inputFields !== "") {
      // console.log("222222222222222");
      dispatch(
        fetchSchedular({
          inputFields,
          currentDate: moment(currentDate).format("YYYY-MM-DD"),
        })
      );
    }

    dispatch(
      getCloseDayData({
        clinicid: inputFields,
        startDate: moment(currentDate).format("YYYY-MM-DD"),
      })
    )
      .unwrap()
      .then((res) => {
        if (res?.status?.isSuccess) {
          setIsDayClosed(res?.data?.iscloseday);
        } else {
          setIsDayClosed(false);
        }
      })
      .catch((er) => console.log("er", er));
    dispatch(fetchOperatories(inputFields));
  }, [inputFields]);

  useEffect(() => {
    if (view === "month") {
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
        dispatch(
          fetchMonthsData({
            inputFields,
            currentDate: startOfMonth,
            IsFilter: false,
            values,
          })
        );
        setPrevMonth(startOfMonth);
      }
    }
  }, [inputFields, view, currentDate, prevMonth]);

  useEffect(() => {
    if (inputFields == 0) {
      return;
    }

    dispatch(
      fetchSchedular({
        inputFields,
        currentDate: moment(currentDate).format("YYYY-MM-DD"),
      })
    );

    dispatch(fetchProviders(inputFields));
    dispatch(
      fetchAppoitmnetchedular({
        inputFields,
        currentDate: moment(currentDate).format("YYYY-MM-DD"),
      })
    );
  }, [inputFields, currentDate]);

  const fromTimeOptions = [
    // { id: '05:00 AM', name: '05:00 AM' },
    // { id: '05:30 AM', name: '05:30 AM' },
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
    // { id: '09:00 PM', name: '09:00 PM' },
    // { id: '09:30 PM', name: '09:30 PM' },
    // { id: '10:00 PM', name: '10:00 PM' },
    // { id: '10:30 PM', name: '10:30 PM' },
    // { id: '11:00 PM', name: '11:00 PM' },
    // { id: '11:30 PM', name: '11:30 PM' },
  ];

  const chairsOptions = Array.isArray(operatories)
    ? operatories?.map((el) => ({
        id: el.dentalOperatoryId,
        name: el.operatoryName,
      }))
    : [];

  const statusOptions = Array.isArray(schedulars)
    ? view === "month"
      ? [
          { id: "Scheduled", name: "Scheduled" },
          { id: "Broken", name: "Broken" },
          { id: "Completed", name: "Completed" },
        ]
      : [
          ...new Map(
            schedulars
              ?.filter((el) => el.status && el.status.trim() !== "")
              ?.map((el) => [el.status, { id: el.status, name: el.status }])
          ).values(),
        ]
    : [];

  const providerOptions = Array.isArray(providers)
    ? providers
        .filter(
          (el) => el.dentalProviderId !== 0 && el.providerName.trim() !== ""
        )
        ?.map((el) => ({
          id: el.dentalProviderId,
          name: el.providerName,
        }))
    : [];

  const serviceCodeOptions = Array.isArray(schedulars)
    ? [
        ...new Map(
          schedulars
            ?.filter((el) => el.procCodes && el.procCodes.trim() !== "")
            ?.map((el) => [
              el.procCodes.trim(),
              { id: el.procCodes, name: el.procCodes },
            ])
        ).values(),
      ]
    : [];

  // console.log(serviceCodeOptions);

  const formatNumber = (amount) => {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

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
        if (schedulars && schedulars?.length > 0) {
          setShowLoading(true);
          const updatedEvents = schedulars?.map((item, index) => ({
            patientId: item.patientId,
            id: item.id,
            title: item.name,
            procCode: item.procCodes,
            totalProcFee: item.totalProcFee,
            note: item.howHeard,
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
  }, [view, schedulars, monthsData]);
  // console.log('Startevent', events);

  // console.log('sc', sc);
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

  const onDateChange = (date, newView) => {
    const formattedDate = moment(date).format("YYYY-MM-DD");
    // console.log("333333333333");

    setCurrentDate(moment(date).format("YYYY-MM-DD HH:mm:ss"));
    setSelectAll(true);
    setView(newView);
  };

  const handleSlotClick = (slotInfo) => {
    const { start, action } = slotInfo;
    // console.log('44444444444444')

    const clickedDate = moment.utc(start).format("YYYY-MM-DD");

    const today = moment.utc().format("YYYY-MM-DD");

    if (moment(clickedDate).day() === 6 || moment(clickedDate).day() === 0) {
      return;
    }

    if (moment(clickedDate).isBefore(today, "day")) {
      return;
    }

    setSlotInfo(slotInfo);

    if (view !== "month") setIsApptBookOpen(true);
    if (isDayClosed == true) setIsApptBookOpen(false);
    if (action === "click" && view !== "day") {
      // console.log("444444444444");
      dispatch(
        fetchSchedular({
          inputFields,
          currentDate: moment(clickedDate).format("YYYY-MM-DD"),
        })
      );
      setCurrentDate(moment(clickedDate).format("YYYY-MM-DD HH:mm:ss"));
      if (view !== "day") setView("day");
    }
  };

  function Event({ event }) {
    // console.log("event",event);
    if (view === "month") {
      return (
        <div className="event-container">
          <p style={{ color: "#fff", fontSize: "0.7rem", marginBottom: "0px" }}>
            #Appts: {event?.appointments}
          </p>
          {/* <p style={{ color: "#fff", fontSize: "0.7rem", marginBottom: "0px" }}>
            #Show Appts: {event?.showedAppointments}
          </p> */}
          <p style={{ color: "#fff", fontSize: "0.7rem", marginBottom: "0px" }}>
            #Pt Showed: {event?.patients}
          </p>
          <p style={{ color: "#fff", fontSize: "0.7rem", marginBottom: "0px" }}>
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

          <p style={{ color: "#fff", fontSize: "0.7rem", marginBottom: "0px" }}>
            Proc Fee:{" "}
            {event?.totalProcFee !== null && event?.totalProcFee !== undefined
              ? event?.totalProcFee.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                })
              : "$0.00"}
          </p>
          <p style={{ color: "#fff", fontSize: "0.7rem", marginBottom: "0px" }}>
            Collection:{" "}
            {event?.collection !== null && event?.collection !== undefined
              ? event?.collection.toLocaleString("en-US", {
                  style: "currency",
                  currency: "USD",
                })
              : "$0.00"}
          </p>
        </div>
      );
    } else {
      const procCodeArray =
        typeof event.procCode === "string"
          ? event.procCode.split(",")
          : event.procCode == null
          ? []
          : Array.isArray(event.procCode)
          ? event.procCode
          : [];

      const truncatedProcCode =
        procCodeArray.length > 3
          ? procCodeArray.slice(0, 3).join(", ") + "..."
          : procCodeArray.join(", "); // Use the joined array

      const fullProcCode = Array.isArray(procCodeArray)
        ? procCodeArray.join(", ")
        : event.procCode;
      return (
        <div className="event-container">
          <p
            className="title event-title cursors"
            style={{ color: "#000", fontSize: "0.8rem", marginBottom: "0px" }}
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

          <p
            className="mt-2 note event-note"
            style={{ color: "#000", fontSize: "0.6rem" }}
          >
            {event.note}
          </p>

          <>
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
          </>
        </div>
      );
    }
  }

  // const openPatientOverView = (event) => {
  //   if (view !== "month") {
  //     setPatientInputFields(event?.patientId);
  //     setPatientOverViewData(event?.patientId);
  //     if (event?.providerId !== 0) {
  //       setPatientOverViewModal(true);
  //     }
  //     const patientId = event?.patientId;
  //     const payload = { patientOverViewData: patientId };
  //     dispatch(fetchTreatmentPlan(payload));
  //   }
  // };
  const openPatientOverView = (event) => {
    if (view !== "month") {
      const patientId = event?.patientId;

      setPatientInputFields(patientId);
      setPatientOverViewData(patientId);

      const payload = { patientOverViewData: patientId };
      dispatch(fetchTreatmentPlan(payload));

      if (event?.providerId === 0) {
        setAlternateModalVisible(true);
        setPatientOverViewData(patientId);
      } else {
        setPatientOverViewModal(true);
      }
    }
  };

  function getDateTimeForSelectedTime(selectedTime, currentDate) {
    // Get the current date

    const [time, period] = selectedTime?.split(" ");
    let [hours, minutes] = time?.split(":")?.map(Number);

    // Convert 12-hour format to 24-hour format
    if (period.toUpperCase() === "PM" && hours !== 12) {
      hours += 12;
    }
    if (period.toUpperCase() === "AM" && hours === 12) {
      hours = 0;
    }

    // Create a Date object with the initial date and time
    const nowl = new Date(
      moment(currentDate).format("YYYY-MM-DDTHH:mm:ss.SSS")
    );

    // Update the hours and minutes
    nowl.setHours(hours);
    nowl.setMinutes(minutes);
    nowl.setSeconds(0);
    nowl.setMilliseconds(0);

    // Format the date to match the desired output
    const formattedDate = nowl.toISOString().replace(".000", "");

    return formattedDate;
  }

  const handleApply = (value, isMonthView = false) => {
    // console.log('isMonthView', isMonthView);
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
      currentDate
    );
    const appointmentEndTime = getDateTimeForSelectedTime(
      selectedToTime,
      currentDate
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
    // &&
    // selectedFromTime === '06:00 AM' &&
    // selectedToTime === '08:00 PM'
    if (isMonthView === "month") {
      // Remove 'AM/PM' and send only time in 'HH:mm' format
      const startTime = moment(selectedFromTime, ["h:mm A"]).format("HH:mm");
      const endTime = moment(selectedToTime, ["h:mm A"]).format("HH:mm");

      const filterValues = {
        OperatoryIds: isChairsSelected ? selectedChairsItems : [],
        ProviderIds: isProviderSelected
          ? selectedProviderItems.map(Number)
          : [],
        Status: isStatusSelected ? selectStatusItems : [],
        Services: isServicesSelected ? selectedServiceItems : [],
        StartTime: startTime, // Time in 'HH:mm' format
        EndTime: endTime, // Time in 'HH:mm' format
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
        })
      );
    } else {
      // Day or week view filtering logic
      const filterEvents = originalEvents.filter((appointment) => {
        const chairCondition = isChairsSelected
          ? selectedChairsItems.some((chair) =>
              Array.isArray(appointment.resourceId)
                ? appointment.resourceId.includes(chair)
                : appointment.resourceId === chair
            )
          : true;

        const serviceCondition = isServicesSelected
          ? appointment.procCode
            ? selectedServiceItems.some((service) =>
                appointment.procCode.includes(service)
              )
            : true
          : true;

        const providerCondition = isProviderSelected
          ? selectedProviderItems.some((provider) =>
              Array.isArray(appointment.providerId)
                ? appointment.providerId.includes(provider)
                : appointment.providerId === provider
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
        })
      );
    } else {
      setEvents(originalEvents);
    }
  };

  // const fetchDataForDate =  (date) => {
  //   setCurrentDate(date);
  //   console.log('55555555555555');
  //   const formattedDate = moment(date).format('YYYY-MM-DD ');
  //   dispatch(
  //     fetchSchedular({
  //       inputFields,
  //       currentDate: formattedDate,
  //     })
  //   );
  // };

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
    e.stopPropagation(); // Prevents click event from bubbling up
    setOpen((prev) => !prev);
  };
  const handlePopoverVisibility = (visible) => {
    setTimeout(() => {
      setOpen(visible);
    }, 80);
  };

  const isFirstRender = useRef(true);

  const onChangeDateScroll = (date) => {
    setCurrentDate(date);
  };
  // console.log("operatories", operatories);
  useEffect(() => {
    setUpdateOperatories(operatories);
  }, [operatories]);

  const handleToggle = (id) => {
    setToggledOperatories((prevToggled) => {
      const existingOp = prevToggled.find(
        (item) => item.dentalOperatoryId === id
      );

      if (existingOp) {
        return prevToggled.map((item) =>
          item.dentalOperatoryId === id
            ? { ...item, active: !item.active }
            : item
        );
      } else {
        const originalOp = operatories.find(
          (op) => op.dentalOperatoryId === id
        );
        return [...prevToggled, { ...originalOp, active: !originalOp.active }];
      }
    });
  };
  const handleSave = () => {
    setUpdateOperatories((prev) => {
      const existingIds = new Set(prev.map((op) => op.dentalOperatoryId));

      // Merge and filter active ones
      let updatedList = [
        ...prev.map((op) => {
          const toggledOp = toggledOperatories.find(
            (toggled) => toggled.dentalOperatoryId === op.dentalOperatoryId
          );
          return toggledOp ? { ...op, active: toggledOp.active } : op;
        }),
        ...toggledOperatories.filter(
          (op) => !existingIds.has(op.dentalOperatoryId) && op.active
        ),
      ].filter((op) => op.active); // Keep only active ones

      // **Sort by original order**
      updatedList.sort(
        (a, b) =>
          originalOrder.indexOf(a.dentalOperatoryId) -
          originalOrder.indexOf(b.dentalOperatoryId)
      );

      return updatedList;
    });

    setOpenModal(false);
    toast.success("Successfully saved chairs  setting", {
      position: "top-right",
    });
  };

  useEffect(() => {
    if (Array.isArray(updateOperatories)) {
      // console.log("------------");
      const updatedResourceMap = updateOperatories?.map((item) => {
        const matchingFee = appoitmentSchedularData?.find(
          (data) => data?.operatoryId == item?.dentalOperatoryId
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
      // console.log("updatedResourceMap", updatedResourceMap);
      setResourceMap(updatedResourceMap);
    }
  }, [updateOperatories, appoitmentSchedularData]);
  const handleReset = () => {
    setToggledOperatories([]);
    setUpdateOperatories(operatories);
  };
  const refreshScheduler = () => {
    dispatch(
      fetchSchedular({
        inputFields,
        currentDate: moment(clickedDate).format("YYYY-MM-DD"),
      })
    );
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
                // console.log('date', date)
                onChangeDateScroll(date);
                // setCurrentDate
              }}
              // fetchData={fetchDataForDate}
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
                    {/* <Col xs={2} className="text-center mb-2">
                      =
                    </Col> */}
                    {/* <Col xs={5} className="mb-2">
                      Providers
                    </Col> */}
                  </Row>

                  <Row>
                    <Col xs={5}>
                      {operatories?.map((val, index) => (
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
                                    val.dentalOperatoryId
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

                    {/* <Col xs={2} className="text-center">
                      {updateOperatories?.map((_, index) => (
                        <div key={index} className="mb-2">
                          =
                        </div>
                      ))}
                    </Col> */}

                    {/* <Col xs={5}>
                      {providers?.map((val, index) => (
                        <div
                          key={index}
                          className="d-flex align-items-center mb-2"
                        >
                          <Tooltip title="Toggle">
                            <Switch size="small" checked={val?.inactive} />
                          </Tooltip>
                          <span className="provider-name ms-2">
                            {val?.providerName}
                          </span>
                        </div>
                      ))}
                    </Col> */}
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
                    // onDateChange={onDateChange}
                    view={view}
                  />
                }
                trigger="click"
                placement="bottomLeft"
              ></Popover>
            </div>
          </div>

          {/* Popover */}
        </div>

        {isLoading ||
        showLoading ||
        isLoadingMonthsData ||
        isLoadingAppoitmentSchedular ? (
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
                  defaultView={view}
                  views={["month", "day"]}
                  onView={(e) => setView(e)}
                  selectable={true}
                  onSelectSlot={handleSlotClick}
                  eventPropGetter={(event) => eventStyleGetter(event, view)}
                  BackgroundWrapper="white"
                  style={{ height: "100vh" }}
                  dayPropGetter={calendarStyle}
                  components={{
                    event: Event,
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
      {alternateModal && (
        <BlockoutModal
          schedulars={originalEvents}
          setAlternateModalVisible={setAlternateModalVisible}
          alternateModal={alternateModal}
          onRefresh={refreshScheduler}
          patientOverViewData={patientOverViewData}
        />
      )}
    </>
  );
};

export default Schedule;
