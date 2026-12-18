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
  fetchHygNotReappntd,
  fetcProcedureSummaries,
  fetcPatientRetentionBasic,
} from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import { fetchFinancialBasic } from "../../../redux/PracticeIQSlice/FinancialSlice";
import { fetchAppointment } from "../../../redux/AppointmentSlice/AppointmentSlice";
import { fetchPayments } from "../../../redux/paymentsSlice/paymentsSlice";
import { fetchPatients } from "../../../redux/patientsSlice/PatientsSlice";
import { fetchAvailability } from "../../../redux/availability/AvailabilitySlice";
import { fetchUsersAudit } from "../../../redux/getUsers/userAuditSlice";
import {
  fetchInsuranceBasic,
  fetchInsuranceCarrierSummary,
  fetchInsuranceList,
  fetchInsuranceNPsdata,
  fetchInsurancePatient,
} from "../../../redux/othersSlice/insurancePageSlice";
import { fetchCustomDashboardData } from "../../../redux/CustomDashboardSlice/CustomDashSlice";
import {
  fetchAdminListReport,
  fetchAdminReport,
  fetchOnlineFormData,
} from "../../../redux/AdminReportSlice/AdminReportSlice";
import {
  fetchGross,
  fetchperpatientHours,
  fetchtptAcceptData,
  fetchtreatmentAcceptanceData,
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
import {
  fetchTreatmentCoOrdinator,
  TCC,
} from "../../../redux/TreateMentCoOrdinatorSlice/TreatMentCoOrdinatorSlice";
import { fetchTccCollectionReportData } from "../../../redux/employeeprodvalueSlice/EmployeeProdValueSlice";
import {
  fetchEnterPriseReport,
  fetchtagDetails,
} from "../../../redux/enterPriseslice/EnterPriseSlice";
import { toast } from "react-toastify";
import {
  fetchDoctorDashboard,
  fetchEmergencyPtAcceptance,
  fetchEmergencyPtAcceptancee,
  fetchEmergencyTxAccept,
  fetchNpPtAcceptance,
  fetchNpTxAccept,
  fetchPtAcceptance,
  fetchrecallPtAcceptance,
  fetchRecallTxAccept,
  fetchRestoration,
  fetchsameDayTreatment,
} from "../../../redux/DoctorDashboardSlice/DoctorDashboardSlice";
import { GoSearch } from "react-icons/go";
import { fetchHygPtsSeen } from "../../../redux/hygPtsSlice/HygPtsSlice";
import { fetchcollectionReportData } from "../../../redux/Collectionreport/CollectionreportSlice";
import { fetchMarketing } from "../../../redux/MarketingSlice/MarketingSlice";
import { fetchenterPrisePaymentRepor } from "../../../redux/EnterprisePaymentReport/EnterprisePaymentReportSlice";
import { fetchPatientSeen } from "../../../redux/PatientSeenSlice/PatientSennSlice";
import {
  fetchHuddleBasic,
  fetchHuddleBirthday,
  fetchhuddleGetAppointment,
  fetchnewPatientScheduled,
} from "../../../redux/HuddleSlice/HuddleSlice";
import { fetchenterpriseView } from "../../../redux/EnterPriseViewReportSlice/EnterPriseViewReportSlice";
import { FiCalendar, FiArrowRight } from "react-icons/fi";
import {
  AppointmentAnalysisData,
  AppointmentConfirmationData,
  BusinessInsightsData,
  CampaignResultData,
  ClinicComparisionData,
  fetchFormsSummary,
  NoShowRiskData,
  PatientsNoNtAppData,
} from "../PracticeIQ/PatientFormsSlice";
const { RangePicker } = DatePicker;
// ];
const dateFormat = "MM-DD-YYYY";
const FilterDashboard = ({
  onFilterChange,
  isDisabled,
  selectedClinic,
  showCollection,
}) => {
  const dispatch = useDispatch();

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
  // console.log("selectedClinic",selectedClinic)
  const MAX_DATE_RANGE = 1; // 1 year

  useEffect(() => {
    if (defaultDate.length > 0) {
      setStartDate(defaultDate[0].format("YYYY-MM-DD"));
      setEndDate(defaultDate[1].format("YYYY-MM-DD"));
    }
  }, [defaultDate, setStartDate, setEndDate]);
  function useDebounce(value, delay) {
    const [debounced, setDebounced] = useState(value);

    useEffect(() => {
      const handler = setTimeout(() => setDebounced(value), delay);
      return () => clearTimeout(handler);
    }, [value, delay]);

    return debounced;
  }
  const debouncedInput = useDebounce(inputFields, 500);
  useEffect(() => {
    // const timer = setTimeout(() => {
    if (debouncedInput !== "") {
      const promises = [];
      const path = window.location.pathname;

      // setLoading(true);

      if (path === "/dashboard/PracticeIQ") {
        // promises.push(
        dispatch(fetchPracticeIQBasic({ startDate, endDate, inputFields }));
        // );

        dispatch(fetchpracticeIQSchedule({ inputFields, startDate, endDate }));
        promises.push(
          dispatch(fetchPtAccept({ startDate, endDate, inputFields })),
        );
        promises.push(
          dispatch(
            fetcPatientRetentionBasic({ startDate, endDate, inputFields }),
          ),
        );
        promises.push(
          dispatch(fetchRevenueLostData({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchHygNotReappntd({ inputFields, startDate, endDate })),
        );

        promises.push(
          dispatch(fetchHygPtsSeen({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchTxAccept({ startDate, endDate, inputFields })),
        );
        promises.push(
          dispatch(fechsameDayTreatment({ startDate, endDate, inputFields })),
        );
        promises.push(
          dispatch(fetchNPSeen({ startDate, endDate, inputFields })),
        );
      } else if (path === "/dashboard/Finance") {
        promises.push(
          dispatch(fetchFinancialBasic({ startDate, endDate, inputFields })),
        );
      } else if (path === "/dashboard/appointments") {
        promises.push(
          dispatch(fetchAppointment({ inputFields, startDate, endDate })),
        );
      }

      //            promises.push(
      //   dispatch(PatientsNoNtAppData({ startDate, endDate, inputFields }))
      // );
      else if (path === "/dashboard/critical-action-dashboard") {
        promises.push(
          dispatch(PatientsNoNtAppData({ inputFields, startDate, endDate })),
        );
        dispatch(CampaignResultData({ startDate, endDate, inputFields }));
        promises.push(
          dispatch(
            BusinessInsightsData({ clinicId: inputFields, startDate, endDate }),
          ),
        );
        promises.push(
          dispatch(
            NoShowRiskData({ clinicId: inputFields, startDate, endDate }),
          ),
        );
        promises.push(
          dispatch(
            AppointmentAnalysisData({
              clinicId: inputFields,
              startDate,
              endDate,
            }),
          ),
        );
        promises.push(
          dispatch(
            AppointmentConfirmationData({
              clinicId: inputFields,
              startDate,
              endDate,
            }),
          ),
        );
        promises.push(dispatch(ClinicComparisionData({ startDate, endDate })));
      } else if (path === "/dashboard/marketing") {
        promises.push(
          dispatch(fetchMarketing({ inputFields, startDate, endDate })),
        );
      } else if (path === "/dashboard/payments") {
        promises.push(
          dispatch(fetchPayments({ inputFields, startDate, endDate })),
        );
      } else if (path === "/dashboard/forms") {
        promises.push(
          dispatch(fetchOnlineFormData({ inputFields, startDate, endDate })),
        );
      } else if (path === "/dashboard/appointment-summary") {
        promises.push(
          dispatch(
            fetchAdminListReport({ inputFields: clinicId, startDate, endDate }),
          ),
        );
      } else if (path === "/dashboard/enterprise-appointment-summary") {
        promises.push(dispatch(fetchenterpriseView({ startDate, endDate })));
      } else if (path === "/dashboard/Enterprise-Payment-Report") {
        promises.push(
          dispatch(
            fetchenterPrisePaymentRepor({ startDate, endDate, groupByClinic }),
          ),
        );
      } else if (path === "/dashboard/patients") {
        promises.push(
          dispatch(fetchPatients({ inputFields, startDate, endDate })),
        );
      } else if (path === "/dashboard/Exceptions") {
        promises.push(dispatch(fetchException({ startDate, endDate })));
      } else if (path === "/dashboard/availability") {
        promises.push(dispatch(fetchAvailability({ inputFields })));
      } else if (path === "/dashboard/Insurance-NPs") {
        promises.push(
          dispatch(fetchInsuranceNPsdata({ inputFields, startDate, endDate })),
        );
      } else if (path === "/dashboard/insurance") {
        promises.push(
          dispatch(fetchInsurancePatient({ inputFields, startDate, endDate })),
        );

        promises.push(
          dispatch(fetchInsuranceBasic({ inputFields, startDate, endDate })),
        );
        promises.push(dispatch(fetchInsuranceList(inputFields)));
      } else if (path === "/dashboard/Patient_Mix") {
        promises.push(
          dispatch(fetchInsuranceBasic({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(
            fetchInsuranceCarrierSummary({ inputFields, startDate, endDate }),
          ),
        );
      } else if (path === "/dashboard/admin-report") {
        promises.push(dispatch(fetchAdminReport({ startDate, endDate })));
      } else if (path === "/dashboard/Sales-Report") {
        promises.push(
          dispatch(fetchTccCollectionReportData({ startDate, endDate })),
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
            }),
          ),
        );
      } else if (path === "/dashboard/doctor") {
        promises.push(
          dispatch(fetcProcedureSummaries({ startDate, endDate, inputFields })),
        );
        promises.push(
          dispatch(fetchPracticeIQBasic({ startDate, endDate, inputFields })),
        );
        promises.push(
          dispatch(fetchGross({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchperpatientHours({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchPatientSeen({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchRestoration({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchcollections({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(
            fetchtreatmentAcceptanceData({ inputFields, startDate, endDate }),
          ),
        );
        promises.push(
          dispatch(fetchNpTxAccept({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchNpPtAcceptance({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchtptAcceptData({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchsameDayTreatment({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchRecallTxAccept({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(
            fetchrecallPtAcceptance({ inputFields, startDate, endDate }),
          ),
        );
        promises.push(
          dispatch(fetchEmergencyTxAccept({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(
            fetchEmergencyPtAcceptancee({ inputFields, startDate, endDate }),
          ),
        );
        // promises.push(
        //   dispatch(fetchCollectionGraph({ inputFields, startDate, endDate }))
        // );
        promises.push(
          dispatch(
            fetchUnallocatedColection({ inputFields, startDate, endDate }),
          ),
        );
      } else if (path === "/dashboard/Enterprise-Dashboard") {
        promises.push(dispatch(fetchEnterPriseReport({ startDate, endDate })));
      } else if (path === "/dashboard/Collection-Report") {
        promises.push(
          dispatch(fetchcollectionReportData({ startDate, endDate })),
        );
      } else if (path === "/dashboard/Tag-Performance") {
        promises.push(dispatch(fetchtagDetails({ startDate, endDate })));
      } else if (path === "/dashboard/Doctor-Dashboard") {
        promises.push(dispatch(fetchDoctorDashboard({ startDate, endDate })));
      } else if (path === "/dashboard/Treatment-Coordinator") {
        promises.push(
          dispatch(
            TCC({
              startDate,
              endDate,
              id: inputFields,
              showCollection,
            }),
          ),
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
  }, [inputFields, userSelected, clinicId, debouncedInput]);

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
          { position: "top-right" },
        );
        return;
      }

      // Safe to call here
      setDefaultDate?.([start, end]);
    }

    if (path === "/PracticeIQ") {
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

      if (path === "/dashboard/PracticeIQ") {
        promises.push(
          dispatch(fetchPracticeIQBasic({ startDate, endDate, inputFields })),
        );
        // promises.push(
        //   dispatch(
        //     fetchFormsSummary({ clinicId: inputFields, startDate, endDate }),
        //   ),
        // );

        promises.push(
          dispatch(CampaignResultData({ startDate, endDate, inputFields })),
        );
        promises.push(
          dispatch(
            fetcPatientRetentionBasic({ startDate, endDate, inputFields }),
          ),
        );
        promises.push(
          dispatch(fetchHygNotReappntd({ inputFields, startDate, endDate })),
        );

        promises.push(
          dispatch(fetchcollectionReportData({ startDate, endDate })),
        );
        promises.push(
          dispatch(
            fetchpracticeIQSchedule({ inputFields, startDate, endDate }),
          ),
        );

        promises.push(
          dispatch(fetchRevenueLostData({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchHygPtsSeen({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchPtAccept({ startDate, endDate, inputFields })),
        );
        promises.push(
          dispatch(fetchTxAccept({ startDate, endDate, inputFields })),
        );
        promises.push(
          dispatch(fechsameDayTreatment({ startDate, endDate, inputFields })),
        );
        promises.push(
          dispatch(fetchNPSeen({ startDate, endDate, inputFields })),
        );
      }
      if (path === "/dashboard/critical-action-dashboard") {
        promises.push(
          dispatch(PatientsNoNtAppData({ inputFields, startDate, endDate })),
        );
        dispatch(CampaignResultData({ startDate, endDate, inputFields }));
        promises.push(
          dispatch(
            BusinessInsightsData({ clinicId: inputFields, startDate, endDate }),
          ),
        );

        promises.push(
          dispatch(
            NoShowRiskData({ clinicId: inputFields, startDate, endDate }),
          ),
        );
        promises.push(
          dispatch(
            AppointmentConfirmationData({
              clinicId: inputFields,
              startDate,
              endDate,
            }),
          ),
        );
        promises.push(
          dispatch(
            AppointmentAnalysisData({
              clinicId: inputFields,
              startDate,
              endDate,
            }),
          ),
        );
        promises.push(dispatch(ClinicComparisionData({ startDate, endDate })));
      }
      if (path === "/dashboard/Finance") {
        promises.push(
          dispatch(fetchFinancialBasic({ startDate, endDate, inputFields })),
        );
      }
      if (path === "/dashboard/appointments") {
        promises.push(
          dispatch(fetchAppointment({ inputFields, startDate, endDate })),
        );
      }
      if (path === "/dashboard/marketing") {
        promises.push(
          dispatch(fetchMarketing({ inputFields, startDate, endDate })),
        );
      }
      if (path === "/dashboard/payments") {
        promises.push(
          dispatch(fetchPayments({ inputFields, startDate, endDate })),
        );
      }
      if (path === "/dashboard/forms") {
        promises.push(
          dispatch(fetchOnlineFormData({ inputFields, startDate, endDate })),
        );
      }
      if (path === "/dashboard/appointment-summary") {
        promises.push(
          dispatch(
            fetchAdminListReport({ inputFields: clinicId, startDate, endDate }),
          ),
        );
      }
      if (path === "/dashboard/enterprise-appointment-summary") {
        promises.push(dispatch(fetchenterpriseView({ startDate, endDate })));
      }
      if (path === "/dashboard/Enterprise-Payment-Report") {
        promises.push(
          dispatch(
            fetchenterPrisePaymentRepor({ startDate, endDate, groupByClinic }),
          ),
        );
      }
      if (path === "/dashboard/patients") {
        promises.push(
          dispatch(fetchPatients({ inputFields, startDate, endDate })),
        );
      }
      if (path === "/dashboard/Exceptions") {
        promises.push(dispatch(fetchException({ startDate, endDate })));
      }
      if (path === "/dashboard/users/user-Audit") {
        // console.log('calllllllllllllllllllllllllllllll--3 :>> ');
        promises.push(
          dispatch(
            fetchUsersAudit({
              startDate,
              endDate,
              id: userSelected,
              inputFields: selectedClinic,
            }),
          ),
        );
      }
      if (path === "/dashboard/admin-report") {
        promises.push(dispatch(fetchAdminReport({ startDate, endDate })));
      }
      if (path === "/dashboard/Sales-Report") {
        promises.push(
          dispatch(fetchTccCollectionReportData({ startDate, endDate })),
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
            }),
          ),
        );
      }

      if (path === "/dashboard/Treatment-Coordinator") {
        promises.push(
          dispatch(
            TCC({
              startDate,
              endDate,
              id: inputFields,
              showCollection,
            }),
          ),
        );
      }
      if (path === "/dashboard/Production-Leaderboard") {
        promises.push(
          dispatch(
            fetchProducionLeaderBoard({ inputFields, startDate, endDate }),
          ),
        );
      }
      if (path === "/dashboard/huddle") {
        promises.push(
          dispatch(
            fetchHuddleBirthday({ clinicid: inputFields, startDate, endDate }),
          ),
        );
      }
      if (path === "/dashboard/huddle") {
        promises.push(
          dispatch(
            fetchnewPatientScheduled({
              clinicid: inputFields,
              startDate,
              endDate,
            }),
          ),
        );
      }
      if (path === "/dashboard/huddle") {
        promises.push(
          dispatch(
            fetchHuddleBasic({ clinicid: inputFields, startDate, endDate }),
          ),
        );
      }
      if (path === "/dashboard/huddle") {
        promises.push(
          dispatch(
            fetchhuddleGetAppointment({
              clinicid: inputFields,
              startDate,
              endDate,
            }),
          ),
        );
      }
      if (path === "/dashboard/Insurance-NPs") {
        promises.push(
          dispatch(fetchInsuranceNPsdata({ inputFields, startDate, endDate })),
        );
      }
      if (path === "/dashboard/insurance") {
        promises.push(
          dispatch(fetchInsurancePatient({ inputFields, startDate, endDate })),
        );

        promises.push(
          dispatch(fetchInsuranceBasic({ inputFields, startDate, endDate })),
        );
        promises.push(dispatch(fetchInsuranceList(inputFields)));
      }
      if (path === "/dashboard/Patient_Mix") {
        promises.push(
          dispatch(fetchInsuranceBasic({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(
            fetchInsuranceCarrierSummary({ inputFields, startDate, endDate }),
          ),
        );
      }
      if (path === "/dashboard/doctor") {
        promises.push(
          dispatch(fetcProcedureSummaries({ startDate, endDate, inputFields })),
        );
        promises.push(
          dispatch(fetchPracticeIQBasic({ startDate, endDate, inputFields })),
        );
        promises.push(
          dispatch(fetchGross({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchperpatientHours({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchPatientSeen({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchRestoration({ inputFields, startDate, endDate })),
        );
        // promises.push(
        //   dispatch(fetchGrossGraphData({ inputFields, startDate, endDate }))
        // );
        promises.push(
          dispatch(fetchcollections({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(
            fetchtreatmentAcceptanceData({ inputFields, startDate, endDate }),
          ),
        );
        promises.push(
          dispatch(fetchNpTxAccept({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchNpPtAcceptance({ inputFields, startDate, endDate })),
        );

        promises.push(
          dispatch(fetchtptAcceptData({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchsameDayTreatment({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(fetchRecallTxAccept({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(
            fetchrecallPtAcceptance({ inputFields, startDate, endDate }),
          ),
        );
        promises.push(
          dispatch(fetchEmergencyTxAccept({ inputFields, startDate, endDate })),
        );
        promises.push(
          dispatch(
            fetchEmergencyPtAcceptancee({ inputFields, startDate, endDate }),
          ),
        );

        promises.push(
          dispatch(
            fetchUnallocatedColection({ inputFields, startDate, endDate }),
          ),
        );
      }
      if (path === "/dashboard/Enterprise-Dashboard") {
        promises.push(dispatch(fetchEnterPriseReport({ startDate, endDate })));
      }
      if (path === "/dashboard/Collection-Report") {
        promises.push(
          dispatch(fetchcollectionReportData({ startDate, endDate })),
        );
      }
      if (path === "/dashboard/Tag-Performance") {
        promises.push(dispatch(fetchtagDetails({ startDate, endDate })));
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
            }),
          ),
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
    <div className="fd-wrap">
      <div className="fd-field">
        <FiCalendar className="fd-cal-icon" />
        <RangePicker
          onChange={DatePikerChange}
          format={dateFormat}
          value={defaultDate}
          allowClear={false}
          suffixIcon={null}
          separator={<FiArrowRight />}
          placeholder={["Start date", "End date"]}
          className="fd-range"
          popupClassName="custom-range-picker fd-range-popup"
        />
      </div>
      <Button
        className="fd-search"
        onClick={handleFilter}
        disabled={loading || isDisabled}
      >
        {loading ? (
          <span className="fd-search__spinner" />
        ) : (
          <GoSearch size={14} />
        )}
        {loading ? "Searching..." : "Search"}
      </Button>
    </div>
  );
};

export default FilterDashboard;
