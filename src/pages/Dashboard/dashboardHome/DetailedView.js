import React from "react";
import { Col, Row, ProgressBar } from "react-bootstrap";
import { BsAlarmFill, BsThreeDots, BsCurrencyDollar } from "react-icons/bs";
import { FaUserFriends, FaCalendarPlus } from "react-icons/fa";
import { Dropdown, Menu, Popover, Progress } from "antd";
import { useNavigate } from "react-router-dom";

const DetailedView = () => {
  const navigate = useNavigate();
  // const labels = [
  //   "January",
  //   "February",
  //   "March",
  //   "April",
  //   "May",
  //   "June",
  //   "July",
  // ];

  return (
    <>
      <Row className="justify-content-center mt-3">
        <Col lg={3} md={6} className="">
          <div className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
            <div className="w-100">
              <div className="d-flex justify-content-end">
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        {
                          label: (
                            <div
                              onClick={() =>
                                navigate("/dashboard/Goal-Settings")
                              }
                            >
                              Set Goal
                            </div>
                          ),
                          key: "0",
                        },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <Popover
                              placement="bottomLeft"
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger="click"
                              style={{ zIndex: "9999999" }}
                            >
                              <span>Help</span>
                            </Popover>
                          ),
                          key: "4",
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </div>
              <BsAlarmFill className="clock_icon dash_icon" />
              <div className="details mt-2">
                <p className=" text_color ">On Schedule</p>
                <div className="">
                  <small className="text_color">$</small>
                  <span className="font_bold">xxx</span>
                </div>
              </div>
              <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                Today
              </small>
            </div>
          </div>
        </Col>
        <Col lg={3} md={6} className="">
          <div className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
            <div className="w-100">
              <div className="d-flex justify-content-end">
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        {
                          label: (
                            <div
                              onClick={() =>
                                navigate("/dashboard/Goal-Settings")
                              }
                            >
                              Set Goal
                            </div>
                          ),
                          key: "0",
                        },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <Popover
                              placement="bottomLeft"
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger="click"
                              style={{ zIndex: "9999999" }}
                            >
                              <span>Help</span>
                            </Popover>
                          ),
                          key: "4",
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </div>
              <FaCalendarPlus className="cal_icon dash_icon" />
              <div className="details mt-2">
                <p className=" text_color ">Appmts Added</p>
                <div className="">
                  <small className="text_color">$</small>
                  <span className="font_bold">xxx</span>
                </div>
              </div>
              <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                Today
              </small>
            </div>
          </div>
        </Col>
        <Col lg={3} md={6} className="">
          <div className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius border_radius">
            <div className="w-100">
              <div className="d-flex justify-content-end">
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        {
                          label: (
                            <div
                              onClick={() =>
                                navigate("/dashboard/Goal-Settings")
                              }
                            >
                              Set Goal
                            </div>
                          ),
                          key: "0",
                        },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <Popover
                              placement="bottomLeft"
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger="click"
                              style={{ zIndex: "9999999" }}
                            >
                              <span>Help</span>
                            </Popover>
                          ),
                          key: "4",
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </div>
              <BsCurrencyDollar className="dash_icon  dollar_icon " />
              <div className="details mt-2">
                <p className=" text_color ">Appmts Dollars Added</p>
                <div className="">
                  <small className="text_color">$</small>
                  <span className="font_bold">xxx</span>
                </div>
              </div>
              <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                Today
              </small>
            </div>
          </div>
        </Col>
        <Col lg={3} md={6} className="">
          <div className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
            <div className="w-100">
              <div className="d-flex justify-content-end">
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        {
                          label: (
                            <div
                              onClick={() =>
                                navigate("/dashboard/Goal-Settings")
                              }
                            >
                              Set Goal
                            </div>
                          ),
                          key: "0",
                        },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <Popover
                              placement="bottomLeft"
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger="click"
                              style={{ zIndex: "9999999" }}
                            >
                              <span>Help</span>
                            </Popover>
                          ),
                          key: "4",
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </div>
              <FaUserFriends className="dash_icon user_icon " />
              <div className="details mt-2">
                <p className=" text_color ">New Patients Added </p>
                <div className="">
                  {/* <small className="text_color">$</small> */}
                  <span className="font_bold">XXXX</span>
                </div>
              </div>
              <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                Today
              </small>
            </div>
          </div>
        </Col>
        <Col lg={3} md={6} className="">
          <div className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
            <div className="w-100">
              <div className="d-flex justify-content-end">
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        {
                          label: (
                            <div
                              onClick={() =>
                                navigate("/dashboard/Goal-Settings")
                              }
                            >
                              Set Goal
                            </div>
                          ),
                          key: "0",
                        },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <Popover
                              placement="bottomLeft"
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger="click"
                              style={{ zIndex: "9999999" }}
                            >
                              <span>Help</span>
                            </Popover>
                          ),
                          key: "4",
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </div>
              <FaUserFriends className="dash_icon user_icon " />
              <div className="details mt-2">
                <p className=" text_color ">New Patients Showed Up</p>
                <div className="">
                  {/* <small className="text_color">$</small> */}
                  <span className="font_bold">XXXX</span>
                </div>
              </div>
              <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                Today
              </small>
            </div>
          </div>
        </Col>
      </Row>

      {/* bigCards *************************************** */}
      <div className="big_cards mt-2">
        <Row className="justify-content-center mt-3">
          {/* second section 1st item  */}
          {/* 1st card *****************************************************************888 */}
          <Col lg={4} md={6}>
            <div className="big_cards_card m-1 p-3 bg-white shadow-sm">
              {/*card heading  */}
              <div className="d-flex px-2 justify-content-between ">
                <h6 className="font_bold">Production</h6>
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        {
                          label: (
                            <div
                              onClick={() =>
                                navigate("/dashboard/Goal-Settings")
                              }
                            >
                              Set Goal
                            </div>
                          ),
                          key: "0",
                        },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <Popover
                              placement="bottomLeft"
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger="click"
                              style={{ zIndex: "9999999" }}
                            >
                              <span>Help</span>
                            </Popover>
                          ),
                          key: "4",
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color" />
                </Dropdown>
              </div>
              {/*end card heading  */}
              {/* progress  */}
              <div className="border-bottom py-4 progress_card">
                <div className="d-flex align-items-center justify-content-between px-2 ">
                  <div></div>
                  <p className="progress_heading text_color text-center">
                    Gross
                  </p>
                  <Dropdown
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          {
                            label: (
                              <div
                                onClick={() =>
                                  navigate("/dashboard/Goal-Settings")
                                }
                              >
                                Set Goal
                              </div>
                            ),
                            key: "0",
                          },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color hover_dots text-white" />
                  </Dropdown>
                </div>
                <div>
                  <span className="text_color">$XXX</span>
                  <ProgressBar
                    now={75}
                    label={`${75}%`}
                    className="mt-3"
                    style={{ height: "0.6rem" }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* progress  */}
              <div className="border-bottom py-4 progress_card">
                <div className="d-flex align-items-center justify-content-between px-2 ">
                  <p className="progress_heading text_color text-center">
                    By Provider (gross)
                  </p>
                  <Dropdown
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          {
                            label: (
                              <div
                                onClick={() =>
                                  navigate("/dashboard/Goal-Settings")
                                }
                              >
                                Set Goal
                              </div>
                            ),
                            key: "0",
                          },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color hover_dots text-white" />
                  </Dropdown>
                </div>
                <Row>
                  <Col lg={4} className=" d-flex justify-content-center m-auto">
                    <Progress
                      type="circle"
                      percent={100}
                      strokeColor="#2AADF3"
                      strokeWidth={15}
                    />
                  </Col>
                </Row>
              </div>
              {/* end progress  */}
              {/* progress  */}
              <div className="border-bottom py-4 progress_card">
                <div className="d-flex align-items-center justify-content-between px-2 ">
                  <div></div>
                  <p className="progress_heading text_color text-center">
                    Collections
                  </p>
                  <Dropdown
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          {
                            label: (
                              <div
                                onClick={() =>
                                  navigate("/dashboard/Goal-Settings")
                                }
                              >
                                Set Goal
                              </div>
                            ),
                            key: "0",
                          },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color hover_dots text-white" />
                  </Dropdown>
                </div>
                <div>
                  <span className="text_color">$xxxx,xxx</span>
                  <ProgressBar
                    now={25}
                    label={`${25}%`}
                    className="mt-3"
                    style={{ height: "0.6rem" }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* <div className="border-bottom pb-4 pt-2 section_card">
              <div className="font_bold text_color">By Provider (Gross)</div>
              <div className="font_bold text-center my-3">0.00</div>
            </div> */}
              <Row className="border-bottom  py-2">
                <Col xs={6} className=" px-5 " style={{ textAlign: "right" }}>
                  Adj Production
                </Col>
                <Col xs={6}>$xxxxx</Col>
              </Row>
              <Row className="border-bottom  py-2">
                <Col xs={6} className=" px-5 " style={{ textAlign: "right" }}>
                  Collections
                </Col>
                <Col xs={6}>$xxxxx</Col>
              </Row>
              <Row className="border-bottom  py-2">
                <Col xs={6} className=" px-5 " style={{ textAlign: "right" }}>
                  Projection
                </Col>
                <Col xs={6}>$xxxxx</Col>
              </Row>
              <Row className="border-bottom  py-2">
                <Col xs={6} className=" px-5 " style={{ textAlign: "right" }}>
                  $$ Appmt
                </Col>
                <Col xs={6}>$xxxxx</Col>
              </Row>
            </div>
          </Col>
          {/* 2nd card  *******************************************************************8*/}
          <Col lg={4} md={6}>
            <div className="big_cards_card m-1 p-3 bg-white shadow-sm">
              {/*card heading  */}
              <div className="d-flex px-2 justify-content-between ">
                <h6 className="font_bold">Patient Retention</h6>
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        {
                          label: (
                            <div
                              onClick={() =>
                                navigate("/dashboard/Goal-Settings")
                              }
                            >
                              Set Goal
                            </div>
                          ),
                          key: "0",
                        },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <Popover
                              placement="bottomLeft"
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger="click"
                              style={{ zIndex: "9999999" }}
                            >
                              <span>Help</span>
                            </Popover>
                          ),
                          key: "4",
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color" />
                </Dropdown>
              </div>
              {/*end card heading  */}
              {/* progress  */}
              <div className="border-bottom py-4 progress_card">
                <div className="d-flex align-items-center justify-content-between px-2 ">
                  <div></div>
                  <p className="progress_heading text_color text-center">
                    NP Seen
                  </p>
                  <Dropdown
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          {
                            label: (
                              <div
                                onClick={() =>
                                  navigate("/dashboard/Goal-Settings")
                                }
                              >
                                Set Goal
                              </div>
                            ),
                            key: "0",
                          },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color hover_dots text-white" />
                  </Dropdown>
                </div>
                <div>
                  <span className="text_color">$</span>
                  <ProgressBar
                    now={50}
                    label={`${50}%`}
                    className="mt-3"
                    style={{ height: "0.6rem" }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* progress  */}
              <div className="border-bottom py-4 progress_card">
                <div className="d-flex align-items-center justify-content-between px-2 ">
                  <div></div>
                  <p className="progress_heading text_color text-center">
                    Active Pts
                  </p>
                  <Dropdown
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          {
                            label: (
                              <div
                                onClick={() =>
                                  navigate("/dashboard/Goal-Settings")
                                }
                              >
                                Set Goal
                              </div>
                            ),
                            key: "0",
                          },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color hover_dots text-white" />
                  </Dropdown>
                </div>
                <div>
                  <span className="text_color">$xxxx</span>
                  <ProgressBar
                    now={75}
                    label={`${75}%`}
                    className="mt-3"
                    style={{ height: "0.6rem" }}
                  />
                </div>
              </div>
              {/* end progress  */}

              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  NP Pre-Appmnt
                </Col>
                <Col xs={6}>XX%</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  GRetention %
                </Col>
                <Col xs={6}>XX %</Col>
              </Row>

              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Going Inactive
                </Col>
                <Col xs={6}>XXX</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Active Scheduled %
                </Col>
                <Col xs={6}>XXX%</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Reactivated
                </Col>
                <Col xs={6}>XXX</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Pt Growth 12M
                </Col>
                <Col xs={6}>XXX</Col>
              </Row>
            </div>
          </Col>
          {/* 3rd card ***********************************************************************************8 */}
          <Col lg={4} md={6}>
            <div className="big_cards_card m-1 p-3 bg-white shadow-sm">
              {/*card heading  */}
              <div className="d-flex px-2 justify-content-between ">
                <h6 className="font_bold">Treatment Acceptance</h6>
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        {
                          label: (
                            <div
                              onClick={() =>
                                navigate("/dashboard/Goal-Settings")
                              }
                            >
                              Set Goal
                            </div>
                          ),
                          key: "0",
                        },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <Popover
                              placement="bottomLeft"
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger="click"
                              style={{ zIndex: "9999999" }}
                            >
                              <span>Help</span>
                            </Popover>
                          ),
                          key: "4",
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color" />
                </Dropdown>
              </div>
              {/*end card heading  */}
              {/* rounded progress  */}
              <div className="border-bottom py-1 progress_card">
                <div className="d-flex align-items-center justify-content-between px-2 ">
                  <div></div>
                  <p className="progress_heading  text_color text-center">
                    Tx Accept %
                  </p>
                  <Dropdown
                    className="mt-4"
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          {
                            label: (
                              <div
                                onClick={() =>
                                  navigate("/dashboard/Goal-Settings")
                                }
                              >
                                Set Goal
                              </div>
                            ),
                            key: "0",
                          },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color hover_dots text-white" />
                  </Dropdown>
                </div>
                <div className="d-flex justify-content-around align-items-center">
                  <span className="text_color">XX.x%</span>
                  <Progress
                    type="dashboard"
                    percent={75}
                    width={80}
                    gapDegree={180}
                    strokeColor="rgb(69, 210, 185)"
                  />
                </div>
              </div>
              {/* end rounded progress  */}
              {/* rounded progress  */}
              <div className="border-bottom py-1 progress_card">
                <div className="d-flex align-items-center justify-content-between px-2 ">
                  <div></div>
                  <p className="progress_heading text_color text-center">
                    Pt Accept %
                  </p>
                  <Dropdown
                    placement="topRight"
                    className="mt-4"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          {
                            label: (
                              <div
                                onClick={() =>
                                  navigate("/dashboard/Goal-Settings")
                                }
                              >
                                Set Goal
                              </div>
                            ),
                            key: "0",
                          },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color hover_dots text-white" />
                  </Dropdown>
                </div>
                <div className="d-flex justify-content-around align-items-center">
                  <span className="text_color">XX.x%</span>
                  <Progress
                    type="dashboard"
                    percent={75}
                    width={80}
                    gapDegree={180}
                    strokeColor="rgb(69, 210, 185)"
                  />
                </div>
              </div>
              {/* end rounded progress  */}
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Patients Seen
                </Col>
                <Col xs={6}>xxxx</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Diag %
                </Col>
                <Col xs={6}>xxxx%</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Tx Presented
                </Col>
                <Col xs={6}>$xxxx</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Tx Accepted
                </Col>
                <Col xs={6}>$xxxx</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Pts Presented
                </Col>
                <Col xs={6}>xxxx</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Pts Accepted
                </Col>
                <Col xs={6}>xx</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Same Day Treatment
                </Col>
                <Col xs={6}>$xx</Col>
              </Row>
            </div>
          </Col>
          {/* 4th Cards *************************************************************************************** */}
          <Col lg={4} md={6}>
            <div className="big_cards_card  mt-3  p-3 bg-white shadow-sm">
              {/*card heading  */}
              <div className="d-flex px-2 justify-content-between ">
                <h6 className="font_bold">Hyg Retention</h6>
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        {
                          label: (
                            <div
                              onClick={() =>
                                navigate("/dashboard/Goal-Settings")
                              }
                            >
                              Set Goal
                            </div>
                          ),
                          key: "0",
                        },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <Popover
                              placement="bottomLeft"
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger="click"
                              style={{ zIndex: "9999999" }}
                            >
                              <span>Help</span>
                            </Popover>
                          ),
                          key: "4",
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color" />
                </Dropdown>
              </div>
              {/*end card heading  */}
              {/* <div className="d-flex mt-2 align-items-center">
                <div
                  className=" px-4   py-2 shadow mr-2 bg-white"
                  style={{ borderRadius: "16px", cursor: "pointer" }}
                >
                  Hyg
                </div>
                <div
                  className="  px-4   py-2  mr-2 bg-white"
                  style={{ borderRadius: "16px", cursor: "pointer" }}
                >
                  Recall
                </div>
              </div> */}
              {/* progress  */}
              <div className="border-bottom py-4 progress_card">
                <div className="d-flex align-items-center justify-content-between px-2 ">
                  <div></div>
                  <p className="progress_heading text_color text-center">
                    Recall Current
                  </p>

                  <Dropdown
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          {
                            label: (
                              <div
                                onClick={() =>
                                  navigate("/dashboard/Goal-Settings")
                                }
                              >
                                Set Goal
                              </div>
                            ),
                            key: "0",
                          },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color hover_dots text-white" />
                  </Dropdown>
                </div>
                <div>
                  <span className="text_color">XX%</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className="mt-3"
                    style={{ height: "0.6rem" }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* progress  */}
              <div className="border-bottom py-4 progress_card">
                <div className="d-flex align-items-center justify-content-between px-2 ">
                  <div></div>
                  <p className="progress_heading text_color text-center">
                    Hyg Pre-appmt
                  </p>

                  <Dropdown
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          {
                            label: (
                              <div
                                onClick={() =>
                                  navigate("/dashboard/Goal-Settings")
                                }
                              >
                                Set Goal
                              </div>
                            ),
                            key: "0",
                          },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color hover_dots text-white" />
                  </Dropdown>
                </div>
                <div>
                  <span className="text_color">XX%</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className="mt-3"
                    style={{ height: "0.6rem" }}
                  />
                </div>
              </div>
              {/* end progress  */}
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Hyg Pts Seen
                </Col>
                <Col xs={6}>xx</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Hyg Pts Re-appntd
                </Col>
                <Col xs={6}>xxxx</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Recall Overdue
                </Col>
                <Col xs={6}>xx</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Not on Recall
                </Col>
                <Col xs={6}>xx</Col>
              </Row>
            </div>
          </Col>
          {/* 5th Cards *************************************************************************************** */}
          <Col lg={4} md={6}>
            <div className="big_cards_card mt-3 p-3 bg-white shadow-sm">
              {/*card heading  */}
              <div className="d-flex px-2 justify-content-between ">
                <h6 className="font_bold">Accounts Receivables</h6>
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        {
                          label: (
                            <div
                              onClick={() =>
                                navigate("/dashboard/Goal-Settings")
                              }
                            >
                              Set Goal
                            </div>
                          ),
                          key: "0",
                        },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <Popover
                              placement="bottomLeft"
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger="click"
                              style={{ zIndex: "9999999" }}
                            >
                              <span>Help</span>
                            </Popover>
                          ),
                          key: "4",
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color" />
                </Dropdown>
              </div>
              {/*end card heading  */}
              {/* progress  */}
              <div className="border-bottom py-4 progress_card">
                <div className="d-flex align-items-center justify-content-between px-2 ">
                  <div></div>
                  <p className="progress_heading text_color text-center">
                    AR Days
                  </p>

                  <Dropdown
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          {
                            label: (
                              <div
                                onClick={() =>
                                  navigate("/dashboard/Goal-Settings")
                                }
                              >
                                Set Goal
                              </div>
                            ),
                            key: "0",
                          },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color hover_dots text-white" />
                  </Dropdown>
                </div>
                <div>
                  <span className="text_color">XX%</span>
                  <ProgressBar
                    now={35}
                    label={`${35}%`}
                    className="mt-3"
                    style={{ height: "0.6rem" }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* progresses  */}
              <div className="border-bottom py-4 progress_card">
                <div className="d-flex align-items-center justify-content-between px-2 ">
                  <div></div>
                  <p className="progress_heading text_color text-center">
                    AR (Current)
                  </p>
                  <div>X.XM</div>
                  {/* <Dropdown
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
                  <BsThreeDots className="text_color hover_dots text-white" />
                </Dropdown> */}
                </div>
                <div className="d-flex align-items-center">
                  <span className="mr-2">Current</span>
                  <Progress
                    percent={134}
                    format={(percent) => `${percent}k`}
                    steps={1}
                    strokeColor="blue"
                  />
                </div>
                <div className="d-flex align-items-center">
                  <span className="mr-2">30Days</span>
                  <Progress
                    percent={234}
                    format={(percent) => `${percent}k`}
                    steps={2}
                    strokeColor="blue"
                  />
                </div>
                <div className="d-flex align-items-center">
                  <span className="mr-2">60Days</span>
                  <Progress
                    percent={534}
                    format={(percent) => `${percent}k`}
                    steps={3}
                    strokeColor="blue"
                  />
                </div>
                <div className="d-flex align-items-center">
                  <span className="mr-2">90Days</span>
                  <Progress
                    percent={42.4}
                    size="small"
                    format={(percent) => `${percent}M`}
                    width={10}
                    gapDegree={180}
                    strokeColor="rgb(69, 210, 185)"
                  />
                </div>
              </div>
              {/* end progresses  */}

              <Row className="border-bottom py-2">
                <Col lg={6} style={{ textAlign: "right" }}>
                  AR Ratio
                </Col>
                <Col lg={6}>$ xx%</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col lg={6} style={{ textAlign: "right" }}>
                  Total AR
                </Col>
                <Col lg={6}>$ xxM</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col lg={6} style={{ textAlign: "right" }}>
                  Insurance AR
                </Col>
                <Col lg={6}>$ xx%</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col lg={6} style={{ textAlign: "right" }}>
                  Patient AR
                </Col>
                <Col lg={6}>$ xxM</Col>
              </Row>
              <Row className="border-bottom py-2">
                <Col lg={6} style={{ textAlign: "right" }}>
                  Patient Credits
                </Col>
                <Col lg={6}>$ xxM</Col>
              </Row>
            </div>
          </Col>
          {/* 6h Cards *************************************************************************************** */}

          <Col lg={4} md={6}>
            <div className="big_cards_card mt-3 p-3 bg-white shadow-sm">
              {/*card heading  */}

              <div className="d-flex px-2 mt-2 justify-content-between ">
                <h6 className="font_bold">Revenue Lost</h6>
                <Dropdown
                  placement="topRight"
                  arrow
                  trigger={["click"]}
                  overlay={() => (
                    <Menu
                      items={[
                        {
                          label: (
                            <div
                              onClick={() =>
                                navigate("/dashboard/Goal-Settings")
                              }
                            >
                              Set Goal
                            </div>
                          ),
                          key: "0",
                        },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <Popover
                              placement="bottomLeft"
                              content={
                                <p>
                                  Total data for the time range being viewed
                                </p>
                              }
                              trigger="click"
                              style={{ zIndex: "9999999" }}
                            >
                              <span>Help</span>
                            </Popover>
                          ),
                          key: "4",
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color" />
                </Dropdown>
              </div>
              {/*end card heading  */}
              {/*end card heading  */}
              <div className="d-flex mt-2 align-items-center">
                <div
                  className=" px-3 py-1 shadow bg-white"
                  style={{ borderRadius: "16px", cursor: "pointer" }}
                >
                  Total
                </div>
                <div
                  className="  px-3 py-1  ml-2  bg-white"
                  style={{ borderRadius: "16px", cursor: "pointer" }}
                >
                  Detailed $$
                </div>
              </div>
              {/* progress  */}
              <div className="border-bottom py-4 mt-2 progress_card">
                <div className="d-flex align-items-center justify-content-between px-2 ">
                  <div></div>
                  <p className="progress_heading text_color text-center">
                    Failed or Cancelled $$s
                  </p>
                  <Dropdown
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          {
                            label: (
                              <div
                                onClick={() =>
                                  navigate("/dashboard/Goal-Settings")
                                }
                              >
                                Set Goal
                              </div>
                            ),
                            key: "0",
                          },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color hover_dots text-white" />
                  </Dropdown>
                </div>
                <div>
                  <span className=" py-2 text_color">$XX</span>
                  <ProgressBar
                    now={55}
                    label={`${55}%`}
                    className="mt-3"
                    style={{ height: "0.6rem" }}
                  />
                </div>
              </div>
              {/* end progress  */}
              {/* progress  */}
              <div className="border-bottom py-4 progress_card">
                <div className="d-flex align-items-center justify-content-between px-2 ">
                  <div></div>
                  <p className="progress_heading text_color text-center">
                    Recovered
                  </p>
                  <Dropdown
                    placement="topRight"
                    arrow
                    trigger={["click"]}
                    overlay={() => (
                      <Menu
                        items={[
                          {
                            label: (
                              <div
                                onClick={() =>
                                  navigate("/dashboard/Goal-Settings")
                                }
                              >
                                Set Goal
                              </div>
                            ),
                            key: "0",
                          },
                          { label: <span>Add to Home Page</span>, key: "1" },
                          { label: <span>Show Detail Panel</span>, key: "3" },
                          {
                            label: (
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color hover_dots text-white" />
                  </Dropdown>
                </div>
                <div>
                  <span className="text_color py-2">$XX</span>
                  <ProgressBar
                    now={0}
                    label={`${0}%`}
                    className="mt-3"
                    style={{ height: "0.6rem" }}
                  />
                </div>
              </div>
              {/* end progress  */}

              <Row className="border-bottom py-2">
                <Col xs={6} style={{ textAlign: "right" }}>
                  Lost Appmts %
                </Col>
                <Col xs={6}>XX%</Col>
              </Row>
            </div>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default DetailedView;
