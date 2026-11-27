import React, { useContext, useEffect, useState } from "react";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { Container, Form } from "react-bootstrap";
import DetailedView from "../dashboardHome/DetailedView";
import BasicView from "../dashboardHome/BasicView";
import { useDispatch, useSelector } from "react-redux";
import RunningLoader from "../../../UI/Loader/RunningLoader";
import { Select } from "antd";
import moment from "moment";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import {
  fetchPracticeIQBasic,
  fetchpracticeIQSchedule,
} from "../../../redux/PracticeIQSlice/PracticeIQSlice";
import {
  fechRecall,
  fechsameDayTreatment,
  fetchHygNotReappntd,
  fetchNPSeen,
  fetchPtAccept,
  fetchRevenueLostData,
  fetchTxAccept,
  fetcPatientRetentionBasic,
} from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import { fetchHygPtsSeen } from "../../../redux/hygPtsSlice/HygPtsSlice";
import {
  fetchAddTag,
  fetchAddTagPracticeIQ,
} from "../../../redux/tagSlice/AddTagSlice";
import PatientFollowUp from "./PatientFollowUp";
import {
  CampaignResultData,
  fetchFormsSummary,
  PatientsNoNtAppData,
} from "./PatientFormsSlice";

const DashboardHome = () => {
  const { SwitchDashHome } = useSelector((state) => state.dashboard);
  const {
    practiceIQBasic,
    isLoadingPracticeIQBasic,
    practiceIQBasiconSchedule,
    isLoadingPracticeIQBasiconSchedule,
  } = useSelector((state) => state.practiceIQList);

  const { PtAccept } = useSelector((state) => state.practiceIQData);
  const {
    inputFields,
    startDate,
    setStartDate,
    setEndDate,
    endDate,
    defaultDate,
    setDefaultDate,
  } = useContext(Context);
  const [isCustomChange, setIsCustomChange] = useState(false);
  const [selectedValue, setSelectedValue] = useState(() => {
    const today = moment().tz("America/Menominee").startOf("day");
    const isTodayRange =
      moment(startDate).isSame(today, "day") &&
      moment(endDate).isSame(today, "day");

    return isTodayRange ? "Today" : "Custom";
  });
  const [dateChangeSource, setDateChangeSource] = useState("select");

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      fetchAddTagPracticeIQ({
        clinicId: inputFields,
      }),
    );
  }, []);
  const { addTagDataPracticeIq, isLoadingAddTagPracticeIq } = useSelector(
    (state) => state.addTagSlices,
  );

  const appointmentItems = practiceIQBasiconSchedule?.filter(
    (item) => item.source === "Appmts Added",
  );
  const hanleDateChange = (value) => {
    setSelectedValue(value);
    setDateChangeSource("select");

    if (value === "Today") {
      const today = moment().tz("America/Menominee");

      setDefaultDate([today, today]);
      setStartDate(today);
      setEndDate(today);
    }

    const now = moment().tz("America/Menominee");
    let startDate, endDate;
    switch (value) {
      case "Today":
        startDate = endDate = moment(new Date())
          .tz("America/Menominee")
          .format("YYYY-MM-DD");

        break;
      case "Yesterday":
        startDate = endDate = moment
          .tz("America/Menominee")
          .subtract(1, "day")
          .format("YYYY-MM-DD");

        break;
      case "Current Month":
        startDate = now.startOf("month").format("YYYY-MM-DD");
        endDate = now.endOf("month").format("YYYY-MM-DD");
        break;
      case "Month-to-Date":
        startDate = moment
          .tz("America/Menominee")
          .startOf("month")
          .format("YYYY-MM-DD");
        endDate = moment.tz("America/Menominee").format("YYYY-MM-DD");
        break;
      case "Quarter-to-Date":
        startDate = moment
          .tz("America/Menominee")
          .startOf("quarter")
          .format("YYYY-MM-DD");
        endDate = moment.tz("America/Menominee").format("YYYY-MM-DD");
        break;
      case "Rest of the Month":
        startDate = moment.tz("America/Menominee").format("YYYY-MM-DD");
        endDate = moment
          .tz("America/Menominee")
          .endOf("month")
          .format("YYYY-MM-DD");
        break;
      case "Current Week":
        startDate = moment
          .tz("America/Menominee")
          .startOf("isoWeek")
          .format("YYYY-MM-DD");
        endDate = moment
          .tz("America/Menominee")
          .endOf("isoWeek")
          .format("YYYY-MM-DD");
        break;
      case "Current Year":
        startDate = moment
          .tz("America/Menominee")
          .startOf("year")
          .format("YYYY-MM-DD");
        endDate = moment
          .tz("America/Menominee")
          .endOf("year")
          .format("YYYY-MM-DD");
        break;
      case "Year-to-Date":
        startDate = moment
          .tz("America/Menominee")
          .startOf("year")
          .format("YYYY-MM-DD");
        endDate = moment.tz("America/Menominee").format("YYYY-MM-DD");
        break;
      case "Last Month-to-Date":
        startDate = moment
          .tz("America/Menominee")
          .subtract(1, "month")
          .startOf("month")
          .format("YYYY-MM-DD");
        endDate = moment
          .tz("America/Menominee")
          .subtract(1, "month")
          .format("YYYY-MM-DD");
        break;
      case "Last Month":
        startDate = moment
          .tz("America/Menominee")
          .subtract(1, "month")
          .startOf("month")
          .format("YYYY-MM-DD");
        endDate = moment
          .tz("America/Menominee")
          .subtract(1, "month")
          .endOf("month")
          .format("YYYY-MM-DD");
        break;
      case "Last Year-to-Date":
        startDate = moment
          .tz("America/Menominee")
          .subtract(1, "year")
          .startOf("year")
          .format("YYYY-MM-DD");
        endDate = moment
          .tz("America/Menominee")
          .subtract(1, "year")
          .format("YYYY-MM-DD");
        break;
      case "Last Year":
        startDate = moment
          .tz("America/Menominee")
          .subtract(1, "year")
          .startOf("year")
          .format("YYYY-MM-DD");
        endDate = moment
          .tz("America/Menominee")
          .subtract(1, "year")
          .endOf("year")
          .format("YYYY-MM-DD");
        break;
      case "Last Year This Month":
        startDate = now
          .clone()
          .subtract(1, "year")
          .startOf("month")
          .format("YYYY-MM-DD");
        endDate = now
          .clone()
          .subtract(1, "year")
          .endOf("month")
          .format("YYYY-MM-DD");
        break;

      case "Last Year Month-to-Date":
        startDate = now
          .clone()
          .subtract(1, "year")
          .startOf("month")
          .format("YYYY-MM-DD");
        endDate = now.clone().subtract(1, "year").format("YYYY-MM-DD");
        break;

      case "Last 12 Complete Months":
        startDate = now
          .clone()
          .subtract(12, "months")
          .startOf("month")
          .format("YYYY-MM-DD");
        endDate = now
          .clone()
          .subtract(1, "month")
          .endOf("month")
          .format("YYYY-MM-DD");
        break;
      case "Last 18 Complete Months":
        startDate = moment()
          .subtract(18, "months")
          .startOf("month")
          .format("YYYY-MM-DD");
        endDate = moment()
          .subtract(1, "month")
          .endOf("month")
          .format("YYYY-MM-DD");
        break;

      case "Last 24 Complete Months":
        startDate = moment()
          .subtract(24, "months")
          .startOf("month")
          .format("YYYY-MM-DD");
        endDate = moment
          .subtract(1, "month")
          .endOf("month")
          .format("YYYY-MM-DD");
        break;
      case "Last Quarter":
        startDate = moment()
          .subtract(1, "quarter")
          .startOf("quarter")
          .format("YYYY-MM-DD");

        endDate = moment()
          .subtract(1, "quarter")
          .endOf("quarter")
          .format("YYYY-MM-DD");
        break;

      case "Last Quarter to Date":
        startDate = moment()
          .subtract(1, "quarter")
          .startOf("quarter")
          .format("YYYY-MM-DD");

        endDate = moment()
          .subtract(1, "quarter")
          .month(moment().month() % 3)
          .format("YYYY-MM-DD");
        break;

      case "Last Year This Quarter":
        startDate = now
          .clone()
          .subtract(1, "year")
          .startOf("quarter")
          .format("YYYY-MM-DD");
        // console.log("startDate", startDate);
        endDate = now
          .clone()
          .subtract(1, "year")
          .endOf("quarter")
          .format("YYYY-MM-DD");
        // console.log("firendDatest", endDate);
        break;

      case "Last Year Quarter-to-Date":
        startDate = moment()
          .subtract(1, "year")
          .startOf("quarter")
          .format("YYYY-MM-DD");

        endDate = moment().subtract(1, "year").format("YYYY-MM-DD");
        break;
      case "Last 30 Days":
        startDate = moment().subtract(30, "days").format("YYYY-MM-DD");

        endDate = moment().format("YYYY-MM-DD");
        break;
      case "Last 60 Days":
        startDate = moment().subtract(60, "days").format("YYYY-MM-DD");

        endDate = moment().format("YYYY-MM-DD");
        break;
      case "Last 90 Days":
        startDate = moment().subtract(90, "days").format("YYYY-MM-DD");

        endDate = moment().format("YYYY-MM-DD");
        break;
      case "Last 3 Months":
        startDate = moment()
          .subtract(3, "months")
          .startOf("month")
          .format("YYYY-MM-DD");

        endDate = moment().endOf("month").format("YYYY-MM-DD");
        break;

      case "Last 12 Months":
        startDate = moment()
          .subtract(12, "months")
          .startOf("month")
          .format("YYYY-MM-DD");

        endDate = moment().endOf("month").format("YYYY-MM-DD");
        break;
      case "Last 18 Months":
        startDate = moment()
          .subtract(18, "months")
          .startOf("month")
          .format("YYYY-MM-DD");

        endDate = moment().endOf("month").format("YYYY-MM-DD");
        break;
      case "Next Week":
        startDate = moment()
          .add(1, "week")
          .startOf("isoWeek")
          .format("YYYY-MM-DD");

        endDate = moment().add(1, "week").endOf("isoWeek").format("YYYY-MM-DD");
        break;
      case "Next Month":
        startDate = moment()
          .add(1, "month")
          .startOf("month")
          .format("YYYY-MM-DD");

        endDate = moment().add(1, "month").endOf("month").format("YYYY-MM-DD");
        break;

      default:
        startDate = "";
        endDate = "";
    }
    setDefaultDate(
      startDate && endDate
        ? [
            moment.tz(startDate, "America/Menominee"),
            moment.tz(endDate, "America/Menominee"),
          ]
        : [null, null],
    );

    setStartDate(startDate);
    setEndDate(endDate);
    dispatch(fetchPracticeIQBasic({ startDate, endDate, inputFields }));
    dispatch(fetchPtAccept({ startDate, endDate, inputFields }));
    dispatch(fetchTxAccept({ startDate, endDate, inputFields }));
    dispatch(fetchNPSeen({ startDate, endDate, inputFields }));
    dispatch(fetchpracticeIQSchedule({ inputFields, startDate, endDate }));
    dispatch(fechRecall({ inputFields }));
    dispatch(fechsameDayTreatment({ startDate, endDate, inputFields }));
    dispatch(fetchHygPtsSeen({ inputFields, startDate, endDate }));
    dispatch(fetchRevenueLostData({ inputFields, startDate, endDate }));
    dispatch(fetchHygNotReappntd({ inputFields, startDate, endDate }));
    dispatch(fetcPatientRetentionBasic({ startDate, endDate, inputFields }));
    dispatch(CampaignResultData({ startDate, endDate, inputFields }));
    (dispatch(fetchFormsSummary({ clinicId: inputFields, startDate, endDate })),
      dispatch(PatientsNoNtAppData({ startDate, endDate, inputFields })));
  };

  // useEffect(() => {
  //   const today = moment().tz("America/Menominee").startOf("day");

  //   const isTodayRange =
  //     dateRange[0]?.isSame(today, "day") && dateRange[1]?.isSame(today, "day");

  //   if (isTodayRange && selectedValue !== "Today") {
  //     setSelectedValue("Today");
  //   }

  //   if (!isTodayRange && selectedValue === "Today") {
  //     setSelectedValue("Custom");
  //   }
  // }, [dateRange]);

  const handleFilterChnage = (custom = true) => {
    if (custom) {
      setIsCustomChange(true);
      setSelectedValue("Custom");
    }
  };

  return (
    <div>
      <Container className="dashboard_section mt-md-4 mt-0">
        <div className="d-md-flex align-items-start justify-content-start mb-0 mb-md-5">
          <div
            className=" pr-5 mr-5 pr-md-4 mb-3 mb-md-0"
            style={{ width: "260px" }}
          >
            <h4>Practice IQ</h4>
          </div>

          <div className="border-left pl-md-4 divider welcome-text">
            <h4 className="mb-0">
              Welcome back Nitesh! Your practice produced{" "}
              <strong style={{ color: "#4DD3BC" }}>
                {isLoadingPracticeIQBasic ? (
                  <RunningLoader />
                ) : (
                  practiceIQBasic?.totalProcFee?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
                )}
              </strong>{" "}
              from{" "}
              <strong style={{ color: "#4DD3BC" }}>
                {isLoadingPracticeIQBasic ? (
                  <RunningLoader />
                ) : (
                  PtAccept?.patientSeen
                )}{" "}
                patients.
              </strong>{" "}
              You added{" "}
              <strong style={{ color: "#4DD3BC" }}>
                {isLoadingPracticeIQBasiconSchedule ? (
                  <RunningLoader />
                ) : (
                  (
                    appointmentItems?.[0]?.grandTotalProcFee || 0
                  ).toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
                )}
              </strong>{" "}
              worth of appointments and{" "}
              <strong style={{ color: "#4DD3BC" }}>
                {isLoadingPracticeIQBasic ? (
                  <RunningLoader />
                ) : (
                  practiceIQBasic?.newPatientsAdded
                )}{" "}
                new patients.
              </strong>
            </h4>
          </div>
        </div>
        <div className="m-2 d-flex flex-wrap flex-md-nowrap align-items-start flex-mobile-column">
          <Form.Group
            className="mr-3 mt-md-1 mt-0 date-select-group"
            style={{
              marginLeft: "-7px",
            }}
          >
            <Select
              style={{ width: 185, marginBottom: "6px" }}
              className="date-range-select"
              onChange={hanleDateChange}
              value={selectedValue === "Custom" ? null : selectedValue}
              placeholder={
                selectedValue === "Custom" ? "Custom" : "Select Date Range"
              }
            >
              <Option value="Today">Today</Option>
              <Option value="Yesterday">Yesterday</Option>
              <Option value="Month-to-Date">Month-to-Date</Option>
              <Option value="Current Month">Current Month</Option>
              <Option value="Quarter-to-Date">Quarter-to-Date</Option>
              <Option value="Rest of the Month">Rest of the Month</Option>
              <Option value="Current Week">Current Week</Option>
              <Option value="Current Year">Current Year</Option>
              <Option value="Year-to-Date">Year-to-Date</Option>
              <Option value="Last Month-to-Date">Last Month-to-Date</Option>
              <Option value="Last Month">Last Month</Option>
              <Option value="Last Year-to-Date">Last Year-to-Date</Option>
              <Option value="Last Year">Last Year</Option>
              <Option value="Last Year This Month">Last Year This Month</Option>
              <Option value="Last Year Month-to-Date">
                Last Year Month-to-Date
              </Option>
              <Option value="Last 12 Complete Months">
                Last 12 Complete Months
              </Option>
              <Option value="Last 18 Complete Months">
                Last 18 Complete Months
              </Option>
              <Option value="Last 24 Complete Months">
                Last 24 Complete Months
              </Option>
              <Option value="Last Quarter">Last Quarter</Option>
              <Option value="Last Quarter to Date">Last Quarter to Date</Option>
              <Option value="Last Year This Quarter">
                Last Year This Quarter
              </Option>
              <Option value="Last Year Quarter-to-Date">
                Last Year Quarter-to-Date
              </Option>
              <Option value="Last 30 Days">Last 30 Days</Option>
              <Option value="Last 60 Days">Last 60 Days</Option>
              <Option value="Last 90 Days">Last 90 Days</Option>
              <Option value="Last 3 Months">Last 3 Months</Option>
              <Option value="Last 12 Months">Last 12 Months</Option>
              <Option value="Last 18 Months">Last 18 Months</Option>
              <Option value="Next Week">Next Week</Option>
              <Option value="Next Month">Next Month</Option>
            </Select>
          </Form.Group>
          <FilterDashboard onFilterChange={handleFilterChnage} />
        </div>

        {SwitchDashHome ? (
          <>
            {/* <PatientFollowUp />  */}
            <DetailedView addTagData={addTagDataPracticeIq} />
          </>
        ) : (
          <>
            {/* <PatientFollowUp />  */}
            <BasicView addTagData={addTagDataPracticeIq} />
          </>
        )}
      </Container>
    </div>
  );
};

export default DashboardHome;
