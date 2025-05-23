import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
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

const Organizations = () => {
  const navigation = useNavigate();
  const gridRef = useRef();
  const dispatch = useDispatch();
  // modal
  const [showEdit, setShowEdit] = useState(false);
  const [show, setShow] = useState(false);
  const [modifyId, setModifyId] = useState(null);
  const [rowData, setRowData] = useState([]);
  const [accessCreate, setAccessCreate] = useState(null);
  const [accessEdit, setAccessEdit] = useState(null);
  const [allData, setAlldata] = useState([]);
  const { inputFieldsValue } = useContext(Context);
  // console.log('allData', allData)
  const { organizations, isLoading } = useSelector(
    (state) => state.organizations
  );

  const { authData } = useSelector((state) => state.OtpSlices);

  const getAppointCreate = () => {
    const matchCreateUrl = authData.includes("/dashboard/organizations/Create");
    setAccessCreate(matchCreateUrl);
  };
  // console.log('organizations', organizations)
  const getAppointEdit = () => {
    const matchEditUrl = authData.includes("/dashboard/organizations/Edit");
    setAccessEdit(matchEditUrl);
  };

  useEffect(() => {
    dispatch(fetchOrganization());
    getAppointCreate();
    getAppointEdit();
  }, []);

  useEffect(() => {
    // gridRef.current.api.setRowData(availabilityList)
    const options = organizations?.map((x) => {
      return {
        ...x,
        accessCreate: accessCreate,
        accessEdit: accessEdit,
      };
    });
    setAlldata(options);
  }, [accessCreate, accessEdit, organizations]);

  const handlerOrganizationFilters = (params) => {
    navigation("/dashboard/clinics", { state: params.data });
  };

  const handelEditShow = (params) => {
    setShowEdit(true);
    setModifyId(params.data);
  };

  const [columnDefs] = useState([
    {
      headerName: "Organization Name",
      field: "organizationName",
      width: 300,
      minWidth: 290,

      cellRenderer: function (params) {
        return (
          <p
            onClick={() => handlerOrganizationFilters(params)}
            className="ag_grid_caps cursors  head_td"
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Nexhealth Subdomain",
      field: "nexHealthSubdomain",
      width: 300,
      minWidth: 290,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps">{params.value}</p>;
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
            {/* new code  */}
            <span
              className={`  ${
                params.value ? "status_complete" : "status_broken"
              } startTime`}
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
      width: 90,
      minWidth: 80,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps">{params.value}</p>;
      },
    },
    {
      headerName: "Actions",
      field: "",
      width: 100,
      filter: false,
      minWidth: 90,
      cellRenderer: function (params) {
        return (
          <div
            className="ag_grid_caps edit_btn"
            style={{
              marginLeft: 20,
              whiteSpace: "nowrap",
            }}
          >
            {params.data.accessEdit && (
              <Tooltip placement="top" title="Edit Organization">
                <BiEditAlt
                  onClick={() => handelEditShow(params)}
                  style={{
                    fontSize: "1.5rem",
                    cursor: "pointer",
                  }}
                />
              </Tooltip>
            )}
            {/* {params.data.active ? (
              <Tooltip placement="top" title="Edit Organization">
                <FiEdit
                  onClick={() => handelEditShow(params)}
                  style={{
                    fontSize: "1.3rem",
                    color: "blue",
                    cursor: "pointer",
                  }}
                />
              </Tooltip>
            ) : (
              <Tooltip placement="top" title="Edit Organization">
                <FiEdit
                  style={{
                    fontSize: "1.3rem",
                    color: "gray",
                    cursor: "pointer",
                  }}
                />
              </Tooltip>
            )} */}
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
    // width: 100,
    height: 100,
    // domLayout: "autoHeight",
    minWidth: 100,
  };

  useEffect(() => {
    setRowData(allData);
  }, [allData]);

  const onBtnExport = useCallback(() => {
    const params = {
      fileName: `${inputFieldsValue} Organizations.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, []);
  const handleShow = () => {
    setShow(true);
  };

  return (
    <>
      <div className="mt-2 ">
        <div className="d-flex justify-content-between flex-wrap gap-2">
          {accessCreate && (
            <Button onClick={handleShow} className="custom-add-btn">
              Add Organization
            </Button>
          )}
          {rowData && rowData.length > 0 && (
            <Button
              onClick={onBtnExport}
              className="d-flex align-items-center exportBtn exportbtnorg"
            >
              Export
              <FaFileDownload className="mx-1" />
            </Button>
          )}
        </div>

        <div className="p-2   shadow-lg  bg-white rounded mt-3">
          {isLoading ? (
            <div style={{ height: "80vh", width: "100%" }}>
              {" "}
              <Skeleton
                count={15}
                style={{ height: "2rem" }}
                baseColor="#f7f7f7"
                highlightColor="#D4D4D8"
                width="100%"
              />
            </div>
          ) : (
            <>
              {/* export excel  */}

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
                  // onGridReady={onGridReady}
                  pagination={true}
                  paginationPageSize={50}
                  debounceVerticalScrollbar={true}
                  // paginationAutoPageSize={true}
                />{" "}
              </div>
            </>
          )}
        </div>
      </div>
      <AddOrganizations show={show} setShow={setShow} />
      <EditOrganization
        showEdit={showEdit}
        setShowEdit={setShowEdit}
        modifyId={modifyId}
      />
    </>
  );
};

export default Organizations;
