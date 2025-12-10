import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useMemo,
} from "react";
import { Button } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import { BiEditAlt } from "react-icons/bi";
import { fetchOrganization } from "../../../redux/OrganizationSlice/OrganizationSlice";
// ag grid
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import AddOrganizations from "./AddOrganizations.js";
import { Tooltip } from "antd";
import EditOrganization from "./EditOrganization";
import Skeleton from "react-loading-skeleton";
import { Context } from "../../../components/common/AppCentralisedDataStore.js";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice.js";

const Organizations = () => {
  const navigation = useNavigate();
  const gridRef = useRef();
  const dispatch = useDispatch();
  const isMobile = window.innerWidth <= 768;

  // State management
  const [showEdit, setShowEdit] = useState(false);
  const [show, setShow] = useState(false);
  const [modifyId, setModifyId] = useState(null);
  const [rowData, setRowData] = useState([]);

  // Context
  const { inputFieldsValue, startDate, endDate, inputFields } =
    useContext(Context);

  // Redux selectors
  const { organizations, isLoading } = useSelector(
    (state) => state.organizations
  );
  const { authData } = useSelector((state) => state.OtpSlices);

  // Calculate permissions with proper error handling (similar to Users and Clinics components)
  const permissions = useMemo(() => {
    if (!authData || !Array.isArray(authData)) {
      return {
        accessCreate: false,
        accessEdit: false,
        accessExport: false, // Add export permission if needed
      };
    }

    const perms = {
      accessCreate: authData.includes("/dashboard/organizations/Create"),
      accessEdit: authData.includes("/dashboard/organizations/Edit"),
      accessExport:
        authData.includes("/dashboard/organizations/Export") || true, // Default to true or add specific permission
    };

    return perms;
  }, [authData]);

  // Process row data with error handling and permission injection (similar to Users and Clinics components)
  const processedRowData = useMemo(() => {
    if (!organizations || !Array.isArray(organizations)) {
      return [];
    }

    const processed = organizations.map((org) => ({
      ...org,
      canEdit: permissions.accessEdit,
    }));

    return processed;
  }, [organizations, permissions]);

  // Action handlers with safety checks
  const handlerOrganizationFilters = useCallback(
    (params) => {
      if (!params?.data) return;

      navigation("/dashboard/clinics", { state: params.data });
    },
    [navigation]
  );

  const handelEditShow = useCallback((params) => {
    if (!params?.data) return;

    setShowEdit(true);
    setModifyId(params.data);
  }, []);

  // Actions renderer with safety checks (similar to Users and Clinics components)
  const ActionsRenderer = useCallback(
    (params) => {
      if (!params?.data) return null;

      const { canEdit } = params.data;

      // If no actions are available for this row, return empty div to maintain height
      if (!canEdit) {
        return <div style={{ minHeight: "32px", marginLeft: 20 }}></div>;
      }

      return (
        <div
          className="ag_grid_caps edit_btn ag_edit_org_wrapper"
          style={{
            marginLeft: 20,
            whiteSpace: "nowrap",
          }}
        >
          <Tooltip placement="top" title="Edit Organization">
            <BiEditAlt
              onClick={() => handelEditShow(params)}
              className="ag_edit_org_icon"
              style={{
                fontSize: "1.5rem",
                cursor: "pointer",
              }}
            />
          </Tooltip>
        </div>
      );
    },
    [handelEditShow]
  );

  // Base column definitions
  const baseColumnDefs = useMemo(
    () => [
      {
        headerName: "Organization Name",
        field: "organizationName",
        width: isMobile ? 150 : 300,
        minWidth: isMobile ? 150 : 290,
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
        headerName: "Nexhealth Subdomain",
        field: "nexHealthSubdomain",
        width: isMobile ? 160 : 300,
        minWidth: isMobile ? 160 : 290,
        cellRenderer: function (params) {
          return (
            <p className="ag_grid_caps ag_provider_name_cell">{params.value}</p>
          );
        },
      },
      {
        headerName: "Active",
        field: "active",
        width: 70,
        minWidth: 70,
        cellRenderer: function (params) {
          return (
            <div className="">
              <span
                className={`${
                  params.value ? "status_complete" : "status_broken"
                } startTime ag_active_status_text`}
              >
                {params.data.active ? "Active" : "Inactive"}
              </span>
            </div>
          );
        },
      },
      {
        headerName: "Created On",
        field: "created",
        width: isMobile ? 105 : 90,
        minWidth: isMobile ? 105 : 80,
        cellRenderer: function (params) {
          return (
            <p className="ag_grid_caps ag_provider_name_cell">{params.value}</p>
          );
        },
      },
    ],
    [isMobile, handlerOrganizationFilters]
  );

  // Determine if Actions column should be shown
  const shouldShowActionsColumn = permissions.accessEdit;

  // Build final column definitions (similar to Users and Clinics components)
  const columnDefs = useMemo(() => {
    if (shouldShowActionsColumn) {
      return [
        ...baseColumnDefs,
        {
          headerName: "Actions",
          field: "",
          width: 100,
          filter: false,
          sortable: false,
          minWidth: 90,
          cellRenderer: ActionsRenderer,
        },
      ];
    }
    return baseColumnDefs;
  }, [shouldShowActionsColumn, ActionsRenderer, baseColumnDefs]);

  const defaultColDef = useMemo(
    () => ({
      filter: true,
      sortable: true,
      floatingFilter: true,
      flex: 1,
      resizable: true,
      height: 100,
      minWidth: 100,
    }),
    []
  );

  // Effects
  useEffect(() => {
    dispatch(fetchOrganization());
  }, [dispatch]);

  useEffect(() => {
    setRowData(processedRowData);
  }, [processedRowData]);

  // Handlers
  const onBtnExport = useCallback(() => {
    try {
      if (gridRef.current?.api) {
        dispatch(
          audittrial({
            clinicId: inputFields,
            comment: `Organizations Report downloaded for the period ${startDate} to ${endDate}`,
          })
        );

        const params = {
          fileName: `${inputFieldsValue || "Organizations"} Organizations.csv`,
        };
        gridRef.current.api.exportDataAsCsv(params);
      }
    } catch (error) {
      console.error("Export failed:", error);
    }
  }, [inputFieldsValue]);

  const handleShow = useCallback(() => {
    setShow(true);
  }, []);

  // Loading state for permissions (similar to Users and Clinics components)
  if (!authData) {
    return (
      <div className="p-3">
        <div className="alert alert-warning">Loading permissions...</div>
      </div>
    );
  }

  return (
    <>
      <div className="mt-2">
        <div className="d-flex justify-content-between flex-wrap gap-2">
          {/* Left section - Add Organization button */}
          <div>
            {permissions.accessCreate ? (
              <Button onClick={handleShow} className="custom-add-btn">
                Add Organization
              </Button>
            ) : (
              <div></div> // Empty placeholder to maintain layout
            )}
          </div>

          {/* Right section - Export button */}
          <div>
            {rowData && rowData.length > 0 && permissions.accessExport && (
              <Button
                onClick={onBtnExport}
                className="d-flex align-items-center exportBtn exportbtnorg"
              >
                Export
                <FaFileDownload className="mx-1" />
              </Button>
            )}
          </div>
        </div>

        {/* Grid container - ALWAYS visible */}
        <div className="p-2 shadow-lg bg-white rounded mt-3">
          {isLoading ? (
            <div style={{ height: "80vh", width: "100%" }}>
              <Skeleton
                count={15}
                style={{ height: "2rem" }}
                baseColor="#f7f7f7"
                highlightColor="#D4D4D8"
                width="100%"
              />
            </div>
          ) : (
            <div
              className="ag-theme-alpine mt-4"
              style={{ height: "90vh", width: "100%" }}
            >
              <AgGridReact
                ref={gridRef}
                rowData={rowData}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                animateRows={true}
                pagination={true}
                paginationPageSize={50}
                debounceVerticalScrollbar={true}
                suppressNoRowsOverlay={false}
                overlayNoRowsTemplate="<span>No organizations found</span>"
              />
            </div>
          )}
        </div>
      </div>

      {/* Modals - Only render if permissions exist */}
      {permissions.accessCreate && (
        <AddOrganizations show={show} setShow={setShow} />
      )}

      {permissions.accessEdit && (
        <EditOrganization
          showEdit={showEdit}
          setShowEdit={setShowEdit}
          modifyId={modifyId}
        />
      )}
    </>
  );
};

export default Organizations;
