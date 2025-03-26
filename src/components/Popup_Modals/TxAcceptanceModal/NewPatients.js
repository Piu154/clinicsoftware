// import { Dropdown, Menu } from 'antd'
import React from 'react'
// import { Button, Card, Col, ProgressBar, Row } from 'react-bootstrap'
// import { BsThreeDots } from 'react-icons/bs'
// import Grid from '../../common/ModalGrid'
// import { useDispatch, useSelector } from 'react-redux'
// import { useRef } from 'react'
// import { useState } from 'react'
// import moment from 'moment'
// import DonutChart from '../../../pages/Dashboard/PracticeIQ/YourDashBoard/DonutChart'
// import { Loader } from '../../../UI/Loader/Loader'

const NewPatients = () => {
   // const dispatch = useDispatch()
   // const gridRef = useRef();
   // const [rowData, setRowData] = useState([]);
   // // const { startDate, setStartDate, endDate, setEndDate } = useContext(Context)
   // const { PtAccept, isLoadingPtAccept, statusPtAccept } = useSelector((state) => state.practiceIQData);

   // console.log('PtAccept', PtAccept)

   // const [columnDefs] = useState([
   //    {
   //       headerName: "Patient",
   //       field: "patient",
   //       floatingFilter: true,
   //       width: 150,
   //       minWidth: 200,
   //       cellRenderer: function (params) {
   //          return (
   //             <p className="ag_grid_caps cursors head_td ">
   //                {params.value}
   //             </p>
   //          );
   //       },
   //    },
   //    {
   //       headerName: "Plan Name",
   //       field: "cellNO",
   //       width: 150,
   //       minWidth: 200,
   //       cellRenderer: function (params) {
   //          return <p className="  cursors ">{params.value}</p>;
   //       },
   //    },
   //    {
   //       headerName: "Created",
   //       field: "homeno",
   //       width: 100,
   //       minWidth: 150,
   //       cellRenderer: function (params) {
   //          return <p className="  ">{params.value}</p>;
   //       },
   //    },

   //    {
   //       headerName: "Plan",
   //       field: "lastseen",
   //       width: 100,
   //       minWidth: 150,
   //       cellRenderer: function (params) {
   //          return <p className="  ">
   //             {/* {params.value} */}
   //             {moment(params.value).format("MM-DD-YYYY")}
   //          </p>;
   //       },
   //    },
   //    {
   //       headerName: "Accepted $",
   //       field: "lastservice",
   //       width: 100,
   //       minWidth: 150,
   //       cellRenderer: function (params) {
   //          return <p className="ag_grid_caps cursors ">{params.value}</p>;
   //       },
   //    },
   //    {
   //       headerName: "Completed $ ",
   //       field: "provAbbr",
   //       width: 100,
   //       minWidth: 150,
   //       cellRenderer: function (params) {
   //          return <p className="ag_grid_caps cursors ">{params.value}</p>;
   //       },
   //    },
   //    {
   //       headerName: "Scheduled $ ",
   //       field: "provAbbr",
   //       width: 100,
   //       minWidth: 150,
   //       cellRenderer: function (params) {
   //          return <p className="ag_grid_caps cursors ">{params.value}</p>;
   //       },
   //    }
   //    // {
   //    //    headerName: "Insurance",
   //    //    field: "",
   //    //    width: 100,
   //    //    minWidth: 150,
   //    //    cellRenderer: function (params) {
   //    //       return (
   //    //          <div className="">
   //    //             <span className={`${params.value ? "is_active" : "in_active"}`}>
   //    //                {params.value ? "Active" : "Inactive"}
   //    //             </span>
   //    //          </div>
   //    //       );
   //    //    },
   //    // },
   // ]);
   // const defaultColDef = {
   //    filter: true,
   //    sortable: true,
   //    floatingFilter: true,
   //    flex: 1,
   //    resizable: true,
   //    height: 100,
   //    minWidth: 100,
   // };

   // const onGridReady = (params) => {
   //    // gridApi = params.api;
   //    setRowData();
   // };

   return (
      <>
         {/* <Card className='p-3 d-flex justify-content-between mb-3'>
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
                                    { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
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
                           <strong className=" mb-1">
                           {isLoadingPtAccept ? (<Loader paramsHeight={10} />) : (PtAccept?.txAcceptance?.toFixed(2))}
                           </strong>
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
                                    { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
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
                           <strong className=" mb-1">
                           {isLoadingPtAccept ? (<Loader paramsHeight={10} />) : (PtAccept?.ptAcceptance?.toFixed(2))}
                           </strong>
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
                                    { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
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
                           <strong className=" mb-1">
                           {isLoadingPtAccept ? (<Loader paramsHeight={10} />) : (PtAccept?.avgTxPresented?.toFixed(2))}</strong>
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
                                    { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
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
                           <strong className=" mb-1">
                           {isLoadingPtAccept ? (<Loader paramsHeight={10} />) : (PtAccept?.avgTxAccepted?.toFixed(2))}
                           </strong>
                        </h4>

                     </div>
                  </div>
               </Col>
            </Row>
         </Card>
         <Grid
            header={"New Patient Treatment Plans by Provider"}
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
                                    { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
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
                           <strong className=" mb-1">
                           {isLoadingPtAccept ? (<Loader paramsHeight={10} />) : (PtAccept?.ptsPresented)}
                           </strong>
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
                                    { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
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
                           <strong className=" mb-1">
                           {isLoadingPtAccept ? (<Loader paramsHeight={10} />) : (PtAccept?.ptsAccepted)}
                           </strong>
                        </h4>

                     </div>
                  </div>
               </Col>
               <Col lg={3} md={6} className="">
                  <div className="w-100">
                     <div className="d-flex justify-content-between my-3">
                        <strong className=" text_color">Comp Exams</strong>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                                 overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Set Goal</span>, key: "0" },
                                    { label: <span>Add to Home Page</span>, key: "1" },
                                    { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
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
                           <strong className=" mb-1">
                           {isLoadingPtAccept ? (<Loader paramsHeight={10} />) : (PtAccept?.compExams)}
                           </strong>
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
                                    { label: <span>Show Detail Panel</span>, key: "3" },{ label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                                <span>Help</span>
                                             </Popover>, key: "4" },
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
                           <strong className=" mb-1">
                           {isLoadingPtAccept ? (<Loader paramsHeight={10} />) : (PtAccept?.diag?.toFixed(2))}
                           </strong>
                        </h4>

                     </div>
                  </div>
               </Col>
            </Row>
         </Card>
         <Card className="p-3 my-3">
            <Row>
               <Col lg={4} md={6}>
                  <DonutChart loading={false} graphData={[]} />
               </Col>
               <Col lg={4} md={6}>
                  <DonutChart loading={false} graphData={[]} />
               </Col>
            </Row>
         </Card> */}
      </>
   )
}

export default NewPatients