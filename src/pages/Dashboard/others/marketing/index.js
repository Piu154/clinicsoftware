import React, { useState, useRef } from "react";
import { Dropdown, Menu, Popover, Select } from "antd";

import { Card, Col, Container, Row } from "react-bootstrap";
import {
  BsCalendar,
  BsCurrencyDollar,
  BsPenFill,
  BsThreeDots,
} from "react-icons/bs";
import { GiElectric } from "react-icons/gi";
import { BiUserPlus } from "react-icons/bi";
import FilterDashboard from "../../dashboardHome/FilterDashboard";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import BarChart from "../../../../components/common/BarChart";


// ChartJS.register(...registerables);
// ag grid
const { Option } = Select;
const MarketingIQ = () => {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [filterShow, setFilterShow] = useState(false);


  const [columnDefs] = useState([
    {
      headerName: "Status",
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
    // {
    //   headerName: "Last Name",
    //   field: "lastName",
    //   width: 100,
    //   minWidth: 150,
    //   //   cellRenderer: function (params) {
    //   //     return <p className="  ">{params.value}</p>;
    //   //   },
    // },
    {
      headerName: "Phone Number",
      field: "email",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Date",
      field: "DOB",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },

    {
      headerName: "Assigned To",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    {
      headerName: "Recorder Duration",
      field: "city",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Flagged",
      field: "zipCode",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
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
    <div>
      <Container className="p-3">

        <FilterDashboard />
        <h6 className="mb-1 mt-4">New Patient ROI Snapshot</h6>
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
                <GiElectric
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
              </div>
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
                <BiUserPlus
                  className="cal_icon dash_icon"
                  style={{ fontSize: "1.2rem" }}
                />
                <div className="details mt-2">
                  <p className=" text_color ">Patients Scheduled</p>
                  <div className="">
                    <small className="text_color">$</small>
                    <span className="font_bold">xxx</span>
                  </div>
                </div>
                {/* <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                  Today
                </small> */}
              </div>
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
                <BsCalendar className="dash_icon  dollar_icon " />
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
              </div>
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
                <BsCurrencyDollar className="dash_icon user_icon " />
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
              </div>
            </div>
          </Col>
        </Row>
        {/* cart filters  */}
        <Card className="rounded_md shadow-md p-3 mt-3 phone_chart">
          <div className="phone_chart_filter d-flex align-items-center justify-content-center">

            <h6 className="text-center">Lead Conversion by Marketing Source</h6>
            {/* <div className="filter d-flex align-items-center">
              <Dropdown
                className="mx-2"
                placement="bottom"
                arrow
                trigger={["click"]}
                overlay={() => (
                  <Menu
                    items={[
                      { label: <span>Trendline</span>, key: "0" },
                      { label: <span>Average</span>, key: "1" },
                      { label: <span>None</span>, key: "3" },
                    ]}
                  />
                )}
              >
                <FiCornerRightDown
                  style={{ color: "#1a2953", fontSize: "1.2rem" }}
                  className="text_color cursors"
                />
              </Dropdown>
              <AiFillPieChart
                className="mx-3 cursors"
                style={{ color: "#1a2953", fontSize: "1.2rem" }}
              />
              <div className="filter_switch d-flex mx-2">
                <div
                  onClick={() => setHasFilter(true)}
                  className={`py-2 px-3 cursors filter_switch_has ${hasFilter && "active"
                    }`}
                >
                  #
                </div>
                <div
                  onClick={() => setHasFilter(false)}
                  className={` py-2 px-3 cursors filter_switch_per ${!hasFilter && "active"
                    } `}
                >
                  %
                </div>
              </div>
              <Dropdown
                placement="topRight"
                arrow
                trigger={["click"]}
                overlay={() => (
                  <Menu
                    items={[
                      { label: <span>add to Home Page</span>, key: "0" },
                      { label: <span>Print</span>, key: "1" },
                      { label: <span>export</span>, key: "3" },
                      {
                        label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                          <span>Help</span>
                        </Popover>, key: "3"
                      },
                    ]}
                  />
                )}
              >
                <BsThreeDots
                  className="text_color cursors"
                  style={{ fontSize: "1.2rem" }}
                />
              </Dropdown>
            </div> */}
          </div>
          <Row className="mt-2">
            <Col lg={12}>
              <BarChart />
            </Col>
            {/* <Col lg={2} className="mt-3">
              <input
                className="filter_search border-0 p-2 rounded_md"
                type="text"
                placeholder="Search "
              />
              <div className="d-flex mt-3 ">
                <div className="filter_btn rounded_md">None</div>
                <div className="filter_btn rounded_md">All</div>
              </div>
            </Col> */}
          </Row>
        </Card>
        {/* 1st card filters */}
        <Card className="mt-5 p-3">
          {/*card heading  */}
          <div className="d-flex px-2 justify-content-between align-items-center ">

            <h6 className="font_bold">Leads</h6>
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
              <BsThreeDots className="text_color" />
            </Dropdown>
          </div>
          {/*end card heading  */}
          {/* filters  */}
          {/* <div className="d-flex justify-content-between align-items-center">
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
          <div className="d-flex justify-content-end mt-3">
            <button
              style={{ background: "#6a7490" }}
              className="rounded_md text-light  px-3 py-2"
            >
              Edit Multiple
            </button>
          </div> */}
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
        </Card>
        {/* 1st card filters */}
        <Card className="mt-5 p-3">
          {/*card heading  */}
          <div className="d-flex px-2 justify-content-between align-items-center ">

            <h6 className="font_bold">New Patients Entered</h6>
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
              <BsThreeDots className="text_color" />
            </Dropdown>
          </div>
          {/*end card heading  */}
          {/* filters  */}
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              <div
                onClick={() => setFilterShow(!filterShow)}
                className="border rounded_md  cursors font-wight-bold px-3 py-1 mr-2"
              >
                Create <BsPenFill />
              </div>
              <div
                onClick={() => setFilterShow(!filterShow)}
                className="border rounded_md  cursors font-wight-bold px-3 py-1"
              >
                Filter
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
            </div>

            <div>
              <input
                className="filter_search border-0 px-2 py-1 rounded_md"
                type="text"
                placeholder="Search "
              />
            </div>
          </div>
          {/* {filterShow && (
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
          )} */}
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
        </Card>

        <Card className="mt-4 p-3">
          {/*card heading  */}
          <div className="d-flex  justify-content-between align-items-center ">
            <p className="font_bold">New Patient Revenue</p>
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
              <BsThreeDots className="text_color" />
            </Dropdown>
          </div>
          {/*end card heading  */}
          <Row>
            <Col sm={3}>
              <div>Conversion Ratio</div>

            </Col>
            <Col sm={3}>
              <div>Production / Patient</div>

            </Col>
            <Col sm={3}>
              <div>"Treatment Presented / Patient</div>

            </Col>
            <Col sm={6}></Col>
          </Row>
        </Card>

        {/* cart filters  */}
        <Card className="rounded_md shadow-md p-3 mt-3 phone_chart">
          <div className="phone_chart_filter d-flex align-items-center justify-content-center">

            <h6 className="text-center">Lead Conversion by Staff</h6>
            {/* <div className="filter d-flex align-items-center">
              <Dropdown
                className="mx-2"
                placement="bottom"
                arrow
                trigger={["click"]}
                overlay={() => (
                  <Menu
                    items={[
                      { label: <span>Trendline</span>, key: "0" },
                      { label: <span>Average</span>, key: "1" },
                      { label: <span>None</span>, key: "3" },
                    ]}
                  />
                )}
              >
                <FiCornerRightDown
                  style={{ color: "#1a2953", fontSize: "1.2rem" }}
                  className="text_color cursors"
                />
              </Dropdown>
              <AiFillPieChart
                className="mx-3 cursors"
                style={{ color: "#1a2953", fontSize: "1.2rem" }}
              />
              <div className="filter_switch d-flex mx-2">
                <div
                  onClick={() => setHasFilter(true)}
                  className={`py-2 px-3 cursors filter_switch_has ${hasFilter && "active"
                    }`}
                >
                  #
                </div>
                <div
                  onClick={() => setHasFilter(false)}
                  className={` py-2 px-3 cursors filter_switch_per ${!hasFilter && "active"
                    } `}
                >
                  %
                </div>
              </div>
              <Dropdown
                placement="topRight"
                arrow
                trigger={["click"]}
                overlay={() => (
                  <Menu
                    items={[
                      { label: <span>add to Home Page</span>, key: "0" },
                      { label: <span>Print</span>, key: "1" },
                      { label: <span>export</span>, key: "3" },
                      {
                        label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                          <span>Help</span>
                        </Popover>, key: "3"
                      },
                    ]}
                  />
                )}
              >
                <BsThreeDots
                  className="text_color cursors"
                  style={{ fontSize: "1.2rem" }}
                />
              </Dropdown>
            </div> */}
          </div>
          <Row className="mt-2">
            <Col lg={12}>
              <BarChart />
            </Col>
            {/* <Col lg={2} className="mt-3">
              <input
                className="filter_search border-0 p-2 rounded_md"
                type="text"
                placeholder="Search "
              />
              <div className="d-flex mt-3 ">
                <div className="filter_btn rounded_md">None</div>
                <div className="filter_btn rounded_md">All</div>
              </div>
            </Col> */}
          </Row>
        </Card>
      </Container>
    </div>
  );
};
export default MarketingIQ;
