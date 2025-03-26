import { Dropdown, Menu, Popover } from 'antd'
import React from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import { BsThreeDots } from 'react-icons/bs'
import Grid from '../../common/ModalGrid'
import { useRef } from 'react'
import { useState } from 'react'
import moment from 'moment'

const Emergency = () => {
   const gridRef = useRef();
   const [rowData, setRowData] = useState([]);
   // const { startDate, setStartDate, endDate, setEndDate } = useContext(Context)

   const [columnDefs] = useState([
      {
         headerName: "Patient",
         field: "patient",
         floatingFilter: true,
         width: 150,
         minWidth: 200,
         cellRenderer: function (params) {
            return (
               <p className="ag_grid_caps cursors head_td ">
                  {params.value}
               </p>
            );
         },
      },
      {
         headerName: "Plan Name",
         field: "cellNO",
         width: 150,
         minWidth: 200,
         cellRenderer: function (params) {
            return <p className="  cursors ">{params.value}</p>;
         },
      },
      {
         headerName: "Created",
         field: "homeno",
         width: 100,
         minWidth: 150,
         cellRenderer: function (params) {
            return <p className="  ">{params.value}</p>;
         },
      },

      {
         headerName: "Plan $",
         field: "lastseen",
         width: 100,
         minWidth: 150,
         cellRenderer: function (params) {
            return <p className="  ">
               {/* {params.value} */}
               {moment(params.value).format("MM-DD-YYYY")}
            </p>;
         },
      },
      {
         headerName: "Accepted $",
         field: "lastservice",
         width: 100,
         minWidth: 150,
         cellRenderer: function (params) {
            return <p className="ag_grid_caps cursors ">{params.value}</p>;
         },
      },
      {
         headerName: "Completed $ ",
         field: "provAbbr",
         width: 100,
         minWidth: 150,
         cellRenderer: function (params) {
            return <p className="ag_grid_caps cursors ">{params.value}</p>;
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
      minWidth: 100,
   };

   const onGridReady = (params) => {
      // gridApi = params.api;
      setRowData();
   };

   return (
      <>
         <Card className='p-3 d-flex justify-content-between mb-3'>
            <Row>
               <Col lg={3} md={6} className="">
                  <div className="w-100">
                     <div className="d-flex justify-content-between my-3">
                        <strong className=" text_color">Tx Acceptance</strong>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    { label: <span>Add to Home Page</span>, key: "1" },
                                    { label: <span>Show Detail Panel</span>, key: "3" }, {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "4"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color cursors" />
                        </Dropdown>
                     </div>
                     <div className="mt-2">
                        <h4 className="d-flex justify-content-center mb-1">
                           {" "}
                           <strong className=" mb-1">XXXX</strong>
                        </h4>

                     </div>
                  </div>
               </Col>
               <Col lg={3} md={6} className="">
                  <div className="w-100">
                     <div className="d-flex justify-content-between my-3">
                        <strong className=" text_color">Pt Acceptance</strong>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    { label: <span>Add to Home Page</span>, key: "1" },
                                    { label: <span>Show Detail Panel</span>, key: "3" }, {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "4"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color cursors" />
                        </Dropdown>
                     </div>
                     <div className="mt-2">
                        <h4 className="d-flex justify-content-center mb-1">
                           {" "}
                           <strong className=" mb-1">XXXX</strong>
                        </h4>

                     </div>
                  </div>
               </Col>
               <Col lg={3} md={6} className="">
                  <div className="w-100">
                     <div className="d-flex justify-content-between my-3">
                        <strong className=" text_color">Avg Tx Presented</strong>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    { label: <span>Add to Home Page</span>, key: "1" },
                                    { label: <span>Show Detail Panel</span>, key: "3" }, {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "4"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color cursors" />
                        </Dropdown>
                     </div>
                     <div className="mt-2">
                        <h4 className="d-flex justify-content-center mb-1">
                           {" "}
                           <strong className=" mb-1"> XXXX</strong>
                        </h4>

                     </div>
                  </div>
               </Col>
               <Col lg={3} md={6} className="">
                  <div className="w-100">
                     <div className="d-flex justify-content-between my-3">
                        <strong className=" text_color">Avg Tx Accepted</strong>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    { label: <span>Add to Home Page</span>, key: "1" },
                                    { label: <span>Show Detail Panel</span>, key: "3" }, {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "4"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color cursors" />
                        </Dropdown>
                     </div>
                     <div className="mt-2">
                        <h4 className="d-flex justify-content-center mb-1">
                           {" "}
                           <strong className=" mb-1"> XXXX</strong>
                        </h4>

                     </div>
                  </div>
               </Col>
            </Row>
         </Card>
         <Grid
            header={"Emergency Treatment Plans by Provider"}
            onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            // isLoading={isLoadingNPSeen}
            setRowData={setRowData}
         />
         <Card className='p-3 d-flex justify-content-between mt-3'>
            <Row>
               <Col lg={3} md={6} className="">
                  <div className="w-100">
                     <div className="d-flex justify-content-between my-3">
                        <strong className=" text_color">Pts Presented</strong>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    { label: <span>Add to Home Page</span>, key: "1" },
                                    { label: <span>Show Detail Panel</span>, key: "3" }, {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "4"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color cursors" />
                        </Dropdown>
                     </div>
                     <div className="mt-2">
                        <h4 className="d-flex justify-content-center mb-1">
                           {" "}
                           <strong className=" mb-1">XXXX</strong>
                        </h4>

                     </div>
                  </div>
               </Col>
               <Col lg={3} md={6} className="">
                  <div className="w-100">
                     <div className="d-flex justify-content-between my-3">
                        <strong className=" text_color">Pts Accepted</strong>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    { label: <span>Add to Home Page</span>, key: "1" },
                                    { label: <span>Show Detail Panel</span>, key: "3" }, {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "4"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color cursors" />
                        </Dropdown>
                     </div>
                     <div className="mt-2">
                        <h4 className="d-flex justify-content-center mb-1">
                           {" "}
                           <strong className=" mb-1">XXXX</strong>
                        </h4>

                     </div>
                  </div>
               </Col>
               <Col lg={3} md={6} className="">
                  <div className="w-100">
                     <div className="d-flex justify-content-between my-3">
                        <strong className=" text_color">Emergency Exams</strong>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    { label: <span>Add to Home Page</span>, key: "1" },
                                    { label: <span>Show Detail Panel</span>, key: "3" }, {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "4"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color cursors" />
                        </Dropdown>
                     </div>
                     <div className="mt-2">
                        <h4 className="d-flex justify-content-center mb-1">
                           {" "}
                           <strong className=" mb-1"> XXXX</strong>
                        </h4>

                     </div>
                  </div>
               </Col>
               <Col lg={3} md={6} className="">
                  <div className="w-100">
                     <div className="d-flex justify-content-between my-3">
                        <strong className=" text_color">Diag %</strong>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    { label: <span>Add to Home Page</span>, key: "1" },
                                    { label: <span>Show Detail Panel</span>, key: "3" }, {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "4"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color cursors" />
                        </Dropdown>
                     </div>
                     <div className="mt-2">
                        <h4 className="d-flex justify-content-center mb-1">
                           {" "}
                           <strong className=" mb-1"> XXXX</strong>
                        </h4>

                     </div>
                  </div>
               </Col>
            </Row>
         </Card>
         <Card className="p-3 my-3">
            <Row>
               <Col lg={6} md={6} className="">
                  <div className="w-100">
                     <div className="d-flex justify-content-between my-3">
                        <strong className=" text_color">Presented</strong>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    { label: <span>Add to Home Page</span>, key: "1" },
                                    { label: <span>Show Detail Panel</span>, key: "3" }, {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "4"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color cursors" />
                        </Dropdown>
                     </div>
                     <div className="mt-2">
                        <h4 className="d-flex justify-content-center mb-1">
                           {" "}
                           <strong className=" mb-1">XXXX</strong>
                        </h4>

                     </div>
                  </div>
               </Col>
               <Col lg={6} md={6} className="">
                  <div className="w-100">
                     <div className="d-flex justify-content-between my-3">
                        <strong className=" text_color">Accepted</strong>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    { label: <span>Add to Home Page</span>, key: "1" },
                                    { label: <span>Show Detail Panel</span>, key: "3" }, {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "4"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color cursors" />
                        </Dropdown>
                     </div>
                     <div className="mt-2">
                        <h4 className="d-flex justify-content-center mb-1">
                           {" "}
                           <strong className=" mb-1">XXXX</strong>
                        </h4>

                     </div>
                  </div>
               </Col>
            </Row>
         </Card>
      </>
   )
}

export default Emergency