import React, { Suspense } from "react";
import { Button } from "react-bootstrap";
import { Tabs } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { Loader } from "../../../UI/Loader/Loader";
import { lazyWithTracking } from "../../../lazyWithRetry";
const BasicDetails = lazyWithTracking(
  () => import("./PatientDetails/BasicDetails"),
  "BasicDetails",
  "./PatientDetails/BasicDetails",
);

const SentSMS = lazyWithTracking(
  () => import("./PatientDetails/SentSMS"),
  "SentSMS",
  "./PatientDetails/SentSMS",
);
const PatientDetails = () => {
  const navigation = useNavigate();
  const location = useLocation();

  const PatientView = () => {
    navigation("/dashboard/patients");
  };

  return (
    <>
      {/* <h5 className='text-center' style={{ color: '#8C757D' }}>Patients Details of {location?.state?.name} </h5> */}
      <div className="d-flex justify-content-end">
        <Button onClick={PatientView}>Go Back</Button>
      </div>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="Basic Details" key="Tab 1">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <BasicDetails state={location.state} />
          </Suspense>
        </Tabs.TabPane>
        <Tabs.TabPane tab="Sent SMS" key="Tab 2" className="pb-2">
          <Suspense
            fallback={
              <div>
                {" "}
                <Loader />{" "}
              </div>
            }
          >
            <SentSMS state={location.state.id} />
          </Suspense>
        </Tabs.TabPane>
      </Tabs>
    </>
  );
};

export default PatientDetails;
