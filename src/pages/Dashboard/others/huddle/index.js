import { Dropdown, Menu, Popover, Select } from "antd";
import React, { useRef, useState } from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import { TbFileDollar } from "react-icons/tb";
import { FaTeeth } from "react-icons/fa";
import { HiUserGroup } from "react-icons/hi";
import { BsThreeDots } from "react-icons/bs";
import { BsBullseye } from "react-icons/bs";
import FilterDashboard from "../../dashboardHome/FilterDashboard";
import { FaUserAlt, FaFilter } from "react-icons/fa";

import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

const { Option } = Select;
const Huddle = () => {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [filterShow, setFilterShow] = useState(false);
  const [columnDefs] = useState([
    {
      headerName: "Time",
      field: "firstName",
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors head_td ">
            {params.value} {params.data.lastName}
          </p>
        );
      },
    },
    {
      headerName: "Patient",
      field: "lastName",
      width: 100,
      minWidth: 150,
      //   cellRenderer: function (params) {
      //     return <p className="  ">{params.value}</p>;
      //   },
    },
    {
      headerName: "$$",
      field: "email",
      width: 100,
      minWidth: 80,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Codes",
      field: "DOB",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },

    {
      headerName: "Tx",
      field: "address",
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    {
      headerName: "Unscheduled Family",
      field: "city",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Balance ",
      field: "zipCode",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Next Recall",
      field: "zipCode",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
  ]);

  //   patientsBirthday
  const [patientsBirthday] = useState([
    {
      headerName: "Patient",
      field: "firstName",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors head_td ">
            {params.value} {params.data.lastName}
          </p>
        );
      },
    },
    {
      headerName: "Birthday",
      field: "lastName",
      width: 100,
      minWidth: 150,
      //   cellRenderer: function (params) {
      //     return <p className="  ">{params.value}</p>;
      //   },
    },
    {
      headerName: "When",
      field: "email",
      width: 100,
      minWidth: 80,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
  ]);
  //   patientsScheduled
  const [patientsScheduled] = useState([
    {
      headerName: "Patient",
      field: "firstName",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors head_td ">
            {params.value} {params.data.lastName}
          </p>
        );
      },
    },
    {
      headerName: "Source",
      field: "lastName",
      width: 100,
      minWidth: 150,
      //   cellRenderer: function (params) {
      //     return <p className="  ">{params.value}</p>;
      //   },
    },
    {
      headerName: "Insurance",
      field: "email",
      width: 100,
      minWidth: 80,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Provider",
      field: "email",
      width: 100,
      minWidth: 80,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
  ]);

  //patientsReferring
  const [patientsReferring] = useState([
    {
      headerName: "Patient",
      field: "firstName",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors head_td ">
            {params.value} {params.data.lastName}
          </p>
        );
      },
    },
    {
      headerName: "All #",
      field: "lastName",
      width: 100,
      minWidth: 150,
      //   cellRenderer: function (params) {
      //     return <p className="  ">{params.value}</p>;
      //   },
    },
    {
      headerName: "1 Yr #",
      field: "email",
      width: 100,
      minWidth: 80,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Pts Refered Last 1Yr",
      field: "email",
      width: 100,
      minWidth: 80,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
  ]);
  //patientsIncomplete
  const [patientsIncomplete] = useState([
    {
      headerName: "Patient",
      field: "firstName",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors head_td ">
            {params.value} {params.data.lastName}
          </p>
        );
      },
    },
    {
      headerName: "Cell Phone",
      field: "lastName",
      width: 100,
      minWidth: 150,
      //   cellRenderer: function (params) {
      //     return <p className="  ">{params.value}</p>;
      //   },
    },
    {
      headerName: "Home Phone",
      field: "email",
      width: 100,
      minWidth: 80,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Email",
      field: "email",
      width: 100,
      minWidth: 80,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Referral",
      field: "email",
      width: 100,
      minWidth: 80,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
  ]);
  const defaultColDef = {
    //  filter: true,
    //  sortable: true,
    //  floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
  };

  const onGridReady = (params) => {
    // gridApi = params.api;
    setRowData([]);
  };
  return (
    <>
      <Container className="mt-2">
        <FilterDashboard />
        {/* 1st section ********************************************************** */}
        {/* <div className="mt-3">
          <h6>Today's Numbers</h6>
          <Row className="justify-content-center mt-3">
            <Col lg={3} md={6} className="">
              <div className="p-3 mb-4  justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                <div className="w-100">
                  <div className="d-flex justify-content-end">
                    <Dropdown
                      placement="topRight"
                      arrow
                      trigger={["click"]}
                      overlay={() => (
                        <Menu
                          items={[
                            { label: <span>Set Goal</span>, key: "0" },
                            { label: <span>Add to Home Page</span>, key: "1" },
                            { label: <span>Show Detail Panel</span>, key: "3" },
                            {
                              label: (
                                <Popover
                                  placement="bottomLeft"
                                  content={
                                    <p>
                                      Total data for the time range being viewed
                                    </p>
                                  }
                                  trigger="click"
                                  style={{ zIndex: "9999999" }}
                                >
                                  <span>Help</span>
                                </Popover>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color cursors" />
                    </Dropdown>
                  </div>
                  <BsBullseye
                    className="clock_icon dash_icon"
                    style={{ fontSize: "1.2rem" }}
                  />
                  <div className="details mt-2">
                    <p className=" text_color ">Leads Generated</p>
                    <div className="">
                      <small className="text_color">$</small>
                      <span className="font_bold">xxx</span>
                    </div>
                  </div>
                  {/* <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                  Today
                </small> */}
        {/* </div>
              </div>
            </Col>
            <Col lg={3} md={6} className="">
              <div className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                <div className="w-100">
                  <div className="d-flex justify-content-end">
                    <Dropdown
                      placement="topRight"
                      arrow
                      trigger={["click"]}
                      overlay={() => (
                        <Menu
                          items={[
                            { label: <span>Set Goal</span>, key: "0" },
                            { label: <span>Add to Home Page</span>, key: "1" },
                            { label: <span>Show Detail Panel</span>, key: "3" },
                            {
                              label: (
                                <Popover
                                  placement="bottomLeft"
                                  content={
                                    <p>
                                      Total data for the time range being viewed
                                    </p>
                                  }
                                  trigger="click"
                                  style={{ zIndex: "9999999" }}
                                >
                                  <span>Help</span>
                                </Popover>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color cursors" />
                    </Dropdown>
                  </div>
                  <TbFileDollar
                    className="cal_icon dash_icon"
                    style={{ fontSize: "1.2rem" }}
                  />
                  <div className="details mt-2">
                    <p className=" text_color ">Patients Scheduled</p>
                    <div className="">
                      <small className="text_color">$</small>
                      <span className="font_bold">xxx</span>
                    </div>
                  </div> */}
        {/* <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                  Today
                </small> */}
        {/* </div>
              </div>
            </Col>
            <Col lg={3} md={6} className="">
              <div className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius border_radius">
                <div className="w-100">
                  <div className="d-flex justify-content-end">
                    <Dropdown
                      placement="topRight"
                      arrow
                      trigger={["click"]}
                      overlay={() => (
                        <Menu
                          items={[
                            { label: <span>Set Goal</span>, key: "0" },
                            { label: <span>Add to Home Page</span>, key: "1" },
                            { label: <span>Show Detail Panel</span>, key: "3" },
                            {
                              label: (
                                <Popover
                                  placement="bottomLeft"
                                  content={
                                    <p>
                                      Total data for the time range being viewed
                                    </p>
                                  }
                                  trigger="click"
                                  style={{ zIndex: "9999999" }}
                                >
                                  <span>Help</span>
                                </Popover>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color cursors" />
                    </Dropdown>
                  </div>
                  <FaTeeth className="dash_icon  dollar_icon " />
                  <div className="details mt-2">
                    <p className=" text_color ">Appointments Completed</p>
                    <div className="">
                      <small className="text_color">$</small>
                      <span className="font_bold">xxx</span>
                    </div>
                  </div>
                  {/* <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                  Today
                </small> */}
        {/* </div>
              </div>
            </Col>
            <Col lg={3} md={6} className="">
              <div className="p-3 mb-4   justify-content-center  text-center shadow-sm bg-white d-flex border_radius">
                <div className="w-100">
                  <div className="d-flex justify-content-end">
                    <Dropdown
                      placement="topRight"
                      arrow
                      trigger={["click"]}
                      overlay={() => (
                        <Menu
                          items={[
                            { label: <span>Set Goal</span>, key: "0" },
                            { label: <span>Add to Home Page</span>, key: "1" },
                            { label: <span>Show Detail Panel</span>, key: "3" },
                            {
                              label: (
                                <Popover
                                  placement="bottomLeft"
                                  content={
                                    <p>
                                      Total data for the time range being viewed
                                    </p>
                                  }
                                  trigger="click"
                                  style={{ zIndex: "9999999" }}
                                >
                                  <span>Help</span>
                                </Popover>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color cursors" />
                    </Dropdown>
                  </div>
                  <HiUserGroup className="dash_icon user_icon " />
                  <div className="details mt-2">
                    <p className=" text_color ">Patient Production</p>
                    <div className="">
                      <small className="text_color">$</small>
                      <span className="font_bold">xxx</span>
                    </div>
                  </div>
                  {/* <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                  Today
                </small> */}
        {/* </div>
              </div>
            </Col>
          </Row>
        </div>  */}
        {/* 2nd section ********************************************************** */}
        {/* <div>
          <h5>Scheduled for Doctors</h5>
          <Card className="mt-3 p-3 rounded_md shadow-md">
            <Row>
              <Col lg={3} className="d-flex justify-content-between">
                <div>
                  <h6 className="text-secondary">Scheduled</h6>
                  <p className="text-secondary">
                    $<span>0</span>
                  </p>
                </div>
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" }, {
                          label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                            <span>Help</span>
                          </Popover>, key: "4"
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </Col>
              <Col lg={3} className="d-flex justify-content-between">
                <div>
                  <h6 className="text-secondary">Patients Scheduled</h6>
                  <p className="text-secondary">
                    $<span>0</span>
                  </p>
                </div>
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" }, {
                          label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                            <span>Help</span>
                          </Popover>, key: "4"
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </Col>
              <Col lg={3} className="d-flex justify-content-between">
                <div>
                  <h6 className="text-secondary">New Patients Scheduled</h6>
                  <p className="text-secondary">
                    $<span>0</span>
                  </p>
                </div>
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" }, {
                          label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                            <span>Help</span>
                          </Popover>, key: "4"
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </Col>
              <Col lg={3} className="d-flex justify-content-between">
                <div>
                  <h6 className="text-secondary">Available Units</h6>
                  <p className="text-secondary">
                    $<span>0</span>
                  </p>
                </div>
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" }, {
                          label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                            <span>Help</span>
                          </Popover>, key: "4"
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </Col>
            </Row>
            {/* Doctors  */}
        {/* <div className="d-flex  align-items-center text-secondary">
              <FaUserAlt className="mr-1 " /> <span>Doctor</span>
            </div>
            <div className="mt-2 d-flex align-items-center  justify-content-between">
              <h6 className="text-secondary">Appointments Scheduled</h6>
              <Dropdown
                placement="topRight"
                arrow
                trigger={["click"]}
                overlay={() => (
                  <Menu
                    items={[
                      { label: <span>Set Goal</span>, key: "0" },
                      { label: <span>Add to Home Page</span>, key: "1" },
                      { label: <span>Show Detail Panel</span>, key: "3" }, {
                        label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                          <span>Help</span>
                        </Popover>, key: "4"
                      },
                    ]}
                  />
                )}
              >
                <BsThreeDots className="text_color cursors" />
              </Dropdown>
            </div>
            {/* ag grid  */}
        {/* <div>
              <div className="d-flex justify-content-between align-items-center">
                <div
                  onClick={() => setFilterShow(!filterShow)}
                  className="border rounded_md  cursors font-wight-bold px-3 py-1"
                >
                  <FaFilter /> Filter
                </div>

                <div>
                  <input
                    className="filter_search border-0 px-2 py-1 rounded_md"
                    type="text"
                    placeholder="Search "
                  />
                </div>
              </div>
              {filterShow && (
                <div className="filter_show mt-2 mx-5">
                  <Select
                    className="rounded_md"
                    defaultValue="Open"
                    placeholder="Select Status"
                    style={{
                      width: 120,
                    }}
                  //  onChange={handleChange}
                  >
                    <Option value="Open">Open</Option>
                    <Option value="Completed">Completed</Option>
                  </Select>
                </div>
              )}
              <div
                className="ag-theme-alpine mt-4"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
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
            </div>
          </Card>
        </div>   */}
        {/* 3rd section ********************************************************** */}
        {/* <div className="my-4">
          <h6>Scheduled for Hygienists</h6>
          <Card className="mt-3 p-3 rounded_md shadow-md">
            <Row>
              <Col lg={3} className="d-flex justify-content-between">
                <div>
                  <p className="text-secondary">Scheduled</p>
                  <p className="text-secondary">
                    $<span>0</span>
                  </p>
                </div>
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" }, {
                          label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                            <span>Help</span>
                          </Popover>, key: "4"
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </Col>
              <Col lg={3} className="d-flex justify-content-between">
                <div>
                  <p className="text-secondary">Patients Scheduled</p>
                  <p className="text-secondary">
                    $<span>0</span>
                  </p>
                </div>
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" }, {
                          label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                            <span>Help</span>
                          </Popover>, key: "4"
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </Col>
              <Col lg={3} className="d-flex justify-content-between">
                <div>
                  <p className="text-secondary">New Patients Scheduled</p>
                  <p className="text-secondary">
                    $<span>0</span>
                  </p>
                </div>
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" }, {
                          label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                            <span>Help</span>
                          </Popover>, key: "4"
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </Col>
              <Col lg={3} className="d-flex justify-content-between">
                <div>
                  <p className="text-secondary">Available Units</p>
                  <p className="text-secondary">
                    $<span>0</span>
                  </p>
                </div>
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" }, {
                          label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                            <span>Help</span>
                          </Popover>, key: "4"
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </Col>
            </Row>
            {/* Doctors  */}
        {/* <div className="d-flex  align-items-center text-secondary">
              <FaUserAlt className="mr-1 " /> <span>Hygienist</span>
            </div> */}
        {/* <div className="mt-2 d-flex align-items-center  justify-content-between">
              <h6 className="text-secondary">Appointments Scheduled</h6>
              <Dropdown
                placement="topRight"
                arrow
                trigger={["click"]}
                overlay={() => (
                  <Menu
                    items={[
                      { label: <span>Set Goal</span>, key: "0" },
                      { label: <span>Add to Home Page</span>, key: "1" },
                      { label: <span>Show Detail Panel</span>, key: "3" }, {
                        label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                          <span>Help</span>
                        </Popover>, key: "4"
                      },
                    ]}
                  />
                )}
              >
                <BsThreeDots className="text_color cursors" />
              </Dropdown>
            </div> */}
        {/* ag grid  */}
        {/* <div>
              <div className="d-flex justify-content-between align-items-center">
                <div
                  onClick={() => setFilterShow(!filterShow)}
                  className="border rounded_md  cursors font-wight-bold px-3 py-1"
                >
                  <FaFilter /> Filter
                </div>

                <div>
                  <input
                    className="filter_search border-0 px-2 py-1 rounded_md"
                    type="text"
                    placeholder="Search "
                  />
                </div>
              </div>
              {filterShow && (
                <div className="filter_show mt-2 mx-5">
                  <Select
                    className="rounded_md"
                    defaultValue="Open"
                    placeholder="Select Status"
                    style={{
                      width: 120,
                    }}
                  //  onChange={handleChange}
                  >
                    <Option value="Open">Open</Option>
                    <Option value="Completed">Completed</Option>
                  </Select>
                </div>
              )}
              <div
                className="ag-theme-alpine mt-4"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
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
            </div>
          </Card>
        </div> 
        {/* 4th section ********************************************************** */}
        <Row className="my-4">
          <Col lg={6}>
            <Card className="p-3 my-2 rounded_md shadow-md">
              {/* heading card */}
              <div className="d-flex justify-content-between align-items-center ">
                <div></div>
                <p className="text-secondary">Patients with Birthdays</p>
                <div>
                  <Dropdown
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          { label: <span>Set Goal</span>, key: "0" },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color cursors" />
                  </Dropdown>
                </div>
              </div>
              <Row>
                <Col lg={6}></Col>
                <Col lg={6}>
                  <input
                    className="filter_search border-0 p-2 rounded_md"
                    type="text"
                    placeholder="Search "
                  />
                </Col>
              </Row>
              <div
                className="ag-theme-alpine mt-4"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
              >
                <AgGridReact
                  ref={gridRef}
                  rowData={rowData}
                  columnDefs={patientsBirthday}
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
            </Card>
          </Col>
          <Col lg={6}>
            <Card className="p-3 my-2 rounded_md shadow-md">
              {/* heading card */}
              <div className="d-flex justify-content-between align-items-center ">
                <div></div>
                <p className="text-secondary">New Patients Scheduled</p>
                <div>
                  <Dropdown
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          { label: <span>Set Goal</span>, key: "0" },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color cursors" />
                  </Dropdown>
                </div>
              </div>
              <Row>
                <Col lg={6}></Col>
                <Col lg={6}>
                  <input
                    className="filter_search border-0 p-2 rounded_md"
                    type="text"
                    placeholder="Search "
                  />
                </Col>
              </Row>
              <div
                className="ag-theme-alpine mt-4"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
              >
                <AgGridReact
                  ref={gridRef}
                  rowData={rowData}
                  columnDefs={patientsScheduled}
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
            </Card>
          </Col>
          <Col lg={6}>
            <Card className="p-3 my-2 rounded_md shadow-md">
              {/* heading card */}
              <div className="d-flex justify-content-between align-items-center ">
                <div></div>
                <p className="text-secondary">Top Referring Patients</p>
                <div>
                  <Dropdown
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          { label: <span>Set Goal</span>, key: "0" },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color cursors" />
                  </Dropdown>
                </div>
              </div>
              <Row>
                <Col lg={6}></Col>
                <Col lg={6}>
                  <input
                    className="filter_search border-0 p-2 rounded_md"
                    type="text"
                    placeholder="Search "
                  />
                </Col>
              </Row>
              <div
                className="ag-theme-alpine mt-4"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
              >
                <AgGridReact
                  ref={gridRef}
                  rowData={rowData}
                  columnDefs={patientsReferring}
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
            </Card>
          </Col>
          <Col lg={6}>
            <Card className="p-3 my-2 rounded_md shadow-md">
              {/* heading card */}
              <div className="d-flex justify-content-between align-items-center ">
                <div></div>
                <p className="text-secondary">Patients with Incomplete Info</p>
                <div>
                  <Dropdown
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          { label: <span>Set Goal</span>, key: "0" },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color cursors" />
                  </Dropdown>
                </div>
              </div>
              <Row>
                <Col lg={6}></Col>
                <Col lg={6}>
                  <input
                    className="filter_search border-0 p-2 rounded_md"
                    type="text"
                    placeholder="Search "
                  />
                </Col>
              </Row>
              <div
                className="ag-theme-alpine mt-4"
                style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
              >
                <AgGridReact
                  ref={gridRef}
                  rowData={rowData}
                  columnDefs={patientsIncomplete}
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
            </Card>
          </Col>
        </Row>
      </Container>{" "}
    </>
  );
};

export default Huddle;
