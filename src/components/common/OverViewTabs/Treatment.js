import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { Col, Row, Form } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import { useDispatch, useSelector } from "react-redux";
import { fetchTreatmentPlan } from "../../../redux/PracticeIQSlice/PracticeIQSlice";
import { FaClipboardCheck, FaRegClock } from "react-icons/fa";
import { Context } from "../../../../src/components/common/AppCentralisedDataStore";
import {
  fetchTreatmentCoOrdinator,
  getPatientTreatmentCoordinators,
  submitTreatmentCoordinators,
} from "../../../redux/TreateMentCoOrdinatorSlice/TreatMentCoOrdinatorSlice";
import { toast } from "react-toastify";
import { fetchchangeEmployeeRole } from "../../../redux/getEmployeeSlice/getEmployeeSlice";
import { fetchPatientAdded } from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import { MdHelp } from "react-icons/md";
import TreatmentHelpModal from "../../../pages/Dashboard/RevenueIQ/TreatmentHelp.Modal";
const Treatment = ({
  patientOverViewData,
  modifyId,
  // patientTreatmentCoordinators,
  isOpd,
}) => {
  const dispatch = useDispatch();

  const { practiceIQTxTratementPlan, isLoadingTratementPlan } = useSelector(
    (state) => state.practiceIQList,
  );
  const { inputFields, patientInputFields, startDate, endDate } =
    useContext(Context);

  const [showHelpModal, setShowHelpModal] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    SCHEDULED: true,
    COMPLETED: true,
  });
  const [treatmentCo, setTreatmentCo] = useState("");
  const { patientTreatmentCoordinators } = useSelector(
    (state) => state.TreatMentCoOrdinatorSlices,
  );
  // console.log("patientTreatmentCoordinators", patientTreatmentCoordinators);
  // State to track which accordion is open (by plan index)
  const [openAccordionIndex, setOpenAccordionIndex] = useState(null);

  const filterIcons = {
    SCHEDULED: <FaRegClock />,
    COMPLETED: <FaClipboardCheck />,
  };

  const toggleFilter = (filter) => {
    setSelectedFilters((prevState) => ({
      ...prevState,
      [filter]: !prevState[filter],
    }));
  };

  // Toggle accordion - open clicked one, close others
  const toggleAccordion = (index) => {
    setOpenAccordionIndex(openAccordionIndex === index ? null : index);
  };

  const getTotalAmount = (plan) => {
    const { SCHEDULED, COMPLETED } = selectedFilters;

    if (SCHEDULED && COMPLETED) {
      return plan.totalAmount;
    } else if (SCHEDULED && !COMPLETED) {
      return plan.totalScheduledAmount;
    } else if (!SCHEDULED && COMPLETED) {
      return plan.totalCompletedAmount;
    }
    return 0;
  };

  const handleTccChange = (newTccId, plan) => {
    const values = {
      PatNum: plan?.patnum,
      AptNum: 0,
      AptDate: "1900-01-01T00:00:00",
      EmpId: Number(newTccId),
      Plan: plan?.plan,
      clinicid: plan?.clinicid,
      TreatPlanNum: plan?.treatPlanNum,
    };

    dispatch(submitTreatmentCoordinators(values))
      .unwrap()
      .then(() => {
        dispatch(
          fetchTreatmentPlan({
            patientOverViewData: patientInputFields,
            isopd: isOpd,
            clinicid: inputFields,
          }),
        );
        toast.success("Treatment Coordinator changed successfully!", {
          position: "top-right",
        });

        dispatch(fetchPatientAdded({ inputFields, startDate, endDate }));
        setTreatmentCo(newTccId);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    const emp = patientTreatmentCoordinators?.find(
      (item) => item.default === true,
    );
    if (emp) {
      setTreatmentCo(emp.id);
    } else {
      setTreatmentCo("");
    }
  }, [patientTreatmentCoordinators]);

  useEffect(() => {
    dispatch(getPatientTreatmentCoordinators(inputFields));
  }, [dispatch, inputFields]);

  useEffect(() => {
    dispatch(
      fetchTreatmentPlan({
        patientOverViewData: patientInputFields,
        isopd: isOpd,
        clinicid: inputFields,
      }),
    );
  }, [dispatch, patientInputFields, inputFields, isOpd]);

  const noFilterSelected =
    !selectedFilters.SCHEDULED && !selectedFilters.COMPLETED;

  return (
    <div className="d-flex justify-content-between m-2">
      <div style={{ width: "100%" }}>
        {isLoadingTratementPlan ? (
          <Skeleton
            count={7}
            style={{ height: "2rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        ) : (
          <>
            <div className="p-2">
              <Row className="align-items-center mb-3">
                <Col xs={12}>
                  <div className="d-flex justify-content-between align-items-center">
                    <h4 className="mr-3 treatment-heading">Treatment Plan</h4>

                    <div className="d-flex">
                      {Object.keys(filterIcons)?.map((filter) => (
                        <span
                          key={filter}
                          className={`log_filters_btn d-inline-flex align-items-center ${
                            selectedFilters[filter]
                              ? "bg-success"
                              : "bg-secondary"
                          } mx-2 px-3 py-1 mobile-filter-btn`}
                          onClick={() => toggleFilter(filter)}
                          style={{
                            cursor: "pointer",
                            borderRadius: "4px",
                            color: "white",
                            fontWeight: "bold",
                          }}
                        >
                          <span className="d-flex align-items-center">
                            {filterIcons[filter]}
                            <span className="ml-1 filter-label-text">
                              {filter.split("_").join(" ")}
                            </span>
                          </span>
                        </span>
                      ))}

                      <MdHelp
                        size={24}
                        style={{
                          cursor: "pointer",
                          marginLeft: "auto",
                        }}
                        onClick={() => setShowHelpModal(true)}
                        title="Service History Help"
                      />
                    </div>
                  </div>
                </Col>
              </Row>

              {noFilterSelected ? (
                <h6 className="text_color">Please select a log</h6>
              ) : practiceIQTxTratementPlan?.length === 0 ? (
                <h6 className="text_color">No Treatment History</h6>
              ) : (
                practiceIQTxTratementPlan?.map((plan, planIndex) => {
                  const filteredServices = plan.patServices.filter(
                    (service) => {
                      if (
                        selectedFilters.SCHEDULED &&
                        !selectedFilters.COMPLETED
                      ) {
                        return service.procstatus === "TP";
                      }
                      if (
                        !selectedFilters.SCHEDULED &&
                        selectedFilters.COMPLETED
                      ) {
                        return service.procstatus === "C";
                      }
                      return (
                        (selectedFilters.SCHEDULED &&
                          service.procstatus === "TP") ||
                        (selectedFilters.COMPLETED &&
                          service.procstatus === "C")
                      );
                    },
                  );

                  const isOpen = openAccordionIndex === planIndex;

                  return (
                    <div key={planIndex} className="mt-3 plan-section-mobile">
                      <div
                        className="mb-3"
                        style={{
                          padding: "7px",
                          backgroundColor: "aliceblue",
                          borderRadius: "6px",
                          cursor: "pointer",
                        }}
                        onClick={() => toggleAccordion(planIndex)}
                      >
                        <Row className="align-items-center">
                          {/* Plan Name + Toggle */}
                          <Col xs={6}>
                            <div className="d-flex align-items-center">
                              <span
                                style={{ marginRight: "8px", fontSize: "10px" }}
                              >
                                {isOpen ? "▼" : "▶"}
                              </span>

                              <div className="d-flex align-items-center justify-content-between gap-2">
                                <h6 className="text_color mb-0">
                                  {plan.plan
                                    .split(" ")
                                    .map(
                                      (name) =>
                                        name.charAt(0).toUpperCase() +
                                        name.slice(1).toLowerCase(),
                                    )
                                    .join(" ")}
                                </h6>

                                <div
                                  className="text_color text-end"
                                  style={{
                                    fontWeight: "bold",
                                    fontSize: "15px",
                                    color: "#0d6efd",
                                  }}
                                >
                                  ($
                                  {getTotalAmount(plan).toLocaleString()})
                                </div>
                              </div>
                            </div>
                          </Col>

                          {/* Total aligned with $Procfee column */}
                          <Col xs={2}></Col>
                          {/* Treatment Coordinator */}
                          <Col xs={4}>
                            <Form.Group
                              className="d-flex align-items-center mb-0"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <Form.Label
                                className="mb-0 me-2"
                                style={{
                                  fontWeight: "bold",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                Treatment Co-ordinator:
                              </Form.Label>

                              <Form.Select
                                value={plan.empId}
                                onChange={(e) =>
                                  handleTccChange(e.target.value, plan)
                                }
                                className="custom-select"
                                style={{ backgroundColor: "#fff" }}
                              >
                                <option value={0}>No Co-ordinator</option>
                                {patientTreatmentCoordinators?.map((role) => (
                                  <option key={role.id} value={role.id}>
                                    {role.employeeName}
                                  </option>
                                ))}
                              </Form.Select>
                            </Form.Group>
                          </Col>
                        </Row>
                      </div>

                      {/* Accordion Content */}
                      {isOpen && (
                        <>
                          {filteredServices.length === 0 ? (
                            <h6 className="text_color">No Services Found</h6>
                          ) : (
                            <>
                              <Row
                                className="p-2"
                                style={{
                                  borderBottom: "1px solid #f0f0f0",
                                  fontWeight: "bold",
                                }}
                              >
                                <Col xs={2} className="text_color">
                                  <b>Phase</b>
                                </Col>
                                <Col xs={2} className="text_color">
                                  <b>Procdate</b>
                                </Col>
                                <Col xs={2} className="text_color">
                                  <b>Proccode</b>
                                </Col>
                                <Col xs={2} className="text_color">
                                  <b>$Procfee</b>
                                </Col>
                                <Col xs={4} className="text_color">
                                  <b>Description</b>
                                </Col>
                              </Row>

                              {filteredServices?.map(
                                (service, serviceIndex) => (
                                  <Row key={serviceIndex} className="p-2 mb-2">
                                    <Col xs={2} className="text_color">
                                      {service.phase}
                                    </Col>
                                    <Col xs={2} className="text_color">
                                      {moment(service.procDate).format(
                                        "MM-DD-YYYY",
                                      )}
                                    </Col>
                                    <Col xs={2} className="text_color">
                                      {service.code}
                                    </Col>
                                    <Col xs={2} className="text_color">
                                      ${service.procFee}
                                    </Col>
                                    <Col xs={4} className="text_color">
                                      {service.descript || "N/A"}
                                    </Col>
                                  </Row>
                                ),
                              )}
                            </>
                          )}
                        </>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </>
        )}
      </div>
      <TreatmentHelpModal
        show={showHelpModal}
        onClose={() => setShowHelpModal(false)}
      />
    </div>
  );
};

export default Treatment;
