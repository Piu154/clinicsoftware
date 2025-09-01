import React, { useContext, useEffect } from "react";
import { Card, Row, Col } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import Skeleton from "react-loading-skeleton";
import { Tooltip } from "antd";
import { AiFillPhone } from "react-icons/ai";
import { MdOutlineMarkEmailRead } from "react-icons/md";
import { fetchPracticePatientOverview } from "../../../redux/PracticeIQSlice/PracticeIQSlice";
import { Context } from "../AppCentralisedDataStore";

const MainOverview = ({ isOpd }) => {
  const [keyName, setkeyName] = useState("");
  const { inputFields, patientInputFields } = useContext(Context);
  const dispatch = useDispatch();
  const { practiceIQTxPatientOverview, isLoadingPatientOverview } = useSelector(
    (state) => state.practiceIQList
  );
  // useEffect(() => {
  //   dispatch(
  //     fetchPracticePatientOverview({
  //       patientOverViewData: patientInputFields,
  //       isOpd: isOpd,
  //       clinicid: inputFields,
  //     })
  //   );
  // }, [patientInputFields, isOpd, inputFields]);
  // console.log(
  //   "practiceIQTxPatientOverview----------->",
  //   practiceIQTxPatientOverview
  // );
  function calculateAge(birthdate) {
    const birthDate = new Date(birthdate);
    const today = new Date();

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();

    if (today.getDate() < birthDate.getDate()) {
      months--;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    return `${years} year${years !== 1 ? "" : ""} ${months} months${
      months !== 1 ? "" : ""
    }`;
  }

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
      <Card className="mb-2 mainViewCard">
        {isLoadingPatientOverview ? (
          <div className="mt-2" style={{ height: "30vh", width: "100%" }}>
            <Skeleton
              count={6}
              style={{ height: "2rem" }}
              baseColor="#f7f7f7"
              highlightColor="#D4D4D8"
              width="100%"
            />
          </div>
        ) : (
          <>
            {/* === DESKTOP VIEW === */}
            <Row className="d-none d-sm-flex" style={{ padding: "0.5rem" }}>
              <Col lg={1} sm={1} md={1} className="m-0 mr-2 keyname_box">
                <h2
                  className="d-flex justify-content-center align-items-center keyname mb-0"
                  style={{ height: "85px", width: "85px" }}
                >
                  {keyName}
                </h2>
              </Col>

              <Col lg={11} sm={12} md={12}>
                <Row className="align-items-start">
                  {/* Top row - name and tags in one line */}
                  <Row className="align-items-start">
                    <Col lg={6} sm={12} md={12}>
                      <h2 className="mb-1">
                        {practiceIQTxPatientOverview?.name}
                      </h2>
                      <h6>
                        Age :{" "}
                        {calculateAge(practiceIQTxPatientOverview?.birthdate)}
                      </h6>
                    </Col>

                    <Col
                      lg={6}
                      sm={12}
                      md={12}
                      className="d-flex justify-content-end align-items-start flex-wrap"
                      style={{ minHeight: "85px" }}
                    >
                      {practiceIQTxPatientOverview?.tags?.length ? (
                        [...practiceIQTxPatientOverview.tags]
                          .sort((a, b) => a.localeCompare(b))
                          .map((tag, idx) => (
                            <span
                              key={idx}
                              className="badge rounded-pill bg-primary ml-2 mb-2"
                              style={{
                                fontSize: "0.8rem",
                                padding: "0.5em 0.75em",
                              }}
                            >
                              {tag}
                            </span>
                          ))
                      ) : (
                        <span className="text-muted">No tags assigned</span>
                      )}
                    </Col>
                  </Row>
                </Row>

                {/* Bottom row - contact details */}
                <Row className="mt-2">
                  <Col
                    xs={12}
                    md={4}
                    className="d-flex align-items-center justify-content-start gap-2"
                  >
                    <Tooltip placement="top" title="Email">
                      <MdOutlineMarkEmailRead
                        style={{ fontSize: "1.4rem", color: "#00cbe6" }}
                      />
                    </Tooltip>
                    <h5
                      className="mb-0 text-truncate"
                      style={{ maxWidth: "100%" }}
                    >
                      {practiceIQTxPatientOverview?.email || "N/A"}
                    </h5>
                  </Col>

                  <Col
                    xs={12}
                    md={4}
                    className="d-flex align-items-center justify-content-start gap-2"
                  >
                    <Tooltip placement="top" title="Phone Number">
                      <AiFillPhone
                        style={{ fontSize: "1.4rem", color: "#00cbe6" }}
                      />
                    </Tooltip>
                    <h5
                      className="mb-0 text-truncate"
                      style={{ maxWidth: "100%" }}
                    >
                      {practiceIQTxPatientOverview?.phoneNumber || "N/A"}
                    </h5>
                  </Col>

                  <Col
                    xs={12}
                    md={4}
                    className="d-flex align-items-center justify-content-start gap-2"
                  >
                    <Tooltip placement="top" title="Gender">
                      <img
                        src={require("../../../assets/img/gender.svg")}
                        alt="Gender"
                        width="25px"
                      />
                    </Tooltip>
                    <h5
                      className="mb-0 text-truncate"
                      style={{ maxWidth: "100%" }}
                    >
                      {practiceIQTxPatientOverview?.gender || "N/A"}
                    </h5>
                  </Col>
                </Row>
              </Col>
            </Row>

            {/* === MOBILE VIEW ONLY === */}
            <div className="d-flex d-sm-none px-2 py-2 flex-column">
              <div className="d-flex justify-content-between align-items-start w-100 flex-wrap">
                {/* Left: Name and Age stacked */}
                <div className="d-flex flex-column">
                  <h6
                    className="mb-0"
                    style={{ fontSize: "1rem", fontWeight: "600" }}
                  >
                    {practiceIQTxPatientOverview?.name}
                  </h6>
                  <span style={{ fontSize: "0.85rem" }}>
                    Age: {calculateAge(practiceIQTxPatientOverview?.birthdate)}
                  </span>
                </div>

                {/* Right: Tags */}
                <div
                  className="d-flex flex-wrap justify-content-end mt-1"
                  style={{ minHeight: "40px", gap: "4px" }}
                >
                  {practiceIQTxPatientOverview?.tags?.length ? (
                    practiceIQTxPatientOverview.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="badge rounded-pill bg-primary"
                        style={{
                          fontSize: "0.7rem",
                          padding: "0.3em 0.6em",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {tag}
                      </span>
                    ))
                  ) : (
                    <span
                      className="text-muted"
                      style={{ fontSize: "0.75rem" }}
                    >
                      No tags assigned
                    </span>
                  )}
                </div>
              </div>

              {/* Contact line for mobile */}
              <div
                className="d-flex justify-content-start mt-2 flex-wrap"
                style={{ gap: "10px" }}
              >
                <div
                  className="d-flex align-items-center"
                  style={{ gap: "6px" }}
                >
                  <MdOutlineMarkEmailRead
                    style={{ fontSize: "1.1rem", color: "#00cbe6" }}
                  />
                  <span style={{ fontSize: "0.8rem" }}>
                    {practiceIQTxPatientOverview?.email || "N/A"}
                  </span>
                </div>
                <div
                  className="d-flex align-items-center"
                  style={{ gap: "6px" }}
                >
                  <AiFillPhone
                    style={{ fontSize: "1.1rem", color: "#00cbe6" }}
                  />
                  <span style={{ fontSize: "0.8rem" }}>
                    {practiceIQTxPatientOverview?.phoneNumber || "N/A"}
                  </span>
                </div>
                <div
                  className="d-flex align-items-center"
                  style={{ gap: "6px" }}
                >
                  <img
                    src={require("../../../assets/img/gender.svg")}
                    alt="Gender"
                    width="18px"
                  />
                  <span style={{ fontSize: "0.8rem" }}>
                    {practiceIQTxPatientOverview?.gender || "N/A"}
                  </span>
                </div>
              </div>
            </div>
          </>
        )}
      </Card>
    </>
  );
};

export default MainOverview;
