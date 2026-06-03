import React, { useMemo } from "react";
import { Button, Container, Row } from "react-bootstrap";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useRef } from "react";
import { useState } from "react";
import Grid from "../../../../components/common/ModalGrid";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAddEditCampaign,
  fetchPatientFollowUp,
} from "../../../../redux/RevenueIQSlice/FollowUpCampaignsSlice";
import { useEffect } from "react";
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
import { Tooltip } from "antd";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";

const CampStatus = [
  { value: "Active", title: "Active" },
  { value: "Inactive", title: "Inactive" },
];

const FollowUpCampaigns = () => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const navigation = useNavigate();
  const { inputFields, inputFieldsValue } = useContext(Context);
  const [showFollowUpCampaign, setShowFollowUpCampaign] = useState(false);
  const [rowData, setRowData] = useState([]);
  const [rowParams, setRowParams] = useState({});
  const [statusSelect, setStatusSelect] = useState(null);
  const prevStatusSelect = useRef(statusSelect);
  const [campPatModal, setCampPatModal] = useState(false);
  const [runCampData, setRunCampData] = useState([]);
  const { authData } = useSelector((state) => state.OtpSlices);
  const {
    PatientFollowUp,
    isLoadingPatientFollowUp,
    isLoadingAddEditCampaign,
  } = useSelector((state) => state.FollowUpCampaignsList);
  // console.log("authData",authData)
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
      // accessUserAudit: authData.includes("/dashboard/UserAudit"),
    };

    return perms;
  }, [authData]);
  const shouldShowActionsColumn =
    permissions.accessCreate || permissions.accessEdit;
  const FollowUpView = (params) => {
    navigation("/dashboard/campaigns/Campaign-Edit", { state: params.data.id });
  };

  useEffect(() => {
    if (statusSelect !== null && statusSelect !== prevStatusSelect.current) {
      prevStatusSelect.current = statusSelect; // Update the previous value

      const finalValues = {
        id: rowParams?.id,
        name: rowParams?.name,
        isActive: statusSelect,
        codeservices: rowParams?.services,
        Tags: rowParams?.tags,
        appointmentStatus: rowParams?.appointmentStatus,
      };

      dispatch(fetchAddEditCampaign(finalValues))
        .unwrap()
        .then(() => {
          toast.success("Campaign Status Changes successfully", {
            position: "top-right",
          });
          dispatch(fetchPatientFollowUp(inputFields));
          setRowParams({});
        })
        .catch(() => {
          toast.error("Something went wrong", {
            position: "top-right",
          });
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusSelect]);

  const runCampaign = (params) => {
    setRunCampData(params);
    setCampPatModal(true);
  };

  // Patient Follow-ups

  const [columnDefs] = useState([
    {
      headerName: "Actions",
      field: "active",
      filter: false,
      width: 90,
      minWidth: 90,
      cellRenderer: function (params) {
        return (
          <div
            className="d-flex justify-content-between align-items-center pt-2"
            onClick={() => setRowParams(params.data)}
          >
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
                  // border: "1px solid #d9d9d9",
                  // borderRadius: "2px",
                  // padding: "2px 4px"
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
          <div
            className=""
            onClick={() => setRowParams(params.data)}
            style={{ marginTop: "2px" }}
          >
            {
              <select
                className={`${
                  params.value === "Active"
                    ? "status_complete"
                    : "status_broken"
                } selectTime`}
                style={{ width: 100, fontSize: "medium" }}
                defaultValue={params.value}
                onChange={(e) => setStatusSelect(e.target.value)}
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
            }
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
            {/* {moment(params.value).format("MM-DD-YYYY")} */}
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
            {/* {moment(params.value).format("MM-DD-YYYY")} */}
            {params.value}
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
        comment: `Follow Up Campaign Excel exported : ${startDate} to ${endDate}`,
      }),
    );
    const params = {
      fileName: `${inputFieldsValue} Follow-up Campaigns.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <Container className="dashboard_section mt-3">
        <div className="d-flex justify-content-between align-items-center mb-2">
          {permissions.accessCreate && (
            <Button
              className="addOne"
              onClick={() => setShowFollowUpCampaign(true)}
            >
              <strong>+ New Campaign</strong>
            </Button>
          )}

          {rowData?.length > 0 && (
            <Button
              onClick={onBtnExport}
              className="d-flex exportBtn align-items-center"
            >
              Export
              <FaFileDownload className="mx-1" />
            </Button>
          )}
        </div>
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
            // header={"Patient Follow-ups"}
            // onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={rowData}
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
    </>
  );
};

export default FollowUpCampaigns;
