import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Select } from "antd";
import { DownloadTableExcel } from "react-export-table-to-excel";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { debounce } from "lodash";
import moment from "moment-timezone";
import { fetchtagDetails } from "../../../redux/enterPriseslice/EnterPriseSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import TagPerformancePatientdetails from "./TagPerformencePatientDetails";
import TagPerformancePatientdetailsUser from "./TagPerformancePatientdetailsUser";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import { PRESETS, TZ } from "../../../pages/Dashboard/EnterPrise/enterprisePresets";


const { Option } = Select;

const lastDate = (v) => (v ? moment(v).format("MM-DD-YYYY") : "N/A");

const TagPerformence = () => {
  const dispatch = useDispatch();
  const tableRef = useRef(null);

  const [groupBy, setGroupBy] = useState("ClinicLevel"); // ClinicLevel | UserLevel
  const [newPatientsAddedShow, setNewPatientsAddedShow] = useState(false);
  const [userTagDetails, setuserTagDetails] = useState(false);
  const [selectedClinicData, setSelectedClinicData] = useState(null);
  const [selectedClinicName, setSelectedClinicname] = useState(null);
  const [filteredClinicData, setFilteredClinicData] = useState([]);
  const [isDateSelectionDisabled, setIsDateSelectionDisabled] = useState(false);

  const {
    startDate,
    endDate,
    setDefaultDate,
    setStartDate,
    setEndDate,
    inputFields,
  } = useContext(Context);

  const { tagDetailsData, isLoadingtagDetails } = useSelector(
    (state) => state.enterPriseReportSlices,
  );

  const [selectedValue, setSelectedValue] = useState(() => {
    try {
      const today = moment().tz(TZ).startOf("day");
      const isTodayRange =
        startDate &&
        endDate &&
        moment(startDate).isSame(today, "day") &&
        moment(endDate).isSame(today, "day");
      return isTodayRange ? "Today" : "Custom";
    } catch (error) {
      return "Custom";
    }
  });

  /* ---------- date preset ---------- */
  const debouncedFetchReport = useMemo(
    () =>
      debounce((s, e) => {
        if (s && e) {
          dispatch(fetchtagDetails({ startDate: s, endDate: e })).finally(() =>
            setIsDateSelectionDisabled(false),
          );
        }
      }, 500),
    [dispatch],
  );

  useEffect(() => () => debouncedFetchReport.cancel(), [debouncedFetchReport]);

  const handleDateChange = useCallback(
    (value) => {
      if (value === selectedValue) return;
      setSelectedValue(value);
      setIsDateSelectionDisabled(true);
      try {
        const [s, e] = PRESETS[value] ? PRESETS[value]() : ["", ""];
        if (s && e) {
          setStartDate(s);
          setEndDate(e);
          setDefaultDate([moment(s), moment(e)]);
          debouncedFetchReport(s, e);
        }
      } catch (error) {
        console.error("Error in date change handler:", error);
        setIsDateSelectionDisabled(false);
      }
    },
    [
      selectedValue,
      setStartDate,
      setEndDate,
      setDefaultDate,
      debouncedFetchReport,
    ],
  );

  const handleFilterChange = useCallback(
    (custom = true) => {
      if (custom && selectedValue !== "Custom") setSelectedValue("Custom");
    },
    [selectedValue],
  );

  /* ---------- data (straight from the store) ---------- */
  const clinicWise = useMemo(
    () =>
      Array.isArray(tagDetailsData?.clinicWise)
        ? tagDetailsData.clinicWise
        : [],
    [tagDetailsData],
  );
  const userWise = useMemo(
    () =>
      Array.isArray(tagDetailsData?.userWise) ? tagDetailsData.userWise : [],
    [tagDetailsData],
  );

  // clinic level: users grouped under each clinic
  const clinicGroups = useMemo(() => {
    const map = {};
    clinicWise.forEach((item) => {
      (map[item.clinicName] = map[item.clinicName] || []).push(item);
    });
    return Object.entries(map);
  }, [clinicWise]);

  // user level: clinics grouped under each user
  const userGroups = useMemo(
    () =>
      userWise.map((user) => ({
        ...user,
        clinics: clinicWise.filter((c) => c.createdBy === user.createdBy),
      })),
    [userWise, clinicWise],
  );

  const isClinic = groupBy === "ClinicLevel";
  const hasData = isClinic ? clinicWise.length > 0 : userWise.length > 0;

  const handleExport = () => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: isClinic
          ? `Tag Performance Clinic Level Excel exported: ${startDate} to ${endDate}`
          : `Tag Performance User Level Excel exported: ${startDate} to ${endDate}`,
      }),
    );
  };

  /* ---------- render helpers ---------- */
  const tagLink = (count, onClick) => (
    <button
      type="button"
      className={`ep-link ${count ? "" : "ep-link--zero"}`}
      onClick={onClick}
    >
      {count || 0}
    </button>
  );

  const renderClinicLevel = () =>
    clinicGroups.map(([clinicName, users]) => (
      <React.Fragment key={clinicName}>
        <tr className="ep-band">
          <td>{clinicName}</td>
          <td colSpan={2} />
        </tr>
        {users.map((data, i) => (
          <tr
            key={`${clinicName}-${i}`}
            className={`ep-row ${i % 2 ? "ep-row--alt" : ""}`}
          >
            <td>{data?.userName || ""}</td>
            <td>
              {tagLink(data?.totalTags, () => {
                setNewPatientsAddedShow(true);
                setSelectedClinicData(data?.clinicId);
                setSelectedClinicname(data);
              })}
            </td>
            <td>{lastDate(data?.lastAssignedOn)}</td>
          </tr>
        ))}
      </React.Fragment>
    ));

  const renderUserLevel = () =>
    userGroups.map((user, ui) => (
      <React.Fragment key={ui}>
        <tr className="ep-band">
          <td>{user.userName || "N/A"}</td>
          <td colSpan={2} />
        </tr>
        {user.clinics.length > 0 ? (
          user.clinics.map((clinic, ci) => (
            <tr
              key={`${ui}-${ci}`}
              className={`ep-row ${ci % 2 ? "ep-row--alt" : ""}`}
            >
              <td>{clinic?.clinicName || "N/A"}</td>
              <td>
                {tagLink(clinic?.totalTags, () => {
                  setuserTagDetails(true);
                  setFilteredClinicData(clinic);
                })}
              </td>
              <td>{lastDate(clinic?.lastAssignedOn)}</td>
            </tr>
          ))
        ) : (
          <tr className="ep-row">
            <td colSpan={3} style={{ color: "#98a2b3", textAlign: "left" }}>
              No clinics found for this user
            </td>
          </tr>
        )}
      </React.Fragment>
    ));

  /* ---------- UI ---------- */
  return (
    <div className="ep-page">
      {/* toolbar */}
      <div className="ep-toolbar">
        <div className="ep-field">
          <Select
            className="ep-preset"
            style={{ width: 200 }}
            value={selectedValue === "Custom" ? null : selectedValue}
            onChange={handleDateChange}
            placeholder={
              selectedValue === "Custom" ? "Custom" : "Select Date Range"
            }
            disabled={isLoadingtagDetails}
          >
            {Object.keys(PRESETS).map((name) => (
              <Option key={name} value={name}>
                {name}
              </Option>
            ))}
          </Select>
        </div>

        <FilterDashboard
          onFilterChange={handleFilterChange}
          isDisabled={isDateSelectionDisabled}
        />
      </div>

      {/* card */}
      <div className="ep-card">
        <div className="ep-card__bar">
          <h6 className="ep-card__title">Tag Performance - Enterprise</h6>
          {hasData && (
            <DownloadTableExcel
              filename={
                isClinic
                  ? "TagPerformance_ClinicLevel"
                  : "TagPerformance_UserLevel"
              }
              sheet={isClinic ? "ClinicLevel" : "UserLevel"}
              currentTableRef={tableRef.current}
            >
              <button
                type="button"
                className="ep-export"
                onClick={handleExport}
              >
                Export
              </button>
            </DownloadTableExcel>
          )}
        </div>

        <div className="ep-filterbar">
          <div className="ep-field">
            <label className="ep-field__label">Group by</label>
            <div className="ep-seg">
              <button
                type="button"
                className={isClinic ? "is-active" : ""}
                onClick={() => setGroupBy("ClinicLevel")}
              >
                Clinic Level
              </button>
              <button
                type="button"
                className={!isClinic ? "is-active" : ""}
                onClick={() => setGroupBy("UserLevel")}
              >
                User Level
              </button>
            </div>
          </div>
        </div>

        {isLoadingtagDetails ? (
          <div style={{ padding: 16 }}>
            <Skeleton
              count={12}
              style={{ height: "2.2rem" }}
              baseColor="#f7f7f7"
              highlightColor="#D4D4D8"
            />
          </div>
        ) : (
          <div className="ep-scroll">
            <table className="ep-table ep-table--left" ref={tableRef}>
              <thead>
                <tr>
                  <th style={{ cursor: "default" }}>
                    {isClinic ? "User Name" : "Clinic Name"}
                  </th>
                  <th style={{ cursor: "default" }}># Tags Assigned</th>
                  <th style={{ cursor: "default" }}>Last Assigned On</th>
                </tr>
              </thead>
              <tbody>
                {!hasData ? (
                  <tr>
                    <td colSpan={3} className="ep-empty">
                      No data present here
                    </td>
                  </tr>
                ) : isClinic ? (
                  renderClinicLevel()
                ) : (
                  renderUserLevel()
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <TagPerformancePatientdetails
        newPatientsAddedShow={newPatientsAddedShow}
        setNewPatientsAddedShow={setNewPatientsAddedShow}
        clinicData={selectedClinicData}
        selectedClinicName={selectedClinicName}
      />
      <TagPerformancePatientdetailsUser
        setuserTagDetails={setuserTagDetails}
        userTagDetails={userTagDetails}
        setFilteredClinicData={setFilteredClinicData}
        filteredClinicData={filteredClinicData}
      />
    </div>
  );
};

export default TagPerformence;
