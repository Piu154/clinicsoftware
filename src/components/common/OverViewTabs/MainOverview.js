import React, { useEffect } from "react";
import { Card, Row, Col } from "react-bootstrap";
import { useSelector } from "react-redux";
import { useState } from "react";
import Skeleton from "react-loading-skeleton";
import { Tooltip } from "antd";
import { AiFillPhone } from "react-icons/ai";
import { MdOutlineMarkEmailRead } from "react-icons/md";

const MainOverview = () => {
  const [keyName, setkeyName] = useState("");
  const { practiceIQTxPatientOverview, isLoadingPatientOverview } = useSelector(
    (state) => state.practiceIQList
  );

  ///////////////////////////////////////////////////////

  const getFirstCharactersOfEachWord = (inputString) => {
    // Step 1: Split the input string into an array of words
    const wordsArray = inputString?.split(" ");

    // Step 2: Remove spaces from each word and extract the first character of each word
    const firstCharacters = wordsArray?.map((word) =>
      word?.replace(/\s/g, "")?.charAt(0)
    );

    // Step 3: Join the first characters into a new string
    const resultString = firstCharacters?.join("");

    return resultString?.slice(0, 2);
  };

  useEffect(() => {
    setkeyName(getFirstCharactersOfEachWord(practiceIQTxPatientOverview?.name));
  }, [practiceIQTxPatientOverview?.name]);

  return (
    <>
      <Card className="mb-2">
        {isLoadingPatientOverview ? (
          <div className="mt-2" style={{ height: "30vh", width: "100%" }}>
            {" "}
            <Skeleton
              count={6}
              style={{ height: "2rem" }}
              baseColor="#f7f7f7"
              highlightColor="#D4D4D8"
              width="100%"
            />
          </div>
        ) : (
          <Row style={{ padding: "0.5rem", marginLeft: "-5px" }}>
  {/* Left side - keyName */}
  <Col
    lg={1}
    sm={12}
    md={12}
    className="m-0 mr-2 keyname_box d-flex justify-content-center align-items-center"
    style={{ height: "85px", marginTop: "17px" }}
  >
    <h2
      className="keyname mb-0"
      style={{ height: "100px", width: "100px", textAlign: "center" }}
    >
      {keyName}
    </h2>
  </Col>

  {/* Right side - patient info + tags */}
  <Col lg={11} sm={12} md={12}>
  <Row className="align-items-start">
  {/* Name on the left */}
  <Col lg={6} sm={12} md={12}>
    <h2 className="mb-1">{practiceIQTxPatientOverview?.name}</h2>
  </Col>

  {/* Tags on the right */}
  <Col
    lg={6}
    sm={12}
    md={12}
    className="d-flex justify-content-end align-items-start flex-wrap"
    style={{ minHeight: "85px" }}
  >
    <strong className="mr-2">Assigned Tags:</strong>
    <div>
      {practiceIQTxPatientOverview?.tags?.length
        ? practiceIQTxPatientOverview.tags.join(", ")
        : "...."}
    </div>
  </Col>
</Row>


  {/* Bottom row - contact details */}
  <Row className="mt-2">
    <Col lg={6} sm={12} md={12} className="d-flex align-items-center">
      <Tooltip placement="top" title="Email">
        <MdOutlineMarkEmailRead
          className="mr-2"
          style={{ fontSize: "1.4rem", color: "#00cbe6" }}
        />
      </Tooltip>
      <h5 className="mb-0">{practiceIQTxPatientOverview?.email || "N/A"}</h5>
    </Col>

    <Col lg={4} sm={12} md={12} className="d-flex align-items-center">
      <Tooltip placement="top" title="Phone Number">
        <AiFillPhone
          className="mr-2"
          style={{ fontSize: "1.4rem", color: "#00cbe6" }}
        />
      </Tooltip>
      <h5 className="mb-0">
        {practiceIQTxPatientOverview?.phoneNumber || "N/A"}
      </h5>
    </Col>

    <Col lg={2} sm={12} md={12} className="d-flex align-items-center">
      <Tooltip placement="top" title="Gender">
        <img
          src={require("../../../assets/img/gender.svg")}
          alt="Gender"
          width="25px"
          style={{ marginRight: "0.65rem" }}
        />
      </Tooltip>
      <h5 className="mb-0">{practiceIQTxPatientOverview?.gender || "N/A"}</h5>
    </Col>
  </Row>
</Col>

</Row>


        )}
      </Card>
    </>
  );
};

export default MainOverview;
