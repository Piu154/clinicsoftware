import React, { useContext, useEffect } from "react";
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
import { useSelector, useDispatch } from "react-redux";
import { Loader } from "../../../UI/Loader/Loader";
import ApptAddedModal from "../../../components/Popup_Modals/ApptAddedModal";
import NewPatientAddedModal from "../../../components/Popup_Modals/NewPatientAdded";
import Help from "../../../components/common/HelpMessage";
import { MdSmsFailed } from "react-icons/md";
import BrokenAppmtModal from "../../../components/Popup_Modals/BrokenAppointments";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { fechRecall } from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import { useNavigate } from "react-router-dom";
import ScheduledModal from "../../../components/Popup_Modals/ScheduledModal";
import ApptDollarModal from "../../../components/Popup_Modals/ApptDollarModal";

const BasicView = ({ addTagData }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [newPatientsAddedShow, setNewPatientsAddedShow] = useState(false);
  const [apptAddedShow, setApptAddedShow] = useState(false);
  const [schedeuledModal, setIsScheduledModal] = useState(false);
  const [brokenAppmtShow, setBrokenAppmtShow] = useState(false);
  const [apptDollerShow, setApptDollarShow] = useState(false);
  const {
    practiceIQBasic,
    isLoadingPracticeIQBasic,
    practiceIQBasiconSchedule,
    isLoadingPracticeIQBasiconSchedule,
  } = useSelector((state) => state.practiceIQList);
  const { isModalOpen, setIsModalOpen, msg, setMsg, inputFields } =
    useContext(Context);

  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };
  // console.log("practiceIQBasiconSchedule", practiceIQBasiconSchedule);
  const newPtAdded = practiceIQBasic?.newPtsAddedPer || 0;
  // console.log("practiceIQBasiconSchedule", practiceIQBasiconSchedule);
  const appmtsDollarsAddedHelpText = (
    <>
      <h5>Appointments Dollars Added – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This section reports the total dollar value of appointments that were{" "}
        <em>added</em> (i.e., created) to the schedule within a specified date
        range. It includes all appointments created during this period,
        regardless of whether the appointment date is the same day or a future
        date. Only appointments with a status of <strong>'Scheduled'</strong>{" "}
        are considered.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>
          Appointments are filtered by creation date (<code>InsertedOn</code>)
          that falls between the selected <code>(StartDate)</code> and{" "}
          <code>(EndDate)</code>, and must have a status of{" "}
          <strong>'Scheduled'</strong>.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Aggregate Procedure Fees:</strong>
      </div>
      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>
          All procedures associated with the filtered appointments are
          identified.
        </li>
        <li>
          The <em>ProcFee</em> values for each procedure are summed.
        </li>
        <li>
          If an appointment includes multiple procedures, their fees are
          aggregated.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Example:</strong>
      </div>
      <div style={{ marginLeft: "16px", marginTop: "8px" }}>
        If the following appointments were created during the selected range:
        <br />
        Appointment A: $100
        <br />
        Appointment B: $150
        <br />
        Appointment C: $200
        <br />
        <br />
        <strong>Total Appmts Added = $100 + $150 + $200 = $450</strong>
      </div>
    </>
  );

  const onScheduleHelpText = (
    <>
      <h5>On Schedule – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This section displays the total dollar value of appointments that are
        scheduled to occur within a specified date range. It includes all
        appointments whose appointment dates fall within the selected range.
        Only appointments with a status of <em>'Scheduled'</em> or{" "}
        <em>'Completed'</em> are included in this calculation.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        <ul style={{ marginLeft: "16px" }}>
          <li>
            For each valid appointment, all associated procedures are retrieved.
          </li>
          <li>
            The procedure fees (<em>ProcFee</em>) linked to each appointment are
            summed.
          </li>
          <li>
            If multiple procedures are tied to an appointment, their fees are
            aggregated.
          </li>
        </ul>
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Example:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        <strong>
          If the following appointments are scheduled within the selected range:
        </strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        Appointment A: $100.
        <br />
        Appointment B: $150.
        <br />
        Appointment C: $200.
      </div>
      <p>
        <strong>Total On Schedule = $100 + $150 + $200 = $450</strong>
      </p>
    </>
  );

  const appointmentsAddedHelpText = (
    <>
      <h5>Appointments Added – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This section calculates the total number of appointments that were added
        to the schedule during a specific date range. These are appointments
        that were <em>created</em> within the selected period.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>
          Appointments are filtered where the <em>InsertedOn</em> date (i.e.,
          the creation date) falls between the specified{" "}
          <code>(StartDate)</code> and <code>(EndDate)</code>.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Final Result:</strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        The output is a count of how many such appointments were added during
        the specified time range.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Example:</strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        If during the selected range, 5 appointments were created:
        <br />
        <strong>Appointments Added = 5</strong>
      </div>
    </>
  );

  const newPatientsAddedHelpText = (
    <>
      <h5>New Patients Added – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This section displays the number of new patients who had their first
        appointments created during a specified date range. It helps identify
        how many fresh patient entries were added to the clinic's schedule
        within the selected timeframe.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <ul style={{ marginTop: "8px", marginLeft: "16px" }}>
        <li>
          Considers only those appointments that were created (
          <code>InsertedOn</code>) during the selected date range.
        </li>
        <li>
          Filters to include only appointments flagged as{" "}
          <strong>New Patients</strong>.
        </li>
      </ul>

      <div style={{ marginTop: "8px" }}>
        <strong>Final Output:</strong>
      </div>
      <div style={{ marginLeft: "16px", marginTop: "8px" }}>
        The result is a count of unique new patients whose first appointments
        were scheduled during the specified timeframe.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Example:</strong>
      </div>
      <div style={{ marginLeft: "16px", marginTop: "8px" }}>
        If between May 1 and May 10:
        <br />
        - 6 new patient appointments were created
        <br />
        - 4 existing patients also had appointments created
        <br />
        <br />
        <strong>New Patients Added = 6</strong>
      </div>
    </>
  );
  const scheduledItems = practiceIQBasiconSchedule?.filter(
    (item) => item.source === "On Schedule"
  );
  const appointmentItems = practiceIQBasiconSchedule?.filter(
    (item) => item.source === "Appmts Added"
  );

  return (
    <>
      <Row className="basic_view mt-2">
        <Col className="basic-view-col">
          <div
            className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius"
            style={
              {
                // minHeight: "176px",
              }
            }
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
                              <div onClick={() => helpMsg(onScheduleHelpText)}>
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
                  <h4
                    className="amt_data cursors"
                    onClick={() => setIsScheduledModal(true)}
                  >
                    {isLoadingPracticeIQBasiconSchedule ? (
                      <Loader paramsHeight={3.5} imgSize={"40px"} />
                    ) : (
                      (
                        scheduledItems?.[0]?.grandTotalProcFee || 0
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
            style={
              {
                // minHeight: "176px",
              }
            }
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
                              <div
                                onClick={() =>
                                  helpMsg(appointmentsAddedHelpText)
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
                      <Loader paramsHeight={3.5} imgSize={"40px"} />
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
                              <div
                                onClick={() =>
                                  helpMsg(appmtsDollarsAddedHelpText)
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
                  <h4
                    className="amt_data cursors "
                    onClick={() => setApptDollarShow(true)}
                  >
                    {isLoadingPracticeIQBasiconSchedule ? (
                      <Loader paramsHeight={3.5} imgSize={"40px"} />
                    ) : (
                      (
                        appointmentItems?.[0]?.grandTotalProcFee || 0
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
            style={
              {
                // minHeight: "176px",
              }
            }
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
                              <div
                                onClick={() =>
                                  helpMsg(newPatientsAddedHelpText)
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
                <div
                  className=""
                  style={{
                    marginBottom: "-9px",
                  }}
                >
                  {/* {/ <small className="text_color">$</small> /} */}
                  <h4
                    className="amt_data cursors "
                    onClick={() => setNewPatientsAddedShow(true)}
                    style={{
                      marginTop: "-14px",
                    }}
                  >
                    {isLoadingPracticeIQBasic ? (
                      <Loader paramsHeight={3.5} imgSize={"40px"} />
                    ) : (
                      practiceIQBasic?.newPatientsAdded || 0
                    )}
                  </h4>
                </div>
                <ProgressBar
                  now={newPtAdded}
                  label={`${newPtAdded}%`}
                  className="my-2"
                  style={{ height: "0.6rem", fontSize: "0.7rem" }}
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
            style={
              {
                // minHeight: "176px",
              }
            }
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
                      <Loader paramsHeight={3.5} imgSize={"40px"} />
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
      <BigCards addTagData={addTagData} clinicId={inputFields} />
      <NewPatientAddedModal
        newPatientsAddedShow={newPatientsAddedShow}
        setNewPatientsAddedShow={setNewPatientsAddedShow}
      />
      <ApptAddedModal
        apptAddedShow={apptAddedShow}
        setApptAddedShow={setApptAddedShow}
      />
      <ScheduledModal
        schedeuledModal={schedeuledModal}
        setIsScheduledModal={setIsScheduledModal}
      />
      <BrokenAppmtModal
        clinicId={inputFields}
        brokenAppmtShow={brokenAppmtShow}
        setBrokenAppmtShow={setBrokenAppmtShow}
        addTagData={addTagData}
      />
      <ApptDollarModal
        setApptDollarShow={setApptDollarShow}
        apptDollerShow={apptDollerShow}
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
