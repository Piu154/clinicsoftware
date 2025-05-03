import React, { useContext, useState } from "react";
import { Menu, Dropdown } from "antd";
import { Card, Col, Container, Row } from "react-bootstrap";
import { BsThreeDots } from "react-icons/bs";
import { MdSettings } from "react-icons/md";
import SocialConnect from "./socialConnect";
import BarChart from "../../../../components/common/BarChart";
import { Context } from "../../../../components/common/AppCentralisedDataStore";

const Reputation = () => {
  const { setIsModalOpen, setMsg } = useContext(Context);
  const [showSocialModal, setshowSocialModal] = useState(false);

  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };

  return (
    <div>
      <Container className="dashboard_section mt-4">
        <div className="d-md-flex align-items-start justify-content-start mb-0 mb-md-5">
          <div
            className=" pr-5 mr-5 pr-md-4 mb-3 mb-md-0"
            style={{ width: "260px" }}
          >
            <h3>Reputation</h3>
          </div>

          <div className="border-left pl-md-4 divider reputation-text">
            <h4 className="mb-0">
              Hi there Nitesh! Your practice has{" "}
              <strong style={{ color: "#4DD3BC" }}>XXX reviews</strong> with an
              average rating of{" "}
              <strong style={{ color: "#4DD3BC" }}>XXX</strong>. In the last 30
              days, you have added{" "}
              <strong style={{ color: "#4DD3BC" }}>XXX reviews</strong> with an
              average rating of{" "}
              <strong style={{ color: "#4DD3BC" }}>XXX</strong>.
            </h4>
          </div>
        </div>
        <div className="d-flex justify-content-end pr-2">
          <MdSettings
            style={{ fontSize: "1.6rem", color: "silver", cursor: "pointer" }}
            onClick={() => setshowSocialModal(true)}
          />
        </div>
        {/* <FilterDashboard /> */}
        {/* cards 1st */}
        <Card className="p-3 mt-4 rounded_md">
          {/*card heading  */}
          <div className="d-flex px-2 justify-content-between align-items-center ">
            <p className="font_bold">All Time Review Stats</p>
            <Dropdown
              placement="topRight"
              arrow
              trigger={["click"]}
              overlay={() => (
                <Menu
                  items={[
                    { label: <span>Set Goal</span>, key: "0" },
                    { label: <span>Add to Home Page</span>, key: "1" },
                    { label: <span>Show Detail Panel</span>, key: "3" },
                    {
                      label: (
                        <div onClick={() => helpMsg("All Time Review Stats")}>
                          Help{" "}
                        </div>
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
          {/* cards  */}
          <Row>
            <Col md={3}>
              <Card
                className=" p-4 my-2 rounded_md"
                style={{ backgroundColor: "#efe8e8" }}
              >
                <div className="justify-content-center m-auto text-center">
                  <h6>Reviews</h6>
                  <h4 className="amt_data">XXX</h4>
                </div>
              </Card>
            </Col>
            <Col md={3}>
              <Card
                className=" p-4 my-2 rounded_md"
                style={{ backgroundColor: "#efe8e8" }}
              >
                <div className="justify-content-center m-auto text-center">
                  <h6>Rating</h6>
                  <h4 className="amt_data">
                    XXX {/* {ratingsData.rating_count} */}
                  </h4>
                </div>
              </Card>
            </Col>
            <Col md={3}>
              <Card
                className=" p-3 my-2 rounded_md"
                style={{ backgroundColor: "#efe8e8" }}
              >
                <div className="justify-content-center m-auto text-center">
                  <div className="" style={{ width: "50px" }}>
                    <img
                      style={{ width: "100%" }}
                      src={require("../../../../../src/assets/img/logo/google.svg")}
                      alt="google"
                    />
                  </div>
                  <div className="amt_data">xxxxx</div>
                </div>
              </Card>
            </Col>
            <Col md={3}>
              <Card
                className="p-3 my-2 rounded_md"
                style={{ backgroundColor: "#efe8e8" }}
              >
                <div className="justify-content-center m-auto text-center">
                  <div className="" style={{ width: "50px" }}>
                    <img
                      style={{ width: "100%" }}
                      src={require("../../../../assets/img/logo/facebook.svg")}
                      alt="facebook"
                    />
                  </div>
                  <div className="amt_data">XXX.</div>
                </div>
              </Card>
            </Col>
          </Row>
        </Card>
        {/* cards 2st */}

        {/* chart 1  *******************************************************/}
        <Card className="rounded_md shadow-md p-3 mb-3 mt-5  phone_chart">
          <div className="phone_chart_filter d-flex align-items-center justify-content-center">
            <h5>Reviews & Avg Ratings</h5>
          </div>
          <Row className="mt-2">
            <BarChart />
          </Row>
        </Card>
        {/* chart 2  *******************************************************/}
        <Card className="rounded_md shadow-md p-3 my-3 phone_chart">
          <div className="phone_chart_filter d-flex align-items-center justify-content-center">
            <h5>Requests vs Clicks</h5>
          </div>
          <Row className="mt-2">
            <BarChart />
          </Row>
        </Card>
      </Container>
      <SocialConnect
        showSocialModal={showSocialModal}
        setshowSocialModal={setshowSocialModal}
      />
    </div>
  );
};

export default Reputation;
