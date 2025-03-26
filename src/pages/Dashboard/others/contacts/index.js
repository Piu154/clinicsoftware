import React, { useState } from 'react';
import { Card, Col, Container, Row, Form } from 'react-bootstrap';
import FilterDashboard from '../../dashboardHome/FilterDashboard';
import Grid from '../../../../components/common/ModalGrid';
import { Dropdown, Menu, Popover, Select } from 'antd';
import { BsThreeDots } from 'react-icons/bs';

const Contacts = () => {
  const [columnDefs] = useState([
    {
      headerName: 'Company',
      field: '',
      floatingFilter: true,
      filter: true,
      width: 180,
      minWidth: 180,
      cellRenderer: function (params) {
        return (
          <p className='ag_grid_caps cursors head_td '>
            {/* <div>{params.value}</div> */}
          </p>
        );
      },
    },
    {
      headerName: 'Contact',
      field: '',
      floatingFilter: true,
      filter: true,
      width: 180,
      minWidth: 180,
      cellRenderer: function (params) {
        return (
          <p className='ag_grid_caps cursors head_td '>
            {/* <div>{params.value}</div> */}
          </p>
        );
      },
    },
    {
      headerName: 'Type',
      field: '',
      floatingFilter: true,
      filter: true,
      width: 180,
      minWidth: 180,
      cellRenderer: function (params) {
        return (
          <p className='ag_grid_caps cursors head_td '>
            {/* <div>{params.value}</div> */}
          </p>
        );
      },
    },
    {
      headerName: 'Notes',
      field: '',
      floatingFilter: true,
      filter: true,
      width: 180,
      minWidth: 180,
      cellRenderer: function (params) {
        return (
          <p className='ag_grid_caps cursors head_td '>
            {/* <div>{params.value}</div> */}
          </p>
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
    height: 100,
    minWidth: 50,
    enableAutoSizeColumns: true,
    suppressSizeToFit: true,
  };
  const filterDateChange = () => {};
  const CompareChange = () => {};
  const filterCompare = [
    { dateName: 'None' },
    { dateName: 'Auto' },
    { dateName: 'This Day Last Month' },
    { dateName: 'This Day Last Week' },
    { dateName: 'Last Work Day' },
  ];
  const filterDate = [
    { dateName: 'Today' },
    { dateName: 'Yesterday' },
    { dateName: 'Last Work Day' },
    { dateName: 'Month-to-date' },
    { dateName: 'Current Month' },
    { dateName: 'Current Week' },
    { dateName: 'Current Year' },
  ];
  const { Option } = Select;
  return (
    <>
      <Container className='dashboard_section mt-2'>
        <div className='filter_dashboard_left_side d-flex align-items-center mb-2'>
          <div className='mr-2 ' style={{ marginBottom: '9px' }}>
            <Select
              className=''
              onChange={filterDateChange}
              placeholder='Today'
            >
              {filterDate?.map((item, index) => (
                <Option key={index} value={item.dateName}>
                  {item.dateName}
                </Option>
              ))}
            </Select>
          </div>
          <div className='mx-2'>
            <FilterDashboard />
          </div>
          <div className='mx-2 ' style={{ marginBottom: '9px' }}>
            <Select
              className=''
              onChange={CompareChange}
              placeholder='Compare to'
            >
              {filterCompare?.map((item, index) => (
                <Option key={index} value={item.dateName}>
                  {item.dateName}
                </Option>
              ))}
            </Select>
          </div>
        </div>
        <div>
          <Card className='mt-1 p-3 rounded_md shadow-md'>
            <Row>
              <Col>
                <div className='d-flex align-items-center justify-content-between'>
                  <div>
                    <h6 className='text-secondary'>
                      <b>Practice Contacts</b>
                    </h6>
                  </div>
                  <div
                    className='d-flex align-items-center gap-3'
                    style={{ gap: '10px' }}
                  >
                    <Dropdown
                      placement='topRight'
                      arrow
                      trigger={['click']}
                      overlay={() => (
                        <Menu
                          items={[
                            { label: <span>Set Goal</span>, key: '0' },
                            { label: <span>Add to Home Page</span>, key: '1' },
                            { label: <span>Show Detail Panel</span>, key: '3' },
                            {
                              label: (
                                <Popover
                                  placement='bottomLeft'
                                  content={
                                    <p>
                                      Total data for the time range being viewed
                                    </p>
                                  }
                                  trigger='click'
                                  style={{ zIndex: '9999999' }}
                                >
                                  <span>Help</span>
                                </Popover>
                              ),
                              key: '4',
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className='text_color cursors ms-auto' />
                    </Dropdown>
                  </div>
                </div>
              </Col>
            </Row>
            <div>
              <div className='d-flex justify-content-between align-items-center '>
                <div>
                  <input
                    className='filter_search border px-2 py-1 rounded_md my-2'
                    type='text'
                    placeholder='Search'
                  />
                </div>
              </div>
              <div
                className='ag-theme-alpine mt-4 zzzz'
                style={{
                  height: '30vh',
                  width: '100%',
                  color: '#1b2a55',
                }}
              >
                <Grid
                  columnDefs={columnDefs}
                  defaultColDef={defaultColDef}
                  className='overflow-auto'
                />
              </div>
              {/* <div className='filter-item mb-3'>
              <Form.Group >
                <Form.Label style={{ marginRight: '9px',marginTop:'5px' }}>
                  Show
                </Form.Label>
                <Select
                  defaultValue={10}
                  style={{ width: '90px' ,marginTop:'5px'}}
                  
                  className='user-select'
                 
                />
               <span style={{color:"#636363",marginLeft:'4px'}}><b>entries</b></span>
              </Form.Group>
            </div> */}
              <div className='filter-item mb-3 d-flex align-items-center'>
                <Form.Group className='d-flex align-items-center'>
                  <Form.Label style={{ marginRight: '9px', marginTop: '5px' }}>
                    Show
                  </Form.Label>
                  <Form.Select
                    defaultValue={10}
                    style={{
                      width: '90px',
                      marginTop: '5px',
                      borderRadius: '48px',
                    }}
                    className='user-select'
                  >
                    <option value={10}>10</option>
                    <option value={25}>25</option>
                    <option value={50}>50</option>
                    <option value={100}>100</option>
                  </Form.Select>
                  <span style={{ color: '#636363', marginLeft: '4px' }}>
                    <b>entries</b>
                  </span>
                </Form.Group>
              </div>
              <div>
                <span style={{ color: '#636363' }}>
                  <b> Showing 0 to 0 of 0 entries</b>
                </span>
              </div>
            </div>
          </Card>
        </div>
      </Container>
    </>
  );
};
export default Contacts;
