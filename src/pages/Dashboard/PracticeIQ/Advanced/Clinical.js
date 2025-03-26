import { Select, DatePicker } from 'antd';
import React from 'react';
import { Card, Col, Container, Row } from 'react-bootstrap';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
// import { useState } from "react";
import DonutChart from '../Donut-Highchart/DonutChart';

const Clinical = () => {
  const { RangePicker } = DatePicker;

  const filterDate = [
    { dateName: 'Today' },
    { dateName: 'Yesterday' },
    { dateName: 'Last Work Day' },
    { dateName: 'Month-to-date' },
    { dateName: 'Current Month' },
    { dateName: 'Current Week' },
    { dateName: 'Current Year' },
  ];
  const filterCompare = [
    { dateName: 'None' },
    { dateName: 'Auto' },
    { dateName: 'This Day Last Month' },
    { dateName: 'This Day Last Week' },
    { dateName: 'Last Work Day' },
  ];

  const { Option } = Select;

  function handleChange(value) {
    console.log(`selected {value}`);
  }

  const CompareChange = (value) => {
    console.log('value', value);
  };
  const filterDateChange = (value) => {
    console.log('value', value);
  };
  const DatePikerChange = (date, dateString) => {
    console.log('date', date, dateString);
  };
  // const onClick = ({ key }) => {
  //   console.log("key", key);
  // };

  const children = [];
  for (let i = 10; i < 36; i++) {
    children.push(
      <Option key={i.toString(36) + i}>{i.toString(36) + i}</Option>
    );
  }
  // function handleChange(value) {
  //   console.log(`selected {value}`);
  // }

  // const [columnDefs] = useState([
  //   {
  //     headerName: "Patient",
  //     field: "firstName",
  //     width: 100,
  //     minWidth: 150,
  //     cellRenderer: function (params) {
  //       return <p className="ag_grid_caps cursors head_td ">{params.value}</p>;
  //     },
  //   },
  //   {
  //     headerName: "Current",
  //     field: "email",
  //     width: 100,
  //     minWidth: 150,
  //     cellRenderer: function (params) {
  //       return <p className="  cursors ">{params.value}</p>;
  //     },
  //   },
  //   {
  //     headerName: "30 Days",
  //     field: "address",
  //     width: 100,
  //     minWidth: 150,
  //     cellRenderer: function (params) {
  //       return <p className="  ">{params.value}</p>;
  //     },
  //   },
  //   {
  //     headerName: "60 Days",
  //     field: "city",
  //     width: 100,
  //     minWidth: 150,
  //     cellRenderer: function (params) {
  //       return <p className="ag_grid_caps cursors ">{params.value}</p>;
  //     },
  //   },
  //   {
  //     headerName: "90 Days",
  //     field: "zipCode",
  //     width: 100,
  //     minWidth: 150,
  //     cellRenderer: function (params) {
  //       return <p className="ag_grid_caps cursors ">{params.value}</p>;
  //     },
  //   },
  //   {
  //     headerName: "Due Now",
  //     field: "zipCode",
  //     width: 100,
  //     minWidth: 150,
  //     cellRenderer: function (params) {
  //       return <p className="ag_grid_caps cursors ">{params.value}</p>;
  //     },
  //   },
  //   {
  //     headerName: "Last Seen",
  //     field: "zipCode",
  //     width: 100,
  //     minWidth: 150,
  //     cellRenderer: function (params) {
  //       return <p className="ag_grid_caps cursors ">{params.value}</p>;
  //     },
  //   },
  //   {
  //     headerName: "Last Payment",
  //     field: "zipCode",
  //     width: 100,
  //     minWidth: 150,
  //     cellRenderer: function (params) {
  //       return <p className="ag_grid_caps cursors ">{params.value}</p>;
  //     },
  //   },
  // ]);

  // const defaultColDef = {
  //   //  filter: true,
  //   //  sortable: true,
  //   //  floatingFilter: true,
  //   flex: 1,
  //   resizable: true,
  //   height: 100,
  //   minWidth: 100,
  // };

  // const onGridReady = (params) => {
  //   // gridApi = params.api;
  //   setRowData([]);
  // };

  return (
    <>
      <Container className='dashboard_section mt-2'>
        <div className='filter_dashboard_left_side d-flex align-items-center mb-4'>
          <div className='mr-2 '>
            <Select
              className=''
              onChange={filterDateChange}
              defaultValue='Today'
            >
              {filterDate?.map((item, index) => (
                <Option key={index} value={item.dateName}>
                  {item.dateName}{' '}
                </Option>
              ))}
            </Select>
          </div>
          <div className='mx-2'>
            <RangePicker onChange={DatePikerChange} className='rounded' />
          </div>
          <div className='mx-2'>
            <Select
              className=''
              onChange={CompareChange}
              placeholder='Compare to'
            >
              {filterCompare?.map((item, index) => (
                <Option key={index} value={item.dateName}>
                  {item.dateName}{' '}
                </Option>
              ))}
            </Select>
          </div>
          <div className='mx-2'>
            <Select
              mode='multiple'
              // style={{ width: '50%', }}
              placeholder='All Provider'
              // defaultValue={['a10', 'c12']}
              onChange={handleChange}
            >
              {children}
            </Select>
          </div>
        </div>
        <Card className='p-3 mb-3'>
          <Row>
            <strong className=' text_color'>Dental Conditions</strong>
            <Col lg={4} md={6}>
              <DonutChart loading={false} graphData={[]} />
            </Col>
          </Row>
        </Card>
        <Card className='p-3 mb-3'>
          <Row>
            <strong className=' text_color'>Health Alerts</strong>
            <Col lg={4} md={6}>
              <DonutChart loading={false} graphData={[]} />
            </Col>
          </Row>
        </Card>
        <Card className='p-3 mb-3'>
          <Row>
            <strong className=' text_color'>Medical Conditions</strong>
            <Col lg={4} md={6}>
              <DonutChart loading={false} graphData={[]} />
            </Col>
          </Row>
        </Card>
        <Card className='p-3 mb-3'>
          <Row>
            <strong className=' text_color'>Allergies</strong>
            <Col lg={4} md={6}>
              <DonutChart loading={false} graphData={[]} />
            </Col>
          </Row>
        </Card>
        <Card className='p-3 mb-3'>
          <Row>
            <strong className=' text_color'>Medications</strong>
            <Col lg={4} md={6}>
              <DonutChart loading={false} graphData={[]} />
            </Col>
          </Row>
        </Card>
      </Container>
    </>
  );
};

export default Clinical;
