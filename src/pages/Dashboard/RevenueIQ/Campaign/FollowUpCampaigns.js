import React, { useMemo, useState } from "react";
import { Button, Container, Row, Col } from "react-bootstrap";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useRef } from "react";
import { useEffect } from "react";
import Grid from "../../../../components/common/ModalGrid";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchUpdateCampStatus,
  fetchPatientFollowUp,
} from "../../../../redux/RevenueIQSlice/FollowUpCampaignsSlice";
import AddFollowUpCampaign from "./AddFollowUpCampaign";
import { useNavigate } from "react-router-dom";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { useContext } from "react";
import { BiEditAlt } from "react-icons/bi";
import { FaFileDownload, FaPlay } from "react-icons/fa";
import { useCallback } from "react";
import { toast } from "react-toastify";
import moment from "moment";
import Skeleton from "react-loading-skeleton";
import CampPatientsModal from "./RunCampPatient/CampPatientsModal";
import { Select as AntSelect, DatePicker, Tooltip } from "antd";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";
import { FaRegClone } from "react-icons/fa";
import CloneCampaignModal from "./CloneCampaignModal";

const CampStatus = [
  { value: "Active", title: "Active" },
  { value: "Inactive", title: "Inactive" },
];

// Toolbar filter options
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

// Best-effort read of "never ending" off a row — API field name wasn't
// confirmed against the list payload (only confirmed on CampaignEdit's
// single-campaign payload as `isNeverEnding`). Falls back to "no end date"
// if the flag isn't present on list rows. Confirm the real field name
// against a network response and simplify this if needed.
const isRowNeverEnding = (row) => {
  if (row?.isNeverEnding !== undefined) return !!row.isNeverEnding;
  if (row?.IsNeverEnding !== undefined) return !!row.IsNeverEnding;
  return !row?.endDate;
};

const FollowUpCampaigns = () => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const navigation = useNavigate();
  const { inputFields, inputFieldsValue } = useContext(Context);
  const [showFollowUpCampaign, setShowFollowUpCampaign] = useState(false);
  const [rowData, setRowData] = useState([]);

  const [runCampData, setRunCampData] = useState([]);
  const { authData } = useSelector((state) => state.OtpSlices);
  const [campPatModal, setCampPatModal] = useState(false);

  const [cloneModal, setCloneModal] = useState(false);
  const [cloneCampData, setCloneCampData] = useState({});

  // ── Toolbar filters ──
  const [statusFilter, setStatusFilter] = useState("All");
  const [scheduleFilter, setScheduleFilter] = useState("All");
  const [dateRange, setDateRange] = useState(null); // [moment, moment] | null

  const {
    PatientFollowUp,
    isLoadingPatientFollowUp,
    isLoadingAddEditCampaign,
  } = useSelector((state) => state.FollowUpCampaignsList);

  useEffect(() => {
    dispatch(fetchPatientFollowUp(inputFields));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputFields]);

  const permissions = useMemo(() => {
    if (!authData || !Array.isArray(authData)) {
      return {
        accessCreate: false,
        accessEdit: false,
        accessUserAudit: false,
      };
    }

    const perms = {
      accessCreate: authData.includes("/dashboard/RevenueIQ/Campaigns/Create"),
      accessEdit: authData.includes("/dashboard/RevenueIQ/Campaigns/Edit"),
    };

    return perms;
  }, [authData]);

  const FollowUpView = (params) => {
    navigation("/dashboard/campaigns/Campaign-Edit", { state: params.data.id });
  };

  const cloneCampaign = (params) => {
    setCloneCampData(params);
    setCloneModal(true);
  };

  const runCampaign = (params) => {
    setRunCampData(params);
    setCampPatModal(true);
  };

  // ── Status toggle: dispatches directly per-row instead of routing
  // through a single shared piece of state. The old version used one
  // `statusSelect` value shared across every row plus a `prevStatusSelect`
  // ref comparison in a useEffect — if two different rows were set to the
  // SAME target value back-to-back ("Active" then "Active" on another row,
  // or "Inactive" then "Inactive"), React saw no state change and the
  // effect never re-ran, so the API call silently never fired. That's the
  // "marked first 3 inactive, nothing happened" bug. This version just
  // calls the thunk immediately with the specific row's id and the new
  // value, so it's not dependent on what any other row was set to before it.
  const handleStatusChange = useCallback(
    (rowId, newValue) => {
      dispatch(
        fetchUpdateCampStatus({
          id: rowId,
          status: newValue === "Active",
        }),
      )
        .unwrap()
        .then(() => {
          toast.success("Campaign Status Changes successfully", {
            position: "top-right",
          });
          dispatch(fetchPatientFollowUp(inputFields));
        })
        .catch(() => {
          toast.error("Something went wrong", {
            position: "top-right",
          });
        });
    },
    [dispatch, inputFields],
  );

  const [columnDefs] = useState([
    {
      headerName: "Actions",
      field: "active",
      filter: false,
      width: 90,
      minWidth: 90,
      cellRenderer: function (params) {
        return (
          <div className="d-flex justify-content-between align-items-center pt-2">
            {permissions.accessEdit && (
              <Tooltip placement="top" title="Edit Campaign">
                <BiEditAlt
                  className="edit_btn"
                  onClick={() => FollowUpView(params)}
                  style={{
                    fontSize: "1.4rem",
                    cursor: "pointer",
                  }}
                />
              </Tooltip>
            )}
            <Tooltip placement="top" title="Run Campaign">
              <FaPlay
                className="ml-2 edit_btn"
                onClick={() => runCampaign(params.data)}
                style={{
                  fontSize: "1.2rem",
                  cursor: "pointer",
                }}
              />
            </Tooltip>
            <Tooltip placement="top" title="Clone Campaign">
              <FaRegClone
                className="ml-2 edit_btn"
                onClick={() => cloneCampaign(params.data)}
                style={{
                  fontSize: "1.2rem",
                  cursor: "pointer",
                }}
              />
            </Tooltip>
          </div>
        );
      },
    },
    {
      headerName: "Campaign",
      field: "campaignRemarks",
      width: 250,
      minWidth: 230,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps ag-header-cell-text"
            style={{ fontSize: "1rem" }}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Name",
      field: "name",
      width: 230,
      minWidth: 230,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps">{params.value}</p>;
      },
    },
    {
      headerName: "Status",
      field: "isActive",
      width: 150,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <div style={{ marginTop: "2px" }}>
            <select
              className={`${
                params.value === "Active" ? "status_complete" : "status_broken"
              } selectTime`}
              style={{ width: 100, fontSize: "medium" }}
              value={params.value}
              onChange={(e) =>
                handleStatusChange(params.data.id, e.target.value)
              }
            >
              {CampStatus?.map((x, id) => (
                <option
                  className="selectOptions"
                  key={id}
                  style={{ color: "black" }}
                  value={x.value}
                >
                  {x.title}
                </option>
              ))}
            </select>
          </div>
        );
      },
    },
    {
      headerName: "Tag",
      field: "tags",
      width: 280,
      minWidth: 280,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps cursors ag-header-cell-text"
            style={{ fontSize: "1rem" }}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Start Date",
      field: "startDate",
      width: 140,
      minWidth: 140,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps cursors ag-header-cell-text"
            style={{ fontSize: "1rem" }}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "End Date",
      field: "endDate",
      width: 140,
      minWidth: 140,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps cursors ag-header-cell-text"
            style={{ fontSize: "1rem" }}
          >
            {params.value ? params.value : "Never Ending"}
          </p>
        );
      },
    },
    {
      headerName: "Created On",
      field: "createdOn",
      width: 140,
      minWidth: 140,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps cursors ag-header-cell-text"
            style={{ fontSize: "1rem" }}
          >
            {moment(params.value).format("MM-DD-YYYY")}
          </p>
        );
      },
    },
    {
      headerName: "Modified Date",
      field: "modifiedOn",
      width: 140,
      minWidth: 140,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps cursors ag-header-cell-text"
            style={{ fontSize: "1rem" }}
          >
            {moment(params.value).format("MM-DD-YYYY")}
          </p>
        );
      },
    },
    {
      headerName: "Last Sync Date",
      field: "lastSync",
      width: 210,
      minWidth: 200,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps cursors ag-header-cell-text"
            style={{ fontSize: "1rem" }}
          >
            {params.value === null
              ? "...."
              : moment(params.value).format("MM-DD-YYYY h:mm A")}
          </p>
        );
      },
    },
    {
      headerName: "No. of Records Sent",
      field: "lastSentRecords",
      width: 180,
      minWidth: 170,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps cursors ag-header-cell-text"
            style={{ fontSize: "1rem" }}
          >
            {params.value}
          </p>
        );
      },
    },
  ]);

  useEffect(() => {
    if (PatientFollowUp?.status?.isSuccess === true) {
      setRowData(PatientFollowUp.data);
    } else {
      setRowData([]);
    }
  }, [PatientFollowUp]);

  // ── Apply Active/Inactive + Never Ending/Date Range filters client-side ──
  const filteredRowData = useMemo(() => {
    let data = Array.isArray(rowData) ? rowData : [];

    if (statusFilter !== "All") {
      data = data.filter((row) => row.isActive === statusFilter);
    }

    if (scheduleFilter === "NeverEnding") {
      data = data.filter((row) => isRowNeverEnding(row));
    } else if (scheduleFilter === "DateRange") {
      data = data.filter((row) => !isRowNeverEnding(row));

      if (dateRange && dateRange[0] && dateRange[1]) {
        const rangeStart = dateRange[0].startOf("day");
        const rangeEnd = dateRange[1].endOf("day");

        data = data.filter((row) => {
          const rowStart = row.startDate
            ? moment(row.startDate, "MM-DD-YYYY")
            : null;
          const rowEnd = row.endDate ? moment(row.endDate, "MM-DD-YYYY") : null;
          if (!rowStart) return false;
          // include rows whose date range overlaps the selected filter range
          return (
            rowStart.isSameOrBefore(rangeEnd) &&
            (!rowEnd || rowEnd.isSameOrAfter(rangeStart))
          );
        });
      }
    }

    return data;
  }, [rowData, statusFilter, scheduleFilter, dateRange]);

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
    autoHeight: true,
    wrapText: true,
    enableColResize: true,
    autoSizeColumns: true,
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Follow Up Campaign Excel exported`,
      }),
    );
    const params = {
      fileName: `${inputFieldsValue} Follow-up Campaigns.csv`,
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue, dispatch, inputFields]);

  const resetFilters = () => {
    setStatusFilter("All");
    setScheduleFilter("All");
    setDateRange(null);
  };

  return (
    <>
      <Container className="dashboard_section mt-3">
        <div className="d-flex justify-content-between align-items-center mb-2">
          {permissions.accessCreate && (
            <Button
              className="addOne"
              onClick={() => setShowFollowUpCampaign(true)}
            >
              <strong>+ New Campaign </strong>
            </Button>
          )}

          <div
            className="d-flex align-items-center gap-2"
            // style={{ width: "100%" }}
          >
            {/* Status Filter */}
            <AntSelect
              style={{ width: "200px" }}
              value={statusFilter}
              onChange={setStatusFilter}
              options={STATUS_FILTER_OPTIONS.map((o) => ({
                value: o.value,
                label: o.label,
              }))}
            />

            {/* Schedule Filter */}
            <AntSelect
              style={{ width: "200px" }}
              value={scheduleFilter}
              onChange={(val) => {
                setScheduleFilter(val);
                if (val !== "DateRange") setDateRange(null);
              }}
              options={SCHEDULE_FILTER_OPTIONS.map((o) => ({
                value: o.value,
                label: o.label,
              }))}
            />

            {/* Export Button */}
            {rowData?.length > 0 && (
              <Button
                onClick={onBtnExport}
                className="d-flex align-items-center exportBtn"
              >
                Export
                <FaFileDownload className="mx-1" />
              </Button>
            )}
          </div>
        </div>

        {/* ── Filter toolbar ── */}

        {isLoadingAddEditCampaign && (
          <div className="mt-0" style={{ height: "80vh", width: "100%" }}>
            {" "}
            <Skeleton
              count={15}
              style={{ height: "2rem" }}
              baseColor="#f7f7f7"
              highlightColor="#D4D4D8"
              width="100%"
            />
          </div>
        )}
        <Row className="mb-3">
          <Grid
            columnDefs={columnDefs}
            rowData={filteredRowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingPatientFollowUp}
          />
        </Row>
      </Container>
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
