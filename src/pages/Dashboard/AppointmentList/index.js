import React, { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaFileDownload, FaSyncAlt } from "react-icons/fa";
import { BiEditAlt } from "react-icons/bi";
// AG
import { AgGridReact } from "ag-grid-react";
import "react-toastify/dist/ReactToastify.css";
import { Button, Form, Modal, ToastContainer } from "react-bootstrap";
import { Select, Tooltip } from "antd";
// import 'antd/dist/antd.css';
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import moment from "moment";
import Skeleton from "react-loading-skeleton";
import EditAppointmnet from "./EditAppointmnet";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { useContext } from "react";
import ClinicFormsModal from "./ClinicForms";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import InsuranceCompany from "./InsuranceCompany";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";
import { toast } from "react-toastify";

const Appointment = () => {
  const { Option } = Select;
  const dispatch = useDispatch();
  const gridRef = useRef();

  const [statusSelect, setStatusSelect] = useState("");

  const [showApptEdit, setShowApptEdit] = useState(false);
  const [modify, setModify] = useState(null);

  const {
    inputFields,
    inputFieldsValue,
    patientInputFields,
    setPatientInputFields,
    startDate,
    endDate,
  } = useContext(Context);

  const [rowData, setRowData] = useState([]);
  const { authData } = useSelector((state) => state.OtpSlices);
  const { appointments, isLoading } = useSelector(
    (state) => state.appointments,
  );

  const [showFormsModal, setShowFormsModal] = useState(false);
  const [patientOverViewData, setPatientOverViewData] = useState(0);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [patData, setPatdata] = useState({});
  const [paramsData, setParamsdata] = useState([]);
  const [allData, setAlldata] = useState([]);
  const [accessSendForm, setAccessSendForm] = useState();

  const isMobile = window.innerWidth <= 768;

  const isFromNextDay = (startTime) => {
    if (!startTime) return false;
    const today = moment().startOf("day");
    const apptDay = moment(startTime).startOf("day");
    return apptDay.isAfter(today);
  };

  const handleSync = async (params) => {
    const { id } = params.data;
    const clinicId = inputFields;

    try {
      const res = await axiosInstance.post(
        `/api/Appointment/SyncGhlServices/${clinicId}/${id}`,
      );

      const message = res?.data?.data || "Sync successful";
      toast.success(message, { position: "top-right", autoClose: 4000 });
    } catch (err) {
      const errorMsg =
        err?.response?.data?.status?.errorMessage ||
        err?.message ||
        "Sync failed";
      toast.error(errorMsg, { position: "top-right", autoClose: 4000 });
    }
  };

  const openPatientOverView = (params) => {
    setPatientInputFields(params?.data?.patientId);
    setPatientOverViewModal(true);
  };

  const getSendForms = () => {
    const matchSendFormUrl = authData.includes(
      "/dashboard/appointments/sendforms",
    );
    setAccessSendForm(matchSendFormUrl);
  };

  useEffect(() => {
    getSendForms();
  }, []);

  useEffect(() => {
    if (appointments.isSuccess === false) {
      setAlldata([]);
    } else {
      const options = appointments?.map((x) => ({
        ...x,
        accessSendForm: accessSendForm,
      }));
      setAlldata(options);
    }
  }, [accessSendForm, appointments]);

  const handelEditShow = (params) => {
    setShowApptEdit(true);
    setModify(params.data);
    setPatdata(params.data);
  };

  const [columnDefs] = useState([
    {
      headerName: "Actions",
      filter: false,
      width: isMobile ? 120 : 240,
      minWidth: isMobile ? 120 : 240,

      cellRenderer: function (params) {
        const showSync = isFromNextDay(params.data?.startTime);

        return (
          <div className="d-flex align-items-center ag_action_column">
            {/* Edit */}
            <Tooltip placement="left" title="Edit Appointment">
              <BiEditAlt
                className="mx-2 edit_btn action_icon"
                onClick={() => handelEditShow(params)}
                style={{ cursor: "pointer" }}
              />
            </Tooltip>

            {/* Send Forms */}
            {params.data.accessSendForm && (
              <Tooltip placement="top" title="Forms">
                <Button
                  onClick={() => openModal(params)}
                  className="actions_ag_grid_btn shadow rounded align-items-center d-flexo-row forms action_button"
                  style={{ cursor: "pointer", backgroundColor: "transparent" }}
                >
                  <img
                    src={require("../../../assets/img/Form/form.svg")}
                    alt="form"
                    className="form_icon"
                    style={{ marginBottom: "5px" }}
                  />
                </Button>
              </Tooltip>
            )}

            {/* Insurance */}
            <InsuranceCompany params={params} />

            {/* ── Sync GHL — visible only for tomorrow's or future appointments ── */}
            {showSync && (
              <Tooltip placement="top" title="Sync GHL Services">
                <FaSyncAlt
                  className="mx-2 edit_btn"
                  style={{ fontSize: "1.5rem", cursor: "pointer" }}
                  onClick={() => handleSync(params)}
                />
              </Tooltip>
            )}
          </div>
        );
      },
    },
    {
      headerName: "Appointment Time",
      field: "startTime",
      width: isMobile ? 150 : 100,
      minWidth: isMobile ? 150 : 200,
      cellRenderer: function (params) {
        return (
          <p>
            {params.value === null
              ? "..."
              : moment(params.value).format("MM-DD-YYYY h:mm A")}
          </p>
        );
      },
    },
    {
      headerName: "Provider Name",
      field: "providerName",
      width: isMobile ? 150 : 100,
      minWidth: isMobile ? 150 : 150,
      cellRenderer: (params) => (
        <p className="ag_grid_caps ag_provider_name_cell">{params.value}</p>
      ),
    },
    {
      headerName: "Name",
      field: "name",
      width: isMobile ? 100 : 130,
      minWidth: isMobile ? 100 : 180,
      cellRenderer: (params) => (
        <p
          className="ag_grid_caps head_td cursors"
          onClick={() => openPatientOverView(params)}
        >
          {params.value}
        </p>
      ),
    },
    {
      headerName: "Phone Number",
      field: "phoneNumber",
      width: isMobile ? 150 : 100,
      minWidth: isMobile ? 150 : 150,
      cellRenderer: (params) => (
        <p className="ag_grid_caps ag_provider_name_cell">{params.value}</p>
      ),
    },
    {
      headerName: "Email",
      field: "email",
      width: isMobile ? 155 : 300,
      minWidth: isMobile ? 155 : 260,
      cellRenderer: (params) => <p>{params.value}</p>,
    },
    {
      headerName: "Operatory Id",
      field: "operatoryId",
      width: 120,
      hide: true,
      minWidth: 170,
      cellRenderer: (params) => (
        <p className="ag_grid_caps head_td">{params.value}</p>
      ),
    },
    {
      headerName: "Appointment Type",
      field: "appointmentType",
      width: isMobile ? 150 : 130,
      minWidth: isMobile ? 150 : 150,
      cellRenderer: (params) => (
        <p className="ag_grid_caps ag_provider_name_cell">{params.value}</p>
      ),
    },
    {
      headerName: "Status",
      field: "status",
      width: isMobile ? 120 : 100,
      minWidth: isMobile ? 120 : 150,
      cellRenderer: function (params) {
        const statusClass =
          params.value === "Open"
            ? "status_open"
            : params.value === "Complete"
              ? "status_complete"
              : params.value === "Broken"
                ? "status_broken"
                : "status_scheduled";
        return (
          <span className={`${statusClass} ag_provider_name_cell`}>
            {params.value}
          </span>
        );
      },
    },
    {
      headerName: "Notes",
      field: "howHeard",
      width: isMobile ? 330 : 250,
      minWidth: isMobile ? 330 : 219,
      cellRenderer: (params) => (
        <p className="ag_grid_caps ag_provider_name_cell">{params.value}</p>
      ),
    },
    {
      headerName: "Booking From",
      field: "bookingFrom",
      width: isMobile ? 130 : 150,
      minWidth: isMobile ? 130 : 140,
      cellRenderer: (params) => (
        <p className="ag_grid_caps ag_provider_name_cell">{params.value}</p>
      ),
    },
    {
      headerName: "End Time",
      field: "endTime",
      width: isMobile ? 160 : 200,
      minWidth: isMobile ? 160 : 199,
      cellRenderer: (params) => (
        <p className="ag_grid_caps ag_provider_name_cell">
          {params.value === null
            ? "..."
            : moment(params.value).format("MM-DD-YYYY h:mm A")}
        </p>
      ),
    },
    {
      headerName: "Created On",
      field: "createdOn",
      width: isMobile ? 210 : 220,
      minWidth: isMobile ? 210 : 219,
      cellRenderer: (params) => (
        <p className="ag_grid_caps ag_provider_name_cell">
          {params.value === null
            ? "..."
            : moment(new Date(params.value)).format("MM-DD-YYYY h:mm A")}
        </p>
      ),
    },
  ]);

  const openModal = (params) => {
    setShowFormsModal(true);
    setParamsdata(params?.data);
  };

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    domLayout: "autoHeight",
    minWidth: 200,
    getRowHeight: () => 50,
  };

  useEffect(() => {
    setRowData(allData);
  }, [allData]);

  const onGridReady = () => {
    setRowData(allData);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Appointments Excel exported :  ${startDate} to ${endDate}`,
      }),
    );
    const params = { fileName: `${inputFieldsValue} Appointments.csv` };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  const handleChange = (value) => {
    setStatusSelect(value);
  };

  useEffect(() => {
    if (statusSelect === "") {
      setRowData(allData);
    } else {
      const newData = allData?.filter((e) => e.status === statusSelect);
      setRowData(newData);
    }
  }, [allData, statusSelect]);

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <>
      <div>
        {/* Export Button */}
        <div className="d-flex justify-content-end">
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

        {/* Card Container */}
        <div className="px-1 py-2 mt-2 shadow-lg bg-light rounded position-relative">
          {/* Filter + Status */}
          <div className="m-2 d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2">
            <div className="w-100 w-md-auto">
              <FilterDashboard />
            </div>

            <Form.Group className="d-flex align-items-center gap-2 mt-2 mt-md-0">
              <Form.Label className="mb-0">Status</Form.Label>
              <Select
                defaultValue="Open"
                placeholder="Select Status"
                value={statusSelect}
                style={{ width: 120 }}
                onChange={handleChange}
              >
                <Option value="">All</Option>
                <Option value="Open">Open</Option>
                <Option value="Complete">Completed</Option>
                <Option value="Scheduled">Scheduled</Option>
                <Option value="Broken">Broken</Option>
              </Select>
            </Form.Group>
          </div>

          {/* Loading or AG Grid */}
          {isLoading ? (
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
            <div
              className="ag-theme-alpine mt-1"
              style={{ height: "80vh", width: "100%" }}
            >
              <AgGridReact
                ref={gridRef}
                rowData={rowData}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                animateRows={true}
                rowSelection="multiple"
                onGridReady={onGridReady}
                enableBrowserTooltips={true}
                pagination={true}
                paginationPageSize={50}
                debounceVerticalScrollbar={true}
              />
            </div>
          )}
        </div>
      </div>

      <ToastContainer />

      <EditAppointmnet
        showApptEdit={showApptEdit}
        setShowApptEdit={setShowApptEdit}
        modify={modify}
        inputFields={inputFields}
        patData={patData}
      />
      <ClinicFormsModal
        setShowFormsModal={setShowFormsModal}
        showFormsModal={showFormsModal}
        paramsData={paramsData}
      />
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />
    </>
  );
};

export default Appointment;
