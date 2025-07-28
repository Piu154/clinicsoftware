import React, { useContext, useState } from "react";
import { DatePicker } from "antd";
import { useDispatch } from "react-redux";
import {
  fetchPracticeIQBasic,
  fetchpracticeIQSchedule,
} from "../../../redux/PracticeIQSlice/PracticeIQSlice";
import { useEffect } from "react";
import moment from "moment-timezone";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { Button } from "react-bootstrap";
import {
  fetchNPSeen,
  fetchPtAccept,
  fetchTxAccept,
  fechsameDayTreatment,
  fechRecall,
  fetchRevenueLostData,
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
import { fetchHygPtsSeen } from "../../../redux/hygPtsSlice/HygPtsSlice";
const { RangePicker } = DatePicker;
// ];
const dateFormat = "MM-DD-YYYY";
const FilterDashboard = ({ onFilterChange }) => {
  const dispatch = useDispatch();
  // const [disable, setDisable] = useState(true)
  const {
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    inputFields,

    setDefaultDate,
    userSelected,
    clinicId,
    userId,
    groupByDate,
    groupByClinic,
    setGroupByClinic,
    selectedCustomDashboard,
    defaultDate,
  } = useContext(Context);

  const [loading, setLoading] = useState(false);

  const MAX_DATE_RANGE = 1; // 1 year

  useEffect(() => {
    if (defaultDate.length > 0) {
      setStartDate(defaultDate[0].format("YYYY-MM-DD"));
      setEndDate(defaultDate[1].format("YYYY-MM-DD"));
    }
  }, [defaultDate, setStartDate, setEndDate]);

  // useEffect(() => {
  //   // const timer = setTimeout(() => {
  //   if (inputFields !== "") {
  //     const promises = [];
  //     const path = window.location.pathname;

  //     // setLoading(true);

  //     if (path === "/dashboard") {
  //       // promises.push(
  //       dispatch(fetchPracticeIQBasic({ startDate, endDate, inputFields }));
  //       // );
  //       dispatch(fetchpracticeIQSchedule({ inputFields, startDate, endDate }));
  //       promises.push(
  //         dispatch(fetchPtAccept({ startDate, endDate, inputFields }))
  //       );

  //       promises.push(
  //         dispatch(fetchRevenueLostData({ inputFields, startDate, endDate }))
  //       );
  //       promises.push(
  //         dispatch(fetchHygPtsSeen({ inputFields, startDate, endDate }))
  //       );
  //       promises.push(
  //         dispatch(fetchTxAccept({ startDate, endDate, inputFields }))
  //       );
  //       promises.push(
  //         dispatch(fechsameDayTreatment({ startDate, endDate, inputFields }))
  //       );
  //       promises.push(
  //         dispatch(fetchNPSeen({ startDate, endDate, inputFields }))
  //       );
  //     } else if (path === "/dashboard/financial") {
  //       promises.push(
  //         dispatch(fetchFinancialBasic({ startDate, endDate, inputFields }))
  //       );
  //     } else if (path === "/dashboard/appointments") {
  //       promises.push(
  //         dispatch(fetchAppointment({ inputFields, startDate, endDate }))
  //       );
  //     } else if (path === "/dashboard/payments") {
  //       promises.push(
  //         dispatch(fetchPayments({ inputFields, startDate, endDate }))
  //       );
  //     } else if (path === "/dashboard/patients") {
  //       promises.push(
  //         dispatch(fetchPatients({ inputFields, startDate, endDate }))
  //       );
  //     } else if (path === "/dashboard/Exceptions") {
  //       promises.push(dispatch(fetchException({ startDate, endDate })));
  //     } else if (path === "/dashboard/availability") {
  //       promises.push(dispatch(fetchAvailability({ inputFields })));
  //     } else if (path === "/dashboard/users/user-Audit") {
  //       // console.log('calllllllllllllllllllllllllllllll--2 :>> ');
  //       promises.push(
  //         dispatch(fetchUsersAudit({ startDate, endDate, id: userSelected }))
  //       );
  //     } else if (path === "/dashboard/insurance") {
  //       promises.push(
  //         dispatch(fetchInsurancePatient({ inputFields, startDate, endDate }))
  //       );
  //       promises.push(
  //         dispatch(fetchInsuranceBasic({ inputFields, startDate, endDate }))
  //       );
  //       promises.push(dispatch(fetchInsuranceList(inputFields)));
  //     } else if (path === "/dashboard/admin-report") {
  //       promises.push(dispatch(fetchAdminReport({ startDate, endDate })));
  //     } else if (path === "/dashboard/Sales-Report") {
  //       promises.push(
  //         dispatch(fetchTccCollectionReportData({ startDate, endDate }))
  //       );
  //     } else if (path === "/dashboard/Booking-Report") {
  //       promises.push(
  //         dispatch(
  //           fetchBookingReport({
  //             startDate,
  //             endDate,
  //             id: clinicId,
  //             userId,
  //             groupByDate,
  //             groupByClinic,
  //           })
  //         )
  //       );
  //     } else if (path === "/dashboard/doctor") {
  //       promises.push(
  //         dispatch(fetchGross({ inputFields, startDate, endDate }))
  //       );
  //       // promises.push(
  //       //   dispatch(fetchGrossGraphData({ inputFields, startDate, endDate }))
  //       // );
  //       promises.push(
  //         dispatch(fetchcollections({ inputFields, startDate, endDate }))
  //       );
  //       // promises.push(
  //       //   dispatch(fetchCollectionGraph({ inputFields, startDate, endDate }))
  //       // );
  //       promises.push(
  //         dispatch(
  //           fetchUnallocatedColection({ inputFields, startDate, endDate })
  //         )
  //       );
  //     } else if (path === "/dashboard/Enterprise-Dashboard") {
  //       promises.push(dispatch(fetchEnterPriseReport({ startDate, endDate })));
  //     } else if (path === "/dashboard/Doctor-Dashboard") {
  //       promises.push(dispatch(fetchDoctorDashboard({ startDate, endDate })));
  //     } else if (path === "/dashboard/Treatment-Coordinator") {
  //       promises.push(
  //         dispatch(
  //           fetchTreatmentCoOrdinator({
  //             startDate,
  //             endDate,
  //             id: inputFields,
  //           })
  //         )
  //       );
  //     }

  //     Promise.all(promises)
  //       .then(() => {
  //         setLoading(false);
  //       })
  //       .catch((error) => {
  //         console.error("Error fetching data: ", error);
  //         setLoading(false);
  //       });
  //   }
  // }, [inputFields, userSelected, clinicId]);
  useEffect(() => {
    const path = window.location.pathname;

    if (!inputFields) return;

    const debounceTimeout = setTimeout(() => {
      const promises = [];

      if (path === "/dashboard") {
        dispatch(fetchPracticeIQBasic({ startDate, endDate, inputFields }));
        dispatch(fetchpracticeIQSchedule({ inputFields, startDate, endDate }));
        promises.push(
          dispatch(fetchPtAccept({ startDate, endDate, inputFields })),
          dispatch(fetchRevenueLostData({ inputFields, startDate, endDate })),
          dispatch(fetchHygPtsSeen({ inputFields, startDate, endDate })),
          dispatch(fetchTxAccept({ startDate, endDate, inputFields })),
          dispatch(fechsameDayTreatment({ startDate, endDate, inputFields })),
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
        promises.push(
          dispatch(fetchUsersAudit({ startDate, endDate, id: userSelected }))
        );
      } else if (path === "/dashboard/insurance") {
        promises.push(
          dispatch(fetchInsurancePatient({ inputFields, startDate, endDate })),
          dispatch(fetchInsuranceBasic({ inputFields, startDate, endDate })),
          dispatch(fetchInsuranceList(inputFields))
        );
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
          dispatch(fetchGross({ inputFields, startDate, endDate })),
          dispatch(fetchcollections({ inputFields, startDate, endDate })),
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
        .then(() => setLoading(false))
        .catch((err) => {
          console.error("Error fetching data: ", err);
          setLoading(false);
        });
    }, 300); // debounce time: 300ms

    // Cleanup function to clear previous timeout
    return () => clearTimeout(debounceTimeout);
  }, [inputFields, userSelected, clinicId, startDate, endDate]);

  const DatePikerChange = (date, dateString) => {
    const path = window.location.pathname;

    if (date === null) {
      const today = moment(new Date()).format("YYYY-MM-DD");
      setStartDate(today);
      setEndDate(today);
      return;
    }

    const [start, end] = date;

    if (path === "/dashboard/Enterprise-Dashboard") {
      const maxEndDate = moment(start).add(1, "years");
      const minStartDate = moment(end).subtract(1, "years");

      if (
        moment(end).isAfter(maxEndDate) ||
        moment(start).isBefore(minStartDate)
      ) {
        toast.warning(
          "You can only select a date range within one year from the current date.",
          { position: "top-right" }
        );
        return;
      }

      // Safe to call here
      setDefaultDate?.([start, end]);
    }

    if (path === "/dashboard") {
      // Safe to call here too
      setDefaultDate?.([start, end]);
    }

    // Always update these regardless of route
    setStartDate(moment(start).format("YYYY-MM-DD"));
    setEndDate(moment(end).format("YYYY-MM-DD"));
    setDefaultDate([
      moment(start).tz("America/Menominee"),
      moment(end).tz("America/Menominee"),
    ]);
  };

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
          dispatch(fetchpracticeIQSchedule({ inputFields, startDate, endDate }))
        );
        promises.push(
          dispatch(fetchRevenueLostData({ inputFields, startDate, endDate }))
        );
        promises.push(
          dispatch(fetchHygPtsSeen({ inputFields, startDate, endDate }))
        );
        promises.push(
          dispatch(fetchPtAccept({ startDate, endDate, inputFields }))
        );
        promises.push(
          dispatch(fetchTxAccept({ startDate, endDate, inputFields }))
        );
        promises.push(
          dispatch(fechsameDayTreatment({ startDate, endDate, inputFields }))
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

  return (
    <>
      <div className="filter_dashboard d-flex align-items-center justify-content-between">
        {/* {/ left side /} */}
        <div className="filter_dashboard_left_side d-flex align-items-center mb-2">
          <div className="m-2 filtered_date">
            <RangePicker
              onChange={DatePikerChange}
              format={dateFormat}
              value={
                window.location.pathname ===
                  "/dashboard/Enterprise-Dashboard" ||
                window.location.pathname === "/dashboard"
                  ? defaultDate
                  : defaultDate
              }
              className="rounded"
              popupClassName="custom-range-picker"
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
              style={
                {
                  // marginBottom: "10px",
                }
              }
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
