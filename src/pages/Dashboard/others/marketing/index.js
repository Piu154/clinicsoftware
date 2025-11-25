import React, { useState, useRef } from "react";
import { Dropdown, Menu, Popover, Select } from "antd";

import { Card, Col, Container, Form, Row } from "react-bootstrap";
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
      headerName: "Name",
      field: "",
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
      headerName: "Phone Number",
      field: "",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },

    {
      headerName: "Email",
      field: "",
      width: 100,
      minWidth: 150,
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
    <div>
      <Container className="p-3">
        <FilterDashboard />

        <Card className="mt-5 p-3">
          <div className="d-flex justify-content-between align-items-center">
            <div></div>
            <div>
              {" "}
              <Form.Group className="d-flex align-items-center filter-item">
                <Form.Label
                  style={{ marginRight: "10px", marginBottom: "2px" }}
                  className="form_select"
                >
                  Select Clinic
                </Form.Label>
                <Select
                  // value={clinicId}
                  style={{ width: "150px" }}
                  // onChange={handleChange}
                  // options={options}
                  dropdownClassName="custom-dropdown-style"
                  dropdownStyle={{ width: "150px" }}
                  popupMatchSelectWidth={false}
                  className="custom_dropdown"
                />
              </Form.Group>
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
      </Container>
    </div>
  );
};
export default MarketingIQ;
