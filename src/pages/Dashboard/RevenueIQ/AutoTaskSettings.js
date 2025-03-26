import React, { useEffect } from 'react';
import { Button, Card, Container, Modal, Row, Col } from 'react-bootstrap';
import { AgGridReact } from 'ag-grid-react';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import { useRef } from 'react';
import { useState } from 'react';
import { Select } from 'antd';
import Search from 'antd/lib/input/Search';
import TreatmentForm from './Forms/TreatmentForm';
import ReactivationForm from './Forms/ReactivationForm';
import RecallForm from './Forms/RecallForm';
import CancelledAppointmentForm from './Forms/CancelledAppointmentForm';
import PreappointmentForm from './Forms/PreappointmentForm';
import moment from 'moment';

const AutoTaskSettings = () => {
  const gridRef = useRef();
  const [show, setShow] = useState(false);
  const [rowData, setRowData] = useState([]);
  const [formSwitch, setFormSwitch] = useState('Treatment');
  const [date, setDate] = useState('');

  const handleClose = () => setShow(false);

  const { Option } = Select;
  // const filterDate = [
  //   { dateName: "Today" },
  //   { dateName: "Yesterday" },
  //   { dateName: "Last Work Day" },
  //   { dateName: "Month-to-date" },
  //   { dateName: "Current Month" },
  //   { dateName: "Current Week" },
  //   { dateName: "Current Year" },
  // ];

  const selectTask = [
    { task: 'Treatment' },
    { task: 'Reactivation' },
    { task: 'Recall' },
    { task: 'Cancelled Appointments' },
    { task: 'Preappointments' },
  ];

  // const filterCompare = [
  //   { dateName: "None" },
  //   { dateName: "Auto" },
  //   { dateName: "This Day Last Month" },
  //   { dateName: "This Day Last Week" },
  //   { dateName: "Last Work Day" },
  // ];

  const children = [];
  for (let i = 10; i < 36; i++) {
    children.push(
      <Option key={i.toString(36) + i}>{i.toString(36) + i}</Option>
    );
  }

  const formChange = (value) => {
    setFormSwitch(value);
  };

  useEffect(() => {
    setDate(moment().format('MM/DD/YYYY'));
  }, []);

  const onSearch = (value) => console.log(value);
  const [columnDefs] = useState([
    {
      headerName: 'Task Type',
      field: 'firstName',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors head_td '>{params.value}</p>;
      },
    },
    {
      headerName: 'Description',
      field: 'email',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='  cursors '>{params.value}</p>;
      },
    },
    {
      headerName: 'Assigned To',
      field: 'DOB',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='  '>{params.value}</p>;
      },
    },

    {
      headerName: 'Due Date',
      field: 'address',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='  '>{params.value}</p>;
      },
    },
    {
      headerName: 'Exp Date',
      field: 'city',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors '>{params.value}</p>;
      },
    },
    {
      headerName: 'Status',
      field: 'zipCode',
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className='ag_grid_caps cursors '>{params.value}</p>;
      },
    },
    {
      headerName: 'Actions',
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
      <Modal
        size='lg'
        show={show}
        onHide={handleClose}
        className=''
        centered
        aria-labelledby='contained-modal-title-vcenter'
      >
        <Modal.Header closeButton>
          <Modal.Title>Automatic Task Settings</Modal.Title>
        </Modal.Header>
        <Row className='p-3'>
          <Col lg={4} md={4}>
            <label>Task Type</label>
          </Col>
          <Col lg={8} md={8}>
            <Select
              className=''
              onChange={formChange}
              defaultValue='Treatment'
              style={{ width: '50%', marginLeft: '1rem' }}
            >
              {selectTask?.map((item, index) => (
                <Option key={index} value={item.task}>
                  {item.task}{' '}
                </Option>
              ))}
            </Select>
          </Col>
        </Row>
        <hr className='m-0' />
        {formSwitch === 'Treatment' ? (
          <TreatmentForm />
        ) : '' || formSwitch === 'Reactivation' ? (
          <ReactivationForm />
        ) : '' || formSwitch === 'Recall' ? (
          <RecallForm />
        ) : '' || formSwitch === 'Cancelled Appointments' ? (
          <CancelledAppointmentForm />
        ) : '' || formSwitch === 'Preappointments' ? (
          <PreappointmentForm />
        ) : (
          ''
        )}

        <Modal.Footer className='d-flex justify-content-between'>
          <div className='d-flex'>
            <Button className=''>
              <h5 onClick={() => setShow(false)} className='mb-0 text-white'>
                Test
              </h5>
            </Button>
            <div
              className='d-flex align-items-center ml-2 px-2'
              style={{
                width: '110px',
                borderRadius: '12px',
                border: '1px solid grey',
                cursor: 'pointer',
              }}
            >
              {date}
            </div>
          </div>
          <div>
            <Button className=''>
              <h5 onClick={() => setShow(false)} className='mb-0 text-white'>
                Cancel
              </h5>
            </Button>
            <Button className=' ml-2'>
              <h5 onClick={() => setShow(false)} className='mb-0 text-white'>
                Save
              </h5>
            </Button>
          </div>
        </Modal.Footer>
      </Modal>
      <Container className='dashboard_section mt-2'>
        <div
          className='p-1 mb-3 rounded-2 d-flex'
          style={{ backgroundColor: '#D9EDF7' }}
        >
          <h5 className='py-1 pl-2'>
            Create and manage automatic task settings in order to have tasks
            automatically created and closed every day.
          </h5>
        </div>
        <Card className='p-3'>
          <div className='d-flex justify-content-between align-items-center'>
            <Button className='' onClick={() => setShow(true)}>
              <p className='mb-0 text-white'> Create Automatic Task</p>
            </Button>
            <div className='d-flex align-items-center'>
              <h6 className='mb-0 mr-2'>Search</h6>
              <Search
                placeholder='input search text'
                onSearch={onSearch}
                style={{ width: 200 }}
              />
            </div>
          </div>
          <div
            className='ag-theme-alpine mt-2'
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
    </div>
  );
};

export default AutoTaskSettings;
