import React, { useContext, useState, useMemo, useRef } from "react";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { Select, Switch, Checkbox, Input, Dropdown, Menu } from "antd";
import {
  DownloadOutlined,
  PictureOutlined,
  BellOutlined,
  CheckOutlined,
  CloseOutlined,
  ClockCircleOutlined,
  SearchOutlined,
  DownOutlined,
} from "@ant-design/icons";
import Grid from "../../../components/common/ModalGrid";
import moment from "moment";
import { toast } from "react-toastify";
import { sendNotification } from "../../../redux/NotificationSlice/NotificationSlice";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";

const { Option } = Select;

const STATUS_OPTIONS = [
  { value: "all", label: "All" },
  { value: "completed", label: "Completed" },
  { value: "pending", label: "Pending" },
];

const FORM_TYPE_OPTIONS = [
  "Credit Card Authorization",
  "Financial Policy",
  "Appointment Cancellation Policy",
  "Patient Photo Id Request",
  "Covid Questionnaire",
  "Release Of Records",
  "Medical History",
  "Dental History",
  "Hipaa Informed Consent",
  "Clinical Photo Transfer",
  "Release Of Information",
];

const formatDate = (value) => {
  if (!value) return "-";
  const d = new Date(value);
  if (isNaN(d)) return "-";
  return d.toLocaleString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const FormsMultiSelect = ({ selectedForms, setSelectedForms }) => {
  const [search, setSearch] = useState("");

  const filteredOptions = FORM_TYPE_OPTIONS.filter((f) =>
    f.toLowerCase().includes(search.toLowerCase()),
  );

  const allSelected = selectedForms.length === FORM_TYPE_OPTIONS.length;

  const toggleAll = (checked) => {
    setSelectedForms(checked ? [...FORM_TYPE_OPTIONS] : []);
  };

  const toggleOne = (form, checked) => {
    setSelectedForms(
      checked
        ? [...selectedForms, form]
        : selectedForms.filter((f) => f !== form),
    );
  };

  const menu = (
    <div
      className="bg-white p-2"
      style={{
        width: 260,
        border: "1px solid #eee",
        borderRadius: 8,
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      <Input
        prefix={<SearchOutlined />}
        placeholder="Search"
        size="small"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        allowClear
        className="mb-2"
      />
      <Checkbox
        checked={allSelected}
        onChange={(e) => toggleAll(e.target.checked)}
        className="mb-1 fw-semibold"
      >
        Select all
      </Checkbox>
      <div className="text-secondary small mt-1 mb-1">Forms</div>
      <div style={{ maxHeight: 220, overflowY: "auto" }}>
        {filteredOptions.map((form) => (
          <div key={form} className="py-1">
            <Checkbox
              checked={selectedForms.includes(form)}
              onChange={(e) => toggleOne(form, e.target.checked)}
            >
              {form}
            </Checkbox>
          </div>
        ))}
      </div>
    </div>
  );

  const label =
    selectedForms.length === 0
      ? "None"
      : selectedForms.length === FORM_TYPE_OPTIONS.length
        ? "All"
        : `${selectedForms.length} selected`;

  return (
    <div className="d-flex align-items-center gap-2">
      <span className="text-secondary fw-semibold">Forms:</span>
      <Dropdown overlay={menu} trigger={["click"]}>
        <div
          className="d-flex align-items-center gap-1 px-2 py-1"
          style={{
            border: "1px solid #d9d9d9",
            borderRadius: 6,
            cursor: "pointer",
            background: "#fff",
            minWidth: 100,
          }}
        >
          {label} <DownOutlined style={{ fontSize: 10 }} />
        </div>
      </Dropdown>
      {selectedForms.length > 0 && (
        <CloseOutlined
          style={{ cursor: "pointer", color: "#999" }}
          onClick={() => setSelectedForms([])}
        />
      )}
    </div>
  );
};
const PatientCellRenderer = (params) => (
  <div className="d-flex align-items-center h-100">
    <span
      className="cursors head_td"
      style={{ color: "#00cbe6", fontWeight: 500, cursor: "pointer" }}
      onClick={() => params.context?.onPatientClick?.(params.data)}
    >
      {params.data.name}
    </span>
  </div>
);
const StatusCellRenderer = (params) =>
  params.data.isReceived ? (
    <span className="badge bg-success">Completed</span>
  ) : (
    <span className="badge bg-warning text-dark">Pending</span>
  );

// Completed forms actions: Preview + Download
const CompletedActionsRenderer = (params) => (
  <div className="d-flex gap-3 h-100 align-items-center">
    <DownloadOutlined
      title="Download"
      style={{ cursor: "pointer", color: "#555" }}
      onClick={() => params.context?.onDownload?.(params.data)}
    />
    <PictureOutlined
      title="Preview"
      style={{ cursor: "pointer", color: "#555" }}
      onClick={() => params.context?.onPreview?.(params.data)}
    />
  </div>
);

const PendingActionsRenderer = (params) => {
  const isReminded = params.context?.remindedIds?.has(params.data.id);
  const isSending = params.context?.sendingIds?.has(params.data.id);
  const isClicked = params.context?.clickedIds?.has(params.data.id);

  return (
    <div className="d-flex gap-3 h-100 align-items-center">
      <BellOutlined
        title="Send reminder"
        style={{
          cursor: isSending ? "default" : "pointer",
          color: isSending ? "#aaa" : isClicked ? "#00cbe6" : "#555",
          fontSize: isReminded ? 18 : 14,
          transform: isClicked ? "scale(1.4)" : "scale(1)",
          transition:
            "transform 0.15s ease, color 0.15s ease, font-size 0.2s ease",
        }}
        onClick={() => !isSending && params.context?.onRemind?.(params.data)}
      />
    </div>
  );
};
const AllActionsRenderer = (params) =>
  params.data.isReceived ? (
    <CompletedActionsRenderer {...params} />
  ) : (
    <PendingActionsRenderer {...params} />
  );

const OnlineForms = () => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const [status, setStatus] = useState("all"); // dropdown: all | completed | pending
  const [searchText, setSearchText] = useState("");
  const [selectedRows, setSelectedRows] = useState([]);

  // Completed-only filters
  const [hideSynced, setHideSynced] = useState(false);

  // Pending-only filters
  const [selectedForms, setSelectedForms] = useState([]);

  // Reminder send state (per form id)
  const [remindedIds, setRemindedIds] = useState(new Set());
  const [sendingIds, setSendingIds] = useState(new Set());
  const [clickedIds, setClickedIds] = useState(new Set());
  const {
    clinicId,
    setClinicId,
    inputFields,
    startDate,
    endDate,
    setPatientInputFields,
  } = useContext(Context);
  const { OnlineFormData = [], isLoadingOnlineForm } = useSelector(
    (state) => state.AdminReport,
  );
  const showModal = (data) => {
    setSearchPatientOverviewModal(true);
    setPatientInputFields(data?.patientId || data?.id);
    // setActiveTab("Tab2");
  };
  const rowData = useMemo(() => {
    let data = [...OnlineFormData];

    const isCompleted = (form) =>
      form.isReceived === true ||
      form.isReceived === 1 ||
      form.isReceived === "1" ||
      String(form.isReceived).toLowerCase() === "true";

    // STATUS FILTER
    if (status === "completed") {
      data = data.filter((form) => isCompleted(form));
    } else if (status === "pending") {
      data = data.filter((form) => !isCompleted(form));
    }

    // COMPLETED: hide synced
    if (status === "completed" && hideSynced) {
      data = data.filter((form) => !form.hasSynced);
    }

    // PENDING: form filter
    if (status === "pending" && selectedForms.length > 0) {
      data = data.filter((form) => selectedForms.includes(form.formName));
    }

    // SEARCH
    if (searchText.trim()) {
      const search = searchText.toLowerCase().trim();

      data = data.filter((form) => form.name?.toLowerCase().includes(search));
    }

    // DATE FILTER — driven by FilterDashboard's startDate/endDate (Context),
    // not by a locally-frozen range.
    if (
      (status === "completed" || status === "pending") &&
      startDate &&
      endDate
    ) {
      const dateField = status === "pending" ? "sentOn" : "receivedOn";

      const from = new Date(`${startDate}T00:00:00`);
      const to = new Date(`${endDate}T23:59:59.999`);

      data = data.filter((form) => {
        if (!form[dateField]) return false;

        const date = new Date(form[dateField]);

        return date >= from && date <= to;
      });
    }

    return data;
  }, [
    OnlineFormData,
    status,
    hideSynced,
    selectedForms,
    searchText,
    startDate,
    endDate,
  ]);

  const columnDefs = useMemo(() => {
    const patientCol = {
      headerName: "Patient",
      field: "name",
      cellRenderer: PatientCellRenderer,
      checkboxSelection: status === "pending",
    };
    const formCol = { headerName: "Form", field: "formName" };

    if (status === "completed") {
      return [
        patientCol,
        { ...formCol, headerName: "Forms" },
        {
          headerName: "Date Completed",
          field: "receivedOn",
             valueFormatter: (p) => moment(p.value).format("MM/DD/YYYY"),
        },
        // {
        //   headerName: "Actions",
        //   cellRenderer: CompletedActionsRenderer,
        //   sortable: false,
        //   filter: false,
        // },
      ];
    }

    if (status === "pending") {
      return [
        patientCol,
        formCol,
        {
          headerName: "Sent",
          field: "sentOn",
          // valueFormatter: (p) => formatDate(p.value),
          valueFormatter: (p) => moment(p.value).format("MM/DD/YYYY"),
        },
        {
          headerName: "Viewed",
          field: "viewedOn",
          valueFormatter: (p) => formatDate(p.value),
        },
        // {
        //   headerName: "Actions",
        //   cellRenderer: PendingActionsRenderer,
        //   sortable: false,
        //   filter: false,
        // },
      ];
    }

    return [
      patientCol,
      formCol,
      {
        headerName: "Status",
        field: "isReceived",
        cellRenderer: StatusCellRenderer,
      },
      {
        headerName: "Sent",
        field: "sentOn",
        valueFormatter: (p) => moment(p.value).format("MM/DD/YYYY"),
      },
      // {
      //   headerName: "Date Completed",
      //   field: "receivedOn",
      //   valueFormatter: (p) => moment(p.value).format("MM/DD/YYYY"),
      // },
      // {
      //   headerName: "Actions",
      //   cellRenderer: AllActionsRenderer,
      //   sortable: false,
      //   filter: false,
      // },
    ];
  }, [status]);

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

  const gridOptions = {
    getRowId: (params) => params.data.id,
    rowSelection: status === "pending" ? "multiple" : undefined,
  };

  const handleRemind = async (row) => {
    if (sendingIds.has(row.id)) return;

    // instant "clicked" feedback
    setClickedIds((prev) => new Set(prev).add(row.id));
    setTimeout(() => {
      setClickedIds((prev) => {
        const next = new Set(prev);
        next.delete(row.id);
        return next;
      });
    }, 250);

    setSendingIds((prev) => new Set(prev).add(row.id));

    try {
      await dispatch(sendNotification({ id: row.id })).unwrap();
      toast.success("Reminder sent successfully", { position: "top-right" });
      setRemindedIds((prev) => new Set(prev).add(row.id));
    } catch (error) {
      toast.error("Failed to send reminder", { position: "top-right" });
    } finally {
      setSendingIds((prev) => {
        const next = new Set(prev);
        next.delete(row.id);
        return next;
      });
    }
  };

  const gridContext = {
    onDownload: (row) => console.log("download", row),
    onPreview: (row) => console.log("preview", row),
    onRemind: handleRemind,
    onCompleteInOffice: (row) => console.log("mark completed in office", row),
    onCancelInvite: (row) => console.log("cancel invite", row),
    onPatientClick: showModal, // new
    remindedIds,
    sendingIds,
    clickedIds,
  };
  const onGridReady = (params) => {
    // gridRef.current = params.api;
  };

  return (
    <>
      {/* Title + status dropdown */}
      <div
        className="my-2 d-flex align-items-center"
        style={{ justifyContent: "space-between" }}
      >
        <div className="d-flex align-items-center gap-3">
          <FilterDashboard />
        </div>

        <Select
          value={status}
          onChange={(val) => {
            setStatus(val);
            setSelectedRows([]);
          }}
          style={{ width: 180 }}
        >
          {STATUS_OPTIONS.map((opt) => (
            <Option key={opt.value} value={opt.value}>
              {opt.label}
            </Option>
          ))}
        </Select>
      </div>

      {/* COMPLETED toolbar */}
      {status === "completed" && (
        <div className="mb-3 p-2">
          {/* <div className="mb-2">
            <Switch
              checked={hideSynced}
              onChange={setHideSynced}
              size="small"
            />
          </div> */}
          <div className="d-flex align-items-center flex-wrap gap-3">
            <div className="d-flex align-items-center gap-2 ms-auto">
              <span className="fw-semibold text-secondary">Search:</span>
              <Input
                placeholder="Search by Patient Name"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                style={{ width: 220 }}
                allowClear
              />
            </div>
          </div>
        </div>
      )}

      {/* PENDING toolbar */}
      {status === "pending" && (
        <div className="mb-3 p-2">
          <div className="d-flex align-items-center flex-wrap gap-3 mb-2">
            <FormsMultiSelect
              selectedForms={selectedForms}
              setSelectedForms={setSelectedForms}
            />
          </div>
          <div className="d-flex align-items-center flex-wrap gap-3">
            <div className="d-flex align-items-center gap-2 ms-auto">
              <span className="fw-semibold text-secondary">Search:</span>
              <Input
                placeholder="Search by Patient Name"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                style={{ width: 220 }}
                allowClear
              />
            </div>
          </div>
        </div>
      )}

      {/* ALL toolbar (simple search only) */}
      {status === "all" && (
        <div className="mb-3 p-2 d-flex justify-content-end">
          <div className="d-flex align-items-center gap-2">
            <span className="fw-semibold text-secondary">Search:</span>
            <Input
              placeholder="Search by Patient Name"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              style={{ width: 220 }}
              allowClear
            />
          </div>
        </div>
      )}

      <Grid
        key={status}
        columnDefs={columnDefs}
        rowData={rowData}
        gridRef={gridRef}
        defaultColDef={defaultColDef}
        isLoading={isLoadingOnlineForm}
        gridOptions={gridOptions}
        onGridReady={onGridReady}
        context={gridContext}
        onSelectionChanged={(e) => setSelectedRows(e.api.getSelectedRows())}
      />
      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        isOpd={false}
        // activeTab={activeTab}
        // setActiveTab={setActiveTab}
      />
    </>
  );
};

export default OnlineForms;
