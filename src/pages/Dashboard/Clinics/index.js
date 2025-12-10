import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
  useMemo,
  useContext,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchClinicsByOrg } from "../../../redux/clinicsSlice/ClinicsSlice";
import {
  fetchOrganization,
  fetchOrganizationClinics,
} from "../../../redux/OrganizationSlice/OrganizationSlice";

// ag grid
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { AgGridReact } from "ag-grid-react";
import { Button, Col, Form, Row } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ClinicsModel from "./ClinicsModel";
import { AutoComplete, Tooltip } from "antd";

import { BiEditAlt } from "react-icons/bi";
import AddClinics from "./AddClinics";
import EditClinics from "./EditClinics";
import {
  fetchOperatories,
  fetchOperatoriesforClinic,
  fetchProviders,
  fetchProvidersClinic,
} from "../../../redux/operatoriesSlice/OperatoriesSlice";
import Skeleton from "react-loading-skeleton";
import moment from "moment";
import Schedule from "./ScheduleModal";
import { AiOutlineSchedule } from "react-icons/ai";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import Guide from "./Guide";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const Clinics = () => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const locations = useLocation();
  const isMobile = window.innerWidth <= 768;

  // State management
  const [orgId, setOrgId] = useState(0);
  const [modifyId, setModifyId] = useState(null);
  const [showEdit, setShowEdit] = useState(false);
  const [dataModel, setDataModel] = useState([]);
  const [addModal, setAddModal] = useState(false);
  const [show, setShow] = useState(false);
  const [rowData, setRowData] = useState([]);
  const [showSchedule, setShowSchedule] = useState(false);
  const [guide, setGuide] = useState(false);

  // Redux selectors
  const { allClinics, isLoadingAllClinics } = useSelector(
    (state) => state.clinics
  );
  const { organizations } = useSelector((state) => state.organizations);
  const { authData } = useSelector((state) => state.OtpSlices);

  // Context
  const {
    setInputFields,
    setInputFieldsValue,
    inputFieldsValue,
    inputFields,
    startDate,
    endDate,
  } = useContext(Context);

  // Calculate permissions with proper error handling (similar to Users component)
  const permissions = useMemo(() => {
    if (!authData || !Array.isArray(authData)) {
      console.warn("authData is not available or not an array:", authData);
      return {
        accessCreate: false,
        accessEdit: false,
        accessOperatories: false,
        accessProviders: false,
        accessExport: false,
      };
    }

    const perms = {
      accessCreate: authData.includes("/dashboard/clinics/Create"),
      accessEdit: authData.includes("/dashboard/clinics/Edit"),
      accessOperatories: authData.includes("/dashboard/clinics/operatories"),
      accessProviders: authData.includes("/dashboard/clinics/providers"),
      accessExport: authData.includes("/dashboard/clinics/Export"), // Add export permission if needed
    };

    return perms;
  }, [authData]);

  // Process row data with error handling and permission injection (similar to Users component)
  const processedRowData = useMemo(() => {
    if (!allClinics || !Array.isArray(allClinics)) {
      console.warn("allClinics is not available or not an array:", allClinics);
      return [];
    }

    const processed = allClinics.map((clinic) => ({
      ...clinic,
      canEdit: permissions.accessEdit,
      canViewOperatories: permissions.accessOperatories,
      canViewProviders: permissions.accessProviders,
    }));

    return processed;
  }, [allClinics, permissions]);

  // Action handlers with safety checks
  const handleShow = useCallback(
    (params, title) => {
      if (!params?.data) return;

      if (title === "Operatory") {
        dispatch(fetchOperatoriesforClinic(params.data.id));
      } else {
        dispatch(fetchProvidersClinic(params.data.id));
      }
      setShow(true);
      setDataModel({ ...params.data, title });
    },
    [dispatch]
  );

  const handlerOrganizationFilters = useCallback(
    (params) => {
      if (!params?.data) return;

      setInputFields(params.data.id);
      setInputFieldsValue(params.data.clinicName);
      navigation("/dashboard/appointments", { state: params.data });
    },
    [setInputFields, setInputFieldsValue, navigation]
  );

  const viewSchedule = useCallback((params) => {
    if (!params?.data) return;

    setDataModel(params.data);
    setShowSchedule(true);
  }, []);

  const handelEditShow = useCallback((params) => {
    if (!params?.data) return;

    // console.log("Edit params", params.data);
    setShowEdit(true);
    setModifyId(params.data);
  }, []);

  // Actions renderer with safety checks (similar to Users component)
  const ActionsRenderer = useCallback(
    (params) => {
      if (!params?.data) return null;

      const { canViewOperatories, canViewProviders } = params.data;

      // If no actions are available for this row, return empty div to maintain height
      if (!canViewOperatories && !canViewProviders) {
        return <div style={{ minHeight: "32px" }}></div>;
      }

      return (
        <div
          style={{ marginTop: "3px" }}
          className="d-flex align-items-center actions_ag_grid ag_view_actions"
        >
          {canViewOperatories && (
            <Tooltip placement="left" title="View Operatories">
              <Button
                onClick={() => handleShow(params, "Operatory")}
                className="mr-1 actions_ag_grid_btn shadow rounded align-items-center d-flex ag_action_btn"
              >
                <img
                  src={require("../../../assets/img/life-icon/dentist-chair.svg")}
                  alt="Operatory"
                  className="ag_icon_img"
                />
              </Button>
            </Tooltip>
          )}

          {canViewProviders && (
            <Tooltip placement="top" title="View Providers">
              <Button
                onClick={() => handleShow(params, "Provider")}
                className="mr-1 actions_ag_grid_btn shadow align-items-center rounded ag_action_btn"
              >
                <img
                  src={require("../../../../src/assets/img/life-icon/dentist.svg")}
                  alt="Provider"
                  className="ag_icon_img"
                />
              </Button>
            </Tooltip>
          )}

          <Tooltip placement="top" title="View Schedule">
            <Button
              onClick={() => viewSchedule(params)}
              className="actions_ag_grid_btn mr-1 shadow align-items-center rounded ag_action_btn"
            >
              <AiOutlineSchedule className="text-dark ag_icon_schedule" />
            </Button>
          </Tooltip>
        </div>
      );
    },
    [handleShow, viewSchedule]
  );

  // Column definitions with conditional rendering
  const baseColumnDefs = useMemo(
    () => [
      {
        headerName: "Book",
        field: "",
        filter: false,
        sortable: false,
        floatingFilter: true,
        width: isMobile ? 100 : 100,
        minWidth: isMobile ? 100 : 100,
        cellRenderer: function (params) {
          return (
            <div
              className="ag_grid_book_btn_wrapper"
              style={{ marginTop: "0.15rem" }}
            >
              {params.data.active === !true ? (
                <Tooltip placement="top" title="Book Appointment">
                  <Button className="active_btn px-3 active_btn_false rounded align-items-center d-flex ag_book_btn">
                    Book
                  </Button>
                </Tooltip>
              ) : (
                <Link
                  to={`/book-appointment?lid=${params.data.id}`}
                  target="_blank"
                >
                  <Tooltip placement="top" title="Book Appointment">
                    <Button className="active_btn px-3 active_btn_active my-auto rounded align-items-center d-flex ag_book_btn">
                      Book
                    </Button>
                  </Tooltip>
                </Link>
              )}
            </div>
          );
        },
      },
      {
        headerName: "Clinic Name",
        field: "clinicName",
        width: isMobile ? 220 : 330,
        minWidth: isMobile ? 220 : 320,
        cellRenderer: function (params) {
          return (
            <p
              onClick={() => handlerOrganizationFilters(params)}
              className="ag_grid_caps cursors head_td"
            >
              {params.value}
            </p>
          );
        },
      },
      {
        headerName: "Address",
        field: "address",
        width: isMobile ? 110 : 100,
        minWidth: isMobile ? 170 : 250,
        cellRenderer: function (params) {
          return (
            <p className="ag_grid_caps ag_provider_name_cell">{params.value}</p>
          );
        },
      },
      {
        headerName: "City",
        field: "city",
        width: isMobile ? 100 : 100,
        minWidth: isMobile ? 100 : 130,
        cellRenderer: function (params) {
          return (
            <p className="ag_grid_caps ag_provider_name_cell">{params.value}</p>
          );
        },
      },
      {
        headerName: "State",
        field: "state",
        width: isMobile ? 100 : 100,
        minWidth: isMobile ? 100 : 120,
        cellRenderer: function (params) {
          return (
            <p className="ag_grid_caps ag_provider_name_cell">{params.value}</p>
          );
        },
      },
      {
        headerName: "Zip",
        field: "zip",
        width: isMobile ? 100 : 100,
        minWidth: isMobile ? 100 : 120,
        cellRenderer: function (params) {
          return (
            <p className="ag_grid_caps ag_provider_name_cell">{params.value}</p>
          );
        },
      },
      {
        headerName: "Phone Number",
        field: "phoneNumber",
        width: isMobile ? 140 : 100,
        minWidth: isMobile ? 140 : 130,
        cellRenderer: function (params) {
          return (
            <p className="ag_grid_caps ag_provider_name_cell">
              {params.value}{" "}
            </p>
          );
        },
      },
      {
        headerName: "Url",
        field: "redirectionUrlOnAppointment",
        width: isMobile ? 280 : 360,
        minWidth: isMobile ? 270 : 350,
        cellRenderer: function (params) {
          return <p className="ag_provider_name_cell">{params.value} </p>;
        },
      },
      {
        headerName: "Active",
        field: "inactive",
        filter: "agTextColumnFilter",
        filterParams: {
          defaultOption: "startsWith",
        },
        width: 100,
        minWidth: 100,
        cellRenderer: function (params) {
          return (
            <div className="">
              <span
                className={`  ${
                  params.value === "active" ? "is_active" : "in_active"
                }`}
              >
                {params.value === "active" ? "Active" : "Inactive"}
              </span>
            </div>
          );
        },
      },
      {
        headerName: "Created On",
        field: "createdOn",
        width: isMobile ? 190 : 200,
        minWidth: isMobile ? 190 : 200,
        cellRenderer: function (params) {
          return (
            <p className="ag_grid_caps ag_provider_name_cell">
              {params.value === null
                ? "..."
                : moment(new Date(params.value)).format("MM-DD-YYYY  hh:mm A")}
            </p>
          );
        },
      },
      // Hidden columns
      {
        headerName: "Sikka Practice ID",
        field: "sikkaPracticeID",
        width: 100,
        hide: true,
        minWidth: 120,
        cellRenderer: function (params) {
          return <p className="ag_grid_caps">{params.value}</p>;
        },
      },
      {
        headerName: "Organization Id",
        field: "organizationId",
        width: 100,
        minWidth: 100,
        hide: true,
      },
    ],
    [isMobile, handlerOrganizationFilters]
  );

  // Determine if Edit and Actions columns should be shown
  const shouldShowEditColumn = permissions.accessEdit;
  const shouldShowActionsColumn =
    permissions.accessOperatories || permissions.accessProviders;

  // Build final column definitions (similar to Users component)
  const columnDefs = useMemo(() => {
    let finalColumns = [...baseColumnDefs];

    // Add Edit column if permission exists
    if (shouldShowEditColumn) {
      const editColumn = {
        headerName: "Edit",
        field: "",
        filter: false,
        sortable: false,
        floatingFilter: false,
        width: isMobile ? 75 : 70,
        minWidth: isMobile ? 75 : 70,
        cellRenderer: function (params) {
          return (
            <>
              {params?.data?.canEdit && (
                <Tooltip placement="top" title="Edit Clinic">
                  <BiEditAlt
                    className="mx-2 edit_btn ag_edit_clinic_icon"
                    onClick={() => handelEditShow(params)}
                    style={{
                      cursor: "pointer",
                    }}
                  />
                </Tooltip>
              )}
            </>
          );
        },
      };

      // Insert Edit column after Book column (index 1)
      finalColumns.splice(1, 0, editColumn);
    }

    // Add Actions column if permissions exist
    if (shouldShowActionsColumn) {
      finalColumns.push({
        headerName: "Actions",
        width: 230,
        minWidth: 230,
        filter: false,
        sortable: false,
        cellRenderer: ActionsRenderer,
      });
    }

    return finalColumns;
  }, [
    baseColumnDefs,
    shouldShowEditColumn,
    shouldShowActionsColumn,
    ActionsRenderer,
    handelEditShow,
    isMobile,
  ]);

  const defaultColDef = useMemo(
    () => ({
      filter: true,
      sortable: true,
      floatingFilter: true,
      flex: 1,
      resizable: true,
    }),
    []
  );

  // Effects
  useEffect(() => {
    dispatch(fetchOrganizationClinics());
  }, [dispatch]);

  useEffect(() => {
    if (orgId !== "") dispatch(fetchClinicsByOrg(orgId));
  }, [dispatch, orgId]);

  useEffect(() => {
    setRowData(processedRowData);
  }, [processedRowData]);

  // Organization filtering
  useMemo(() => {
    if (locations.state === null) {
      setOrgId("1");
    } else {
      setOrgId(locations.state.id);
    }
  }, [locations]);

  // Handlers
  const handleSearchFrom = async (searchText) => {
    if (searchText === "") {
      setOrgId(0);
    } else {
      setOrgId("");
    }
  };

  const orgOptions =
    organizations &&
    organizations?.map((item) => ({
      id: item.id,
      key: item.id,
      value: `${item.organizationName}`,
    }));

  const onGridReady = (params) => {
    setRowData(processedRowData);
  };

  const onBtnExport = useCallback(() => {
    try {
      if (gridRef.current?.api) {
        dispatch(
          audittrial({
            clinicId: inputFields,
            comment: `Clinics Report downloaded for the period ${startDate} to ${endDate}`,
          })
        );
        const params = {
          fileName: `${inputFieldsValue} Clinics.csv`,
        };
        gridRef.current.api.exportDataAsCsv(params);
      }
    } catch (error) {
      console.error("Export failed:", error);
    }
  }, [inputFieldsValue]);

  const handleAddModal = useCallback(() => {
    setAddModal(true);
  }, []);

  // Loading state for permissions (similar to Users component)
  if (!authData) {
    return (
      <div className="p-3">
        <div className="alert alert-warning">Loading permissions...</div>
      </div>
    );
  }

  return (
    <div className="mt-2">
      {/* Debug info - remove in production */}
      {/* <div className="alert alert-info mb-3">
        <h6>Current Permissions:</h6>
        <div className="row">
          <div className="col-md-3">Create: {permissions.accessCreate ? "✅" : "❌"}</div>
          <div className="col-md-3">Edit: {permissions.accessEdit ? "✅" : "❌"}</div>
          <div className="col-md-3">Operatories: {permissions.accessOperatories ? "✅" : "❌"}</div>
          <div className="col-md-3">Providers: {permissions.accessProviders ? "✅" : "❌"}</div>
        </div>
      </div> */}

      <div className="justify-content-between d-flex button_group_actions">
        <div>
          {permissions.accessCreate ? (
            <Button className="action_btn" onClick={handleAddModal}>
              Add Clinic
            </Button>
          ) : (
            <div></div> // Empty placeholder to maintain layout
          )}

          <Button className="ml-2 action_btn" onClick={() => setGuide(true)}>
            Guide
          </Button>
        </div>

        <div className="d-flex align-items-center">
          {rowData && rowData?.length > 0 && permissions.accessExport && (
            <Button
              onClick={onBtnExport}
              className="d-flex align-items-center phoneButton action_btn"
            >
              Export
              <FaFileDownload className="mx-1" />
            </Button>
          )}
        </div>
      </div>

      <div className="px-3 py-2 shadow-lg rounded bg-light mt-3">
        <Row>
          <Col lg={3}>
            <Form.Label>Organization Name</Form.Label>
            <AutoComplete
              className="FromClass"
              allowClear={true}
              defaultValue={
                locations.state
                  ? locations.state.organizationName
                  : "Affordable Dentist Near Me"
              }
              onSelect={(value, option) => {
                setOrgId(option.id);
              }}
              onSearch={handleSearchFrom}
              autoFocus={true}
              options={orgOptions}
              placeholder="Search Organization"
              filterOption={(inputValue, option) =>
                option.value.toUpperCase().indexOf(inputValue.toUpperCase()) !==
                -1
              }
            />
          </Col>
        </Row>

        {/* Grid container - ALWAYS visible */}
        {isLoadingAllClinics ? (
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
            className="ag-theme-alpine mt-2"
            style={{ height: "80vh", width: "100%" }}
          >
            <AgGridReact
              ref={gridRef}
              rowData={rowData}
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              animateRows={true}
              onGridReady={onGridReady}
              pagination={true}
              paginationPageSize={50}
              debounceVerticalScrollbar={true}
              suppressNoRowsOverlay={false}
              overlayNoRowsTemplate="<span>No clinics found</span>"
            />
          </div>
        )}
      </div>

      {/* Modals - Only render if permissions exist */}
      {permissions.accessEdit && (
        <EditClinics
          showEdit={showEdit}
          setShowEdit={setShowEdit}
          modifyId={modifyId}
          orgId={orgId}
          clinicId={inputFields}
        />
      )}

      <ClinicsModel show={show} dataModel={dataModel} setShow={setShow} />

      {permissions.accessCreate && (
        <AddClinics
          addModal={addModal}
          setAddModal={setAddModal}
          orgId={orgId}
        />
      )}

      <Schedule
        showSchedule={showSchedule}
        setShowSchedule={setShowSchedule}
        dataModel={dataModel}
      />

      <Guide guide={guide} setGuide={setGuide} />
    </div>
  );
};

export default Clinics;
