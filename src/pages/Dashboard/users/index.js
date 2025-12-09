import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useContext,
  useMemo,
} from "react";
import { Button, Form } from "react-bootstrap";
import UsersModel from "../../../components/common/UsersModel";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { FaFileDownload } from "react-icons/fa";
import { HiOutlineUserAdd } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../../../redux/getUsers/getUsersSlice";
import { BiEditAlt } from "react-icons/bi";
import { AiOutlineAudit } from "react-icons/ai";
import { Select, Tooltip } from "antd";
import EditUser from "./EditUser";
import Skeleton from "react-loading-skeleton";
import { useNavigate } from "react-router-dom";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { fetchRoles } from "../../../redux/roleSlices/GetRolesSlice";
import moment from "moment";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const Users = () => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const { users, isLoading } = useSelector((state) => state.usersList);
  const { authData } = useSelector((state) => state.OtpSlices);
  const { setUserSelected, user, role, inputFields, startDate, endDate } =
    useContext(Context);

  const [modifyId, setModifyId] = useState(null);
  const [showEdit, setShowEdit] = useState(false);
  const [title, setTitle] = useState("");
  const [show, setShow] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("Active");

  // Calculate permissions with proper error handling
  const permissions = useMemo(() => {
    if (!authData || !Array.isArray(authData)) {
      return {
        accessCreate: false,
        accessEdit: false,
        accessUserAudit: false,
      };
    }

    const perms = {
      accessCreate: authData.includes("/dashboard/users/Create"),
      accessEdit: authData.includes("/dashboard/users/Edit"),
      accessUserAudit: authData.includes("/dashboard/UserAudit"),
    };

    return perms;
  }, [authData]);

  // Process row data with error handling
  const rowData = useMemo(() => {
    if (!user || !Array.isArray(user)) {
      return [];
    }

    const filtered = user
      .filter((u) => u && u.active === selectedStatus)
      .map((u) => ({
        ...u,
        canEdit: permissions.accessEdit,
        canViewAudit: permissions.accessUserAudit,
      }));

    return filtered;
  }, [user, selectedStatus, permissions]);

  const AuditTrailView = useCallback(
    (params) => {
      if (params?.data?.id) {
        setUserSelected(params.data.id);
        navigation("/dashboard/users/user-Audit", { state: params.data });
      }
    },
    [setUserSelected, navigation]
  );

  const handelEditShow = useCallback((params) => {
    if (params?.data) {
      setModifyId(params.data);
      setShowEdit(true);
      setTitle("Edit User");
    }
  }, []);

  // Actions renderer with safety checks
  const ActionsRenderer = useCallback(
    (params) => {
      if (!params?.data) return null;

      const { canEdit, canViewAudit } = params.data;

      // If no actions are available for this row, return empty
      if (!canEdit && !canViewAudit) {
        return <div style={{ minHeight: "32px" }}></div>; // Maintain row height
      }

      return (
        <div className="d-flex align-items-center">
          {canEdit && (
            <Tooltip placement="left" title="Edit User">
              <BiEditAlt
                className="mx-2 edit_btn"
                onClick={() => handelEditShow(params)}
                style={{ fontSize: "1.4rem", cursor: "pointer" }}
              />
            </Tooltip>
          )}
          {canViewAudit && (
            <Tooltip placement="right" title="Audit">
              <AiOutlineAudit
                className="mx-2"
                onClick={() => AuditTrailView(params)}
                style={{
                  fontSize: "1.4rem",
                  cursor: "pointer",
                  color: "#00CBE6",
                }}
              />
            </Tooltip>
          )}
        </div>
      );
    },
    [handelEditShow, AuditTrailView]
  );

  // Base column definitions
  const baseColumnDefs = useMemo(
    () => [
      { headerName: "Name", field: "firstName", minWidth: 150 },
      { headerName: "Email", field: "email", minWidth: 280 },
      { headerName: "Phone Number", field: "phoneNumber", minWidth: 150 },
      { headerName: "Username", field: "userName", minWidth: 280 },
      { headerName: "Role", field: "roleName", minWidth: 150 },
      { headerName: "Created On", field: "createdOn", minWidth: 150 },
      {
        headerName: "Last Active Date",
        field: "lastActiveOn",
        minWidth: 200,
        cellRenderer: (params) =>
          params.value
            ? moment(new Date(params.value)).format("MM-DD-YYYY h:mm:ss A")
            : "Never",
      },
      {
        headerName: "Status",
        field: "active",
        filter: "agTextColumnFilter",
        filterParams: { defaultOption: "startsWith" },
        minWidth: 140,
        cellRenderer: (params) => (
          <span
            className={
              params.value === "Active" ? "status_complete" : "status_broken"
            }
          >
            {params.value}
          </span>
        ),
      },
    ],
    []
  );

  // Determine if Actions column should be shown
  const shouldShowActionsColumn =
    permissions.accessEdit || permissions.accessUserAudit;

  // Build final column definitions
  const columnDefs = useMemo(() => {
    if (shouldShowActionsColumn) {
      return [
        {
          headerName: "Actions",
          field: "actions",
          width: 150,
          minWidth: 150,
          maxWidth: 150,
          filter: false,
          sortable: false,
          cellRenderer: ActionsRenderer,
        },
        ...baseColumnDefs,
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
      minWidth: 100,
    }),
    []
  );

  const onBtnExport = useCallback(() => {
    try {
      if (gridRef.current?.api) {
        dispatch(
          audittrial({
            clinicId: inputFields,
            comment: `Collection Report downloaded for the period ${startDate} to ${endDate}`,
          })
        );
        gridRef.current.api.exportDataAsCsv({ fileName: "Users.csv" });
      }
    } catch (error) {
      console.error("Export failed:", error);
    }
  }, []);

  const statusOptions = [
    { label: "Active", value: "Active" },
    { label: "Inactive", value: "Inactive" },
  ];

  return (
    <div>
      {/* Debug info - remove in production */}

      <div className="d-flex justify-content-between align-items-center">
        {/* Left section - Add User button */}
        <div>
          {permissions.accessCreate ? (
            <Button
              onClick={() => setShow(true)}
              className="d-flex align-items-center"
            >
              <HiOutlineUserAdd className="mr-1" />
              <span>Add User</span>
            </Button>
          ) : (
            <div></div> // Empty placeholder to maintain layout
          )}
        </div>

        {/* Right section - Status filter and Export */}
        <div className="d-flex align-items-center toolbar-actions">
          <div className="toolbar-select me-2">
            <Form.Label className="mb-0 me-1">
              <span className="d-none d-sm-inline">Select Status</span>
              <span className="d-inline d-sm-none">Status</span>
            </Form.Label>

            <Select
              value={selectedStatus}
              onChange={setSelectedStatus}
              options={statusOptions}
              placeholder="Status"
              className="status-select"
              popupMatchSelectWidth={false}
            />
          </div>
          <Button onClick={onBtnExport} className="exportBtn">
            Export <FaFileDownload className="mx-1" />
          </Button>
        </div>
      </div>

      {/* Grid container - ALWAYS visible */}
      <div className="p-3 shadow-lg bg-light rounded mt-3">
        {isLoading ? (
          <Skeleton
            count={15}
            style={{ height: "2rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        ) : (
          <div
            className="ag-theme-alpine"
            style={{ height: "90vh", width: "100%" }}
          >
            <AgGridReact
              ref={gridRef}
              rowData={rowData}
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              pagination={true}
              paginationPageSize={50}
              suppressNoRowsOverlay={false}
              overlayNoRowsTemplate={`<span>No users found with status: ${selectedStatus}</span>`}
            />
          </div>
        )}
      </div>

      {/* Modals - Only render if permissions exist */}
      {permissions.accessCreate && <UsersModel show={show} setShow={setShow} />}

      {permissions.accessEdit && (
        <EditUser
          showEdit={showEdit}
          setShowEdit={setShowEdit}
          modifyId={modifyId}
          title={title}
          user={user}
        />
      )}
    </div>
  );
};

export default Users;
