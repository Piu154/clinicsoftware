import React, { useContext, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Select, Checkbox, Input, Dropdown, Modal, Spin, Tooltip } from "antd";
import {
  DownloadOutlined,
  BellOutlined,
  CheckOutlined,
  CloseOutlined,
  SearchOutlined,
  DownOutlined,
  LoadingOutlined,
} from "@ant-design/icons";
import moment from "moment";
import { toast } from "react-toastify";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import StandardReportTable from "../../../components/common/StandardReportTable";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { sendNotification } from "../../../redux/NotificationSlice/NotificationSlice";
import { fetchFormDwnld } from "../../../redux/onlineFormSlice/onlineFormSlice";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";
import formIcon from "../../../assets/img/Form/form.svg";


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

const base64ToBlob = (base64, contentType = "application/pdf") => {
  const byteCharacters = atob(base64);
  const byteNumbers = new Array(byteCharacters.length);
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  return new Blob([new Uint8Array(byteNumbers)], { type: contentType });
};

const isCompleted = (form) =>
  form.isReceived === true ||
  form.isReceived === 1 ||
  form.isReceived === "1" ||
  String(form.isReceived).toLowerCase() === "true";

/* ---------- forms multi select (pending) ---------- */
const FormsMultiSelect = ({ selectedForms, setSelectedForms }) => {
  const [search, setSearch] = useState("");

  const filteredOptions = FORM_TYPE_OPTIONS.filter((f) =>
    f.toLowerCase().includes(search.toLowerCase()),
  );
  const allSelected = selectedForms.length === FORM_TYPE_OPTIONS.length;

  const toggleAll = (checked) =>
    setSelectedForms(checked ? [...FORM_TYPE_OPTIONS] : []);

  const toggleOne = (form, checked) =>
    setSelectedForms(
      checked
        ? [...selectedForms, form]
        : selectedForms.filter((f) => f !== form),
    );

  const menu = (
    <div className="of-menu">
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
        : null;

  return (
    <div className="of-field">
      <label className="of-field__label">Forms</label>
      <Dropdown dropdownRender={() => menu} trigger={["click"]}>
        <div className="of-forms">
          {label ?? (
            <>
              <span className="of-forms__count">{selectedForms.length}</span>
              selected
            </>
          )}
          <DownOutlined className="of-forms__arrow" />
        </div>
      </Dropdown>
      {selectedForms.length > 0 && (
        <CloseOutlined
          className="of-forms__clear"
          onClick={() => setSelectedForms([])}
        />
      )}
    </div>
  );
};

/* ---------- component ---------- */
const OnlineForms = () => {
  const dispatch = useDispatch();

  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const [status, setStatus] = useState("all"); // all | completed | pending
  const [searchText, setSearchText] = useState("");
  const [selectedForms, setSelectedForms] = useState([]);

  // per-form-id state
  const [remindedIds, setRemindedIds] = useState(new Set());
  const [sendingIds, setSendingIds] = useState(new Set());
  const [clickedIds, setClickedIds] = useState(new Set());
  const [downloadingIds, setDownloadingIds] = useState(new Set());
  const sendingRef = useRef(new Set());
  const downloadingRef = useRef(new Set());

  // preview modal
  const [isPDFModalOpen, setIsPDFModalOpen] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [pdfName, setPdfName] = useState("");

  const { startDate, endDate, setPatientInputFields } = useContext(Context);
  const { OnlineFormData = [], isLoadingOnlineForm } = useSelector(
    (state) => state.AdminReport,
  );

  const addId = (setter, id) => setter((prev) => new Set(prev).add(id));
  const removeId = (setter, id) =>
    setter((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });

  const showPatient = (row) => {
    setSearchPatientOverviewModal(true);
    setPatientInputFields(row?.patientId || row?.id);
  };

  /* ---------- rows ---------- */
  const rows = useMemo(() => {
    let data = (OnlineFormData || []).map((f) => ({
      ...f,
      isDone: isCompleted(f),
    }));

    if (status === "completed") data = data.filter((f) => f.isDone);
    else if (status === "pending") data = data.filter((f) => !f.isDone);

    if (status === "pending" && selectedForms.length > 0) {
      data = data.filter((f) => selectedForms.includes(f.formName));
    }

    if (searchText.trim()) {
      const q = searchText.toLowerCase().trim();
      data = data.filter((f) => f.name?.toLowerCase().includes(q));
    }

    if (
      (status === "completed" || status === "pending") &&
      startDate &&
      endDate
    ) {
      const dateField = status === "pending" ? "sentOn" : "receivedOn";
      const from = new Date(`${startDate}T00:00:00`);
      const to = new Date(`${endDate}T23:59:59.999`);
      data = data.filter((f) => {
        if (!f[dateField]) return false;
        const d = new Date(f[dateField]);
        return d >= from && d <= to;
      });
    }
    return data;
  }, [OnlineFormData, status, selectedForms, searchText, startDate, endDate]);

  /* ---------- actions ---------- */
  const handleRemind = async (row) => {
    const id = row.id;
    if (sendingRef.current.has(id)) return;
    sendingRef.current.add(id);

    addId(setClickedIds, id);
    setTimeout(() => removeId(setClickedIds, id), 250);
    addId(setSendingIds, id);

    try {
      await dispatch(sendNotification({ id })).unwrap();
      toast.success("Reminder sent successfully", { position: "top-right" });
      addId(setRemindedIds, id);
    } catch (error) {
      toast.error("Failed to send reminder", { position: "top-right" });
    } finally {
      sendingRef.current.delete(id);
      removeId(setSendingIds, id);
    }
  };

  const triggerBlobDownload = (blob, filename) => {
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  };

  const handleDownload = async (row) => {
    const id = row.id;
    if (downloadingRef.current.has(id)) return;
    downloadingRef.current.add(id);
    addId(setDownloadingIds, id);

    try {
      const { blob, filename, contentType } = await dispatch(
        fetchFormDwnld(id),
      ).unwrap();

      const typedBlob =
        blob instanceof Blob
          ? blob
          : new Blob([blob], { type: contentType || "application/pdf" });

      triggerBlobDownload(
        typedBlob,
        filename || `${row.formName || "form"}-${row.name || id}.pdf`,
      );
      toast.success("Downloaded successfully", { position: "top-right" });
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download form", { position: "top-right" });
    } finally {
      downloadingRef.current.delete(id);
      removeId(setDownloadingIds, id);
    }
  };

  const handlePreview = async (row) => {
    const cleaned =
      row.receivedOn || row.sentOn
        ? `${row.name}_${moment(row.receivedOn || row.sentOn).format("YYYY-MM-DD")}.pdf`
        : `${row.name || "form"}.pdf`;

    setPdfName(cleaned);
    setPdfLoading(true);
    setIsPDFModalOpen(true);

    try {
      const response = await axiosInstance.get(
        `/api/Patient/view-document/${row.id}`,
      );
      if (response?.data?.status?.isSuccess === false) {
        toast.error("An Error Occured");
        setIsPDFModalOpen(false);
      } else {
        setPdfUrl(URL.createObjectURL(base64ToBlob(response?.data?.data)));
      }
    } catch (error) {
      toast.error("An Error Occured");
      setIsPDFModalOpen(false);
    } finally {
      setPdfLoading(false);
    }
  };

  const handleClosePDFModal = () => {
    if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    setIsPDFModalOpen(false);
    setPdfUrl(null);
    setPdfName("");
  };

  /* ---------- cell renderers ---------- */
  const renderStatus = (_, row) =>
    row.isDone ? (
      <span className="of-pill of-pill--done">Completed</span>
    ) : (
      <span className="of-pill of-pill--pending">Pending</span>
    );

  const renderActions = (_, row) => {
    if (row.isDone) {
      const isDownloading = downloadingIds.has(row.id);
      return (
        <div className="of-actions">
          <Tooltip title="Download">
            <button
              type="button"
              className="of-icon-btn"
              disabled={isDownloading}
              onClick={() => handleDownload(row)}
            >
              {isDownloading ? (
                <LoadingOutlined spin style={{ color: "#0d6efd" }} />
              ) : (
                <DownloadOutlined style={{ fontSize: 16 }} />
              )}
            </button>
          </Tooltip>
          <Tooltip title="Preview">
            <button
              type="button"
              className="of-icon-btn"
              onClick={() => handlePreview(row)}
            >
              <img src={formIcon} alt="form" />
            </button>
          </Tooltip>
        </div>
      );
    }

    const isSending = sendingIds.has(row.id);
    const isClicked = clickedIds.has(row.id);
    const isReminded = remindedIds.has(row.id);
    return (
      <div className="of-actions">
        <Tooltip
          title={
            isSending
              ? "Sending..."
              : isReminded
                ? "Reminder sent. Send again"
                : "Send reminder"
          }
        >
          <button
            type="button"
            disabled={isSending}
            className={`of-icon-btn ${isReminded ? "of-bell--sent" : ""} ${
              isClicked ? "of-bell--pulse" : ""
            }`}
            onClick={() => handleRemind(row)}
          >
            {isSending ? (
              <LoadingOutlined spin />
            ) : isReminded ? (
              <CheckOutlined style={{ fontSize: 15 }} />
            ) : (
              <BellOutlined style={{ fontSize: 15 }} />
            )}
          </button>
        </Tooltip>
      </div>
    );
  };

  /* ---------- columns (depend on status) ---------- */
  const columns = useMemo(() => {
    const patientCol = {
      key: "name",
      label: "Patient",
      type: "text",
      width: "26%",
      filterable: false, // the outer search box handles patient name
      onClick: showPatient,
    };
    const actionsCol = (width) => ({
      key: "actions",
      label: "Actions",
      type: "text",
      width,
      sortable: false,
      filterable: false,
      render: renderActions,
    });

    if (status === "completed") {
      return [
        patientCol,
        { key: "formName", label: "Forms", type: "text", width: "34%" },
        {
          key: "receivedOn",
          label: "Date Completed",
          type: "date",
          width: "20%",
        },
        actionsCol("20%"),
      ];
    }
    if (status === "pending") {
      return [
        patientCol,
        { key: "formName", label: "Form", type: "text", width: "34%" },
        { key: "sentOn", label: "Sent", type: "date", width: "20%" },
        actionsCol("20%"),
      ];
    }
    return [
      { ...patientCol, width: "24%" },
      { key: "formName", label: "Form", type: "text", width: "28%" },
      {
        key: "isDone",
        label: "Status",
        type: "text",
        width: "14%",
        accessor: (r) => (r.isDone ? "Completed" : "Pending"),
        render: renderStatus,
      },
      { key: "sentOn", label: "Sent", type: "date", width: "16%" },
      actionsCol("18%"),
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, downloadingIds, sendingIds, clickedIds, remindedIds]);

  return (
    <>
      <StandardReportTable
        key={status} /* resets column filters + sort when status changes */
        columns={columns}
        rows={rows}
        loading={isLoadingOnlineForm}
        showExport={false}
        leftAlign
        dateFormat="MM/DD/YYYY"
        countLabel={["form", "forms"]}
        emptyText="No forms found"
               toolbar={
          <div className="of-bar">
            <FilterDashboard />

            <div className="of-field">
              <label className="of-field__label">Status</label>
              <Select
                className="of-status"
                value={status}
                onChange={(val) => {
                  setStatus(val);
                  setSelectedForms([]);
                }}
                style={{ width: 160 }}
              >
                {STATUS_OPTIONS.map((opt) => (
                  <Option key={opt.value} value={opt.value}>
                    {opt.label}
                  </Option>
                ))}
              </Select>
            </div>

            {status === "pending" && (
              <FormsMultiSelect
                selectedForms={selectedForms}
                setSelectedForms={setSelectedForms}
              />
            )}

            <Input
              className="of-search of-search--right"
              prefix={<SearchOutlined />}
              placeholder="Search by Patient Name"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          </div>
        }
      />

      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        isOpd={false}
      />

      <Modal
        title={pdfName}
        open={isPDFModalOpen}
        onCancel={handleClosePDFModal}
        footer={null}
        width={800}
        destroyOnClose
      >
        {pdfLoading ? (
          <div
            className="d-flex align-items-center justify-content-center"
            style={{ height: "70vh" }}
          >
            <Spin size="large" />
          </div>
        ) : (
          <embed
            src={pdfUrl + "#toolbar=0"}
            type="application/pdf"
            style={{ width: "100%", height: "70vh" }}
          />
        )}
      </Modal>
    </>
  );
};

export default OnlineForms;
