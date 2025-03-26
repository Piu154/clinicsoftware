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
            <div className="d-flex justify-content-center practice-banner-text mb-5">
               <div className="d-flex align-items-center">
                  <h3 className="pr-5 mr-5" style={{ width: "170px" }}>
                     Practice IQ
                  </h3>
               </div>
               <div className="divider">
                  <h4 className="">
                     Welcome back Nitesh! Your practice produced{" "}
                     <strong style={{ color: "#4DD3BC" }}>
                        {isLoadingPracticeIQBasic ? (<RunningLoader />) : (practiceIQBasic?.totalProcFee?.toLocaleString("en-US", {
                           style: "currency",
                           currency: "USD",
                        }))}{" "}
                     </strong>{" "}
                     from{" "}
                     <strong style={{ color: "#4DD3BC" }}>
                        {" "}
                        {isLoadingPracticeIQBasic ? (<RunningLoader />) : (PtAccept?.patientSeen)} patients.
                     </strong>{" "}
                     You added{" "}
                     <strong style={{ color: "#4DD3BC" }}> $XXX,XXX.XX</strong> worth
                     of appointments and{" "}
                     <strong style={{ color: "#4DD3BC" }}>
                        {isLoadingPracticeIQBasic ? (<RunningLoader />) : (practiceIQBasic?.newPatientsAdded)} new patients.
                     </strong>
                  </h4>
               </div>
            </div>
            <FilterDashboard />
            {SwitchDashHome ? (
               <>
                  <DetailedView />
               </>
            ) : (
               <>
                  <BasicView />
               </>
            )}
         </Container>
      </div>
   );
};

export default DashboardHome;
