import { Tabs } from "antd";
import Operational from "./Operational";
import React, { Suspense } from "react";
import { Loader } from "../../../../UI/Loader/Loader";
import { lazyWithTracking } from "../../../../lazyWithRetry";
const Clinical = lazyWithTracking(
  () => import("./Clinical"),
  "Clinical",
  "./Clinical",
);

const CancelledAndFailed = lazyWithTracking(
  () => import("./CancelledAndFailed"),
  "CancelledAndFailed",
  "./CancelledAndFailed",
);

const PatientFlow = lazyWithTracking(
  () => import("./PatientFlow"),
  "PatientFlow",
  "./PatientFlow",
);

const PatientDemographics = lazyWithTracking(
  () => import("./PatientDemographics"),
  "PatientDemographics",
  "./PatientDemographics",
);

const TxPlanning = lazyWithTracking(
  () => import("./TxPlanning"),
  "TxPlanning",
  "./TxPlanning",
);

const TxAnalytics = lazyWithTracking(
  () => import("./TxAnalytics"),
  "TxAnalytics",
  "./TxAnalytics",
);

const TxUnallocated = lazyWithTracking(
  () => import("./TxUnallocated"),
  "TxUnallocated",
  "./TxUnallocated",
);

const Productivity = lazyWithTracking(
  () => import("./Productivity"),
  "Productivity",
  "./Productivity",
);

const ProductionDetails = lazyWithTracking(
  () => import("./ProductionDetails"),
  "ProductionDetails",
  "./ProductionDetails",
);

const AdjustmentDetails = lazyWithTracking(
  () => import("./AdjustmentDetails"),
  "AdjustmentDetails",
  "./AdjustmentDetails",
);

const CollectionDetails = lazyWithTracking(
  () => import("./CollectionDetails"),
  "CollectionDetails",
  "./CollectionDetails",
);

const ProductionExceptions = lazyWithTracking(
  () => import("./ProductionExceptions"),
  "ProductionExceptions",
  "./ProductionExceptions",
);

const InsuranceAnalysis = lazyWithTracking(
  () => import("./InsuranceAnalysis"),
  "InsuranceAnalysis",
  "./InsuranceAnalysis",
);

const Projections = lazyWithTracking(
  () => import("./Projections"),
  "Projections",
  "./Projections",
);
const Advanced = () => {
  return (
    <div>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Operational" key="Tab 1">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <Operational />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Clinical" key="Tab 2" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <Clinical />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Cancelled and Failed" key="Tab 3" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <CancelledAndFailed />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Patient Flow" key="Tab 4" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <PatientFlow />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Patient Demographics" key="Tab 5" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <PatientDemographics />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Tx Planning" key="Tab 6" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <TxPlanning />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Tx Analytics" key="Tab 7" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <TxAnalytics />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Tx Unallocated" key="Tab 8" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <TxUnallocated />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Productivity" key="Tab 9" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <Productivity />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Production Details" key="Tab 10" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <ProductionDetails />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Adjustments Detail" key="Tab 11" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <AdjustmentDetails />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Collections Details" key="Tab 12" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <CollectionDetails />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Production Exceptions" key="Tab 13" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <ProductionExceptions />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Insurance Analysis" key="Tab 14" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <InsuranceAnalysis />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Projections" key="Tab 15" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <Projections />
          </Suspense>
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
};

export default Advanced;
