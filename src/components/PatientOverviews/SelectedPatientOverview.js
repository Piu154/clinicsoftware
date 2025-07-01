import React, { Suspense, useEffect, lazy } from "react";
import { Modal, Button } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { useContext } from "react";
import { Tabs } from "antd";
import {
  fetchPracticePatientOverview,
  fetchPracticePatientOverviewCollection,
  fetchPracticePatientServices,
  fetchTreatmentPlan,
} from "../../redux/PracticeIQSlice/PracticeIQSlice";

import { Context } from "../common/AppCentralisedDataStore";
import { Loader } from "../../UI/Loader/Loader";
import { fetchTreatmentCoOrdinator } from "../../redux/TreateMentCoOrdinatorSlice/TreatMentCoOrdinatorSlice";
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
const SentSMS = lazy(() =>
  import("../../pages/Dashboard/patients/PatientDetails/SentSMS")
);

const SelectedPatientOverview = ({
  patientOverViewModal,
  setPatientOverViewModal,
  patientOverViewData,
  setActiveDay,
  activeTab,
  isOpdRecall,
  isOpd,
}) => {
  const dispatch = useDispatch();
  const [isScheduleAppmtOpen, setIsScheduleAppmtOpen] = useState(false);
  const {
    startDate,
    endDate,
    inputFields, // 66 c

    patientInputFields, // patient id
    setPatientInputFields,
    setPatientInputFieldsValue,
  } = useContext(Context);

  const { practiceIQTxPatientOverview, isLoadingPatientOverview } = useSelector(
    (state) => state.practiceIQList
  );
  const { patientTreatmentCoordinators } = useSelector(
    (state) => state.TreatMentCoOrdinatorSlices
  );
  // const effectiveIsOpd = isOpdRecall ? isOpdRecall : isOpd;
  // console.log("----------------------");
  useEffect(() => {
    if (patientOverViewModal) {
      dispatch(
        fetchTreatmentPlan({
          patientOverViewData: patientInputFields,
          isopd: isOpd,
          clinicid: inputFields,
        })
      );
      dispatch(
        fetchPracticePatientOverview({
          patientOverViewData: patientInputFields,
          isOpd: isOpd,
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
      dispatch(
        fetchPracticePatientServices({
          patientOverViewData: patientInputFields,
          isopd: isOpd,
          clinicid: inputFields,
        })
      );
      dispatch(
        fetchTreatmentCoOrdinator({
          startDate,
          endDate,
          id: inputFields,
        })
      );
    }
  }, [
    dispatch,
    patientOverViewModal,
    patientOverViewData,
    startDate,
    endDate,
    patientInputFields,
  ]);

  const handleClose = () => {
    setPatientOverViewModal(false);
    setPatientInputFields(0);
    setPatientInputFieldsValue("");
  };

  return (
    <>
      <Modal
        size="xl"
        show={patientOverViewModal}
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
              onChange={setActiveDay}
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
                  <Treatment
                    patientTreatmentCoordinators={patientTreatmentCoordinators}
                  />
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
                  <PaymentCollection
                    patientTreatmentCoordinators={patientTreatmentCoordinators}
                  />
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
                    isopd={isOpd || false}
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
                    isopd={isOpd || false}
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
                className="appmtBookingBtn"
                onClick={() => setIsScheduleAppmtOpen(true)}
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

export default SelectedPatientOverview;
