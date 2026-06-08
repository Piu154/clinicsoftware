import React, { Suspense } from "react";
import { Tabs } from "antd";
import { Loader } from "../../../../UI/Loader/Loader";
import { lazyWithTracking } from "../../../../lazyWithRetry";
const Practice_Hygeinsts = lazyWithTracking(
  () => import("./Practice_Hygeinsts"),
  "Practice_Hygeinsts",
  "./Practice_Hygeinsts",
);

const Financial_Coordinator = lazyWithTracking(
  () => import("./Financial_Coordinator"),
  "Financial_Coordinator",
  "./Financial_Coordinator",
);

const DepositeSlip = lazyWithTracking(
  () => import("./DepositeSlip"),
  "DepositeSlip",
  "./DepositeSlip",
);

const TreatmentCoordinator = lazyWithTracking(
  () => import("./TreatmentCoordinator"),
  "TreatmentCoordinator",
  "./TreatmentCoordinator",
);

const PracticeScheduler = lazyWithTracking(
  () => import("./PracticeScheduler"),
  "PracticeScheduler",
  "./PracticeScheduler",
);

const Marketer = lazyWithTracking(
  () => import("./Marketer"),
  "Marketer",
  "./Marketer",
);

const HygeinstsCoordinator = lazyWithTracking(
  () => import("./HygeinstsCoordinator"),
  "HygeinstsCoordinator",
  "./HygeinstsCoordinator",
);

const RoleBased = () => {
  return (
    <div>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Hygeinsts" key="Tab 1">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <Practice_Hygeinsts />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Financial Coordinator" key="Tab 2" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <Financial_Coordinator />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Deposite Slip" key="Tab 3" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <DepositeSlip />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Treatment Coordinator" key="Tab 4" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <TreatmentCoordinator />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Hygeinsts Coordinator" key="Tab 5" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <HygeinstsCoordinator />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Marketer" key="Tab 6" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <Marketer />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Scheduler" key="Tab 7" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <PracticeScheduler />
          </Suspense>
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
};

export default RoleBased;
