import { Select, DatePicker } from 'antd';
import React from 'react';
import { Card, Col, Container, Row } from 'react-bootstrap';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import VerticalBarChart from '../YourDashBoard/Chart';

const TxAnalytics = () => {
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
              placeholder='All Provider'
              // defaultValue={['a10', 'c12']}
              onChange={handleChange}
            >
              {children}
            </Select>
          </div>
        </div>
        <Row className='mt-4'>
          <h4>All Treatment</h4>
          <Col lg={6} md={12}>
            <Card className='p-2'>
              <strong className=' text_color'>Tx Presented by Type</strong>
              <VerticalBarChart />
            </Card>
          </Col>
          <Col lg={6} md={12}>
            <Card className='p-2'>
              <strong className=' text_color'>Tx Accepted by Type</strong>
              <VerticalBarChart />
            </Card>
          </Col>
        </Row>
        <Row className='mt-4'>
          <h4>New Patient Treament</h4>
          <Col lg={6} md={12}>
            <Card className='p-2'>
              <strong className=' text_color'>Tx Presented New Patients</strong>
              <VerticalBarChart />
            </Card>
          </Col>
          <Col lg={6} md={12}>
            <Card className='p-2'>
              <strong className=' text_color'>Tx Accepted by Type</strong>
              <VerticalBarChart />
            </Card>
          </Col>
        </Row>
        <Row className='mt-4'>
          <h4>Recall Patients Treatment</h4>
          <Col lg={6} md={12}>
            <Card className='p-2'>
              <strong className=' text_color'>Tx Presented Recalls</strong>
              <VerticalBarChart />
            </Card>
          </Col>
          <Col lg={6} md={12}>
            <Card className='p-2'>
              <strong className=' text_color'>Tx Accepted by Type</strong>
              <VerticalBarChart />
            </Card>
          </Col>
        </Row>
        <Row className='mt-4'>
          <h4>Emergency Patients Treatment</h4>
          <Col lg={6} md={12}>
            <Card className='p-2'>
              <strong className=' text_color'>Tx Presented Emergency</strong>
              <VerticalBarChart />
            </Card>
          </Col>
          <Col lg={6} md={12}>
            <Card className='p-2'>
              <strong className=' text_color'>Tx Accepted by Type</strong>
              <VerticalBarChart />
            </Card>
          </Col>
        </Row>
        <Row className='mt-4'>
          <h4>Unallocated Treatment</h4>
          <Col lg={6} md={12}>
            <Card className='p-2'>
              <strong className=' text_color'>Tx Presented Unallocated</strong>
              <VerticalBarChart />
            </Card>
          </Col>
          <Col lg={6} md={12}>
            <Card className='p-2'>
              <strong className=' text_color'>Tx Accepted by Type</strong>
              <VerticalBarChart />
            </Card>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default TxAnalytics;
