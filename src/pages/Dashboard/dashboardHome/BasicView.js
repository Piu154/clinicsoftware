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
  const appmtsDollarsAddedHelpText = (
    <>
      <h5>Appmts Dollars Added – Help Guide</h5>

      <strong>Description:</strong>
      {""}
      <br />
      <div style={{ marginTop: "8px" }}>
        {" "}
        This section reports the total dollar value of appointments that were
        added (i.e., created) to the schedule within a specified date range. It
        includes all appointments created during this period, regardless of
        whether the appointment date is the same day or a future date. Only
        appointments with a status of 'Scheduled' are considered.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Logic and Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        <b>The calculation is performed in two key steps:</b>
      </div>
      <ol>
        <li>
          <strong>Identify Valid Appointments:</strong>
          <br />
          <div style={{ marginTop: "8px" }}>
            <b>Appointments are selected based on the following criteria:</b>
          </div>

          <div style={{ marginTop: "8px" }}>
            <ul>
              <li>
                Created within the specified start and end dates (
                <em>CreatedOn</em>).
              </li>
              <br />
              <li>Belong to the selected clinic.</li>
              <br />
              <li>Have a status marked as 'Scheduled'.</li>
            </ul>
          </div>
        </li>
        <div style={{ marginTop: "8px" }}>
          <li>
            <strong>Aggregate Procedure Fees:</strong>
            <div style={{ marginTop: "8px" }}>
              <br />
              <ul>
                <li>
                  {" "}
                  All procedures associated with the filtered appointments are
                  identified. For each appointment, the procedure fees (ProcFee)
                  are summed. If an appointment has multiple procedures, their
                  respective fees are aggregated.
                </li>
                <br />

                <li>
                  {" "}
                  The final output is a single total amount representing the
                  dollar value of procedures linked to appointments created
                  during the given time period.
                </li>
              </ul>
            </div>
          </li>
        </div>
      </ol>

      <p>
        <strong>Example:</strong>
      </p>

      <p>
        Appointment A: $100.
        <br />
        Appointment B: $150.
        <br />
        Appointment C: $200.
      </p>

      <p>
        <strong>Total Appmts Added = $100 + $150 + $200 = $450.</strong>
        <br />
        This reflects the value of newly created appointments during the defined
        timeframe.
      </p>
    </>
  );

  const onScheduleHelpText = (
    <>
      <h5>On Schedule – Help Guide</h5>

      <strong>Description:</strong>
      {""}
      <br />
      <div style={{ marginTop: "8px" }}>
        This section displays the total dollar value of appointments that are
        scheduled to occur within a specified date range. It includes all
        appointments whose appointment dates fall within the selected timeframe.
        Only appointments with a status of 'Scheduled' or 'Completed' are
        included in this calculation.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Logic and Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        <b>The calculation is performed in two key steps:</b>
      </div>
      <ol>
        <li>
          <strong>Identify Valid Appointments:</strong> <br />
          <div style={{ marginTop: "8px" }}>
            {" "}
            <b>Appointments are filtered based on the following criteria:</b>
          </div>
          <div style={{ marginTop: "8px" }}>
            <ul>
              <li>
                The appointment date (not creation date) falls within the
                specified start and end dates.
              </li>
              <br />
              <li> The appointment belongs to the selected clinic.</li>
              <br />
              <li>Status is either 'Scheduled' or 'Completed'.</li>
              <br />
            </ul>
          </div>
          <ul>
            <li>
              For each valid appointment, all associated procedures are
              retrieved. The procedure fees (ProcFee) linked to each appointment
              are then summed. If multiple procedures are tied to an
              appointment, their fees are aggregated accordingly.
            </li>
            <br />

            <li>
              {" "}
              The result is a single total dollar amount representing the value
              of procedures scheduled to take place during the specified date
              range.
            </li>
          </ul>
        </li>
        <div style={{ marginTop: "8px" }}>
          {" "}
          <li>
            <strong>Aggregate Procedure Fees:</strong>
            <div style={{ marginTop: "8px" }}>
              <ul>
                <li>Find all procedures for the filtered appointments.</li>
                <br />
                <li>
                  Sum the <em>ProcFee</em> of each procedure.
                </li>
              </ul>
            </div>
          </li>
        </div>
      </ol>

      <p>
        <strong>Example:</strong>
      </p>
      <p>
        Appointment A: $100.
        <br />
        Appointment B: $150.
        <br />
        Appointment C: $200.
      </p>

      <p>
        <strong>Total On Schedule = $100 + $150 + $200 = $450.</strong>
        <br />
        This value reflects the production scheduled to occur within the given
        timeframe.
      </p>
    </>
  );

  const appmtsAddedHelpText = (
    <>
      <h5>Appmts Added – Help Guide</h5>

      <strong>Description:</strong>
      <br />
      <div style={{ marginTop: "8px" }}>
        This section calculates the total number of appointments that were added
        to the schedule during a specific date range. These are appointments
        that were both created and scheduled (for the same day or in the future)
        within the selected period.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Logic and Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        <b>The query performs the following steps:</b>
      </div>
      <ol>
        <li>
          <strong>Filter Appointments by Creation Date:</strong>
          <br />

          <div style={{ marginTop: "8px" }}>
            <ul>
              <li>
                Select appointments whose InsertedOn (creation date) falls
                between the specified "StartDate" and "EndDate".
              </li>
            </ul>
          </div>
        </li>

        <li style={{ marginTop: "8px" }}>
          <strong>Ensure Future or Same-Day Scheduling:</strong>
          <div style={{ marginTop: "8px" }}>
            <ul>
              <li>
                Only include appointments where the scheduled appointment date (
                <em>StartTime</em>) is on or after the creation date (
                <em>CreatedOn</em>).
              </li>
              <br />
              <li>
                This ensures the report reflects appointments genuinely added
                during the timeframe, not backdated ones.
              </li>
            </ul>
          </div>
        </li>
      </ol>

      <p>
        <strong>Final Result:</strong>
      </p>
      <p>
        The output is a count of how many such appointments were added during
        the specified time range.
      </p>

      <p>
        <strong>Example:</strong>
      </p>
      <p>If during the selected range:</p>
      <p>
        5 appointments were created for future dates
        <br />
        3 were created and scheduled on the same day
        <br />2 were backdated (excluded)
      </p>

      <p>
        <strong>Appointments Added = 5 + 3 = 8</strong>
      </p>
    </>
  );
  const newPatientsAddedHelpText = (
    <>
      <h5>New Patients Added – Help Guide</h5>

      <strong>Description:</strong>
      <br />
      <div style={{ marginTop: "8px" }}>
        This section displays the number of new patients who had their first
        appointments created during a specified date range. It helps identify
        how many fresh patient entries were added to the clinic's schedule
        within the selected timeframe.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Logic and Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        <b>The calculation involves the following step:</b>
      </div>

      <ol>
        <li>
          <strong>Filter by Appointment Creation Date:</strong>
          <br />

          <div style={{ marginTop: "8px" }}>
            <ul>
              <li>
                Considers only those appointments that were created (CreatedOn)
                with NewPatients within the selected date range.
              </li>
            </ul>
          </div>
        </li>
      </ol>

      <p>
        <strong>Final Output:</strong>
      </p>
      <p>
        The result is a count of unique new patients whose first appointments
        were scheduled during the specified timeframe.
      </p>

      <p>
        <strong>Example:</strong>
      </p>
      <p>
        If between May 1 and May 10:
        <br />
        6 new patient appointments were created
        <br />4 existing patients also had appointments created
      </p>

      <p>
        <strong>New Patients Added = 6</strong>
      </p>
    </>
  );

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
                              <div onClick={() => helpMsg(appmtsAddedHelpText)}>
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
