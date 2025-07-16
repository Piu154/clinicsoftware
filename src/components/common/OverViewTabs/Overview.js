import moment from "moment";
import React from "react";
import { Col, Row } from "react-bootstrap";
import { useSelector } from "react-redux";

const Overview = () => {
  const { practiceIQTxPatientOverview } = useSelector(
    (state) => state.practiceIQList
  );
  // console.log("practiceIQTxPatientOverview", practiceIQTxPatientOverview);

  return (
    <>
      <h4 className="responsive-heading">Patient</h4>
      <Row className="">
        <Col lg={4} md={4} sm={4} className="mb-4">
          <div className="head_bar">
            <h6 className="text_color">First Visit</h6>
            <h6 className="text_color">
              {practiceIQTxPatientOverview?.firstVisit === null
                ? "..."
                : moment(practiceIQTxPatientOverview?.firstVisit).format(
                    "MM-DD-YYYY"
                  )}
            </h6>
          </div>
        </Col>
        <Col lg={4} md={4} sm={4} className="mb-4">
          <div className="head_bar">
            <h6 className="text_color">Last Visit</h6>
            <h6 className="text_color">
              {practiceIQTxPatientOverview?.lastVisit === null
                ? "..."
                : moment(practiceIQTxPatientOverview?.lastVisit).format(
                    "MM-DD-YYYY"
                  )}
            </h6>
          </div>
        </Col>
        <Col lg={4} md={4} sm={4} className="mb-4">
          <div className="head_bar">
            <h6 className="text_color">Next Regular</h6>
            <h6 className="text_color">
              {practiceIQTxPatientOverview?.nextRegular === null
                ? "..."
                : moment(practiceIQTxPatientOverview?.nextRegular).format(
                    "MM-DD-YYYY"
                  )}
            </h6>
          </div>
        </Col>
        <Col lg={4} md={4} sm={4} className="mb-4">
          <div className="head_bar">
            <h6 className="text_color">Next Preventive</h6>
            <h6 className="text_color">...</h6>
          </div>
        </Col>
        <Col lg={4} md={4} sm={4} className="mb-4">
          <div className="head_bar">
            <h6 className="text_color">Next Recall Due</h6>
            <h6 className="text_color">...</h6>
          </div>
        </Col>
        <Col lg={4} md={4} sm={4} className="mb-4">
          <div className="head_bar">
            <h6 className="text_color">Benefits Left</h6>
            <h6 className="text_color">...</h6>
          </div>
        </Col>
        <Col lg={4} md={4} sm={4} className="mb-4">
          <div className="head_bar">
            <h6 className="text_color">Open Tasks</h6>
            <h6 className="text_color">...</h6>
          </div>
        </Col>
      </Row>
    </>
  );
};

export default Overview;
