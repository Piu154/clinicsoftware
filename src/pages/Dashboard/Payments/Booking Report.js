import React, { useContext, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Select, Switch, Tooltip } from "antd";
import moment from "moment";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import StandardReportTable from "../../../components/common/StandardReportTable";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import {
  fetchBookingReport,
  fetchBookingReportDetails,
} from "../../../redux/BookingReportSlice.js/BookingReportSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import BookingReportModal from "./BookingReportModal";


const BookingReport = () => {
  const dispatch = useDispatch();

  const {
    bookingReportData,
    isLoadingbookingReportData,
    bookingReportDetailsData,
    isLoadingbookingReportDetails,
  } = useSelector((state) => state.bookigReportSlices);
  const { clinics } = useSelector((state) => state.clinics);

  const {
    clinicId,
    setClinicId,
    userId,
    setUserId,
    startDate,
    endDate,
    groupByDate,
    setGroupByDate,
    groupByClinic,
    setGroupByClinic,
    isNewPatientActive,
    setIsNewPatientActive,
    user,
    inputFields,
  } = useContext(Context);

  const [showBookingReportModal, setShowBookingReportModal] = useState(false);
  const [selectedHeader, setSelectedHeader] = useState("");
  const [selectedUserName, setSelectedUserName] = useState("");

  /* ---------- fetch helper (same payload as before) ---------- */
  const refetch = (overrides = {}) =>
    dispatch(
      fetchBookingReport({
        startDate,
        endDate,
        id: clinicId,
        userId,
        groupByDate,
        groupByClinic,
        ...overrides,
      }),
    );

  const handleChangeClinic = (value) => {
    setClinicId(value);
    refetch({ id: value });
  };
  const handleChangeUser = (value) => {
    setUserId(value);
    refetch({ userId: value });
  };
  const handleGroupByClinicToggle = (checked) => {
    setGroupByClinic(checked);
    refetch({ groupByClinic: checked });
  };
  const handleGroupByDateToggle = (checked) => {
    setGroupByDate(checked);
    refetch({ groupByDate: checked });
  };

  /* ---------- options ---------- */
  const clinicOptions = useMemo(
    () => [
      { value: 0, label: "All Clinics" },
      ...(clinics || []).map((el) => ({
        value: el.id,
        label: el.clinicName,
      })),
    ],
    [clinics],
  );

  const userOptions = useMemo(
    () => [
      { value: null, label: "All Users" },
      ...(user || []).map((el) => ({
        value: el.id,
        label: `${el.firstName} ${el.lastName}`,
      })),
    ],
    [user],
  );

  /* ---------- rows ---------- */
  const rows = useMemo(() => {
    const list = Array.isArray(bookingReportData) ? bookingReportData : [];
    return isNewPatientActive
      ? list.filter((item) => item.newPtShowed > 0)
      : list;
  }, [bookingReportData, isNewPatientActive]);

  /* ---------- details modal ---------- */
  const openDetails = (row, label) => {
    setSelectedHeader(label);
    setSelectedUserName(row?.userName);

    dispatch(
      fetchBookingReportDetails({
        startDate,
        endDate,
        clinicId,
        userId: row?.userid || row?.userId,
        source: label,
        RowClinicId: groupByClinic ? 0 : row?.clinicid || 0,
        date: groupByDate ? null : moment(row?.date).format("YYYY-MM-DD"),
        groupByDate,
      }),
    );
    setShowBookingReportModal(true);
  };

  /* ---------- columns (hide by toggles, like the old grid) ---------- */
  const columns = useMemo(() => {
    const countCol = (key, label, width) => ({
      key,
      label,
      type: "number",
      width,
      footer: "sum",
      accessor: (r) => r[key] || 0,
      onClick: (row) => openDetails(row, label),
    });

    return [
      {
        key: "userName",
        label: "User Name",
        type: "text",
        width: "18%",
        footer: "Total",
      },
      ...(groupByClinic
        ? []
        : [
            {
              key: "clinicName",
              label: "Clinic Name",
              type: "text",
              width: "32%",
            },
          ]),
      ...(groupByDate
        ? []
        : [{ key: "date", label: "Date", type: "date", width: "11%" }]),
      countCol("aptBooked", "Appts Booked", "10%"),
      countCol("aptShowed", "Appts Showed", "10%"),
      countCol("newPt", "New Patient Added", "10%"),
      countCol("newPtShowed", "New Patient Showed", "10%"),
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [groupByClinic, groupByDate, clinicId, userId, startDate, endDate]);

  const kpis = useMemo(
    () => [
      {
        label: "Appts booked",
        type: "number",
        value: (r, s) => s(r, "aptBooked"),
      },
      {
        label: "Appts showed",
        type: "number",
        value: (r, s) => s(r, "aptShowed"),
      },
      {
        label: "New patients added",
        type: "number",
        value: (r, s) => s(r, "newPt"),
      },
      {
        label: "Show rate",
        type: "percent",
        value: (r, s) =>
          s(r, "aptBooked") ? (s(r, "aptShowed") / s(r, "aptBooked")) * 100 : 0,
      },
    ],
    [],
  );

  const lastSync = bookingReportData?.[0]?.lastSyncOn;

  const toggle = (label, tip, checked, onChange) => (
    <div className="br-toggle">
      <span className="br-toggle__label">{label}</span>
      <Tooltip placement="bottom" title={tip}>
        <Switch
          size="small"
          checked={checked}
          onChange={onChange}
          className="switch-btn"
        />
      </Tooltip>
    </div>
  );

  return (
    <>
      <StandardReportTable
        key={`${groupByClinic}-${groupByDate}`} /* reset filters + sort when columns change */
        columns={columns}
        rows={rows}
        loading={isLoadingbookingReportData}
        kpis={kpis}
        leftAlign
        dateFormat="MM-DD-YYYY"
        countLabel={["row", "rows"]}
        emptyText="No bookings found"
        exportFileName="bookingReport.csv"
        onExport={() =>
          dispatch(
            audittrial({
              clinicId: inputFields,
              comment: `Booking Report Excel exported : ${startDate} to ${endDate}`,
            }),
          )
        }
        toolbar={
          <div className="br-bar">
            <div className="br-row1">
              <FilterDashboard />

              <div className="br-selects">
                <div className="pl-clinic">
                  <label className="pl-clinic__label">User</label>
                  <span className="pl-clinic__divider" />
                  <Select
                    value={userId}
                    onChange={handleChangeUser}
                    options={userOptions}
                    showSearch
                    optionFilterProp="label"
                    placeholder="All Users"
                    popupMatchSelectWidth={false}
                    dropdownStyle={{ width: 260 }}
                    popupClassName="pl-clinic-dropdown"
                  />
                </div>

                <div className="pl-clinic">
                  <label className="pl-clinic__label">Clinic</label>
                  <span className="pl-clinic__divider" />
                  <Select
                    value={clinicId}
                    onChange={handleChangeClinic}
                    options={clinicOptions}
                    showSearch
                    optionFilterProp="label"
                    placeholder="Select clinic"
                    popupMatchSelectWidth={false}
                    dropdownStyle={{ width: 290 }}
                    popupClassName="pl-clinic-dropdown"
                  />
                </div>
              </div>
            </div>

            <div className="br-row2">
              <p className="br-note">
                Note: Report shows data booked only from DentalBooking System
              </p>

              <div className="br-toggles">
                {toggle(
                  "Group by Clinic",
                  groupByClinic
                    ? "Disable Group by Clinic"
                    : "Enable Group by Clinic",
                  groupByClinic,
                  handleGroupByClinicToggle,
                )}
                {toggle(
                  "Group by Date",
                  groupByDate
                    ? "Disable Group by Date"
                    : "Enable Group by Date",
                  groupByDate,
                  handleGroupByDateToggle,
                )}
                {toggle(
                  "New Patients",
                  isNewPatientActive
                    ? "Disable New Patients"
                    : "Enable New Patients",
                  isNewPatientActive,
                  setIsNewPatientActive,
                )}
              </div>
            </div>
          </div>
        }
        chips={
          <>
            {lastSync && (
              <span className="ar-chip">
                <i className="ar-chip__dot" />
                Last data update {moment(lastSync).format("MM-DD-YYYY h:mm A")}
              </span>
            )}
          </>
        }
      />

      <BookingReportModal
        bookingReportDetailsData={bookingReportDetailsData}
        isLoadingbookingReportDetails={isLoadingbookingReportDetails}
        showBookingReportModal={showBookingReportModal}
        setShowBookingReportModal={setShowBookingReportModal}
        headerName={selectedHeader}
        userName={selectedUserName}
      />
    </>
  );
};

export default BookingReport;
