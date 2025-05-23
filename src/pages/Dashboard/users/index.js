import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useContext,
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

const Users = () => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const { users, isLoading } = useSelector((state) => state.usersList);
  const { authData } = useSelector((state) => state.OtpSlices);
  const { setUserSelected } = useContext(Context);

  const [modifyId, setModifyId] = useState(null);
  const [showEdit, setShowEdit] = useState(false);
  const [title, setTitle] = useState("");
  const [show, setShow] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState("Active");
  const [rowData, setRowData] = useState([]);

  const [pageVisibility, setPageVisibility] = useState({
    accessCreate: true,
    accessEdit: true,
    accessUserAudit: true,
  });

  // Map authData permissions to page visibility
  const updatePageVisibility = () => {
    const pageURLs = {
      accessCreate: "/dashboard/users/Create",
      accessEdit: "/dashboard/users/Edit",
      accessUserAudit: "/dashboard/UserAudit",
    };

    setPageVisibility((prev) =>
      Object.keys(prev).reduce((acc, key) => {
        acc[key] = authData.includes(pageURLs[key]);
        return acc;
      }, {})
    );
  };

  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchRoles());
    updatePageVisibility();
  }, [dispatch, authData]);

  // Filter users based on selected status
  useEffect(() => {
    const filteredUsers = users
      ?.filter((user) => user.active === selectedStatus)
      .map((user) => ({
        ...user,
        accessCreate: pageVisibility.accessCreate,
        accessEdit: pageVisibility.accessEdit,
        accessUserAudit: pageVisibility.accessUserAudit,
      }));

    setRowData(filteredUsers);
  }, [users, selectedStatus, pageVisibility]);

  const AuditTrailView = (params) => {
    setUserSelected(params.data.id);
    navigation("/dashboard/users/user-Audit", { state: params.data });
  };

  const handelEditShow = (params) => {
    setModifyId(params.data);
    setShowEdit(true);
    setTitle("Edit User");
  };

  const columnDefs = [
    {
      headerName: "Actions",
      field: "",
      width: 100,
      minWidth: 150,
      filter: false,
      cellRenderer: (params) => (
        <div>
          {params.data.accessEdit && (
            <Tooltip placement="left" title="Edit User">
              <BiEditAlt
                className="mx-2 edit_btn"
                onClick={() => handelEditShow(params)}
                style={{ fontSize: "1.4rem", cursor: "pointer" }}
              />
            </Tooltip>
          )}
          {params.data.accessUserAudit && (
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
      ),
    },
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
        moment(new Date(params.value)).format("MM-DD-YYYY h:mm:ss A"),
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
  ];

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    minWidth: 100,
  };

  const onBtnExport = useCallback(() => {
    gridRef.current.api.exportDataAsCsv({ fileName: "Users.csv" });
  }, []);

  const statusOptions = [
    { label: "Active", value: "Active" },
    { label: "Inactive", value: "Inactive" },
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mt-2">
        {pageVisibility.accessCreate && (
          <Button
            onClick={() => setShow(true)}
            className="d-flex align-items-center"
          >
            <HiOutlineUserAdd className="mr-1" />
            <span> Add User</span>
          </Button>
        )}

        <div className="d-flex justify-content-end align-items-center mt-2">
          <div className="d-flex align-items-center gap-3">
            <Form.Group className="d-flex align-items-center filter-item">
              <Form.Label style={{ marginRight: "10px", marginBottom: "2px" }}>
                Select Status
              </Form.Label>
              <Select
                value={selectedStatus}
                style={{ width: "120px", marginRight: "10px" }}
                onChange={setSelectedStatus}
                options={statusOptions}
                placeholder="Select Status"
                dropdownStyle={{ width: "120px" }}
                popupMatchSelectWidth={false}
              />
            </Form.Group>

            {rowData.length > 0 && (
              <Button
                onClick={onBtnExport}
                className="d-flex exportBtn align-items-center"
              >
                Export <FaFileDownload className="mx-1" />
              </Button>
            )}
          </div>
        </div>
      </div>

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
              pagination
            />
          </div>
        )}
      </div>

      <UsersModel show={show} setShow={setShow} />
      <EditUser
        showEdit={showEdit}
        setShowEdit={setShowEdit}
        modifyId={modifyId}
        title={title}
      />
    </div>
  );
};

export default Users;
