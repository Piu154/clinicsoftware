import React, { useContext, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import StandardDataModal from "../../../components/common/StandardDataModal";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const slug = (s) => String(s || "").replace(/\s+/g, "-").toLowerCase();

const BookingReportModal = ({
  bookingReportDetailsData,
  isLoadingbookingReportDetails,
  showBookingReportModal,
  setShowBookingReportModal,
  headerName,
  userName,
}) => {
  const dispatch = useDispatch();
  const { setPatientInputFields, startDate, endDate, inputFields } =
    useContext(Context);

  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  const openPatient = (row) => {
    setPatientInputFields(row?.id);
    setPatientOverViewModal(true);
  };

  const columns = useMemo(
    () => [
      {
        key: "name",
        label: "Patient Name",
        type: "text",
        width: "32%",
        onClick: openPatient,
      },
      {
        key: "startTime",
        label: "Appointment Date",
        type: "date",
        width: "24%",
      },
      { key: "status", label: "Status", type: "text", width: "18%" },
      { key: "createdOn", label: "Created On", type: "date", width: "26%" },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  const headerText = headerName || "Booking Report";
  const userText = userName ? ` for ${userName}` : "";

  return (
    <StandardDataModal
      show={showBookingReportModal}
      onHide={() => setShowBookingReportModal(false)}
      title={`Details of ${headerName || ""}${userText}`}
      columns={columns}
      rows={bookingReportDetailsData || []}
      loading={isLoadingbookingReportDetails}
      dateFormat="DD-MM-YYYY hh:mm A"
      countLabel={["booking", "bookings"]}
      emptyText="No bookings found"
      exportFileName={`booking-report-${slug(headerText)}${
        userName ? `-${slug(userName)}` : ""
      }.csv`}
      onExport={() =>
        dispatch(
          audittrial({
            clinicId: inputFields,
            comment: `Booking Report (${headerText}${userText}) exported : ${startDate} to ${endDate}`,
          }),
        )
      }
      rowKey={(row, i) => row.id ?? i}
    >
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        isOpd={false}
      />
    </StandardDataModal>
  );
};

export default BookingReportModal;