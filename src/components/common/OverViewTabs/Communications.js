import React, { useContext, useEffect } from "react";
import { useState } from "react";
import { Col, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { FaSms, FaEnvelope, FaStickyNote, FaComments } from "react-icons/fa";
import moment from "moment";
import Skeleton from "react-loading-skeleton";
import { toast } from "react-toastify";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";
import {
  fetchPracticePatientOverviewCommunication,
  resetData,
} from "../../../redux/PracticeIQSlice/PatientCommunicationSlice";
import AddCommLog from "./Comm/AddCommNotes";
import { BiRefresh } from "react-icons/bi";
import { Tooltip } from "antd";
import {
  fetchAddTag,
  fetchAddTagPracticeIQ,
} from "../../../redux/tagSlice/AddTagSlice";
import TagFilter from "./TagFilter";
import { fetchPracticePatientOverview } from "../../../redux/PracticeIQSlice/PracticeIQSlice";
import { Context } from "../AppCentralisedDataStore";

const Communications = ({ patientOverViewData, clinicId, isOpd }) => {
  // console.log("patientOverViewData", patientOverViewData);
  const { addTagData, isLoadingAddTag } = useSelector(
    (state) => state.addTagSlices
  );

  const { inputFields, patientInputFields } = useContext(Context);
  const dispatch = useDispatch();
  const {
    PatientOverviewCommunication,
    isLoadingPatientOverviewCommunication,
  } = useSelector((state) => state.patientCommunicationData);

  const [tags, setTags] = useState([]);
  const [forapiTags, setForApiTags] = useState([]);
  const [data, setData] = useState([]);
  const [newCommLogOpen, setNewCommLogOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [globalTags, setGlobalTags] = useState([]);
  const [clinicTags, setClinicTags] = useState([]);
  const [mergedTags, setMergedTags] = useState([]);
  const uniqueTags = [];
  const seenTagNames = new Set();
  const [selectedFilters, setSelectedFilters] = useState({
    SMS: true,
    EMAIL: true,
    PROC_NOTE: true,
    COMMLOG: true,
    // CONVERSATION: true,
  });
  const filterColors = {
    SMS: "bg-primary",
    EMAIL: "bg-primary",
    PROC_NOTE: "bg-primary",
    COMMLOG: "bg-primary",
    // CONVERSATION: "bg-primary",
  };

  const filterIcons = {
    SMS: <FaSms />,
    EMAIL: <FaEnvelope />,
    PROC_NOTE: <FaStickyNote />,
    COMMLOG: <FaComments />,
    // CONVERSATION: <BiConversation />,
  };

  const toggleFilter = (filter) => {
    setSelectedFilters((prevState) => ({
      ...prevState,
      [filter]: !prevState[filter],
    }));
  };
  // Function to get the className for a filter button
  const getFilterClassName = (filter) => {
    const baseClass = "log_filters_btn";
    const isSelected = selectedFilters[filter];
    const colorClass = isSelected
      ? "bg-success"
      : filterColors[filter] || "bg-secondary";
    return `${baseClass} ${colorClass}`;
  };
  // console.log('selectedFilters', selectedFilters)
  // useEffect(() => {
  //   dispatch(resetData());
  //   dispatch(
  //     fetchPracticePatientOverviewCommunication({
  //       patientOverViewData: patientOverViewData,
  //       isopd: isopd,
  //       clinicid: clinicId,
  //     })
  //   );
  // }, [dispatch, patientOverViewData]);
  useEffect(() => {
    if (patientOverViewData && patientOverViewData !== 0 && clinicId) {
      dispatch(
        fetchPracticePatientOverviewCommunication({
          patientOverViewData: patientOverViewData,
          isopd: false,
          clinicid: clinicId,
        })
      );
    }
  }, [patientOverViewData, clinicId, isOpd]);

  const handleRefreshCommunication = () => {
    dispatch(
      fetchPracticePatientOverviewCommunication({
        patientOverViewData: patientOverViewData,
        isopd: false,
        clinicid: clinicId,
      })
    );
  };
  const handleAssignData = async () => {
    if (tags.length === 0) {
      // toast.error("Please enter or select a tag", { position: "top-right" });
      return;
    }

    setIsLoading(true);
    try {
      const response = await axiosInstance.post(
        `/api/Patient/posttag/${patientOverViewData}/tag`,
        tags
      );
      // console.log("response", response);
      // Check both HTTP status + API success flag
      if (response?.data?.status?.isSuccess) {
        toast.success("Tag Added Successfully", { position: "top-right" });
        setTags([]);

        try {
          const result = await dispatch(
            fetchAddTagPracticeIQ({
              clinicId: clinicId,
              // Inactive: true,
            })
          );

          if (result.payload?.data) {
            const uniqueTags = [];
            const seenTagNames = new Set();

            for (const tag of result.payload?.data || []) {
              if (
                tag.isActive &&
                (tag.clinicId === clinicId || tag.clinicId === 0)
              ) {
                if (!seenTagNames.has(tag.tagName)) {
                  seenTagNames.add(tag.tagName);
                  uniqueTags.push(tag);
                }
              }
            }

            setGlobalTags(uniqueTags);
          }
        } catch (innerError) {
          console.error("Error while updating global tags:", innerError);
        }

        await dispatch(
          fetchPracticePatientOverview({
            clinicid: inputFields,
            patientOverViewData: patientInputFields,
            isOpd: false,
          })
        );
      } else {
        toast.error("Failed to Add Tag", { position: "top-right" });
      }
    } catch (error) {
      console.error("handleAssignData error:", error);
      toast.error("Something went wrong. Please try again.", {
        position: "top-right",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (PatientOverviewCommunication?.status?.isSuccess === false) {
      setData([]);
    } else {
      setData(PatientOverviewCommunication);
    }
  }, [PatientOverviewCommunication]);

  useEffect(() => {
    dispatch(
      fetchAddTagPracticeIQ({
        clinicId: clinicId,
        // Inactive: true,
      })
    ).then((result) => {
      if (result.payload?.data) {
        for (const tag of result.payload?.data || []) {
          if (
            tag.isActive &&
            (tag.clinicId === clinicId || tag.clinicId === 0)
          ) {
            if (!seenTagNames.has(tag.tagName)) {
              seenTagNames.add(tag.tagName);
              uniqueTags.push(tag);
            }
          }
        }

        setGlobalTags(uniqueTags);
      }
    });
  }, [clinicId, dispatch]);

  const isAnyFilterSelected =
    selectedFilters.SMS ||
    selectedFilters.EMAIL ||
    selectedFilters.PROC_NOTE ||
    selectedFilters.COMMLOG;
  const isSMSEmailProcSelected =
    selectedFilters.SMS || selectedFilters.EMAIL || selectedFilters.PROC_NOTE;
  return (
    <div className="p-2">
      <Row className="mb-3 align-items-center">
        <Col lg={6} md={12} sm={12} className="mb-2">
          <Row className="log_filters">
            {Object.keys(filterColors)?.map((filter) => (
              <Col
                key={filter}
                className={getFilterClassName(filter)}
                onClick={() => toggleFilter(filter)}
              >
                <span className="d-flex align-items-center mr-2">
                  {filterIcons[filter]}
                </span>
                {filter.split("_").join(" ")}
              </Col>
            ))}
          </Row>
        </Col>
        <Col lg={6} md={12} sm={12} className="mb-0 p-0 second-col">
          <Row className="d-flex flex-column flex-md-row justify-content-between align-items-center ">
            <Col
              sm={12}
              md={6}
              className="d-flex align-items-center gap-2 mb-2 mb-md-0"
            >
              <div className="assign-tag-container d-flex align-items-center w-100">
                <TagFilter
                  selectedTags={tags}
                  setSelectedTags={setTags}
                  clinicId={clinicId}
                  mergeTag={globalTags}
                  // setForApiTags={setForApiTags}
                />
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ padding: "0.45rem 0.65rem", minWidth: "7rem" }}
                  onClick={handleAssignData}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <span className="spinner-border spinner-border-sm"></span>
                  ) : (
                    "Assign Tag"
                  )}
                </button>
              </div>
            </Col>

            <Col
              sm={12}
              md={6}
              className="d-flex justify-content-md-end justify-content-sm-start align-items-center gap-2"
            >
              <button
                disabled={isLoadingPatientOverviewCommunication}
                type="button"
                className="btn btn-primary button_refresh"
                style={{ padding: "0.20rem 0.65rem", minWidth: "7rem" }}
                onClick={handleRefreshCommunication}
              >
                <Tooltip placement="top" title="Refresh">
                  <BiRefresh
                    className="mx-2 edit_btn"
                    style={{
                      fontSize: "1.8rem",
                      cursor: "pointer",
                      color: "white",
                    }}
                  />
                </Tooltip>
              </button>

              <button
                type="button"
                className="btn btn-primary"
                style={{ padding: "0.45rem 0.65rem", minWidth: "7rem" }}
                onClick={() => setNewCommLogOpen(true)}
              >
                Add Notes
              </button>
            </Col>
          </Row>
        </Col>
      </Row>

      {isLoadingPatientOverviewCommunication ? (
        <div className="p-2" style={{ height: "40vh", width: "100%" }}>
          {" "}
          <Skeleton
            count={9}
            style={{ height: "2rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        </div>
      ) : data?.length === 0 ? (
        <h2 className="text-center text_color lh-lg progress_heading">
          No Data Available
        </h2>
      ) : (
        <div className="communication_body">
          {isAnyFilterSelected ? (
            <>
              {isSMSEmailProcSelected && (
                <Row
                  className="p-2 mb-2 row_left"
                  style={{ borderRadius: "6px", backgroundColor: "aliceblue" }}
                >
                  <Col
                    lg={1}
                    md={1}
                    sm={1}
                    className="text_color head_bar lh-lg progress_heading mb-0 px-0"
                  ></Col>
                  <Col
                    lg={1}
                    md={1}
                    sm={1}
                    className="text_color lh-lg progress_heading mb-0 px-0"
                  >
                    Date
                  </Col>
                  <Col
                    lg={10}
                    md={10}
                    sm={10}
                    className="text_color lh-lg progress_heading mb-0"
                  >
                    Message
                  </Col>
                </Row>
              )}
              {selectedFilters.SMS ? (
                data?.sms?.length === 0 ? (
                  <h2 className="text-center text_color lh-lg progress_heading mb-3">
                    No sms Available
                  </h2>
                ) : (
                  data?.sms?.map((item, id) => (
                    <Row className="" key={id}>
                      <Col
                        lg={2}
                        md={2}
                        sm={2}
                        className="mb-2 d-flex justify-content-between align-items-top"
                      >
                        <FaSms
                          style={{ color: "#8a90a2", marginTop: "0.35rem" }}
                        />
                        <p className="text_color mb-0 lh-lg ml-2">
                          {moment(item?.dateTimeSent).format("MM-DD-YYYY")}
                        </p>
                      </Col>
                      <Col lg={10} md={10} sm={10} className="mb-2">
                        <p className="text_color mb-0 lh-lg">{item?.msgText}</p>
                      </Col>
                    </Row>
                  ))
                )
              ) : null}
              {selectedFilters?.EMAIL ? (
                data?.email?.length === 0 ? (
                  <h2 className="text-center text_color lh-lg progress_heading mb-3">
                    No Email Available
                  </h2>
                ) : (
                  data?.email?.map((item, id) => (
                    <Row className="" key={id}>
                      <Col
                        lg={2}
                        md={2}
                        sm={2}
                        className="mb-2 d-flex justify-content-between align-items-top"
                      >
                        <FaEnvelope
                          style={{ color: "#8a90a2", marginTop: "0.35rem" }}
                        />
                        <p className="text_color mb-0 lh-lg ml-2">
                          {moment(item?.dateTimeSent).format("MM-DD-YYYY")}
                        </p>
                      </Col>
                      <Col lg={10} md={10} sm={10} className="mb-2">
                        <p className="text_color mb-0 lh-lg">{item?.msgText}</p>
                      </Col>
                    </Row>
                  ))
                )
              ) : null}
              {selectedFilters?.PROC_NOTE ? (
                data?.procNote?.length === 0 ? (
                  <h2 className="text-center text_color lh-lg progress_heading mb-3">
                    No Proc Note Available
                  </h2>
                ) : (
                  data?.procNote?.map((item, id) => (
                    <Row className="mb-3 " key={id}>
                      <Col
                        lg={1}
                        md={1}
                        sm={1}
                        className="text_color lh-lg progress_heading mb-0 d-flex align-items-start"
                      >
                        <FaStickyNote
                          style={{ color: "#8a90a2", marginTop: "0.35rem" }}
                        />
                      </Col>
                      <Col
                        lg={1}
                        md={1}
                        sm={1}
                        className="mb-2 d-flex align-items-top px-0"
                      >
                        <p className="text_color mb-0 lh-lg ml-3">
                          {item?.dateTimeSent === null
                            ? "...."
                            : moment(item?.dateTimeSent).format(
                                "MM-DD-YYYY h:mm A"
                              )}
                        </p>
                      </Col>
                      <Col lg={9} md={9} sm={9} className="mb-2">
                        <p className="text_color mb-0 lh-lg">{item?.msgText}</p>
                      </Col>
                    </Row>
                  ))
                )
              ) : null}
              {selectedFilters?.COMMLOG && (
                <>
                  <Row
                    className="p-2 mb-2 "
                    style={{
                      borderRadius: "6px",
                      backgroundColor: "aliceblue",
                    }}
                  >
                    <Col
                      lg={1}
                      md={1}
                      sm={1}
                      className="text_color head_bar lh-lg progress_heading mb-0 px-0"
                    ></Col>
                    <Col
                      lg={1}
                      md={1}
                      sm={1}
                      className="text_color lh-lg progress_heading mb-0"
                    >
                      Date
                    </Col>
                    <Col
                      lg={1}
                      md={1}
                      sm={1}
                      className="text_color  progress_heading mb-0"
                    >
                      Mode
                    </Col>
                    <Col
                      lg={1}
                      md={1}
                      sm={1}
                      className="text_color lh-lg progress_heading mb-0"
                    >
                      Status
                    </Col>
                    <Col
                      lg={8}
                      md={8}
                      sm={8}
                      className="text_color lh-lg progress_heading mb-0"
                    >
                      Message
                    </Col>
                  </Row>
                  {data?.commLog?.length === 0 ? (
                    <h2 className="text-center text_color lh-lg progress_heading mb-3">
                      No Commlog Available
                    </h2>
                  ) : (
                    data?.commLog?.map((item, id) => (
                      <Row className="mb-2" key={id}>
                        <Col
                          lg={1}
                          md={1}
                          sm={1}
                          className="text_color lh-lg progress_heading mb-0 d-flex align-items-top"
                        >
                          <FaComments
                            style={{ color: "#8a90a2", marginTop: "0.35rem" }}
                          />
                        </Col>
                        <Col
                          lg={1}
                          md={1}
                          sm={1}
                          className="mb-2 d-flex align-items-top px-0"
                        >
                          <p className="text_color mb-0 lh-lg ml-2">
                            {item?.dateTimeSent === null
                              ? "...."
                              : moment(item?.dateTimeSent).format(
                                  "MM-DD-YYYY h:mm A"
                                )}
                          </p>
                        </Col>
                        <Col lg={1} md={1} sm={1} className="mb-2">
                          <p className="text_color mb-0 lh-lg">{item?.mode}</p>
                        </Col>
                        <Col lg={1} md={1} sm={1} className="mb-2">
                          <p className="text_color mb-0 lh-lg">
                            {item?.sentOrReceived}
                          </p>
                        </Col>
                        <Col lg={8} md={8} sm={8} className="mb-2">
                          <p className="text_color mb-0 lh-lg">
                            {item?.msgText}
                          </p>
                        </Col>
                      </Row>
                    ))
                  )}
                </>
              )}
            </>
          ) : (
            <h2 className="text-center text_color lh-lg progress_heading py-4">
              Please Select Contact Log
            </h2>
          )}
        </div>
      )}
      <AddCommLog
        newCommLogOpen={newCommLogOpen}
        setNewCommLogOpen={setNewCommLogOpen}
        patientID={patientOverViewData}
        isopd={false}
        clinicid={clinicId}
      />
    </div>
  );
};

export default Communications;
