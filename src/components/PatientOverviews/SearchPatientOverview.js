import React, { Suspense, lazy } from "react";
import { useEffect } from "react";
import { Modal, Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { useContext } from "react";
import { Context } from "../common/AppCentralisedDataStore";
import {
  fetchPracticePatientOverview,
  fetchPracticePatientOverviewCollection,
  fetchPracticePatientServices,
  fetchTreatmentPlan,
} from "../../redux/PracticeIQSlice/PracticeIQSlice";
import { Tabs } from "antd";
import { Loader } from "../../UI/Loader/Loader";
import SentSMS from "../../pages/Dashboard/patients/PatientDetails/SentSMS";
const Overview = lazy(() => import("../common/OverViewTabs/Overview"));
const Accounts = lazy(() => import("../common/OverViewTabs/Accounts"));
const Treatment = lazy(() => import("../common/OverViewTabs/Treatment"));
const Details = lazy(() => import("../common/OverViewTabs/Details"));

const PaymentCollection = lazy(() =>
  import("../common/OverViewTabs/PaymentCollection")
);
const Communications = lazy(() =>
  import("../common/OverViewTabs/Communications")
);
const DocHistory = lazy(() => import("../common/OverViewTabs/DocHistory"));
const MainOverview = lazy(() => import("../common/OverViewTabs/MainOverview"));
const ScheduleAppmtModal = lazy(() => import("./ScheduleAppmtModal"));

const SearchPatientOverview = ({
  searchPatientOverviewModal,
  setSearchPatientOverviewModal,
  patientOverViewData,
  activeTab,
  setActiveTab,
  setActiveTabCollection,
  activetabCollection,
  isOpd,
}) => {
  const dispatch = useDispatch();
  const [isScheduleAppmtOpen, setIsScheduleAppmtOpen] = useState(false);
  const {
    startDate,
    endDate,
    inputFields,

    patientInputFields,
    setPatientInputFields,
    setPatientInputFieldsValue,
  } = useContext(Context);
  const { practiceIQTxPatientOverview, isLoadingPatientOverview } = useSelector(
    (state) => state.practiceIQList
  );

  //  console.log("isOpd", isOpd);

  useEffect(() => {
    if (searchPatientOverviewModal) {
      dispatch(
        fetchPracticePatientServices({
          patientOverViewData: patientInputFields,
          isopd: isOpd,
          clinicid: inputFields,
        })
      );
      dispatch(
        fetchPracticePatientOverview({
          clinicid: inputFields,
          patientOverViewData: patientInputFields,
          isOpd: isOpd,
        })
      );
      dispatch(
        fetchTreatmentPlan({
          patientOverViewData: patientInputFields,
          isopd: isOpd,
          clinicid: inputFields,
        })
      );
      dispatch(
        fetchPracticePatientOverviewCollection({
          // patientOverViewData,
          // startDate,
          // endDate,
          patientOverViewData: patientInputFields,
          isOpd: isOpd,
          clinicid: inputFields,
          startDate: startDate,

          endDate: endDate,
        })
      );
    }
  }, [
    searchPatientOverviewModal,
    startDate,
    endDate,
    patientInputFields,
    patientOverViewData,
    dispatch,
    inputFields,
  ]);
  // console.log('practiceIQTxPatientOverview', practiceIQTxPatientOverview)

  const handleClose = () => {
    setSearchPatientOverviewModal(false);
    setPatientInputFields(0);
    setPatientInputFieldsValue("");
  };

  const activekey = activeTab === "Tab3" || "Tab5";

  return (
    <>
      <Modal
        size="xl"
        show={searchPatientOverviewModal}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Patient Overview</Modal.Title>
        </Modal.Header>
        <Modal.Body className="mb-1">
          <MainOverview />
          <div className="overViewTabs">
            <Tabs
              defaultActiveKey="Tab1"
              activeKey={activeTab}
              activeKeyCollection={activetabCollection}
              onChange={setActiveTab}
            >
              <Tabs.TabPane tab="Overview" key="Tab1">
                <Suspense
                  fallback={
                    <div>
                      {" "}
                      <Loader />{" "}
                    </div>
                  }
                >
                  <Overview />
                </Suspense>
              </Tabs.TabPane>
              <Tabs.TabPane tab="Account" key="Tab2" className="">
                <Suspense
                  fallback={
                    <div>
                      {" "}
                      <Loader />{" "}
                    </div>
                  }
                >
                  <Accounts />
                </Suspense>
              </Tabs.TabPane>
              <Tabs.TabPane tab="Treatment" key="Tab3">
                <Suspense
                  fallback={
                    <div>
                      {" "}
                      <Loader />{" "}
                    </div>
                  }
                >
                  <Treatment patientOverViewData={patientInputFields} />
                </Suspense>
              </Tabs.TabPane>
              <Tabs.TabPane tab="Details" key="Tab4" className="">
                <Suspense
                  fallback={
                    <div>
                      {" "}
                      <Loader />{" "}
                    </div>
                  }
                >
                  <Details clinicId={inputFields} />
                </Suspense>
              </Tabs.TabPane>
              <Tabs.TabPane tab="Collection" key="Tab5" className="">
                <Suspense
                  fallback={
                    <div>
                      {" "}
                      <Loader />{" "}
                    </div>
                  }
                >
                  <PaymentCollection patientOverViewData={patientInputFields} />
                </Suspense>
              </Tabs.TabPane>
              <Tabs.TabPane tab="Communications" key="Tab6" className="">
                <Suspense
                  fallback={
                    <div>
                      {" "}
                      <Loader />{" "}
                    </div>
                  }
                >
                  <Communications
                    patientOverViewData={patientInputFields}
                    clinicId={inputFields}
                    isopd={false}
                  />
                </Suspense>
              </Tabs.TabPane>
              <Tabs.TabPane tab="Doc History" key="Tab7" className="">
                <Suspense
                  fallback={
                    <div>
                      {" "}
                      <Loader />{" "}
                    </div>
                  }
                >
                  <DocHistory
                    patientOverViewData={patientInputFields}
                    clinicId={inputFields}
                    isopd={false}
                  />
                </Suspense>
              </Tabs.TabPane>
              <Tabs.TabPane tab="Sent SMS" key="Tab8" className="">
                <Suspense
                  fallback={
                    <div>
                      {" "}
                      <Loader />{" "}
                    </div>
                  }
                >
                  <SentSMS state={patientInputFields} />
                </Suspense>
              </Tabs.TabPane>
            </Tabs>
            {!isLoadingPatientOverview && (
              <Button
                onClick={() => setIsScheduleAppmtOpen(true)}
                className="appmtBookingBtn"
              >
                Book Appointment
              </Button>
            )}
          </div>
        </Modal.Body>
      </Modal>
      <ScheduleAppmtModal
        isScheduleAppmtOpen={isScheduleAppmtOpen}
        setIsScheduleAppmtOpen={setIsScheduleAppmtOpen}
        pName={practiceIQTxPatientOverview?.name}
      />
    </>
  );
};

export default SearchPatientOverview;
