import React, { useCallback, useEffect, useRef, useState } from "react";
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
import { useMemo } from "react";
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
import { useContext } from "react";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import Guide from "./Guide";

const Clinics = () => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const navigation = useNavigate();
  const locations = useLocation();
  // autocomplete
  const [orgId, setOrgId] = useState(0);
  const [modifyId, setModifyId] = useState(null);
  const [showEdit, setShowEdit] = useState(false);
  const [dataModel, setDataModel] = useState([]);
  const [addModal, setAddModal] = useState(false);
  const [show, setShow] = useState(false);
  const [rowData, setRowData] = useState([]);
  const [showSchedule, setShowSchedule] = useState(false);
  const [allData, setAlldata] = useState([]);
  const [guide, setGuide] = useState(false);
  const { allClinics, isLoadingAllClinics } = useSelector(
    (state) => state.clinics
  );
  const { setInputFields, setInputFieldsValue, inputFieldsValue, inputFields } =
    useContext(Context);
  const { organizations } = useSelector((state) => state.organizations);
  const { authData } = useSelector((state) => state.OtpSlices);
  const [pageVisibility, setPageVisibility] = useState({
    accessCreate: true,
    accessEdit: true,
    accessOperatories: true,
    accessProviders: true,
  });
  // console.log("allClinics",allClinics);
  const updatePageVisibility = () => {
    // Mapping of page keys to their respective URLs in authData
    const pageURLs = {
      accessCreate: "/dashboard/clinics/Create",
      accessEdit: "/dashboard/clinics/Edit",
      accessOperatories: "/dashboard/clinics/operatories",
      accessProviders: "/dashboard/clinics/providers",
    };

    // Create a new visibility object based on authData
    const newVisibility = Object.keys(pageVisibility).reduce((acc, key) => {
      acc[key] = authData.includes(pageURLs[key]);
      return acc;
    }, {});

    setPageVisibility(newVisibility);
  };

  useEffect(() => {
    // gridRef.current.api.setRowData(availabilityList)
    const options = allClinics?.map((x) => {
      return {
        ...x,
        accessCreate: pageVisibility.accessCreate,
        accessEdit: pageVisibility.accessEdit,
        accessOperatories: pageVisibility.accessOperatories,
        accessProviders: pageVisibility.accessProviders,
        // accessSync: accessSync,
        // accessAvailability: accessAvailability
      };
    });
    setAlldata(options);
  }, [
    pageVisibility.accessCreate,
    pageVisibility.accessEdit,
    pageVisibility.accessOperatories,
    pageVisibility.accessProviders,
    allClinics,
  ]);

  useEffect(() => {
    dispatch(fetchOrganizationClinics());
    updatePageVisibility();
  }, []);
  // console.log("allData",allData);

  // autocomplete seARCH
  useEffect(() => {
    if (orgId !== "") dispatch(fetchClinicsByOrg(orgId));
  }, [dispatch, orgId]);

  const handleSearchFrom = async (searchText) => {
    if (searchText === "") {
      setOrgId(0);
      // dispatch(fetchClinicsByOrg(" "));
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
  //  END autocomplete
  const handleShow = (params, title) => {
    // console.log("params.data", params);
    if (title === "Operatory") {
      dispatch(fetchOperatoriesforClinic(params?.data?.id));
    } else {
      dispatch(fetchProvidersClinic(params?.data?.id));
    }
    setShow(true);
    setDataModel({ ...params?.data, title });
  };
  // appointments filtering
  const handlerOrganizationFilters = (params) => {
    setInputFields(params?.data?.id);
    setInputFieldsValue(params?.data?.clinicName);
    navigation("/dashboard/appointments", { state: params?.data });
  };

  const viewSchedule = (params) => {
    setDataModel(params?.data);
    setShowSchedule(true);
  };

  const handelEditShow = (params) => {
    // console.log('params', params?.data)
    setShowEdit(true);
    setModifyId(params?.data);
  };
  const isMobile = window.innerWidth <= 768;
  const [columnDefs] = useState([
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
            {params?.data?.accessEdit && (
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
    {
      headerName: "Phone Number",
      field: "phoneNumber",
      width: isMobile ? 140 : 100,
      minWidth: isMobile ? 140 : 130,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps ag_provider_name_cell">{params.value} </p>
        );
      },
    },
    {
      headerName: "Url",
      field: "redirectionUrlOnAppointment",
      width: isMobile ? 280 : 360,
      minWidth: isMobile ? 270 : 350,

      cellRenderer: function (params) {
        // console.log('params :>> ', params);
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
    {
      headerName: "Actions",
      width: 230,
      minWidth: 230,
      filter: false,
      cellRenderer: function (params) {
        let title;
        return (
          <div
            style={{ marginTop: "3px" }}
            className="d-flex align-items-center actions_ag_grid ag_view_actions"
          >
            {params?.data?.accessOperatories && (
              <Tooltip placement="left" title="View Operatories">
                <Button
                  onClick={() => handleShow(params, (title = "Operatory"))}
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

            {params?.data?.accessProviders && (
              <Tooltip placement="top" title="View Providers">
                <Button
                  onClick={() => handleShow(params, (title = "Provider"))}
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
  };
  // organization filtering
  // console.log('locations.state', locations.state)
  useMemo(() => {
    if (locations.state === null) {
      setOrgId("1");
    } else {
      setOrgId(locations.state.id);
    }
  }, [locations]);

  // let gridApi;
  useEffect(() => {
    setRowData(allData);
  }, [allData]);

  const onGridReady = (params) => {
    setRowData(allData);
    // gridApi = params.api;
  };
  const onBtnExport = useCallback(() => {
    const params = {
      fileName: `${inputFieldsValue} Clinics.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  const handleAddModal = () => {
    setAddModal(true);
  };

  return (
    <div className=" mt-2">
      <div className="justify-content-between d-flex button_group_actions">
        <div>
          {pageVisibility.accessCreate && (
            <Button className="action_btn" onClick={handleAddModal}>
              Add Clinic
            </Button>
          )}
          <Button className="ml-2 action_btn" onClick={() => setGuide(true)}>
            Guide
          </Button>
        </div>

        {rowData && rowData?.length > 0 && (
          <Button
            onClick={onBtnExport}
            className="d-flex align-items-center phoneButton action_btn"
          >
            Export
            <FaFileDownload className="mx-1" />
          </Button>
        )}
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
                // setInputFieldOrg(option.id);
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
        {/* export excel  */}
        <div className="d-flex align-items-center  justify-content-between align-items-center"></div>
        {isLoadingAllClinics ? (
          <div className="mt-2" style={{ height: "80vh", width: "100%" }}>
            {" "}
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
            {/* {syncLoading && <Loader mb={"200px"} />} */}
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
              // paginationAutoPageSize={true}
            />
          </div>
        )}
      </div>
      <EditClinics
        showEdit={showEdit}
        setShowEdit={setShowEdit}
        modifyId={modifyId}
        orgId={orgId}
        clinicId={inputFields}
      />
      <ClinicsModel show={show} dataModel={dataModel} setShow={setShow} />
      <AddClinics addModal={addModal} setAddModal={setAddModal} orgId={orgId} />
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
