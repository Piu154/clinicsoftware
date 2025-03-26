import { Select } from "antd";
import { Option } from "antd/lib/mentions";
import React, { useRef, useState } from "react";
import { Card, Col, Container, Form, Row } from "react-bootstrap";
import { FaFilter } from "react-icons/fa";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

const Tasks = () => {
  const [filterShow, setFilterShow] = useState(false);
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);

  const [columnDefs] = useState([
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
      headerName: "Task",
      field: "email",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Status",
      field: "DOB",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },

    {
      headerName: "Assigned",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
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
      <Container className="mt-3">
        {/* 1st section **************************************************/}
        <Row>
          <Col lg={3}>
            <div className=" my-2 bg-white rounded_md justify-content-center text-center py-4 ">
              <p className="p-0 m-0" style={{ color: "#ba5156" }}>
                Overdue
              </p>
              <p>xxxx</p>
            </div>
          </Col>
          <Col lg={3}>
            <div className=" my-2 bg-white rounded_md justify-content-center text-center py-4 ">
              <p className="p-0 m-0" style={{ color: "#e69f58" }}>
                Due Today
              </p>
              <p>xxxx</p>
            </div>
          </Col>
          <Col lg={3}>
            <div className=" my-2 bg-white rounded_md justify-content-center text-center py-4 ">
              <p className="p-0 m-0 text-secondary">Due Tomorrow</p>
              <p>xxxx</p>
            </div>
          </Col>
          <Col lg={3}>
            <div className=" my-2 bg-white rounded_md justify-content-center text-center py-4 ">
              <p className="p-0 m-0" style={{ color: "#49a3d7" }}>
                All Tasks
              </p>
              <p>xxxx</p>
            </div>
          </Col>
        </Row>
        {/* 2end section **************************************************/}
        <Card className="my-4 p-2 shadow-md rounded_md">
          <div
            onClick={() => setFilterShow(!filterShow)}
            className="d-flex cursors justify-content-center"
          >
            <FaFilter /> <span>Filters</span>
          </div>
          {filterShow && (
            <div className="filter_show mt-2 p-2">
              <Card className="p-3">
                <Row>
                  <Col lg={3}>
                    <h6>Task Type</h6>
                    <Select
                      className="rounded_md mx-3"
                      defaultValue="All Selected(8)"
                      placeholder="Select Status"
                      style={{
                        width: 150,
                      }}
                    //  onChange={handleChange}
                    >
                      <Option value="Open">Open</Option>
                      <Option value="Completed">Completed</Option>
                    </Select>
                  </Col>
                  <Col lg={3}>
                    <h6>Assignee</h6>
                    <Select
                      className="rounded_md mx-3"
                      defaultValue="All Selected(8)"
                      placeholder="Select Status"
                      style={{
                        width: 150,
                      }}
                    //  onChange={handleChange}
                    >
                      <Option value="Open">Open</Option>
                      <Option value="Completed">Completed</Option>
                    </Select>
                    <div className="d-flex align-items-center">
                      <Form.Check
                        type="checkbox"
                        id={`default-checkbox`}
                        className="mr-1"
                      />
                      <small> Show Only Task Created by me</small>
                    </div>
                  </Col>
                  <Col lg={3}>
                    <div className="d-flex align-items-center">
                      <Form.Check
                        type="checkbox"
                        id={`default-checkbox`}
                        className="mr-1"
                      />
                      Show Only Closed Tasks
                    </div>
                    <div className="d-flex align-items-center">
                      <Form.Check
                        type="checkbox"
                        id={`default-checkbox`}
                        className="mr-1"
                      />
                      Show Only Overdue Tasks
                    </div>
                    <div className="d-flex align-items-center">
                      <Form.Check
                        type="checkbox"
                        id={`default-checkbox`}
                        className="mr-1"
                      />
                      Show Only New Tasks
                    </div>
                    <div className="d-flex align-items-center">
                      <Form.Check
                        type="checkbox"
                        id={`default-checkbox`}
                        className="mr-1"
                      />
                      Show Only Due Today
                    </div>
                    <div className="d-flex align-items-center">
                      <Form.Check
                        type="checkbox"
                        id={`default-checkbox`}
                        className="mr-1"
                      />
                      Show Only Due Tomorrow
                    </div>
                  </Col>
                  <Col lg={3} className="d-flex  justify-content-end  ">
                    <div className="text-light    p-0 ">
                      <p
                        style={{ background: "#6a7490" }}
                        className="  px-4 py-2 rounded_md "
                      >
                        {" "}
                        Filter
                      </p>
                    </div>
                  </Col>
                </Row>
              </Card>
              {/* <Select
                className="rounded_md mx-3"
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
              <Select
                className="rounded_md mx-3"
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
              <Select
                className="rounded_md mx-3"
                defaultValue="Open"
                placeholder="Select Status"
                style={{
                  width: 120,
                }}
                //  onChange={handleChange}
              >
                <Option value="Open">Open</Option>
                <Option value="Completed">Completed</Option>
              </Select> */}
            </div>
          )}
        </Card>
        {/* 3rd section **************************************************/}
        <Card className="my-4 p-2 shadow-md rounded_md">
          <Row>
            <Col lg={9} className="d-flex align-items-center">
              <p
                style={{ backgroundColor: "#6a7490" }}
                className="p-2 border rounded_md cursors m-1 text-light"
              >
                Create Campaign
              </p>
              <p
                style={{ backgroundColor: "#6a7490" }}
                className="p-2 border rounded_md cursors m-1 text-light"
              >
                Change due Date
              </p>
              <p
                style={{ backgroundColor: "#6a7490" }}
                className="p-2 border rounded_md cursors m-1 text-light"
              >
                Reassign
              </p>
              <p
                style={{ backgroundColor: "#6a7490" }}
                className="p-2 border rounded_md cursors m-1 text-light"
              >
                Close
              </p>
              <p
                style={{ backgroundColor: "#6a7490" }}
                className="p-2 border rounded_md cursors m-1 text-light"
              >
                {" "}
                Reopen
              </p>
            </Col>
            <Col lg={3} className="d-flex align-items-center">
              <label>Search:</label>
              <input
                className="filter_search border bg-white px-2 py-1 ml-2 rounded_md"
                type="text"
                placeholder=" "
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
      </Container>
    </>
  );
};

export default Tasks;
