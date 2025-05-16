import { Dropdown, Menu, Progress } from "antd";
import React, { useContext } from "react";
import { Col, ProgressBar, Row } from "react-bootstrap";
import { BsThreeDots } from "react-icons/bs";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Loader } from "../../../UI/Loader/Loader";
import NPSeen from "../../../components/Popup_Modals/NPSeen";
import TxAcceptanceModal from "../../../components/Popup_Modals/TxAcceptanceModal";
import PtAcceptance from "../../../components/Popup_Modals/PtAcceptanceModal";
import CollectionModal from "../../../components/Popup_Modals/Collections";
import AdjProductionModal from "../../../components/Popup_Modals/AdjProduction";
import { Context } from "../../../components/common/AppCentralisedDataStore";

const BigCards = () => {
  const [showModal, setShowModal] = useState(false);
  const [showTxAccept, setShowTxAccept] = useState(false);
  const [showPtAccept, setShowPtAccept] = useState(false);
  const [showCollectionModal, setShowCollectionModal] = useState(false);
  const [showAdjProductionModal, setShowAdjProductionModal] = useState(false);
  const { practiceIQBasic, isLoadingPracticeIQBasic } = useSelector(
    (state) => state.practiceIQList
  );
  const { TxAccept, isLoadingTxAccept } = useSelector(
    (state) => state.practiceIQData
  );
  const { PtAccept, isLoadingPtAccept } = useSelector(
    (state) => state.practiceIQData
  );
  const { setIsModalOpen, setMsg } = useContext(Context);
  const { NPSeenList, isLoadingNPSeen } = useSelector(
    (state) => state.practiceIQData
  );
  const grosspercent = practiceIQBasic?.totalProcFeePer || 0;
  const collectionPer = practiceIQBasic?.prodCollPer || 0;
  // console.log("practiceIQBasic", practiceIQBasic);

  // console.log("grosspercent", grosspercent);
  // console.log("collectionPer", collectionPer);
  const npSeenPercent = NPSeenList?.[0]?.npSeenPer || 0;
  // console.log("npSeenPercent", npSeenPercent);
  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };

  return (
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
                      { label: <span>Set Goal</span>, key: "0" },
                      { label: <span>Add to Home Page</span>, key: "1" },
                      { label: <span>Show Detail Panel</span>, key: "3" },
                      {
                        label: (
                          <div
                            onClick={() =>
                              helpMsg(
                                "Total Complete Appointment Procedurelogs  for the time range being viewed."
                              )
                            }
                          >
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
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Gross</p>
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
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total Complete Appointment Procedurelogs  for the time range being viewed."
                                )
                              }
                            >
                              Help{" "}
                            </div>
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
                <span className="d-flex justify-content-center text_color">
                  <h4 className="amt_data">
                    {isLoadingPracticeIQBasic ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <>
                        {" "}
                        {(practiceIQBasic?.totalProcFee || 0)?.toLocaleString(
                          "en-US",
                          {
                            style: "currency",
                            currency: "USD",
                          }
                        )}
                      </>
                    )}
                  </h4>
                </span>
                <ProgressBar
                  now={grosspercent}
                  label={`${grosspercent}%`}
                  className="my-2"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">
                  By Provider (gross)
                </p>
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
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total By Provider(gross) for the time range being viewed."
                                )
                              }
                            >
                              Help{" "}
                            </div>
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
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Collections</p>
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
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total Collections for the time range being viewed."
                                )
                              }
                            >
                              Help{" "}
                            </div>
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
                <span className="d-flex justify-content-center text_color">
                  <h4 className="amt_data">
                    {(
                      practiceIQBasic?.productionCollection || 0
                    )?.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })}
                  </h4>
                </span>
                <ProgressBar
                  now={collectionPer}
                  label={`${collectionPer}%`}
                  className="mt-3"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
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
              <Col
                xs={6}
                className="cursors d-flex align-items-center"
                onClick={() => setShowAdjProductionModal(true)}
              >
                {isLoadingPracticeIQBasic ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  <>
                    {" "}
                    {(
                      practiceIQBasic?.adjustmentCollection || 0
                    )?.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })}
                  </>
                )}
              </Col>
            </Row>
            <Row className="border-bottom  py-2 d-flex align-items-center">
              <Col xs={6} className=" px-5 " style={{ textAlign: "right" }}>
                Collections
              </Col>
              <Col
                xs={6}
                className="cursors"
                onClick={() => setShowCollectionModal(true)}
              >
                {isLoadingPracticeIQBasic ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  <>
                    {" "}
                    {(
                      practiceIQBasic?.productionCollection || 0
                    )?.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })}
                  </>
                )}
              </Col>
            </Row>
            <Row className="border-bottom  py-2 ">
              <Col xs={6} className=" px-5 " style={{ textAlign: "right" }}>
                Projection
              </Col>
              <Col xs={6}>$xxxxx</Col>
            </Row>
            <Row className="border-bottom  py-2">
              <Col xs={6} className=" px-5 " style={{ textAlign: "right" }}>
                Appmt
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
                      { label: <span>Set Goal</span>, key: "0" },
                      { label: <span>Add to Home Page</span>, key: "1" },
                      { label: <span>Show Detail Panel</span>, key: "3" },
                      {
                        label: (
                          <div
                            onClick={() =>
                              helpMsg(
                                "Patients who have complete procedurelogs and Thier proccode comes in  'D0150','D0140','D0145' for the time range being viewed."
                              )
                            }
                          >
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
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between  py-2">
                <p className="progress_heading text_color">NP Seen </p>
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
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total NP Seen for the time range being viewed."
                                )
                              }
                            >
                              Help{" "}
                            </div>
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
              <div className="">
                <span className="d-flex justify-content-center text_color">
                  <h4
                    className="amt_data cursors"
                    onClick={() => setShowModal(true)}
                  >
                    {isLoadingNPSeen ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      NPSeenList?.[0]?.totalCount || 0
                    )}
                  </h4>
                </span>
                <ProgressBar
                  now={npSeenPercent}
                  label={`${npSeenPercent.toFixed(2)}%`}
                  className="my-2"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Active Pts</p>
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
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total Active Pts for the time range being viewed."
                                )
                              }
                            >
                              Help{" "}
                            </div>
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
                <span className="d-flex justify-content-center text_color">
                  $xxxx
                </span>
                <ProgressBar
                  now={75}
                  label={`${75}%`}
                  className="mt-3"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}

            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Retention %
              </Col>
              <Col xs={6}>XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Going Inactive
              </Col>
              <Col xs={6}>XX</Col>
            </Row>

            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Pt Growth 12M{" "}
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
                      { label: <span>Set Goal</span>, key: "0" },
                      { label: <span>Add to Home Page</span>, key: "1" },
                      { label: <span>Show Detail Panel</span>, key: "3" },
                      {
                        label: (
                          <div
                            onClick={() =>
                              helpMsg(
                                "Patients who have Treatment Plans for the time range being viewed."
                              )
                            }
                          >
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
            {/* rounded progress  */}
            <div className="border-bottom py-1 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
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
                        { label: <span>Set Goal</span>, key: "0" },
                        { label: <span>Add to Home Page</span>, key: "1" },
                        { label: <span>Show Detail Panel</span>, key: "3" },
                        {
                          label: (
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total Tx Accept % for the time range being viewed."
                                )
                              }
                            >
                              Help{" "}
                            </div>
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
                <span className="d-flex justify-content-center text_color">
                  <h4
                    className="amt_data cursors"
                    onClick={() => setShowTxAccept(true)}
                  >
                    {isLoadingTxAccept ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <>
                        {(TxAccept?.txAcceptance || 0)?.toFixed(2)}
                        <span>%</span>
                      </>
                    )}
                  </h4>
                </span>
                <Progress
                  type="dashboard"
                  percent={TxAccept?.txAcceptance?.toFixed(2)}
                  width={80}
                  gapDegree={180}
                  strokeColor="rgb(69, 210, 185)"
                />
              </div>
            </div>
            {/* end rounded progress  */}
            {/* rounded progress  */}
            <div className="border-bottom py-1 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Pt Accept %</p>
                <Dropdown
                  placement="topRight"
                  className="mt-4"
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
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total Pt Accept % for the time range being viewed."
                                )
                              }
                            >
                              Help{" "}
                            </div>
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
                <span className="d-flex justify-content-center text_color">
                  <h4
                    className="amt_data cursors"
                    onClick={() => setShowPtAccept(true)}
                  >
                    {isLoadingPtAccept ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <>
                        {(PtAccept?.ptAcceptance || 0)?.toFixed(2)}
                        <span>%</span>
                      </>
                    )}
                  </h4>
                </span>
                <Progress
                  type="dashboard"
                  percent={PtAccept?.ptAcceptance?.toFixed(2)}
                  width={80}
                  gapDegree={180}
                  strokeColor="rgb(69, 210, 185)"
                />
              </div>
            </div>
            {/* end rounded progress  */}
            <Row className="border-bottom py-2 d-flex align-items-center">
              <Col xs={6} style={{ textAlign: "right" }}>
                Patients Seen{" "}
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  PtAccept?.patientSeen || 0
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2 d-flex align-items-center">
              <Col xs={6} style={{ textAlign: "right" }}>
                Diag %
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  PtAccept?.diag?.toFixed(2)
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2 d-flex align-items-center ">
              <Col xs={6} style={{ textAlign: "right" }}>
                Tx Presented
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  (PtAccept?.txPresented || 0)?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2 d-flex align-items-center ">
              <Col xs={6} style={{ textAlign: "right" }}>
                Tx Accepted
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  (PtAccept?.txAccepted || 0)?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2 d-flex align-items-center">
              <Col xs={6} style={{ textAlign: "right" }}>
                Pts Presented
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  PtAccept?.ptsPresented || 0
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2 d-flex align-items-center">
              <Col xs={6} style={{ textAlign: "right" }}>
                Pts Accepted
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  PtAccept?.ptsAccepted || 0
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2 d-flex align-items-center">
              <Col xs={6} style={{ textAlign: "right" }}>
                Avg Tx Presented
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  (PtAccept?.avgTxPresented || 0)?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2 d-flex align-items-center">
              <Col xs={6} style={{ textAlign: "right" }}>
                Avg Tx Accepted
              </Col>
              <Col xs={6}>
                {isLoadingPtAccept ? (
                  <Loader paramsHeight={2} imgSize={"30px"} />
                ) : (
                  (PtAccept?.avgTxAccepted || 0)?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
                )}
              </Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Same Day Treatment
              </Col>
              <Col xs={6}>$XXX</Col>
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
                      { label: <span>Set Goal</span>, key: "0" },
                      { label: <span>Add to Home Page</span>, key: "1" },
                      { label: <span>Show Detail Panel</span>, key: "3" },
                      {
                        label: (
                          <div
                            onClick={() =>
                              helpMsg(
                                "Total Hyg Retention for the time range being viewed."
                              )
                            }
                          >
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
            <div className="d-flex mt-2 align-items-center">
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
            </div>
            {/* rounded progress  */}
            <div className="border-bottom py-1 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading  text_color text-center">
                  Hyg Pre-appmt
                </p>
                <Dropdown
                  className="mt-4"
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
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total Hyp Pre-appmt for the time range being viewed."
                                )
                              }
                            >
                              Help{" "}
                            </div>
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
                <span className="d-flex justify-content-center text_color">
                  $<h4 className="amt_data">XXXX</h4>
                </span>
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
                Hyg Pts Seen
              </Col>
              <Col xs={6}>XXX</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Hyg Not Re-appntd.
              </Col>
              <Col xs={6}>XX</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Hyg Pts Re-appntd.
              </Col>
              <Col xs={6}>XX</Col>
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
                      { label: <span>Set Goal</span>, key: "0" },
                      { label: <span>Add to Home Page</span>, key: "1" },
                      { label: <span>Show Detail Panel</span>, key: "3" },
                      {
                        label: (
                          <div
                            onClick={() =>
                              helpMsg(
                                "Total Accounts Receivables for the time range being viewed."
                              )
                            }
                          >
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
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Total AR Ratio</p>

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
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total Total AR Ratio for the time range being viewed."
                                )
                              }
                            >
                              Help{" "}
                            </div>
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
                <span className="d-flex justify-content-center text_color">
                  $<h4 className="amt_data">XXXX</h4>
                </span>
                <ProgressBar
                  now={35}
                  label={`${35}%`}
                  className="mt-3"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            {/* progresses  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">AR (Current)</p>
                <div>X.XM</div>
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
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total AR(Current) for the time range being viewed."
                                )
                              }
                            >
                              Help{" "}
                            </div>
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
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Total AR</p>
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
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total Total AR for the time range being viewed."
                                )
                              }
                            >
                              Help{" "}
                            </div>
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
                <span className="d-flex justify-content-center text_color">
                  $XXM
                </span>
                <ProgressBar
                  now={35}
                  label={`${35}%`}
                  className="mt-3"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            {/* <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                AR Ratio
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Total AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Insurance AR
              </Col>
              <Col lg={6}>$ XX%</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient AR
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row>
            <Row className="border-bottom py-2">
              <Col lg={6} style={{ textAlign: "right" }}>
                Patient Credits
              </Col>
              <Col lg={6}>$ XXM</Col>
            </Row> */}
          </div>
        </Col>
        {/* 6h Cards *************************************************************************************** */}
        <Col lg={4} md={6}>
          <div className="big_cards_card mt-3 p-3 bg-white shadow-sm">
            {/*card heading  */}
            <div className="d-flex px-2 justify-content-between ">
              <h6 className="font_bold">Revenue Lost</h6>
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
                          <div
                            onClick={() =>
                              helpMsg(
                                "Total Revenue Lost for the time range being viewed."
                              )
                            }
                          >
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

            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Lost $$s</p>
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
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total Lost $$ for the time range being viewed"
                                )
                              }
                            >
                              Help{" "}
                            </div>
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
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">
                  Failed or Cancelled $$s
                </p>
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
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total Failed or Cancelled $$ for the time range being viewed"
                                )
                              }
                            >
                              Help{" "}
                            </div>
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
                <span className="text_color py-2">$XXX</span>
                <ProgressBar
                  now={0}
                  label={`${0}%`}
                  className="mt-3"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            {/* progress  */}
            <div className="border-bottom py-2 progress_card">
              <div className="d-flex align-items-center justify-content-between py-2 ">
                <p className="progress_heading text_color">Rescheduled $$s</p>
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
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total Rescheduled for the time range being viewed"
                                )
                              }
                            >
                              Help{" "}
                            </div>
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
                <span className=" py-2 text_color">$XXX</span>
                <ProgressBar
                  now={30}
                  label={`${30}%`}
                  className="mt-3"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
            </div>
            {/* end progress  */}
            <Row className="border-bottom py-2">
              <Col xs={6} style={{ textAlign: "right" }}>
                Lost Appmts
              </Col>
              <Col xs={6}>XX%</Col>
            </Row>
          </div>
        </Col>
      </Row>
      <NPSeen showModal={showModal} setShowModal={setShowModal} />
      <TxAcceptanceModal
        showTxAccept={showTxAccept}
        setShowTxAccept={setShowTxAccept}
      />
      <PtAcceptance
        showPtAccept={showPtAccept}
        setShowPtAccept={setShowPtAccept}
      />
      <CollectionModal
        showCollectionModal={showCollectionModal}
        setShowCollectionModal={setShowCollectionModal}
      />
      <AdjProductionModal
        showAdjProductionModal={showAdjProductionModal}
        setShowAdjProductionModal={setShowAdjProductionModal}
      />
    </div>
  );
};

export default BigCards;
