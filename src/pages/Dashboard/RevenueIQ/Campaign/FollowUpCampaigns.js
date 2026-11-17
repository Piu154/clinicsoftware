import React, { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Select as AntSelect, DatePicker, Tooltip } from "antd";
import { BiEditAlt } from "react-icons/bi";
import { FaPlay, FaRegClone } from "react-icons/fa";
import { toast } from "react-toastify";
import moment from "moment";
import StandardReportTable from "../../../../components/common/StandardReportTable";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import {
  fetchUpdateCampStatus,
  fetchPatientFollowUp,
} from "../../../../redux/RevenueIQSlice/FollowUpCampaignsSlice";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";
import AddFollowUpCampaign from "./AddFollowUpCampaign";
import CampPatientsModal from "./RunCampPatient/CampPatientsModal";
import CloneCampaignModal from "./CloneCampaignModal";

const { RangePicker } = DatePicker;

const CampStatus = [
  { value: "Active", title: "Active" },
  { value: "Inactive", title: "Inactive" },
];

const STATUS_FILTER_OPTIONS = [
  { value: "All", label: "All Statuses" },
  { value: "Active", label: "Active" },
  { value: "Inactive", label: "Inactive" },
];

const SCHEDULE_FILTER_OPTIONS = [
  { value: "All", label: "All Schedules" },
  { value: "NeverEnding", label: "Never Ending" },
  { value: "DateRange", label: "Date Range" },
];

// "MM-DD-YYYY" string -> ISO (so sorting and filtering work)
const toIso = (v) => {
  if (!v) return "";
  const m = moment(v, "MM-DD-YYYY", true);
  return m.isValid() ? m.format("YYYY-MM-DD") : "";
};

const FollowUpCampaigns = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { inputFields, inputFieldsValue } = useContext(Context);
  const { authData } = useSelector((state) => state.OtpSlices);
  const { PatientFollowUp, isLoadingPatientFollowUp, isLoadingAddEditCampaign } =
    useSelector((state) => state.FollowUpCampaignsList);

  const [showFollowUpCampaign, setShowFollowUpCampaign] = useState(false);
  const [runCampData, setRunCampData] = useState([]);
  const [campPatModal, setCampPatModal] = useState(false);
  const [cloneModal, setCloneModal] = useState(false);
  const [cloneCampData, setCloneCampData] = useState({});

  // toolbar filters (default Active, as before)
  const [statusFilter, setStatusFilter] = useState("Active");
  const [scheduleFilter, setScheduleFilter] = useState("All");
  const [dateRange, setDateRange] = useState(null);

  useEffect(() => {
    dispatch(fetchPatientFollowUp(inputFields));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputFields]);

  const permissions = useMemo(
    () => ({
      accessCreate:
        Array.isArray(authData) &&
        authData.includes("/dashboard/RevenueIQ/Campaigns/Create"),
      accessEdit:
        Array.isArray(authData) &&
        authData.includes("/dashboard/RevenueIQ/Campaigns/Edit"),
    }),
    [authData],
  );

  const handleStatusChange = useCallback(
    (rowId, newValue) => {
      dispatch(fetchUpdateCampStatus({ id: rowId, status: newValue === "Active" }))
        .unwrap()
        .then(() => {
          toast.success("Campaign Status Changes successfully", {
            position: "top-right",
          });
          dispatch(fetchPatientFollowUp(inputFields));
        })
        .catch(() => toast.error("Something went wrong", { position: "top-right" }));
    },
    [dispatch, inputFields],
  );

  /* ---------- rows ---------- */
  const allRows =
    PatientFollowUp?.status?.isSuccess === true &&
    Array.isArray(PatientFollowUp.data)
      ? PatientFollowUp.data
      : [];

  const rows = useMemo(() => {
    let data = allRows;

    if (statusFilter !== "All") {
      data = data.filter(
        (r) => r?.isActive?.toLowerCase() === statusFilter.toLowerCase(),
      );
    }

    if (scheduleFilter === "NeverEnding") {
      data = data.filter((r) => r?.isNeverEnding === true);
    }

    if (scheduleFilter === "DateRange") {
      data = data.filter((r) => {
        if (r?.isNeverEnding === true) return false;
        if (!r?.startDate || !r?.endDate) return false;
        if (!dateRange || !dateRange[0] || !dateRange[1]) return true;

        const rowStart = moment(r.startDate, "MM-DD-YYYY");
        const rowEnd = moment(r.endDate, "MM-DD-YYYY");
        const from = dateRange[0].clone().startOf("day");
        const to = dateRange[1].clone().endOf("day");
        return rowStart.isSameOrBefore(to) && rowEnd.isSameOrAfter(from);
      });
    }
    return data;
  }, [allRows, statusFilter, scheduleFilter, dateRange]);

  const columns = useMemo(
    () => [
      {
        key: "actions",
        label: "Actions",
        type: "text",
        width: "110px",
        sortable: false,
        filterable: false,
        render: (_, row) => (
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {permissions.accessEdit && (
              <Tooltip placement="top" title="Edit Campaign">
                <BiEditAlt
                  className="edit_btn"
                  style={{ fontSize: "1.3rem", cursor: "pointer" }}
                  onClick={() =>
                    navigate("/dashboard/campaigns/Campaign-Edit", {
                      state: row.id,
                    })
                  }
                />
              </Tooltip>
            )}
            <Tooltip placement="top" title="Run Campaign">
              <FaPlay
                className="edit_btn"
                style={{ fontSize: "1.1rem", cursor: "pointer" }}
                onClick={() => {
                  setRunCampData(row);
                  setCampPatModal(true);
                }}
              />
            </Tooltip>
            <Tooltip placement="top" title="Clone Campaign">
              <FaRegClone
                className="edit_btn"
                style={{ fontSize: "1.1rem", cursor: "pointer" }}
                onClick={() => {
                  setCloneCampData(row);
                  setCloneModal(true);
                }}
              />
            </Tooltip>
          </div>
        ),
      },
      { key: "campaignRemarks", label: "Campaign", type: "text", width: "190px", footer: "Total" },
      { key: "name", label: "Name", type: "text", width: "170px" },
      {
        key: "isActive",
        label: "Status",
        type: "text",
        width: "130px",
        render: (v, row) => (
          <select
            className={`${v === "Active" ? "status_complete" : "status_broken"} selectTime`}
            style={{ width: 100 }}
            value={v}
            onChange={(e) => handleStatusChange(row.id, e.target.value)}
          >
            {CampStatus.map((x) => (
              <option key={x.value} value={x.value} style={{ color: "black" }}>
                {x.title}
              </option>
            ))}
          </select>
        ),
      },
      { key: "tags", label: "Tag", type: "text", width: "170px" },
      {
        key: "startDate",
        label: "Start Date",
        type: "date",
        width: "130px",
        accessor: (r) => toIso(r.startDate),
      },
      {
        key: "endDate",
        label: "End Date",
        type: "date",
        width: "130px",
        accessor: (r) => toIso(r.endDate),
        render: (v) => (v ? moment(v).format("MM-DD-YYYY") : "Never Ending"),
      },
      { key: "createdOn", label: "Created On", type: "date", width: "130px" },
      { key: "modifiedOn", label: "Modified Date", type: "date", width: "140px" },
      {
        key: "lastSync",
        label: "Last Sync Date",
        type: "date",
        width: "190px",
        render: (v) => (v ? moment(v).format("MM-DD-YYYY h:mm A") : "...."),
      },
      {
        key: "lastSentRecords",
        label: "Records Sent",
        type: "number",
        width: "130px",
        footer: "sum",
      },
    ],
    [permissions, navigate, handleStatusChange],
  );

  // const kpis = useMemo(
  //   () => [
  //     { label: "Campaigns", type: "number", value: (r) => r.length },
  //     {
  //       label: "Active",
  //       type: "number",
  //       value: (r) => r.filter((x) => x.isActive === "Active").length,
  //     },
  //     {
  //       label: "Inactive",
  //       type: "number",
  //       value: (r) => r.filter((x) => x.isActive !== "Active").length,
  //     },
  //     {
  //       label: "Records sent",
  //       type: "number",
  //       value: (r, s) => s(r, "lastSentRecords"),
  //     },
  //   ],
  //   [],
  // );

  return (
    <>
      <StandardReportTable
        columns={columns}
        rows={rows}
        loading={isLoadingPatientFollowUp || isLoadingAddEditCampaign}
        // kpis={kpis}
        leftAlign
        dateFormat="MM-DD-YYYY"
        countLabel={["campaign", "campaigns"]}
        emptyText="No campaigns found"
        exportFileName={`${inputFieldsValue} Follow-up Campaigns.csv`}
        onExport={() =>
          dispatch(
            audittrial({
              clinicId: inputFields,
              comment: `Follow Up Campaign Excel exported`,
            }),
          )
        }
        toolbar={
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
              width: "100%",
            }}
          >
            {permissions.accessCreate ? (
              <Button className="addOne" onClick={() => setShowFollowUpCampaign(true)}>
                <strong>+ New Campaign</strong>
              </Button>
            ) : (
              <span />
            )}

            <div style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
              <AntSelect
                style={{ width: 160 }}
                value={statusFilter}
                onChange={setStatusFilter}
                options={STATUS_FILTER_OPTIONS}
              />
              <AntSelect
                style={{ width: 160 }}
                value={scheduleFilter}
                onChange={(val) => {
                  setScheduleFilter(val);
                  if (val !== "DateRange") setDateRange(null);
                }}
                options={SCHEDULE_FILTER_OPTIONS}
              />
              {scheduleFilter === "DateRange" && (
                <RangePicker
                  format="MM-DD-YYYY"
                  value={dateRange}
                  onChange={setDateRange}
                />
              )}
            </div>
          </div>
        }
      />

      <AddFollowUpCampaign
        showFollowUpCampaign={showFollowUpCampaign}
        setShowFollowUpCampaign={setShowFollowUpCampaign}
      />
      <CampPatientsModal
        campPatModal={campPatModal}
        setCampPatModal={setCampPatModal}
        runCampData={runCampData}
      />
      <CloneCampaignModal
        show={cloneModal}
        setShow={setCloneModal}
        campaignData={cloneCampData}
      />
    </>
  );
};

export default FollowUpCampaigns;