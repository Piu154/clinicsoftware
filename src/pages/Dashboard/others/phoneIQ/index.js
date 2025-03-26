import { Dropdown, Menu, Popover, Progress } from "antd";
import React from "react";
import { Card, Container, Col, Row } from "react-bootstrap";
import FilterDashboard from "../../dashboardHome/FilterDashboard";
import { BsThreeDots } from "react-icons/bs";
import BarChart from "../../../../components/common/BarChart";

const PhoneIQ = () => {
  // const [hasFilter, setHasFilter] = useState(true);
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
    <Container className="mt-2">
      <FilterDashboard />
      {/* filters  */}
      <Card className="rounded_md shadow-md p-3 mt-3 phone_chart">
        <div className="phone_chart_filter d-flex align-items-center justify-content-between">
          <h6>Phone Volume </h6>
          <div className="filter d-flex align-items-center">
            <Dropdown
              placement="topRight"
              arrow
              trigger={["click"]}
              overlay={() => (
                <Menu
                  items={[
                    { label: <span>add to Home Page</span>, key: "0" },
                    { label: <span>Print</span>, key: "1" },
                    { label: <span>export</span>, key: "3" },
                    {
                      label: <Popover placement="bottomLeft" content={<p>Total data for the time range being viewed</p>} trigger="click" style={{ zIndex: "9999999" }}>
                        <span>Help</span>
                      </Popover>, key: "3"
                    },
                  ]}
                />
              )}
            >
              <BsThreeDots
                className="text_color cursors"
                style={{ fontSize: "1.2rem" }}
              />
            </Dropdown>
          </div>
        </div>
        <Row className="mt-2">
          <BarChart />
        </Row>
      </Card>
      {/* bigs cards  */}
      <Row className="mt-5 mb-5">
        {/* 1st Card  **************************************/}
        <Col sm={4}>
          <Card className="big_cards_card my-2 rounded_md p-3">
            {/*card heading  */}
            <div className="d-flex px-2 justify-content-between align-items-center ">
              <h6 className="font_bold">Missed Calls During Business Hours</h6>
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
                <BsThreeDots className="text_color" />
              </Dropdown>
            </div>
            {/*end card heading  */}
            {/* rounded progress  */}
            <div className="border-bottom py-1 mb-2 progress_card">
              <div className="d-flex mb-2 align-items-center justify-content-between px-2 ">
                <div></div>
                <h5 className="progress_heading  text_color text-center">
                  Missed Call Rate During Business Hours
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
                        { label: <span>History</span>, key: "1" },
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
              <div className="d-flex justify-content-around align-items-center">
                <span className="text_color">xx.x%</span>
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
            <div className="border-bottom pb-4">
              <h5>Phone Volume by Type</h5>
              <Row>
                <Col lg={4} className=" d-flex justify-content-center m-auto">
                  <Progress type="circle" percent={75} strokeColor="rgb(69, 210, 185)" strokeWidth={15} />
                </Col>
              </Row>
            </div>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Missed Call Return %
              </Col>
              <Col xs={6}></Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Missed Call Handled %
              </Col>
              <Col xs={6}></Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Avg Time(m) to Return
              </Col>
              <Col xs={6}></Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Potential NP Missed
              </Col>
              <Col xs={6}></Col>
            </Row>
          </Card>
        </Col>
        {/* 2nd Card  **************************************/}
        <Col sm={4}>
          <Card className="big_cards_card my-2 rounded_md p-3">
            {/*card heading  */}
            <div className="d-flex px-2 justify-content-between align-items-center ">
              <h6 className="font_bold">Missed Calls Off Business Hrs</h6>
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
                <BsThreeDots className="text_color" />
              </Dropdown>
            </div>
            {/*end card heading  */}
            {/* rounded progress  */}
            <div className="border-bottom py-1 mb-2 progress_card">
              <div className="d-flex mb-2 align-items-center justify-content-between px-2 ">
                <div></div>
                <h5 className="progress_heading  text_color text-center">
                  Missed Call Rate Off Business Hours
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
                        { label: <span>History</span>, key: "1" },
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
              <div className="d-flex justify-content-around align-items-center">
                <span className="text_color">xx.x%</span>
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
            <div className="border-bottom pb-4">
              <h5>Phone Volume by Type</h5>
              <Row>
                <Col lg={4} className=" d-flex justify-content-center m-auto">
                  <Progress type="circle" percent={75} strokeColor="rgb(69, 210, 185)" strokeWidth={15} />
                </Col>
              </Row>
            </div>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Missed Call Return %
              </Col>
              <Col xs={6}></Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Missed Call Handled %
              </Col>
              <Col xs={6}></Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Avg Time(m) to Return
              </Col>
              <Col xs={6}></Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Potential NP Missed
              </Col>
              <Col xs={6}></Col>
            </Row>
          </Card>
        </Col>
        {/* 3rd Card  **************************************/}
        <Col sm={4}>
          <Card className="big_cards_card my-2 rounded_md p-3">
            {/*card heading  */}
            <div className="d-flex px-2 justify-content-between align-items-center ">
              <h6 className="font_bold">Missed Calls All</h6>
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
                <BsThreeDots className="text_color" />
              </Dropdown>
            </div>
            {/*end card heading  */}
            {/* rounded progress  */}
            <div className="border-bottom py-1 mb-2 progress_card">
              <div className="d-flex mb-2 align-items-center justify-content-between px-2 ">
                <div></div>
                <h5 className="progress_heading  text_color text-center">
                  Phone Volume by Type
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
                        { label: <span>History</span>, key: "1" },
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
              <div className="d-flex justify-content-around align-items-center">
                <span className="text_color">xx.x%</span>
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
            <div className="border-bottom pb-4">
              <h5>Phone Volume by Type</h5>
              <Row>
                <Col lg={4} className=" d-flex justify-content-center m-auto">
                  <Progress type="circle" percent={75} strokeColor="rgb(69, 210, 185)" strokeWidth={15} />
                </Col>
              </Row>
            </div>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Missed Call Return %
              </Col>
              <Col xs={6}></Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Missed Call Handled %
              </Col>
              <Col xs={6}></Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Avg Time(m) to Return
              </Col>
              <Col xs={6}></Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Potential NP Missed
              </Col>
              <Col xs={6}></Col>
            </Row>
          </Card>
        </Col>
        {/* 4rd Card  **************************************/}
        <Col sm={4}>
          <Card className="big_cards_card my-2 rounded_md p-3">
            {/*card heading  */}
            <div className="d-flex px-2 justify-content-between align-items-center ">
              <h6 className="font_bold">Time on Phone</h6>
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
                <BsThreeDots className="text_color" />
              </Dropdown>
            </div>
            {/*end card heading  */}
            {/* rounded progress  */}
            <div className="border-bottom py-1 mb-2 progress_card">
              <div className="d-flex mb-2 align-items-center justify-content-between px-2 ">
                <div></div>
                <h5 className="progress_heading  text_color text-center">
                  Time on Phone (mins)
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
                        { label: <span>History</span>, key: "1" },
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
              <div className="d-flex justify-content-around align-items-center">
                <span className="text_color">xx.x%</span>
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
            <div className="border-bottom pb-4">
              <h5>Phone Volume by Type (mins)</h5>
              <Row>
                <Col lg={4} className=" d-flex justify-content-center m-auto">
                  <Progress type="circle" percent={75} strokeColor="rgb(69, 210, 185)" strokeWidth={15} />
                </Col>
              </Row>
            </div>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                All calls IN (mins)
              </Col>
              <Col xs={6}>0</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                All calls OUT (mins)
              </Col>
              <Col xs={6}>0</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Patient calls IN (mins)
              </Col>
              <Col xs={6}>0</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Patient calls OUT (mins)
              </Col>
              <Col xs={6}>0</Col>
            </Row>
          </Card>
        </Col>

        {/* 5rd Card  **************************************/}
        <Col sm={4}>
          <Card className="big_cards_card my-2 rounded_md p-3">
            {/*card heading  */}
            <div className="d-flex px-2 justify-content-between align-items-center ">
              <h6 className="font_bold">Lead Conversion Ratio</h6>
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
                <BsThreeDots className="text_color" />
              </Dropdown>
            </div>
            {/*end card heading  */}
            {/* rounded progress  */}
            <div className="border-bottom py-1 mb-2 progress_card">
              <div className="d-flex mb-2 align-items-center justify-content-between px-2 ">
                <div></div>
                <h5 className="progress_heading  text_color text-center">
                  Conversion %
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
                        { label: <span>History</span>, key: "1" },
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
              <div className="d-flex justify-content-around align-items-center">
                <span className="text_color">xx.x%</span>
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
            <div className="border-bottom pb-4">
              <h5>Calls..</h5>
              <Row>
                <Col lg={4} className=" d-flex justify-content-center m-auto">
                  <Progress type="circle" percent={75} strokeColor="rgb(69, 210, 185)" strokeWidth={15} />
                </Col>
              </Row>
            </div>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                User NP Calls
              </Col>
              <Col xs={6}>0</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Auto NP Calls
              </Col>
              <Col xs={6}>0</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Actual NP Calls
              </Col>
              <Col xs={6}>0</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                NP from Missed Calls
              </Col>
              <Col xs={6}>0</Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default PhoneIQ;
