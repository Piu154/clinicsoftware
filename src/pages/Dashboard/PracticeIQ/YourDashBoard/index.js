import React, { Suspense } from "react";
import { Tabs } from "antd";
import { Loader } from "../../../../UI/Loader/Loader";
import { lazyWithTracking } from "../../../../lazyWithRetry";
const CallCenter = lazyWithTracking(
  () => import("./CallCenter"),
  "CallCenter",
  "./CallCenter",
);

const WeeklyDashboard = lazyWithTracking(
  () => import("./WeeklyDashboard"),
  "WeeklyDashboard",
  "./WeeklyDashboard",
);
const Home = () => {
  return (
    <>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Call Center" key="1">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <CallCenter />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Weekly Scoreboard" key="2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <WeeklyDashboard />
          </Suspense>
        </Tabs.TabPane>
      </Tabs>
    </>
  );
};

export default Home;
