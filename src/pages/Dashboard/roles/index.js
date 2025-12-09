import { Tooltip } from "antd";
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "react-bootstrap";
import { BiEditAlt } from "react-icons/bi";
import { MdAccessibility } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { fetchRoles } from "../../../redux/roleSlices/GetRolesSlice";
import { useNavigate } from "react-router-dom";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import AddRoles from "./AddRoles";
import EditRoles from "./EditRoles";
import Skeleton from "react-loading-skeleton";
// import DeleteRoles from "./DeleteRoles";
import { FaFileDownload } from "react-icons/fa";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

// const userList = [
//   { id: 1, userName: "Super Admin" },
//   { id: 2, userName: "Admin" },
// ];
const Roles = () => {
  const navigation = useNavigate();
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  //  modal
  const { roles, inputFields, startDate, endDate } = useContext(Context);
  const [addRolesShow, setAddRolesShow] = useState(false);
  const [editRolesShow, setEditRolesShow] = useState(false);
  const [modify, setModify] = useState({});
  // const [showDelete, setShowDelete] = useState(false);
  // const [deleteParams, setDeleteParams] = useState({});
  const [allData, setAlldata] = useState([]);
  const { isLoading } = useSelector((state) => state.rolesList);
  // console.log("roles", roles);
  const { authData } = useSelector((state) => state.OtpSlices);

  const roleAccessView = (params) => {
    // console.log('userData', userData)
    navigation("/dashboard/roles/role-Access", { state: params.data });
  };

  const [pageVisibility, setPageVisibility] = useState({
    accessCreate: true,
    accessEdit: true,
    accessAccess: true,
  });

  const updatePageVisibility = () => {
    // Mapping of page keys to their respective URLs in authData
    const pageURLs = {
      accessCreate: "/dashboard/roles/Create",
      accessEdit: "/dashboard/roles/Edit",
      accessAccess: "/dashboard/roles/Access",
    };

    // Create a new visibility object based on authData
    const newVisibility = Object.keys(pageVisibility).reduce((acc, key) => {
      acc[key] = authData.includes(pageURLs[key]);
      return acc;
    }, {});

    // Update state with the new visibility
    setPageVisibility(newVisibility);
  };

  useEffect(() => {
    // dispatch(fetchRoles());
    updatePageVisibility();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authData, dispatch]);

  const handelEditShow = (params) => {
    setModify(params.data);
    setEditRolesShow(true);
  };

  useEffect(() => {
    // gridRef.current.api.setRowData(availabilityList)
    const options = roles?.map((x) => {
      return {
        ...x,
        accessAccess: pageVisibility.accessAccess,
        accessEdit: pageVisibility.accessEdit,
        accessCreate: pageVisibility.accessCreate,
      };
    });
    setAlldata(options);
  }, [
    pageVisibility.accessAccess,
    pageVisibility.accessEdit,
    pageVisibility.accessCreate,
    roles,
  ]);

  /**
   *
   * @param {user object  } params
   */
  // const handelDeleteRoles = async (params) => {
  //   setShowDelete(true);
  //   setDeleteParams(params.data.normalizedName);
  // };

  const [columnDefs] = useState([
    // {
    //   headerName: "Id",
    //   field: "",
    //   width: 100,
    //   minWidth: 100,
    //   cellRenderer: function (params) {
    //     return <p>{params.data.id}</p>;
    //   },
    // },
    {
      headerName: "Roles",
      field: "name",
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors head_td ">{params.value}</p>;
      },
    },
    {
      headerName: "Actions",
      width: 100,
      minWidth: 200,
      filter: false,
      cellRenderer: function (params) {
        return (
          <div className="d-flex align-items-center mt-2 actions_ag_grid">
            {params.data.accessAccess && (
              <Tooltip placement="left" title="Access">
                <MdAccessibility
                  className="mx-2 edit_btn"
                  onClick={() => roleAccessView(params)}
                  style={{
                    fontSize: "1.4rem",
                    cursor: "pointer",
                  }}
                />
              </Tooltip>
            )}
            {params.data.accessEdit && (
              <Tooltip placement="right" title="Edit Role">
                <BiEditAlt
                  className="mx-2 edit_btn"
                  onClick={() => handelEditShow(params)}
                  style={{
                    fontSize: "1.4rem",
                    cursor: "pointer",
                  }}
                />
              </Tooltip>
            )}
          </div>
        );
      },
    },
  ]);
  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
  };
  // console.log('allData', allData)

  useEffect(() => {
    setRowData(allData);
  }, [allData]);

  const onGridReady = (params) => {
    setRowData(allData);
    // setGridApi(params);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Role Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: ` Roles.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, []);

  return (
    <div>
      <div className="justify-content-between mt-3 d-flex">
        {pageVisibility.accessCreate && (
          <Button
            onClick={() => setAddRolesShow(!addRolesShow)}
            className="d-flex align-items-center"
          >
            {" "}
            Add Role{" "}
          </Button>
        )}
        {rowData && rowData.length > 0 && (
          <Button
            onClick={onBtnExport}
            className="d-flex exportBtn align-items-center "
          >
            Export
            <FaFileDownload className="mx-1" />
          </Button>
        )}
      </div>
      <div className="bg-white p-2 mt-2 rounded shadow ">
        {isLoading ? (
          <div style={{ height: "80vh", width: "100%" }}>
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
            className="ag-theme-alpine mt-4"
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

              // paginationAutoPageSize={true}
            />
          </div>
        )}
      </div>
      <AddRoles addRolesShow={addRolesShow} setAddRolesShow={setAddRolesShow} />
      <EditRoles
        editRolesShow={editRolesShow}
        setEditRolesShow={setEditRolesShow}
        modify={modify}
      />
      {/* <DeleteRoles showDelete={showDelete} setShowDelete={setShowDelete} deleteParams={deleteParams} /> */}
    </div>
  );
};

export default Roles;
