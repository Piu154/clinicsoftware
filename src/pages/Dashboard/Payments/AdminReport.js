import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { Button, Modal } from "react-bootstrap";
import Grid from "../../../components/common/ModalGrid";
import { FaFileDownload } from "react-icons/fa";
import NewPatientAddedModal from "../../../components/Popup_Modals/NewPatientAdded";
import ApptAddedModal from "../../../components/Popup_Modals/ApptAddedModal";
import BrokenAppmtModal from "../../../components/Popup_Modals/BrokenAppointments";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import CollectionModal from "../../../components/Popup_Modals/Collections";
import { BsQuestionCircle } from "react-icons/bs";
import moment from "moment";
import { Popover } from "antd";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
const AdminReport = () => {
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const [newPatientsAddedShow, setNewPatientsAddedShow] = useState(false);
  const [apptAddedShow, setApptAddedShow] = useState(false);
  const [brokenAppmtShow, setBrokenAppmtShow] = useState(false);
  const [showCollectionModal, setShowCollectionModal] = useState(false);
  const [rowData, setRowData] = useState([]);
  const [clinicName, setClinicName] = useState("");
  const isMobile = window.innerWidth <= 768;
  const {
    setClinicReport,
    setInputFieldsValue,
    setInputFields,
    inputFields,
    startDate,
    endDate,
  } = useContext(Context);
  const gridRef = useRef();
  const { adminReportData, isLoadingAdminReport } = useSelector(
    (state) => state.AdminReport,
  );
  // console.log('fiadminReportDatarst', adminReportData)
  const handleClinicSelected = (params) => {
    // console.log('params', params)
    setClinicReport((prev) => ({
      ...prev,
      id: params.id,
      name: params.clinicName,
    }));
  };

  const [columnDefs] = useState([
    {
      headerName: "Clinic Name",
      field: "clinicName",
      floatingFilter: true,
      width: isMobile ? 220 : 500,
      minWidth: isMobile ? 220 : 550,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps head_td cursors"
            onClick={() => {
              setInputFieldsValue(params.data.clinicName);
              setInputFields(params.data.id);
              navigation("/dashboard/PracticeIQ");
            }}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Appt Added",
      field: "appmtsAdded",
      width: isMobile ? 110 : 170,
      minWidth: isMobile ? 110 : 170,

      headerComponent: () => (
        <span className="admin_report_popup ">
          Appt Added{" "}
          <Popover
            overlayClassName="xxxxx"
            placement="bottomRight"
            content={
              <p>
                Appointments booked during selected date range by the
                clinic{" "}
              </p>
            }
            trigger="click"
            style={{ zIndex: "9999999" }}
          >
            <span className="admin_report_popup_span">
              <BsQuestionCircle />
            </span>
          </Popover>
        </span>
      ),
      cellRenderer: function (params) {
        const isPinnedRow = params.node.rowPinned;

        return (
          <p
            className={`ag_grid_caps head_td ${!isPinnedRow ? "cursors" : ""}`}
            onClick={() => {
              if (!isPinnedRow) {
                handleClinicSelected(params.data);
                setClinicName(params.data);
                setApptAddedShow(true);
              }
            }}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "New Patients Added",
      field: "newPatientsAdded",
      width: isMobile ? 150 : 210,
      minWidth: isMobile ? 150 : 200,

      headerComponent: () => (
        <span className="admin_report_popup">
          New Patients Added{" "}
          <Popover
            placement="bottomRight"
            overlayClassName="xxxxx"
            content={
              <p>
                New patients booked during selected date range by the clinic
              </p>
            }
            trigger="click"
            style={{ zIndex: "9999999" }}
          >
            <span className="admin_report_popup_span">
              <BsQuestionCircle />
            </span>
          </Popover>
        </span>
      ),
      cellRenderer: function (params) {
        const isPinnedRow = params.node.rowPinned;
        return (
          <p
            className={`ag_grid_caps head_td ${!isPinnedRow ? "cursors" : ""}`}
            onClick={() => {
              if (!isPinnedRow) {
                handleClinicSelected(params.data);
                setNewPatientsAddedShow(true);
                setClinicName(params.data);
              }
            }}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Broken Appts",
      field: "brokenAppmtsAdded",
      width: isMobile ? 120 : 190,
      minWidth: isMobile ? 120 : 180,

      headerComponent: () => (
        <span className="admin_report_popup">
          Broken Appts{" "}
          <Popover
            placement="bottomLeft"
            overlayClassName="xxxxx"
            content={
              <p>
                Broken Appointments during selected date range by the clinic
              </p>
            }
            trigger="click"
            style={{ zIndex: "9999999" }}
          >
            <span className="admin_report_popup_span">
              <BsQuestionCircle />
            </span>
          </Popover>
        </span>
      ),
      cellRenderer: function (params) {
        const isPinnedRow = params.node.rowPinned;

        return (
          <p
            className={`ag_grid_caps head_td ${!isPinnedRow ? "cursors" : ""}`}
            onClick={() => {
              if (!isPinnedRow) {
                handleClinicSelected(params.data);
                setBrokenAppmtShow(true);
                setClinicName(params.data);
              }
            }}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Production",
      field: "totalProcFee",
      width: isMobile ? 120 : 170,
      minWidth: isMobile ? 110 : 140,

      headerComponent: () => (
        <span className="admin_report_popup">
          Production{" "}
          <Popover
            placement="bottomLeft"
            overlayClassName="xxxxx"
            content={
              <p>Production value during selected date range by the clinic</p>
            }
            trigger="click"
            style={{ zIndex: "9999999" }}
          >
            <span className="admin_report_popup_span">
              <BsQuestionCircle />
            </span>
          </Popover>
        </span>
      ),
      cellRenderer: function (params) {
        return (
          <p className="">
            {params.value.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        );
      },
    },
    {
      headerName: "Collections",
      field: "collections",
      width: isMobile ? 130 : 170,
      minWidth: isMobile ? 120 : 140,

      headerComponent: () => (
        <span className="admin_report_popup_span ">
          Collections{" "}
          <Popover
            placement="bottomLeft"
            overlayClassName="xxxxx"
            content={
              <p>Collection value during selected date range by the clinic</p>
            }
            trigger="click"
            style={{ zIndex: "9999999" }}
          >
            <span className="admin_report_popup_span">
              <BsQuestionCircle />
            </span>
          </Popover>
        </span>
      ),
      cellRenderer: function (params) {
        const isPinnedRow = params.node.rowPinned;
        return (
          <p
            className={`ag_grid_caps head_td ${!isPinnedRow ? "cursors" : ""}`}
            onClick={() => {
              if (!isPinnedRow) {
                handleClinicSelected(params.data);
                setShowCollectionModal(true);
                setClinicName(params.data);
              }
            }}
          >
            {params?.value?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            }) || 0}
          </p>
        );
      },
    },
  ]);

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 50,
    enableAutoSizeColumns: true,
    suppressSizeToFit: true,
  };
  const totalRow = (api, data) => {
    let result = [{}];
    const calcTotalCols = [
      "appmtsAdded",
      "newPatientsAdded",
      "brokenAppmtsAdded",
      "totalProcFee",
      "collections",
    ];
    calcTotalCols.forEach((column) => {
      result[0][column] = 0;
    });
    // console.log('result', result);
    result[0]["clinicName"] = "TOTAL";
    result[0]["date"] = "";

    calcTotalCols.forEach((column) => {
      rowData.forEach((line) => {
        result[0][column] += line[column] || 0;
      });
    });
    api.setPinnedBottomRowData(result);
  };

  useEffect(() => {
    setRowData(adminReportData);
  }, [adminReportData]);
  useEffect(() => {
    if (gridRef.current && rowData.length > 0) {
      totalRow(gridRef.current.api, rowData);
    }
  }, [rowData]);
  //Appointments Excel exported: 2025-12-08 to 2025-12-10 for Affordable Dentist Near Me – Meadowbrook
  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Admin Report Excel exported: ${startDate} to ${endDate}`,
      }),
    );
    const params = {
      fileName: "AdminReport.csv",
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, []);
  const onGridReady = (params) => {
    // console.log("params",params);
    totalRow(params.api, rowData);
  };
  const gridOptions = {
    groupTotalRow: "bottom",
    getRowStyle: (params) => {
      if (params.node.rowPinned) {
        return {
          fontWeight: 500,

          background: "rgb(209 209 209)",
          color: "black",
        };
      }
    },
  };

  return (
    <>
      <div className="my-2">
        <FilterDashboard />
        <div className="d-flex align-items-center justify-content-between mt-2">
          <div>
            {adminReportData?.[0]?.lastSyncOn && (
              <span className="text-secondary url_show">
                Last Data Update:{" "}
                {moment(adminReportData?.[0]?.lastSyncOn).format(
                  "MM-DD-YYYY h:mm A",
                )}
              </span>
            )}
          </div>

          <div className="text-center">
            <span style={{ fontWeight: "bold" }}>Note :</span>{" "}
            <span
              style={{ color: "#6C757D", fontWeight: "bold" }}
              className="responsive-note-text"
            >
              Report shows data booked from Dental Booking System and OPD.
            </span>
          </div>

          <div>
            {rowData && rowData.length > 0 && (
              <Button
                onClick={onBtnExport}
                className="d-flex exportBtn align-items-center"
              >
                Export
                <FaFileDownload className="mx-1" />
              </Button>
            )}
          </div>
        </div>

        <Grid
          columnDefs={columnDefs}
          rowData={rowData}
          gridRef={gridRef}
          defaultColDef={defaultColDef}
          isLoading={isLoadingAdminReport}
          setRowData={setRowData}
          gridOptions={gridOptions}
          onGridReady={onGridReady}
        />
      </div>

      <NewPatientAddedModal
        newPatientsAddedShow={newPatientsAddedShow}
        setNewPatientsAddedShow={setNewPatientsAddedShow}
        clinicName={clinicName}
      />
      <ApptAddedModal
        apptAddedShow={apptAddedShow}
        setApptAddedShow={setApptAddedShow}
        clinicName={clinicName}
      />
      <BrokenAppmtModal
        brokenAppmtShow={brokenAppmtShow}
        setBrokenAppmtShow={setBrokenAppmtShow}
        clinicName={clinicName}
      />
      <CollectionModal
        showCollectionModal={showCollectionModal}
        setShowCollectionModal={setShowCollectionModal}
        clinicName={clinicName}
      />
    </>
  );
};

export default AdminReport;
