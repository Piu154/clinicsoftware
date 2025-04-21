import React from "react";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { Container } from "react-bootstrap";
import DetailedView from "../dashboardHome/DetailedView";
import BasicView from "../dashboardHome/BasicView";
import { useSelector } from "react-redux";
import RunningLoader from "../../../UI/Loader/RunningLoader";

const DashboardHome = () => {
  const { SwitchDashHome } = useSelector((state) => state.dashboard);
  const { practiceIQBasic, isLoadingPracticeIQBasic } = useSelector(
    (state) => state.practiceIQList
  );
  const { PtAccept } = useSelector((state) => state.practiceIQData);

  return (
    <div>
      <Container className="dashboard_section mt-4">
        <div className="d-md-flex align-items-start justify-content-start mb-0 mb-md-5">
          <div
            className=" pr-5 mr-5 pr-md-4 mb-3 mb-md-0"
            style={{ width: "260px" }}
          >
            <h3>Practice IQ</h3>
          </div>

          <div className="d-none d-md-block border-left pl-4 divider">
            <h4>
              Welcome back Nitesh! Your practice produced{" "}
              <strong style={{ color: "#4DD3BC" }}>
                {isLoadingPracticeIQBasic ? (
                  <RunningLoader />
                ) : (
                  practiceIQBasic?.totalProcFee?.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })
                )}
              </strong>{" "}
              from{" "}
              <strong style={{ color: "#4DD3BC" }}>
                {isLoadingPracticeIQBasic ? (
                  <RunningLoader />
                ) : (
                  PtAccept?.patientSeen
                )}{" "}
                patients.
              </strong>{" "}
              You added{" "}
              <strong style={{ color: "#4DD3BC" }}> $XXX,XXX.XX</strong> worth
              of appointments and{" "}
              <strong style={{ color: "#4DD3BC" }}>
                {isLoadingPracticeIQBasic ? (
                  <RunningLoader />
                ) : (
                  practiceIQBasic?.newPatientsAdded
                )}{" "}
                new patients.
              </strong>
            </h4>
          </div>
        </div>

        <FilterDashboard />
        {SwitchDashHome ? <DetailedView /> : <BasicView />}
      </Container>
    </div>
  );
};

export default DashboardHome;
