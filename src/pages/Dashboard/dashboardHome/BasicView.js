import React, { useContext } from "react";
import { Col, ProgressBar, Row } from "react-bootstrap";
import {
  BsAlarmFill,
  BsCalendar,
  BsThreeDots,
  BsCurrencyDollar,
} from "react-icons/bs";
import { FaUsers } from "react-icons/fa";
import { Dropdown, Menu } from "antd";
import BigCards from "./BigCards";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Loader } from "../../../UI/Loader/Loader";
import ApptAddedModal from "../../../components/Popup_Modals/ApptAddedModal";
import NewPatientAddedModal from "../../../components/Popup_Modals/NewPatientAdded";
import Help from "../../../components/common/HelpMessage";
import { MdSmsFailed } from "react-icons/md";
import BrokenAppmtModal from "../../../components/Popup_Modals/BrokenAppointments";
import { Context } from "../../../components/common/AppCentralisedDataStore";

const BasicView = () => {
  const [newPatientsAddedShow, setNewPatientsAddedShow] = useState(false);
  const [apptAddedShow, setApptAddedShow] = useState(false);
  const [brokenAppmtShow, setBrokenAppmtShow] = useState(false);
  const {
    practiceIQBasic,
    isLoadingPracticeIQBasic,
    practiceIQBasiconSchedule,
    isLoadingPracticeIQBasiconSchedule,
  } = useSelector((state) => state.practiceIQList);
  const { isModalOpen, setIsModalOpen, msg, setMsg } = useContext(Context);

  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };
  const newPtAdded = practiceIQBasic?.newPtsAddedPer || 0;
  // console.log("practiceIQBasiconSchedule", practiceIQBasiconSchedule);

  return (
    <>
      <Row className="basic_view mt-2">
        <Col className="basic-view-col">
          <div
            className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius"
            style={{
              minHeight: "176px",
            }}
          >
            <div className="w-100">
              <BsAlarmFill className="clock_icon dash_icon" />
              <div className="details mt-2">
                <div className="d-flex justify-content-between my-3">
                  <p className=" progress_heading text_color">On Schedule</p>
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
                                    "Sum of Total Appointments Amount for the time range being viewed."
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
                    <BsThreeDots className="text_color cursors" />
                  </Dropdown>
                </div>
                <div className="">
                  <h4 className="amt_data">
                    {isLoadingPracticeIQBasiconSchedule ? (
                      <Loader paramsHeight={3.5} imgSize={"60px"} />
                    ) : (
                      (
                        practiceIQBasiconSchedule?.totalProcFees || 0
                      ).toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })
                    )}
                  </h4>
                </div>
              </div>
              {/* <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                Today
              </small> */}
            </div>
          </div>
        </Col>
        <Col className="basic-view-col">
          <div
            className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius"
            style={{
              minHeight: "176px",
            }}
          >
            <div className="w-100">
              <BsCalendar className="cal_icon dash_icon" />
              <div className="details mt-2">
                <div className="d-flex justify-content-between my-3">
                  <p className="progress_heading text_color ">Appmts Added</p>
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
                                    "Total Appointments Added or created for the time range being viewed."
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
                    <BsThreeDots className="text_color cursors" />
                  </Dropdown>
                </div>
                <div className="">
                  {/* {/ <small className="text_color">$</small> /} */}
                  <h4
                    className="amt_data cursors "
                    onClick={() => setApptAddedShow(true)}
                  >
                    {isLoadingPracticeIQBasic ? (
                      <Loader paramsHeight={3.5} imgSize={"60px"} />
                    ) : (
                      practiceIQBasic?.appmtsAdded || 0
                    )}
                  </h4>
                </div>
              </div>
              {/* <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                Today
              </small> */}
            </div>
          </div>
        </Col>
        <Col className="basic-view-col">
          <div className="p-3 mb-md-4 mb-0 justify-content-center text-center shadow-sm bg-white d-flex border_radius dashboard-card">
            <div className="w-100">
              <BsCurrencyDollar className="dash_icon  dollar_icon " />
              <div className="details mt-2">
                <div className="d-flex justify-content-between my-3">
                  <p className="progress_heading text_color ">
                    Appmts Dollars Added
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
                                    "Total Appointments Dollars Added or created for the time range being viewed."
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
                    <BsThreeDots className="text_color cursors" />
                  </Dropdown>
                </div>
                <div className="">
                  <h4 className="amt_data">
                    {isLoadingPracticeIQBasiconSchedule ? (
                      <Loader paramsHeight={3.5} imgSize={"60px"} />
                    ) : (
                      (
                        practiceIQBasiconSchedule?.appmtAdded || 0
                      ).toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })
                    )}
                  </h4>
                </div>
              </div>
              {/* <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                Today
              </small> */}
            </div>
          </div>
        </Col>
        <Col className="basic-view-col">
          <div
            className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius"
            style={{
              minHeight: "176px",
            }}
          >
            <div className="w-100">
              <FaUsers className="dash_icon user_icon " />
              <div className="details mt-2">
                <div className="d-flex justify-content-between my-3">
                  <p className="progress_heading text_color ">
                    New Patients Added{" "}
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
                                    "Total New Patients Added or created for the time range being viewed."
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
                    <BsThreeDots className="text_color cursors" />
                  </Dropdown>
                </div>
                <div className="">
                  {/* {/ <small className="text_color">$</small> /} */}
                  <h4
                    className="amt_data cursors "
                    onClick={() => setNewPatientsAddedShow(true)}
                  >
                    {isLoadingPracticeIQBasic ? (
                      <Loader paramsHeight={3.5} imgSize={"60px"} />
                    ) : (
                      practiceIQBasic?.newPatientsAdded || 0
                    )}
                  </h4>
                </div>
                <ProgressBar
                  now={newPtAdded}
                  label={`${newPtAdded}%`}
                  className="my-2"
                  style={{ height: "1rem", fontSize: "0.7rem" }}
                />
              </div>
              {/* <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                Today
              </small> */}
            </div>
          </div>
        </Col>
        <Col className="basic-view-col">
          <div
            className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius"
            style={{
              minHeight: "176px",
            }}
          >
            <div className="w-100">
              <MdSmsFailed
                className="dash_icon user_icon "
                style={{ color: "red" }}
              />
              <div className="details mt-2">
                <div className="d-flex justify-content-between my-3">
                  <p className="progress_heading text_color ">Broken Appmts</p>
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
                                    "Total Broken Appmts for the time range being viewed"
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
                    <BsThreeDots className="text_color cursors" />
                  </Dropdown>
                </div>
                <div className="">
                  {/* {/ <h4 className="amt_data">xxx</h4> /} */}
                  <h4
                    className="amt_data cursors "
                    onClick={() => setBrokenAppmtShow(true)}
                  >
                    {isLoadingPracticeIQBasic ? (
                      <Loader paramsHeight={3.5} imgSize={"60px"} />
                    ) : (
                      practiceIQBasic?.brokenAppmtsAdded || 0
                    )}
                  </h4>
                </div>
              </div>
              {/* <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                Today
              </small> */}
            </div>
          </div>
        </Col>
      </Row>
      {/* second section  */}
      <BigCards />
      <NewPatientAddedModal
        newPatientsAddedShow={newPatientsAddedShow}
        setNewPatientsAddedShow={setNewPatientsAddedShow}
      />
      <ApptAddedModal
        apptAddedShow={apptAddedShow}
        setApptAddedShow={setApptAddedShow}
      />
      <BrokenAppmtModal
        brokenAppmtShow={brokenAppmtShow}
        setBrokenAppmtShow={setBrokenAppmtShow}
      />
      <Help
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        msg={msg}
      />
    </>
  );
};

export default BasicView;
