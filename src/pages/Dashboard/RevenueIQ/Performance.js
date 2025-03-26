import React from 'react'
import { Card, Container, Col, Row, ProgressBar } from "react-bootstrap";
import { BsThreeDots } from "react-icons/bs";
import { Dropdown, Menu, Popover } from "antd";
import FilterDashboard from '../dashboardHome/FilterDashboard'
import Grid from './../../../components/common/ModalGrid';

const Performance = () => {

   // const [hasFilter, setHasFilter] = useState(true);
   // const labels = [
   //    "January",
   //    "February",
   //    "March",
   //    "April",
   //    "May",
   //    "June",
   //    "July",
   // ];

   return (
      <>
         <Container className="dashboard_section mt-4">
            <FilterDashboard />
            <Row className='my-2'>
               <Col sm={4}>
                  <Card className="big_cards_card my-2 rounded_md p-3">
                     {/*card heading  */}
                     <div className="d-flex px-2 justify-content-between align-items-center ">
                        <h6 className="font_bold">Recalls Scheduled</h6>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Add to Home Page</span>, key: "0" },
                                    { label: <span>Show Detail Panel</span>, key: "1" },
                                    {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "3"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color" />
                        </Dropdown>
                     </div>
                     {/*end card heading  */}
                     {/*  progress bar  */}
                     <div className="py-1 mb-2 progress_card">
                        <div className="d-flex mb-2 align-items-center justify-content-between px-2 ">

                           <h5 className="progress_heading  text_color text-center">
                              Percentage of Recall Opportunities Scheduled
                           </h5>
                           <Dropdown
                              className="mt-4"
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                 <Menu
                                    items={[
                                       { label: <span>Add to Home Page</span>, key: "0" },
                                       { label: <span>Show Detail Panel</span>, key: "1" },
                                       {
                                          label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                             <span>Help</span>
                                          </Popover>, key: "3"
                                       },
                                    ]}
                                 />
                              )}
                           >
                              <BsThreeDots className="text_color hover_dots text-white" />
                           </Dropdown>
                        </div>
                        <div>
                           <ProgressBar
                              now={75}
                              label={`${75}%`}
                              className="mt-3"
                              style={{ height: "0.6rem" }}
                           />
                        </div>
                        <hr />
                        {/* end progress bar  */}

                        {/* OUTCOMES */}
                        <div className="d-flex justify-content-between align-items-center">
                           <Col lg={6} sm={6} md={6}>
                              <strong>Outcomes</strong>
                              <div className='d-flex justify-content-center py-5'>
                                 <strong>0</strong>
                              </div>
                           </Col>
                           <Col lg={6} sm={6} md={6}>
                              <strong>Reasons</strong>
                              <div className='d-flex justify-content-center py-5'>
                                 <strong>0</strong>
                              </div>
                           </Col>
                        </div>
                        {/* OUTCOMES */}
                        <hr />
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Attempts
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Marked Scheduled
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Scheduled
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                     </div>
                  </Card>
               </Col>
               <Col sm={4}>
                  <Card className="big_cards_card my-2 rounded_md p-3">
                     {/*card heading  */}
                     <div className="d-flex px-2 justify-content-between align-items-center ">
                        <h6 className="font_bold">Treatment Scheduled</h6>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Add to Home Page</span>, key: "0" },
                                    { label: <span>Show Detail Panel</span>, key: "1" },
                                    {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "3"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color" />
                        </Dropdown>
                     </div>
                     {/*end card heading  */}
                     {/*  progress bar  */}
                     <div className="py-1 mb-2 progress_card">
                        <div className="d-flex mb-2 align-items-center justify-content-between px-2 ">

                           <h5 className="progress_heading  text_color text-center">
                              Outgoing Treatment Opportunities Taken
                           </h5>
                           <Dropdown
                              className="mt-4"
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                 <Menu
                                    items={[
                                       { label: <span>Add to Home Page</span>, key: "0" },
                                       { label: <span>Show Detail Panel</span>, key: "1" },
                                       {
                                          label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                             <span>Help</span>
                                          </Popover>, key: "3"
                                       },
                                    ]}
                                 />
                              )}
                           >
                              <BsThreeDots className="text_color hover_dots text-white" />
                           </Dropdown>
                        </div>
                        <div>
                           <ProgressBar
                              now={75}
                              label={`${75}%`}
                              className="mt-3"
                              style={{ height: "0.6rem" }}
                           />
                        </div>
                        <hr />
                        {/* end progress bar  */}

                        {/* OUTCOMES */}
                        <div className="d-flex justify-content-between align-items-center">
                           <Col lg={6} sm={6} md={6}>
                              <strong>Outcomes</strong>
                              <div className='d-flex justify-content-center py-5'>
                                 <strong>0</strong>
                              </div>
                           </Col>
                           <Col lg={6} sm={6} md={6}>
                              <strong>Reasons</strong>
                              <div className='d-flex justify-content-center py-5'>
                                 <strong>0</strong>
                              </div>
                           </Col>
                        </div>
                        {/* OUTCOMES */}
                        <hr />
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Attempts
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Marked Scheduled
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Scheduled
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                     </div>
                  </Card>
               </Col>
               <Col sm={4}>
                  <Card className="big_cards_card my-2 rounded_md p-3">
                     {/*card heading  */}
                     <div className="d-flex px-2 justify-content-between align-items-center ">
                        <h6 className="font_bold">Patient Reactivation</h6>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Add to Home Page</span>, key: "0" },
                                    { label: <span>Show Detail Panel</span>, key: "1" },
                                    {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "3"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color" />
                        </Dropdown>
                     </div>
                     {/*end card heading  */}
                     {/*  progress bar  */}
                     <div className="py-1 mb-2 progress_card">
                        <div className="d-flex mb-2 align-items-center justify-content-between px-2 ">

                           <h5 className="progress_heading  text_color text-center">
                              Outgoing Reactivation Opportunities Taken
                           </h5>
                           <Dropdown
                              className="mt-4"
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                 <Menu
                                    items={[
                                       { label: <span>Add to Home Page</span>, key: "0" },
                                       { label: <span>Show Detail Panel</span>, key: "1" },
                                       {
                                          label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                             <span>Help</span>
                                          </Popover>, key: "3"
                                       },
                                    ]}
                                 />
                              )}
                           >
                              <BsThreeDots className="text_color hover_dots text-white" />
                           </Dropdown>
                        </div>
                        <div>
                           <ProgressBar
                              now={75}
                              label={`${75}%`}
                              className="mt-3"
                              style={{ height: "0.6rem" }}
                           />
                        </div>
                        <hr />
                        {/* end progress bar  */}

                        {/* OUTCOMES */}
                        <div className="d-flex justify-content-between align-items-center">
                           <Col lg={6} sm={6} md={6}>
                              <strong>Outcomes</strong>
                              <div className='d-flex justify-content-center py-5'>
                                 <strong>0</strong>
                              </div>
                           </Col>
                           <Col lg={6} sm={6} md={6}>
                              <strong>Reasons</strong>
                              <div className='d-flex justify-content-center py-5'>
                                 <strong>0</strong>
                              </div>
                           </Col>
                        </div>
                        {/* OUTCOMES */}
                        <hr />
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Attempts
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Marked Scheduled
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Scheduled
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                     </div>
                  </Card>
               </Col>
               <Col sm={4}>
                  <Card className="big_cards_card my-2 rounded_md p-3">
                     {/*card heading  */}
                     <div className="d-flex px-2 justify-content-between align-items-center ">
                        <h6 className="font_bold">Cancelled Appointments Reappointed</h6>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Add to Home Page</span>, key: "0" },
                                    { label: <span>Show Detail Panel</span>, key: "1" },
                                    {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "3"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color" />
                        </Dropdown>
                     </div>
                     {/*end card heading  */}
                     {/*  progress bar  */}
                     <div className="py-1 mb-2 progress_card">
                        <div className="d-flex mb-2 align-items-center justify-content-between px-2 ">

                           <h5 className="progress_heading  text_color text-center">
                              Outgoing Cancelled Appointment Opportunities Taken
                           </h5>
                           <Dropdown
                              className="mt-4"
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                 <Menu
                                    items={[
                                       { label: <span>Add to Home Page</span>, key: "0" },
                                       { label: <span>Show Detail Panel</span>, key: "1" },
                                       {
                                          label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                             <span>Help</span>
                                          </Popover>, key: "3"
                                       },
                                    ]}
                                 />
                              )}
                           >
                              <BsThreeDots className="text_color hover_dots text-white" />
                           </Dropdown>
                        </div>
                        <div>
                           <ProgressBar
                              now={75}
                              label={`${75}%`}
                              className="mt-3"
                              style={{ height: "0.6rem" }}
                           />
                        </div>
                        <hr />
                        {/* end progress bar  */}

                        {/* OUTCOMES */}
                        <div className="d-flex justify-content-between align-items-center">
                           <Col lg={6} sm={6} md={6}>
                              <strong>Outcomes</strong>
                              <div className='d-flex justify-content-center py-5'>
                                 <strong>0</strong>
                              </div>
                           </Col>
                           <Col lg={6} sm={6} md={6}>
                              <strong>Reasons</strong>
                              <div className='d-flex justify-content-center py-5'>
                                 <strong>0</strong>
                              </div>
                           </Col>
                        </div>
                        {/* OUTCOMES */}
                        <hr />
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Attempts
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Marked Scheduled
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Scheduled
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                     </div>
                  </Card>
               </Col>
               <Col sm={4}>
                  <Card className="big_cards_card my-2 rounded_md p-3">
                     {/*card heading  */}
                     <div className="d-flex px-2 justify-content-between align-items-center ">
                        <h6 className="font_bold">Preappointments</h6>
                        <Dropdown
                           placement="topRight"
                           arrow
                           trigger={["click"]}
                           overlay={() => (
                              <Menu
                                 items={[
                                    { label: <span>Add to Home Page</span>, key: "0" },
                                    { label: <span>Show Detail Panel</span>, key: "1" },
                                    {
                                       label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                          <span>Help</span>
                                       </Popover>, key: "3"
                                    },
                                 ]}
                              />
                           )}
                        >
                           <BsThreeDots className="text_color" />
                        </Dropdown>
                     </div>
                     {/*end card heading  */}
                     {/*  progress bar  */}
                     <div className="py-1 mb-2 progress_card">
                        <div className="d-flex mb-2 align-items-center justify-content-between px-2 ">

                           <h5 className="progress_heading  text_color text-center">
                              Outgoing Reappointment Opportunities Taken
                           </h5>
                           <Dropdown
                              className="mt-4"
                              placement="topRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                 <Menu
                                    items={[
                                       { label: <span>Add to Home Page</span>, key: "0" },
                                       { label: <span>Show Detail Panel</span>, key: "1" },
                                       {
                                          label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                                             <span>Help</span>
                                          </Popover>, key: "3"
                                       },
                                    ]}
                                 />
                              )}
                           >
                              <BsThreeDots className="text_color hover_dots text-white" />
                           </Dropdown>
                        </div>
                        <div>
                           <ProgressBar
                              now={75}
                              label={`${75}%`}
                              className="mt-3"
                              style={{ height: "0.6rem" }}
                           />
                        </div>
                        <hr />
                        {/* end progress bar  */}

                        {/* OUTCOMES */}
                        <div className="d-flex justify-content-between align-items-center">
                           <Col lg={6} sm={6} md={6}>
                              <strong>Outcomes</strong>
                              <div className='d-flex justify-content-center py-5'>
                                 <strong>0</strong>
                              </div>
                           </Col>
                           <Col lg={6} sm={6} md={6}>
                              <strong>Reasons</strong>
                              <div className='d-flex justify-content-center py-5'>
                                 <strong>0</strong>
                              </div>
                           </Col>
                        </div>
                        {/* OUTCOMES */}
                        <hr />
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Attempts
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Marked Scheduled
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                        <Row className="border-bottom py-2">
                           <Col xs={6} style={{ textAlign: "right" }}>
                              Scheduled
                           </Col>
                           <Col xs={6}>0</Col>
                        </Row>
                     </div>
                  </Card>
               </Col>
            </Row>
            <Grid />
         </Container>
      </>
   )
}

export default Performance