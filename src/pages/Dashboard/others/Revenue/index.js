import { Dropdown, Menu, Popover } from 'antd';
import React, { useRef, useState } from 'react';
import { Card, Col, Container, Row, Table } from 'react-bootstrap';
import { BsThreeDots } from 'react-icons/bs';
import FilterDashboard from '../../dashboardHome/FilterDashboard';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import Search from 'antd/lib/input/Search';
const dueThisWeek = [
  {
    employee: 'Mike Pham',
    overdue: '',
    dueToday: '',
    DueTomorrow: '',
    deuSoon: '',
    all: 'xx',
  },
  {
    employee: 'Christie Teal',
    overdue: '',
    dueToday: '',
    DueTomorrow: '',
    deuSoon: '',
    all: 'xx',
  },
  {
    employee: 'Ann Outbound Caller',
    overdue: '',
    dueToday: '',
    DueTomorrow: '',
    deuSoon: '',
    all: 'xx',
  },
  {
    employee: 'Jennifer Dental',
    overdue: '',
    dueToday: '',
    DueTomorrow: '',
    deuSoon: '',
    all: 'xxxx',
  },
  {
    employee: 'Isabel Reyes',
    overdue: 'xxx',
    dueToday: 'xx',
    DueTomorrow: '',
    deuSoon: '',
    all: 'xxxx',
  },
  {
    employee: 'Claudia Perez',
    overdue: 'x',
    dueToday: '',
    DueTomorrow: '',
    deuSoon: '',
    all: 'xx',
  },
  {
    employee: 'Isis Murillo',
    overdue: '',
    dueToday: '',
    DueTomorrow: '',
    deuSoon: '',
    all: 'xx',
  },
  {
    employee: 'Holly Mendoza',
    overdue: 'xxx',
    dueToday: '',
    DueTomorrow: '',
    deuSoon: '',
    all: 'xx',
  },
];
const treatment = [
  { treatment: 'Incomplete crowns', dollar: '', hasTag: '' },
  { treatment: 'Incomplete restorative', dollar: '', hasTag: '' },
  { treatment: 'Incomplete perio', dollar: '', hasTag: '' },
  { treatment: 'Incomplete dentures', dollar: '', hasTag: '' },
  { treatment: 'Reactivation', dollar: '', hasTag: '' },
  {
    treatment: 'COVID-19: Open Appointments to Reschedule',
    dollar: '',
    hasTag: '',
  },
  {
    treatment: 'COVID-19: Cancelled Appointments to Reschedule',
    dollar: '',
    hasTag: '',
  },
];
const Revenue = () => {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const onSearch = (value) => console.log(value);
  const [columnDefs] = useState([
    {
      headerName: 'Name',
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
      headerName: 'Attempts',
      field: 'email',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='  cursors '>{params.value}</p>;
      },
    },
    {
      headerName: 'No Outcomes',
      field: 'DOB',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='  '>{params.value}</p>;
      },
    },

    {
      headerName: 'No Answer',
      field: 'address',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='  '>{params.value}</p>;
      },
    },
    {
      headerName: 'Left Message',
      field: 'city',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors '>{params.value}</p>;
      },
    },
    {
      headerName: 'Not Scheduled ',
      field: 'zipCode',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors '>{params.value}</p>;
      },
    },
    {
      headerName: 'Scheduled',
      field: 'active',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <div className=''>
            <span className={`${params.value ? 'is_active' : 'in_active'}`}>
              {params.value ? 'Active' : 'Inactive'}
            </span>
          </div>
        );
      },
    },
    {
      headerName: '% Scheduled  ',
      field: 'cDate',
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
    <Container className='dashboard_section mt-4'>
      <FilterDashboard />
      <div className='mt-4'>
        <Row>
          <Col lg={6}>
            <div className='p-2'>
              <h5 style={{ color: '#1b2a55' }}>Tasks</h5>
              <Card className='p-3 shadow-sm'>
                <h5 className='text-secondary'>Due This Week</h5>
                <Table
                  responsive='sm'
                  className='mt-3'
                  style={{ color: '#1b2a55' }}
                >
                  <thead
                    className='table_head'
                    style={{
                      backgroundColor: '#e0e1e5',
                      border: 'none !impotent',
                    }}
                  >
                    <tr>
                      <th>Employee</th>
                      <th>Overdue</th>
                      <th>Due Today</th>
                      <th>Due Tomorrow</th>
                      <th>Due Soon</th>
                      <th>All</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dueThisWeek?.map((e, indx) => (
                      <tr key={indx}>
                        <td>{e.employee}</td>
                        <td>{e.overdue}</td>
                        <td>{e.dueToday}</td>
                        <td>{e.DueTomorrow}</td>
                        <td>{e.deuSoon}</td>
                        <td>{e.all}</td>
                      </tr>
                    ))}
                    <tr style={{ fontWeight: 'bold' }}>
                      <td>Totals</td>
                      <td>xxxx</td>
                      <td>xx</td>
                      <td></td>
                      <td></td>
                      <td>xxxxx</td>
                    </tr>
                  </tbody>
                </Table>
              </Card>
            </div>
          </Col>

          {/* second col  */}
          <Col lg={6}>
            <div className='p-2'>
              <h5 style={{ color: '#1b2a55' }}>Revenue Opportunities</h5>
              <Card className='p-3 shadow-sm'>
                <h5 className='text-secondary'>Treatment</h5>
                <Table
                  responsive='sm'
                  className='mt-3'
                  style={{ color: '#1b2a55' }}
                >
                  <thead
                    className='table_head'
                    style={{
                      backgroundColor: '#e0e1e5',
                      border: 'none !impotent',
                    }}
                  >
                    <tr>
                      <th>Treatment</th>
                      <th>$</th>
                      <th>#</th>
                    </tr>
                  </thead>
                  <tbody>
                    {treatment?.map((e, indx) => (
                      <tr key={indx}>
                        <td>{e.treatment}</td>
                        <td>{e.dollar}</td>
                        <td>{e.hasTag}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card>
            </div>
          </Col>
        </Row>
        <Card className='mt-4 mx-2 p-3'>
          <div className='d-flex  justify-content-between align-items-center'>
            <div></div>
            <p
              className='text-center text-secondary'
              style={{ fontSize: '1.2rem' }}
            >
              Contact Outcome by Employee
            </p>
            <Dropdown
              placement='topRight'
              arrow
              trigger={['click']}
              overlay={() => (
                <Menu
                  items={[
                    { label: <span>add to Home Page</span>, key: '0' },
                    { label: <span>Print</span>, key: '1' },
                    { label: <span>export</span>, key: '3' },
                    {
                      label: (
                        <Popover
                          placement='bottomLeft'
                          content={
                            <p>Total data for the time range being viewed</p>
                          }
                          trigger='click'
                          style={{ zIndex: '9999999' }}
                        >
                          <span>Help</span>
                        </Popover>
                      ),
                      key: '3',
                    },
                  ]}
                />
              )}
            >
              <BsThreeDots className='text_color cursors' />
            </Dropdown>
          </div>
          <div className='d-flex justify-content-end mt-2'>
            <Search
              placeholder='input search text'
              onSearch={onSearch}
              style={{ width: 200 }}
            />
          </div>
          <div
            className='ag-theme-alpine mt-4'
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
      </div>
    </Container>
  );
};

export default Revenue;
