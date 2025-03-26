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
          <Row className="" style={{ padding: "0.5rem" }}>
            <Col lg={1} sm={1} md={1} className="m-0 mr-2 keyname_box">
              <h2
                className="d-flex justify-content-center align-items-center keyname mb-0"
                style={{ height: "85px", width: "85px" }}
              >
                {keyName}
              </h2>
            </Col>
            <Col lg={11} sm={11} md={11}>
              <Row className="">
                <Col lg={10} sm={10} md={10}>
                  <h2>{practiceIQTxPatientOverview?.name}</h2>
                </Col>
                <Row>
                  <Col
                    lg={6}
                    sm={12}
                    md={12}
                    className="d-flex align-items-center"
                  >
                    <Tooltip placement="top" title="Email">
                      <MdOutlineMarkEmailRead
                        className="mr-2"
                        style={{
                          fontSize: "1.4rem",
                          color: "#00cbe6",
                        }}
                      />
                    </Tooltip>
                    {practiceIQTxPatientOverview?.email === "" ? (
                      <h5 className="mb-0">N/A</h5>
                    ) : (
                      <h5 className="mb-0">
                        {practiceIQTxPatientOverview?.email}
                      </h5>
                    )}
                  </Col>
                  <Col
                    lg={4}
                    sm={12}
                    md={12}
                    className="d-flex align-items-center"
                  >
                    <Tooltip placement="top" title="Phone Number">
                      <AiFillPhone
                        className="mr-2"
                        style={{
                          fontSize: "1.4rem",
                          // cursor: "pointer",
                          color: "#00cbe6",
                        }}
                      />
                    </Tooltip>
                    {practiceIQTxPatientOverview?.phoneNumber === "" ? (
                      <h5 className="mb-0">N/A</h5>
                    ) : (
                      <h5 className="mb-0">
                        {practiceIQTxPatientOverview?.phoneNumber}
                      </h5>
                    )}
                  </Col>
                  <Col
                    lg={2}
                    sm={12}
                    md={12}
                    className="d-flex align-items-center"
                  >
                    <Tooltip placement="top" title="Gender">
                      <img
                        src={require("../../../assets/img/gender.svg")}
                        alt="Gender"
                        width="25px"
                        style={{ marginRight: "0.65rem" }}
                      />
                    </Tooltip>
                    {practiceIQTxPatientOverview?.gender === "" ? (
                      <h5 className="mb-0">N/A</h5>
                    ) : (
                      <h5 className="mb-0">
                        {practiceIQTxPatientOverview?.gender}
                      </h5>
                    )}
                  </Col>
                </Row>
              </Row>
            </Col>
          </Row>
        )}
      </Card>
    </>
  );
};

export default MainOverview;
