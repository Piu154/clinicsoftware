import React, { useContext, useState } from "react";
import { DatePicker } from "antd";
import { useDispatch } from "react-redux";
import { fetchPracticeIQBasic } from "../../../redux/PracticeIQSlice/PracticeIQSlice";
import { useEffect } from "react";
import moment from "moment-timezone";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { Button } from "react-bootstrap";
import {
  fetchNPSeen,
  fetchPtAccept,
  fetchTxAccept,
} from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import { fetchFinancialBasic } from "../../../redux/PracticeIQSlice/FinancialSlice";
import { fetchAppointment } from "../../../redux/AppointmentSlice/AppointmentSlice";
import { fetchPayments } from "../../../redux/paymentsSlice/paymentsSlice";
import { fetchPatients } from "../../../redux/patientsSlice/PatientsSlice";
import { fetchAvailability } from "../../../redux/availability/AvailabilitySlice";
import { fetchUsersAudit } from "../../../redux/getUsers/userAuditSlice";
import {
  fetchInsuranceBasic,
  fetchInsuranceList,
  fetchInsurancePatient,
} from "../../../redux/othersSlice/insurancePageSlice";
import { fetchCustomDashboardData } from "../../../redux/CustomDashboardSlice/CustomDashSlice";
import { fetchAdminReport } from "../../../redux/AdminReportSlice/AdminReportSlice";
import {
  fetchGross,
  // fetchGrossGraphData,
} from "../../../redux/DoctorSlice/doctorSlice";
import {
  // fetchCollectionGraph,
  fetchcollections,
  fetchUnallocatedColection,
} from "../../../redux/CollectionSlice/CollectionSlice";
import { fetchProducionLeaderBoard } from "../../../redux/ProductiomLeaderBoardSlice.js/ProductionLeaderBoardSlice";
import { fetchException } from "../../../redux/ExceptionSlice/ExceptionSlice";
import { fetchBookingReport } from "../../../redux/BookingReportSlice.js/BookingReportSlice";
import { fetchTreatmentCoOrdinator } from "../../../redux/TreateMentCoOrdinatorSlice/TreatMentCoOrdinatorSlice";
import { fetchTccCollectionReportData } from "../../../redux/employeeprodvalueSlice/EmployeeProdValueSlice";
import { fetchEnterPriseReport } from "../../../redux/enterPriseslice/EnterPriseSlice";
import { toast } from "react-toastify";
import { fetchDoctorDashboard } from "../../../redux/DoctorDashboardSlice/DoctorDashboardSlice";
import { GoSearch } from "react-icons/go";
const { RangePicker } = DatePicker;
// ];
const dateFormat = "MM-DD-YYYY";
const FilterDashboard = ({ onFilterChange, dateRange, setDateRange }) => {
  const dispatch = useDispatch();
  // const [disable, setDisable] = useState(true)
  const {
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    inputFields,
    defaultDate,
    setDefaultDate,
    userSelected,
    clinicId,
    userId,
    groupByDate,
    groupByClinic,
    setGroupByClinic,
    selectedCustomDashboard,
  } = useContext(Context);
  // const { SwitchDashHome } = useSelector((state) => state.dashboard);
  const [loading, setLoading] = useState(false);
  // console.log('startDate :>> ', startDate);
  // console.log('endDate :>> ', endDate);

  // Maximum range for Enterprise-Dashboard (1 year)
  const MAX_DATE_RANGE = 1; // 1 year

  useEffect(() => {
    if (defaultDate.length > 0) {
      setStartDate(defaultDate[0].format("YYYY-MM-DD"));
      setEndDate(defaultDate[1].format("YYYY-MM-DD"));
    }
  }, [defaultDate, setStartDate, setEndDate]);

  useEffect(() => {
    // const timer = setTimeout(() => {
    if (inputFields !== "") {
      const promises = [];
      const path = window.location.pathname;

      // setLoading(true);

      if (path === "/dashboard") {
        // promises.push(
        dispatch(fetchPracticeIQBasic({ startDate, endDate, inputFields }));
        // );
        promises.push(
          dispatch(fetchPtAccept({ startDate, endDate, inputFields }))
        );
        promises.push(
          dispatch(fetchTxAccept({ startDate, endDate, inputFields }))
        );
        promises.push(
          dispatch(fetchNPSeen({ startDate, endDate, inputFields }))
        );
      } else if (path === "/dashboard/financial") {
        promises.push(
          dispatch(fetchFinancialBasic({ startDate, endDate, inputFields }))
        );
      } else if (path === "/dashboard/appointments") {
        promises.push(
          dispatch(fetchAppointment({ inputFields, startDate, endDate }))
        );
      } else if (path === "/dashboard/payments") {
        promises.push(
          dispatch(fetchPayments({ inputFields, startDate, endDate }))
        );
      } else if (path === "/dashboard/patients") {
        promises.push(
          dispatch(fetchPatients({ inputFields, startDate, endDate }))
        );
      } else if (path === "/dashboard/Exceptions") {
        promises.push(dispatch(fetchException({ startDate, endDate })));
      } else if (path === "/dashboard/availability") {
        promises.push(dispatch(fetchAvailability({ inputFields })));
      } else if (path === "/dashboard/users/user-Audit") {
        // console.log('calllllllllllllllllllllllllllllll--2 :>> ');
        promises.push(
          dispatch(fetchUsersAudit({ startDate, endDate, id: userSelected }))
        );
      } else if (path === "/dashboard/insurance") {
        promises.push(
          dispatch(fetchInsurancePatient({ inputFields, startDate, endDate }))
        );
        promises.push(
          dispatch(fetchInsuranceBasic({ inputFields, startDate, endDate }))
        );
        promises.push(dispatch(fetchInsuranceList(inputFields)));
      } else if (path === "/dashboard/admin-report") {
        promises.push(dispatch(fetchAdminReport({ startDate, endDate })));
      } else if (path === "/dashboard/Sales-Report") {
        promises.push(
          dispatch(fetchTccCollectionReportData({ startDate, endDate }))
        );
      } else if (path === "/dashboard/Booking-Report") {
        promises.push(
          dispatch(
            fetchBookingReport({
              startDate,
              endDate,
              id: clinicId,
              userId,
              groupByDate,
              groupByClinic,
            })
          )
        );
      } else if (path === "/dashboard/doctor") {
        promises.push(
          dispatch(fetchGross({ inputFields, startDate, endDate }))
        );
        // promises.push(
        //   dispatch(fetchGrossGraphData({ inputFields, startDate, endDate }))
        // );
        promises.push(
          dispatch(fetchcollections({ inputFields, startDate, endDate }))
        );
        // promises.push(
        //   dispatch(fetchCollectionGraph({ inputFields, startDate, endDate }))
        // );
        promises.push(
          dispatch(
            fetchUnallocatedColection({ inputFields, startDate, endDate })
          )
        );
      } else if (path === "/dashboard/Enterprise-Dashboard") {
        promises.push(dispatch(fetchEnterPriseReport({ startDate, endDate })));
      } else if (path === "/dashboard/Doctor-Dashboard") {
        promises.push(dispatch(fetchDoctorDashboard({ startDate, endDate })));
      } else if (path === "/dashboard/Treatment-Coordinator") {
        promises.push(
          dispatch(
            fetchTreatmentCoOrdinator({
              startDate,
              endDate,
              id: inputFields,
            })
          )
        );
      }

      Promise.all(promises)
        .then(() => {
          setLoading(false);
        })
        .catch((error) => {
          console.error("Error fetching data: ", error);
          setLoading(false);
        });
    }
    // }, 1000);
    // return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputFields, userSelected, clinicId]);

  const modifyDateFormat = (originalDate) => {
    // Split the original date into an array
    const dateArray = originalDate.split("-");

    // Rearrange the array elements
    const rearrangedArray = [dateArray[0], dateArray[2], dateArray[1]];

    // Join the array elements with dashes
    const modifiedDate = rearrangedArray.join("-");

    return modifiedDate;
  };

  const DatePikerChange = (date, dateString) => {
    if (!setDateRange) return;
    const path = window.location.pathname;

    if (date === null) {
      setStartDate(moment(new Date()).format("YYYY-MM-DD"));
      setEndDate(moment(new Date()).format("YYYY-MM-DD"));
    } else {
      let [start, end] = date;

      if (path === "/dashboard/Enterprise-Dashboard") {
        const maxEndDate = moment(start).add(1, "years"); // Maximum allowed end date
        const minStartDate = moment(end).subtract(1, "years"); // Minimum allowed start date

        if (
          moment(end).isAfter(maxEndDate) ||
          moment(start).isBefore(minStartDate)
        ) {
          toast.warning(
            "You can only select a date range within one year from the current date.",
            {
              position: "top-right",
            }
          );
          return;
        }
      }

      setStartDate(modifyDateFormat(moment(start).format(dateFormat)));
      setEndDate(modifyDateFormat(moment(end).format(dateFormat)));
      setDateRange([moment(start), moment(end)]);
      setDefaultDate([
        moment(start).tz("America/Menominee"),
        moment(end).tz("America/Menominee"),
      ]);
    }
  };

  //   // console.log('dateString', dateString);
  //   if (date === null) {
  //     setStartDate(moment(new Date()).format('YYYY-MM-DD'));
  //     setEndDate(moment(new Date()).format('YYYY-MM-DD'));
  //   } else {
  //     setStartDate(modifyDateFormat(dateString[0]));
  //     setEndDate(modifyDateFormat(dateString[1]));
  //   }
  //   setDefaultDate([
  //     moment(date[0]).tz('America/Menominee'),
  //     moment(date[1]).tz('America/Menominee'),
  //   ]);
  // };

  // const DatePikerChange = (date, dateString) => {
  //   const path = window.location.pathname;

  //   if (date === null) {
  //     setStartDate(moment(new Date()).format('YYYY-MM-DD'));
  //     setEndDate(moment(new Date()).format('YYYY-MM-DD'));
  //   } else {
  //     let [start, end] = date;

  //     // Restrict date range to 1 year for Enterprise-Dashboard
  //     if (path === '/dashboard/Enterprise-Dashboard') {
  //       const maxEndDate = moment(start).add(MAX_DATE_RANGE, 'years');
  //       if (moment(end).isAfter(maxEndDate)) {
  //         end = maxEndDate; // Adjust end date to the maximum allowed
  //       }
  //     }

  //     setStartDate(modifyDateFormat(moment(start).format(dateFormat)));
  //     setEndDate(modifyDateFormat(moment(end).format(dateFormat)));
  //     setDefaultDate([
  //       moment(start).tz('America/Menominee'),
  //       moment(end).tz('America/Menominee'),
  //     ]);
  //   }
  // };

  const handleFilter = () => {
    if (onFilterChange) {
      onFilterChange();
    }
    if (inputFields !== "") {
      const promises = [];
      const path = window.location.pathname;

      // Start loading
      setLoading(true);

      if (path === "/dashboard") {
        promises.push(
          dispatch(fetchPracticeIQBasic({ startDate, endDate, inputFields }))
        );
        promises.push(
          dispatch(fetchPtAccept({ startDate, endDate, inputFields }))
        );
        promises.push(
          dispatch(fetchTxAccept({ startDate, endDate, inputFields }))
        );
        promises.push(
          dispatch(fetchNPSeen({ startDate, endDate, inputFields }))
        );
      }
      if (path === "/dashboard/financial") {
        promises.push(
          dispatch(fetchFinancialBasic({ startDate, endDate, inputFields }))
        );
      }
      if (path === "/dashboard/appointments") {
        promises.push(
          dispatch(fetchAppointment({ inputFields, startDate, endDate }))
        );
      }
      if (path === "/dashboard/payments") {
        promises.push(
          dispatch(fetchPayments({ inputFields, startDate, endDate }))
        );
      }
      if (path === "/dashboard/patients") {
        promises.push(
          dispatch(fetchPatients({ inputFields, startDate, endDate }))
        );
      }
      if (path === "/dashboard/Exceptions") {
        promises.push(dispatch(fetchException({ startDate, endDate })));
      }
      if (path === "/dashboard/users/user-Audit") {
        // console.log('calllllllllllllllllllllllllllllll--3 :>> ');
        promises.push(
          dispatch(fetchUsersAudit({ startDate, endDate, id: userSelected }))
        );
      }
      if (path === "/dashboard/admin-report") {
        promises.push(dispatch(fetchAdminReport({ startDate, endDate })));
      }
      if (path === "/dashboard/Sales-Report") {
        promises.push(
          dispatch(fetchTccCollectionReportData({ startDate, endDate }))
        );
      }
      if (path === "/dashboard/Booking-Report") {
        promises.push(
          dispatch(
            fetchBookingReport({
              startDate,
              endDate,
              id: clinicId,
              userId,
              groupByDate,
              groupByClinic,
            })
          )
        );
      }

      if (path === "/dashboard/Treatment-Coordinator") {
        promises.push(
          dispatch(
            fetchTreatmentCoOrdinator({
              startDate,
              endDate,
              id: inputFields,
            })
          )
        );
      }
      if (path === "/dashboard/Production-Leaderboard") {
        promises.push(
          dispatch(
            fetchProducionLeaderBoard({ inputFields, startDate, endDate })
          )
        );
      }

      // if (path === '/dashboard/Production-Leaderborad') {
      //   promises.push(dispatch());
      // }
      if (path === "/dashboard/insurance") {
        promises.push(
          dispatch(fetchInsurancePatient({ inputFields, startDate, endDate }))
        );
        promises.push(
          dispatch(fetchInsuranceBasic({ inputFields, startDate, endDate }))
        );
        promises.push(dispatch(fetchInsuranceList(inputFields)));
      }
      if (path === "/dashboard/doctor") {
        promises.push(
          dispatch(fetchGross({ inputFields, startDate, endDate }))
        );
        // promises.push(
        //   dispatch(fetchGrossGraphData({ inputFields, startDate, endDate }))
        // );
        promises.push(
          dispatch(fetchcollections({ inputFields, startDate, endDate }))
        );
        // promises.push(
        //   dispatch(fetchCollectionGraph({ inputFields, startDate, endDate }))
        // );
        promises.push(
          dispatch(
            fetchUnallocatedColection({ inputFields, startDate, endDate })
          )
        );
      }
      if (path === "/dashboard/Enterprise-Dashboard") {
        promises.push(dispatch(fetchEnterPriseReport({ startDate, endDate })));
      }
      if (path === "/dashboard/Doctor-Dashboard") {
        promises.push(dispatch(fetchDoctorDashboard({ startDate, endDate })));
      }
      if (
        path ===
        `/dashboard/${selectedCustomDashboard?.name
          .replace(/\s+/g, "-")
          .toLowerCase()}`
      ) {
        promises.push(
          dispatch(
            fetchCustomDashboardData({
              dashID: selectedCustomDashboard.id,
              clinicID: inputFields,
              startDate: startDate,
              endDate: endDate,
            })
          )
        );
      } else {
      }

      Promise.all(promises)
        .then(() => {
          // All dispatches completed successfully
          setLoading(false);
        })
        .catch((error) => {
          // Handle errors
          console.error("Error fetching data: ", error);
          setLoading(false);
        });
    }
  };

  // const disabledDate = (current) => {
  //   const path = window.location.pathname;

  //   if (path === '/dashboard/Enterprise-Dashboard') {
  //     const start = moment(startDate);
  //     const end = moment(start).add(MAX_DATE_RANGE, 'years');

  //     // const pastLimit = moment(start).subtract(MAX_DATE_RANGE, 'years');

  //     return current.isAfter(end, 'day');
  //   }

  //   return false;
  // };

  return (
    <>
      <div className="filter_dashboard d-flex align-items-center justify-content-between">
        {/* {/ left side /} */}
        <div className="filter_dashboard_left_side d-flex align-items-center mb-2">
          <div className="m-2">
            <RangePicker
              onChange={DatePikerChange}
              format={dateFormat}
              value={
                window.location.pathname === "/dashboard/Enterprise-Dashboard"
                  ? dateRange
                  : defaultDate
              }
              className="rounded"
              popupClassName="custom-range-picker"
              // disabledDate={disabledDate}

              // Pass the forceRender state to trigger re-render
              // key={forceRender}
            />
            <Button
              className="ml-2 filter_button"
              onClick={handleFilter}
              disabled={loading}
              style={{ borderRadius: "15px" }}
            >
              Search
            </Button>
            <GoSearch
              className="ml-2 filter_icon d-none "
              onClick={handleFilter}
              size={24}
              style={{
                marginBottom: "10px",
              }}
            />
          </div>
        </div>
        {/* {/ right Side  /} */}
        <div className="filter_dashboard_right_side d-flex align-items-center"></div>
      </div>
    </>
  );
};

export default FilterDashboard;
