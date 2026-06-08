import { Tabs } from "antd";
import React, { Suspense, useContext } from "react";
import { Context } from "../../common/AppCentralisedDataStore";
import { Loader } from "../../../UI/Loader/Loader";
import { lazyWithTracking } from "../../../lazyWithRetry";
const LinkedTPData = lazyWithTracking(
  () => import("./TP Data/LinkedTPData"),
  "LinkedTPData",
  "./TP Data/LinkedTPData",
);

const UnLinkedTPData = lazyWithTracking(
  () => import("./TP Data/UnLinkedTPData"),
  "UnLinkedTPData",
  "./TP Data/UnLinkedTPData",
);

const NewPatients = () => {
  const { setPTAcceptFilter } = useContext(Context);
  // console.log('ptAcceptFilter', ptAcceptFilter)
  const handleTabChange = (key) => {
    //   setActiveTab(key);
    if (key === "Tab1") {
      setPTAcceptFilter(true);
    } else {
      setPTAcceptFilter(false);
    }
  };

  return (
    <>
      <Tabs defaultActiveKey="Tab1" className="" onChange={handleTabChange}>
        {/* ///////////////////////////////  UNLINKED TP DATA = PROCEDURE LOG BASED  ////////////////////// */}
        <Tabs.TabPane tab="Procedure Log Based" key="Tab1" className="">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <UnLinkedTPData tab={"Tab1"} />
          </Suspense>
        </Tabs.TabPane>
        {/* ///////////////////////////////  UNLINKED TP DATA = PROCEDURE LOG BASED  ////////////////////// */}

        {/* ///////////////////////////////  LINKED TP DATA = TREATMENT PLAN BASED  ////////////////////// */}
        <Tabs.TabPane tab="Treatment Plan Based" key="Tab2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <LinkedTPData tab={"Tab2"} />
          </Suspense>
        </Tabs.TabPane>
        {/* ///////////////////////////////  LINKED TP DATA = TREATMENT PLAN BASED  ////////////////////// */}
      </Tabs>
    </>
  );
};

export default NewPatients;
