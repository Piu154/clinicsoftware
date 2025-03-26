import { Dropdown, Menu, Select, DatePicker } from 'antd';
import React from 'react';
import { Card, Container, Button } from 'react-bootstrap';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { useRef } from 'react';
import { useState } from 'react';
import Search from 'antd/lib/input/Search';

const ProductionExceptions = () => {
  const gridRef = useRef();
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
  const [rowData, setRowData] = useState([]);

  const onSearch = (value) => console.log(value);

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

  const [columnDefs] = useState([
    {
      headerName: 'Patient',
      field: 'firstName',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors head_td '>{params.value}</p>;
      },
    },
    {
      headerName: 'Current',
      field: 'email',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='  cursors '>{params.value}</p>;
      },
    },
    {
      headerName: '30 Days',
      field: 'address',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='  '>{params.value}</p>;
      },
    },
    {
      headerName: '60 Days',
      field: 'city',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors '>{params.value}</p>;
      },
    },
    {
      headerName: '90 Days',
      field: 'zipCode',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors '>{params.value}</p>;
      },
    },
    {
      headerName: 'Due Now',
      field: 'zipCode',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors '>{params.value}</p>;
      },
    },
    {
      headerName: 'Last Seen',
      field: 'zipCode',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors '>{params.value}</p>;
      },
    },
    {
      headerName: 'Last Payment',
      field: 'zipCode',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors '>{params.value}</p>;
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
      <Container className='dashboard_section mt-2'>
        <div className='filter_dashboard_left_side d-flex align-items-center mb-2'>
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
              placeholder='Hygeinsts'
              // defaultValue={['a10', 'c12']}
              onChange={handleChange}
            >
              {children}
            </Select>
          </div>
        </div>
        <Card className='p-3 mt-3'>
          <strong className=' text_color'>
            Adjustment Exceptions (10,000 max rows)
          </strong>
          <div className='d-flex justify-content-between mt-2'>
            <Dropdown
              placement='rightTop'
              arrow
              trigger={['click']}
              overlay={() => (
                <Menu
                  items={[
                    { label: <span>Campaigns</span>, key: '0' },
                    { label: <span>Tasks</span>, key: '1' },
                  ]}
                />
              )}
            >
              <Button className='addOne mb-2' style={{ width: 'max-content' }}>
                <strong>Create +</strong>
              </Button>
            </Dropdown>
            <Search
              placeholder='input search text'
              onSearch={onSearch}
              style={{ width: 200 }}
            />
          </div>
          <div
            className='ag-theme-alpine mt-1'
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
        </Card>
        <Card className='p-3 mt-3'>
          <strong className=' text_color'>
            Very Low Production Items (10,000 max rows)
          </strong>
          <div className='d-flex justify-content-between mt-2'>
            <Dropdown
              placement='rightTop'
              arrow
              trigger={['click']}
              overlay={() => (
                <Menu
                  items={[
                    { label: <span>Campaigns</span>, key: '0' },
                    { label: <span>Tasks</span>, key: '1' },
                  ]}
                />
              )}
            >
              <Button className='addOne mb-2' style={{ width: 'max-content' }}>
                <strong>Create +</strong>
              </Button>
            </Dropdown>
            <Search
              placeholder='input search text'
              onSearch={onSearch}
              style={{ width: 200 }}
            />
          </div>
          <div
            className='ag-theme-alpine mt-1'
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
        </Card>
        <Card className='p-3 mt-3'>
          <strong className=' text_color'>
            Duplicate Service Codes (10,000 max rows)
          </strong>
          <div className='d-flex justify-content-between mt-2'>
            <Dropdown
              placement='rightTop'
              arrow
              trigger={['click']}
              overlay={() => (
                <Menu
                  items={[
                    { label: <span>Campaigns</span>, key: '0' },
                    { label: <span>Tasks</span>, key: '1' },
                  ]}
                />
              )}
            >
              <Button className='addOne mb-2' style={{ width: 'max-content' }}>
                <strong>Create +</strong>
              </Button>
            </Dropdown>
            <Search
              placeholder='input search text'
              onSearch={onSearch}
              style={{ width: 200 }}
            />
          </div>
          <div
            className='ag-theme-alpine mt-1'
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
        </Card>
      </Container>
    </>
  );
};

export default ProductionExceptions;
