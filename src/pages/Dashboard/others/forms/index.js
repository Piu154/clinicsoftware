import React, { useRef, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { DatePicker, Input, Select } from 'antd';
import { Option } from 'antd/lib/mentions';
const { RangePicker } = DatePicker;

const Forms = () => {
  const gridRef = useRef();

  const [rowData, setRowData] = useState([]);
  const [columnDefs] = useState([
    {
      headerName: 'Patient',
      field: 'firstName',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className='ag_grid_caps cursors head_td '>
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
      headerName: 'Forms',
      field: 'email',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='  cursors '>{params.value}</p>;
      },
    },
    {
      headerName: 'Date Completed',
      field: 'DOB',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='  '>{params.value}</p>;
      },
    },

    {
      headerName: 'Actions',
      field: 'address',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='  '>{params.value}</p>;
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
      <Container className='p-3'>
        <h5>Completed Forms</h5>
        {/* filters **************************************** */}
        <Row className='mt-4'>
          <Col md={3}>
            <b>Completed between</b>
          </Col>
          <Col md={3}>
            {' '}
            <Select
              className=''
              //   onChange={filterDateChange}
              defaultValue='Today'
            >
              {/* {filterDate?.map((item, index) => ( */}
              <Option value={''}>Today</Option>
              <Option value={''}>Custom</Option>
              <Option value={''}>Last 7 Days</Option>
              <Option value={''}>Last week</Option>

              {/* //   ))} */}
            </Select>
          </Col>
          <Col md={3}>
            <RangePicker className='rounded' />
          </Col>
          <Col md={3}>
            <div className='d-flex align-items-center'>
              <span className='mr-4'> Search:</span>
              <Input placeholder='Search by Patent Name ' />
            </div>
          </Col>
        </Row>

        {/* ag grid   ************************************************* */}
        <div
          className='ag-theme-alpine mt-1 '
          style={{ height: '40vh', width: '100%', color: '#1b2a55' }}
        >
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            animateRows={true}
            rowSelection='multiple'
            onGridReady={onGridReady}
            enableBrowserTooltips={true}
            pagination={true}
            paginationPageSize={50}
            debounceVerticalScrollbar={true}
            // paginationAutoPageSize={true}
          />
        </div>
      </Container>
    </>
  );
};

export default Forms;
