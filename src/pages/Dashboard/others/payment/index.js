import React from "react";
import { Card, Col, Container, Row } from "react-bootstrap";
import { FaCheck, FaPause, FaPlay } from "react-icons/fa";
import { AiOutlineClose } from "react-icons/ai";
import { BsCheckCircleFill } from "react-icons/bs";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useRef } from "react";
import { useState } from "react";
import BarChart from "../../../../components/common/BarChart";

const Payment = () => {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);

  const [columnDefs] = useState([
    {
      headerName: "Patient Name",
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
    {
      headerName: "Payment",
      field: "email",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Days Left",
      field: "DOB",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },

    {
      headerName: "Actions",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
  ]);
  // pendingPayment
  const [pendingPayment] = useState([
    {
      headerName: "Patient Name",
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
    {
      headerName: "Payment",
      field: "email",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Pending Since",
      field: "DOB",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },

    {
      headerName: "Actions",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
  ]);
  // patientsPayments
  const [patientsPayments] = useState([
    {
      headerName: "Patient Name",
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
    {
      headerName: "Patient Status",
      field: "email",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Patient Due",
      field: "DOB",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },

    {
      headerName: "Added On",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    {
      headerName: "Follow-Up Completed",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    {
      headerName: "Actions",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
  ]);
  // Outstanding Balance
  const [outstandingBalance] = useState([
    {
      headerName: "Name",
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
    {
      headerName: "Patient Status",
      field: "email",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Past Due",
      field: "DOB",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },

    {
      headerName: "Balance",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    {
      headerName: "Pending Claim",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    {
      headerName: "Actions",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
  ]);
  // patientSnoozed
  const [patientSnoozed] = useState([
    {
      headerName: "Name",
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
    {
      headerName: "Snooze Reason",
      field: "email",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Days Until",
      field: "DOB",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },

    {
      headerName: "Past Due",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    {
      headerName: "Balance",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    {
      headerName: "Pending Claim",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    {
      headerName: "Actions",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
  ]);
  // patientsExhausted
  const [patientsExhausted] = useState([
    {
      headerName: "Patient Name ",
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
    {
      headerName: "Patient Due",
      field: "email",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Last Follow-Up",
      field: "DOB",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },

    {
      headerName: "# Follow-Up",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    {
      headerName: "Last Interaction",
      field: "address",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    {
      headerName: "Actions",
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


  /////////PAYMENT GRID----------------------




  return (
    <div>
      <Container className="mt-3">
        <div className="payment_error_notify py-3 mb-2 text-center rounded ">
          <p className="p-0 m-0">
            Your payment setup is not complete. Please connect to Stripe and
            select a post payment type in order to complete payment setup.
          </p>
        </div>
        <Row className="align-items-center mb-4">
          <Col
            lg={3}
            className="h-100 d-flex card_payment align-items-center  justify-content-center m-auto"
          >
            <Card className="card_payment_box   ">
              <div className="px-5 py-4">
                <h5 className="p-0 m-0">Collected</h5>
                <h4>$0.00</h4>
              </div>
            </Card>
          </Col>
          <Col lg={9}>
            <div className="">
              <BarChart />
            </div>
          </Col>
        </Row>
        <Row className="mt-4">
          <Col lg={9}>
            <BarChart />
          </Col>
          <Col lg={3}>
            <Card className="rounded_md p-2 bg-white">
              <div className="left_side border-bottom">
                <span className="">Total AR</span>
                <p className="p-0 m-0">$xxxxxxxx.xx</p>
              </div>
              <div className="left_side border-bottom">
                <span>Patient AR</span>
                <p className="p-0 m-0">$xxxxxxxx.xx</p>
              </div>
              <div className="left_side border-bottom">
                <span>Insurance AR</span>
                <p className="p-0 m-0">$xxxxxxxx.xx</p>
              </div>
            </Card>
          </Col>
        </Row>
        <div className="my-3  p-2 ">
          <h6>Scheduled to Start Within 7 Days</h6>
          <p className="p-0 m-0 text-secondary">
            Below are the patients who fall into automated payment
            collection for your practice based on your settings. You can
            either start their follow-ups immediately or cancel their
            upcoming follow-ups.
          </p>
          <ul className="ul_tag_payment">
            <li>Start follow-up immediately</li>
            <li>Remove patient from scheduled payment follow-ups</li>
            <li>
              Remove patient from payment follow-ups and block them from
              entering payment follow-ups in the future
            </li>
          </ul>
          <Row>
            <Col lg={6}>
              <Row>
                <Col lg={6}>
                  <Card className="rounded_md px-3 py-2">
                    <div className=" d-flex align-items-center ">
                      <FaCheck className="mr-2" />
                      <span>Start Follow-ups</span>
                    </div>
                  </Card>
                </Col>
                <Col sm={6}>
                  <Card className="rounded_md px-3 py-2">
                    <div className=" d-flex align-items-center ">
                      <FaPause className="mr-2" />
                      <span>Cancel and Snooze Auto Follow-ups</span>
                    </div>
                  </Card>
                </Col>
              </Row>
            </Col>
          </Row>
          {/* ag grid  */}
          {/* <div className="d-flex justify-content-end mt-2"> */}
          <Row className="d-flex justify-content-end mt-2">
            <Col lg={4} className="d-flex align-items-center">
              <label>Search:</label>
              <input
                className="filter_search border bg-white px-2 py-1 ml-2 rounded_md"
                type="text"
                placeholder="Search by Patient Name "
              />
            </Col>
          </Row>
          {/* </div> */}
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
          {/* next table  */}
          <div className="my-3">
            <h5>Pending One-time Payment Requests</h5>
            <Row>
              <Col lg={6}>
                <Row>
                  <Col lg={6}>
                    <Card className="rounded_md px-3 py-2">
                      <div className=" d-flex align-items-center ">
                        <AiOutlineClose className="mr-2" />
                        <span>Start Follow-ups</span>
                      </div>
                    </Card>
                  </Col>
                </Row>
              </Col>
            </Row>
            {/* ag grid  */}
            {/* <div className="d-flex justify-content-end mt-2"> */}
            <Row className="d-flex justify-content-end mt-2">
              <Col lg={4} className="d-flex align-items-center">
                <label>Search:</label>
                <input
                  className="filter_search border bg-white px-2 py-1 ml-2 rounded_md"
                  type="text"
                  placeholder="Search by Patient Name "
                />
              </Col>
            </Row>
            {/* </div> */}
            <div
              className="ag-theme-alpine mt-4"
              style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
            >
              <AgGridReact
                ref={gridRef}
                rowData={rowData}
                columnDefs={pendingPayment}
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
          </div>
          <h6>Patients under Payments follow-up sequence</h6>
          <p className="p-0 m-0 text-secondary">
            Below are the patients who are in the active payment follow-up
            sequence. You have 2 options here..
          </p>
          <ul className="ul_tag_payment">
            <li>Remove patient from payment follow-ups</li>
            <li>
              Remove patient from payment follow-ups and block them from
              entering payment follow-ups in the future
            </li>
          </ul>
          {/* next table  */}
          <div className="my-3">
            <Row>
              <Col lg={6}>
                <Row>
                  <Col lg={6}>
                    <Card className="rounded_md px-3 py-2">
                      <div className=" d-flex align-items-center ">
                        <FaPause className="mr-2" />
                        <span> Cancel & Snooze Auto Follow-ups</span>
                      </div>
                    </Card>
                  </Col>
                </Row>
              </Col>
            </Row>
          </div>
          {/* ag grid  */}
          {/* <div className="d-flex justify-content-end mt-2"> */}
          <Row className="d-flex justify-content-end mt-2">
            <Col lg={4} className="d-flex align-items-center">
              <label>Search:</label>
              <input
                className="filter_search border bg-white px-2 py-1 ml-2 rounded_md"
                type="text"
                placeholder="Search by Patient Name "
              />
            </Col>
          </Row>
          {/* </div> */}
          <div
            className="ag-theme-alpine mt-4"
            style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
          >
            <AgGridReact
              ref={gridRef}
              rowData={rowData}
              columnDefs={patientsPayments}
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
          <h6>Outstanding Balance</h6>
          <p className="p-0 m-0 text-secondary">
            Below are the patients who owe you money. It is recommended that
            you send out payment request only after all insurance claims
            have been closed. You can take the following actions.
          </p>
          <ul className="ul_tag_payment">
            <li>
              Schedule follow-ups. You can cancel the follow-ups by
              selecting the first tab.
            </li>
            <li>Send a one-time payment request.</li>
            <li>
              Remove patients from payment follow-ups and block them from
              entering payment follow-ups in the future.
            </li>
          </ul>
          <Row>
            <Col lg={6}>
              <Row>
                <Col lg={6}>
                  <Card className="rounded_md px-3 py-2">
                    <div className=" d-flex align-items-center ">
                      <FaCheck className="mr-2" />
                      <span> Schedule Follow-ups</span>
                    </div>
                  </Card>
                </Col>
                <Col sm={6}>
                  <Card className="rounded_md px-3 py-2">
                    <div className=" d-flex align-items-center ">
                      <BsCheckCircleFill className="mr-2" />
                      <span> One-time Follow-up</span>
                    </div>
                  </Card>
                </Col>
              </Row>
            </Col>
          </Row>
          {/* sec  */}
          <div className="my-3">
            <Row>
              <Col lg={6}>
                <Row>
                  <Col lg={6}>
                    <Card className="rounded_md px-3 py-2">
                      <div className=" d-flex align-items-center ">
                        <FaPause className="mr-2" />
                        <span> Snooze Auto Follow-ups</span>
                      </div>
                    </Card>
                  </Col>
                </Row>
              </Col>
            </Row>
          </div>
          {/* </div> */}
          {/* <div className="d-flex justify-content-end mt-2"> */}
          <Row className="d-flex justify-content-end mt-2">
            <Col lg={4} className="d-flex align-items-center">
              <label>Search:</label>
              <input
                className="filter_search border bg-white px-2 py-1 ml-2 rounded_md"
                type="text"
                placeholder="Search by Patient Name "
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
              columnDefs={outstandingBalance}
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
          {/* LAST table  */}
          <div className="mt-2">
            <h5>Patient Currently Snoozed</h5>
            <div className="my-3">
              <Row>
                <Col lg={6}>
                  <Row>
                    <Col lg={6}>
                      <Card className="rounded_md px-3 py-2">
                        <div className=" d-flex align-items-center ">
                          <FaPlay className="mr-2" />
                          <span>End snooze for selected patients</span>
                        </div>
                      </Card>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </div>
            {/* <div className="d-flex justify-content-end mt-2"> */}
            <Row className="d-flex justify-content-end mt-2">
              <Col lg={4} className="d-flex align-items-center">
                <label>Search:</label>
                <input
                  className="filter_search border bg-white px-2 py-1 ml-2 rounded_md"
                  type="text"
                  placeholder="Search by Patient Name "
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
                columnDefs={patientSnoozed}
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
          </div>
          <h6>Patients Whose AR follow-up has been Exhausted</h6>
          <p className="p-0 m-0 text-secondary">
            Below are the patients that have their payment follow-up
            sequence exhausted. You have 2 options here.
          </p>
          <ul className="ul_tag_payment">
            <li>Start another follow-up (Not recommended).</li>
            <li>
              Send one last follow-up letting them know that they will be
              sent into collections process if they don’t pay.
            </li>
          </ul>
          <p className="p-0 m-0 text-secondary">
            A patient who has exhausted his AR follow-up will not get added
            to the AR automation again unless his last interaction with
            practice changes. Last interaction is defined as the last date
            when any service was performed or any payment was made for any
            patient belonging to the guarantor account.
          </p>
          <Row className="mt-3">
            <Col lg={6}>
              <Row>
                <Col lg={6}>
                  <Card className="rounded_md px-3 py-2">
                    <div className=" d-flex align-items-center ">
                      <FaCheck className="mr-2" />
                      <span>  Start Follow-up Again </span>
                    </div>
                  </Card>
                </Col>
                <Col sm={6}>
                  <Card className="rounded_md px-3 py-2">
                    <div className=" d-flex align-items-center ">
                      <BsCheckCircleFill className="mr-2" />
                      <span> One-time Follow-up</span>
                    </div>
                  </Card>
                </Col>
              </Row>
            </Col>
          </Row>
          {/* <div className="d-flex justify-content-end mt-2"> */}
          <Row className="d-flex justify-content-end mt-2">
            <Col lg={4} className="d-flex align-items-center">
              <label>Search:</label>
              <input
                className="filter_search border bg-white px-2 py-1 ml-2 rounded_md"
                type="text"
                placeholder="Search by Patient Name "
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
              columnDefs={patientsExhausted}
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
        </div>
      </Container>
    </div>
  );
};

export default Payment;
