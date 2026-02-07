import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Col, Row, Modal, Button } from "react-bootstrap";
import { AgGridReact } from "ag-grid-react";
import moment from "moment";
import Skeleton from "react-loading-skeleton";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { FaFileDownload } from "react-icons/fa";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import { useDispatch } from "react-redux";

const BookingReportModal = ({
  bookingReportDetailsData,
  isLoadingbookingReportDetails,
  showBookingReportModal,
  setShowBookingReportModal,
  headerName,
  userName,
}) => {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState();
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  useEffect(() => {
    setRowData(bookingReportDetailsData || []);
  }, [bookingReportDetailsData]);
  const openPatientOverView = (params) => {
    setPatientInputFields(params?.data?.id);
    setPatientOverViewModal(true);
  };
  const dispatch = useDispatch();
  const { setPatientInputFields, startDate, endDate, inputFields } =
    useContext(Context);
  const columnDefs = [
    {
      headerName: "Patient Name",
      field: "name",
      flex: 2,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps cursors head_td "
            onClick={() => openPatientOverView(params)}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Appointment Date",
      field: "startTime",
      flex: 1.5,
      cellRenderer: (params) =>
        params.value ? moment(params.value).format("DD-MM-YYYY hh:mm A") : "-",
    },
    {
      headerName: "Status",
      field: "status",
      flex: 1,
    },
    {
      headerName: "Created On",
      field: "createdOn",
      flex: 1.5,
      cellRenderer: (params) =>
        params.value ? moment(params.value).format("DD-MM-YYYY hh:mm A") : "-",
    },
  ];

  const defaultColDef = {
    sortable: true,
    filter: true,
    resizable: true,
  };
  const onBtnExport = useCallback(() => {
    const headerText = headerName || "Booking Report";
    const userText = userName ? ` for ${userName}` : "";

    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Booking Report (${headerText}${userText}) exported : ${startDate} to ${endDate}`,
      }),
    );

    const params = {
      fileName: `booking-report-${headerText
        .replace(/\s+/g, "-")
        .toLowerCase()}${userName ? `-${userName.replace(/\s+/g, "-").toLowerCase()}` : ""}.csv`,
    };

    gridRef.current.api.exportDataAsCsv(params);
  }, [headerName, userName, startDate, endDate, inputFields]);
  return (
    <>
      <Modal
        size="xl"
        show={showBookingReportModal}
        onHide={() => setShowBookingReportModal(false)}
        centered
      >
        <Modal.Header closeButton>
          <div className="d-flex align-items-center justify-content-between w-100">
            <Modal.Title className="mb-0">
              Details of {headerName}
              {userName && <> for {userName}</>}
            </Modal.Title>

            {/* {rowData.length > 0 && (
              <Button
                onClick={onBtnExport}
                className="d-flex exportBtn align-items-center"
              >
                Export
                <FaFileDownload className="mx-1" />
              </Button>
            )} */}
          </div>
        </Modal.Header>

        <Modal.Body>
          {isLoadingbookingReportDetails ? (
            <div style={{ height: "60vh" }}>
              <Skeleton count={10} height={30} />
            </div>
          ) : (
            <div
              className="ag-theme-alpine"
              style={{ height: "60vh", width: "100%" }}
            >
              <AgGridReact
                ref={gridRef}
                rowData={rowData}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                pagination
                paginationPageSize={10}
                animateRows
              />
            </div>
          )}
        </Modal.Body>
      </Modal>
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />
    </>
  );
};

export default BookingReportModal;
