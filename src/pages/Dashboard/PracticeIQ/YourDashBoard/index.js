import React, { Suspense, lazy } from "react";
import { Tabs } from "antd";
import { Loader } from "../../../../UI/Loader/Loader";
const CallCenter = lazy(() => import('./CallCenter'));
const WeeklyDashboard = lazy(() => import('./WeeklyDashboard'));

const Home = () => {


  return (
    <>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Call Center" key="1">
          <Suspense fallback={<div> <Loader /> </div>}>
            <CallCenter />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Weekly Scoreboard" key="2" >
          <Suspense fallback={<div> <Loader /> </div>}>
            <WeeklyDashboard />
          </Suspense>
        </Tabs.TabPane>
      </Tabs>
    </>
  );
};

export default Home;
