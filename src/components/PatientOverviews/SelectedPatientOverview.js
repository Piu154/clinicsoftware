import React, {
  Suspense,
  useEffect,
  useRef,
  useState,
  useContext,
} from "react";
import { Modal, Button } from "react-bootstrap";
import { Tabs } from "antd";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPracticePatientOverview,
  fetchPracticePatientOverviewCollection,
  fetchPracticePatientServices,
  fetchTreatmentPlan,
} from "../../redux/PracticeIQSlice/PracticeIQSlice";
import { fetchTreatmentCoOrdinator } from "../../redux/TreateMentCoOrdinatorSlice/TreatMentCoOrdinatorSlice";
import { Context } from "../common/AppCentralisedDataStore";
import { Loader } from "../../UI/Loader/Loader";
// import AuditTrail from "../common/OverViewTabs/AuditTrail";
import { lazyWithTracking } from "../../lazyWithRetry";
// Lazy-loaded tabs
const Overview = lazyWithTracking(
  () => import("../common/OverViewTabs/Overview"),
  "Overview",
  "../common/OverViewTabs/Overview",
);

const Accounts = lazyWithTracking(
  () => import("../common/OverViewTabs/Accounts"),
  "Accounts",
  "../common/OverViewTabs/Accounts",
);

const Treatment = lazyWithTracking(
  () => import("../common/OverViewTabs/Treatment"),
  "Treatment",
  "../common/OverViewTabs/Treatment",
);

const Details = lazyWithTracking(
  () => import("../common/OverViewTabs/Details"),
  "Details",
  "../common/OverViewTabs/Details",
);

const PaymentCollection = lazyWithTracking(
  () => import("../common/OverViewTabs/PaymentCollection"),
  "PaymentCollection",
  "../common/OverViewTabs/PaymentCollection",
);

const Communications = lazyWithTracking(
  () => import("../common/OverViewTabs/Communications"),
  "Communications",
  "../common/OverViewTabs/Communications",
);

const DocHistory = lazyWithTracking(
  () => import("../common/OverViewTabs/DocHistory"),
  "DocHistory",
  "../common/OverViewTabs/DocHistory",
);

const MainOverview = lazyWithTracking(
  () => import("../common/OverViewTabs/MainOverview"),
  "MainOverview",
  "../common/OverViewTabs/MainOverview",
);

const ScheduleAppmtModal = lazyWithTracking(
  () => import("./ScheduleAppmtModal"),
  "ScheduleAppmtModal",
  "./ScheduleAppmtModal",
);

const SentSMS = lazyWithTracking(
  () => import("../../pages/Dashboard/patients/PatientDetails/SentSMS"),
  "SentSMS",
  "../../pages/Dashboard/patients/PatientDetails/SentSMS",
);

const AuditTrail = lazyWithTracking(
  () => import("../common/OverViewTabs/AuditTrail"),
  "AuditTrail",
  "../common/OverViewTabs/AuditTrail",
);
const SelectedPatientOverview = ({
  patientOverViewModal,
  setPatientOverViewModal,
  patientOverViewData,
  activeTab: propActiveTab,
  setActiveDay: propSetActiveDay,
  isOpdRecall,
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

  const tabsContainerRef = useRef(null);
  const { practiceIQTxPatientOverview, isLoadingPatientOverview } = useSelector(
    (state) => state.practiceIQList,
  );
  const { patientTreatmentCoordinators } = useSelector(
    (state) => state.TreatMentCoOrdinatorSlices,
  );
  // console.log("patientTreatmentCoordinators", patientTreatmentCoordinators);
  const tabKeys = [
    "Tab1", // Overview
    "Tab2", // Account
    "Tab3", // Treatment
    "Tab4", // Details
    "Tab5", // Collection
    "Tab6", // Communications
    "Tab7", // Doc History
    "Tab8", // Sent SMS
    "Tab9",
  ];

  // Controlled/uncontrolled handling
  const [internalActiveTab, setInternalActiveTab] = useState("Tab1");
  const isControlled =
    typeof propSetActiveDay === "function" && propActiveTab !== undefined;
  const activeTab = isControlled ? propActiveTab : internalActiveTab;
  const setActiveDay = isControlled ? propSetActiveDay : setInternalActiveTab;

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const currentTabIndex = tabKeys.indexOf(activeTab);

  const scrollActiveTabIntoView = () => {
    const activeTabEl = tabsContainerRef.current?.querySelector(
      ".ant-tabs-tab-active",
    );
    if (activeTabEl) {
      activeTabEl.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  const goToPrevTab = () => {
    if (currentTabIndex > 0) {
      const newIndex = currentTabIndex - 1;
      setActiveDay(tabKeys[newIndex]);
      setTimeout(scrollActiveTabIntoView, 100);
    }
  };

  const goToNextTab = () => {
    if (currentTabIndex < tabKeys.length - 1) {
      const newIndex = currentTabIndex + 1;
      setActiveDay(tabKeys[newIndex]);
      setTimeout(scrollActiveTabIntoView, 100);
    }
  };

  useEffect(() => {
    if (patientOverViewModal) {
      dispatch(
        fetchPracticePatientOverview({
          patientOverViewData: patientInputFields,
          isOpd: isOpd,
          clinicid: inputFields,
        }),
      );
    }
  }, [
    dispatch,
    patientOverViewModal,
    patientInputFields,
    startDate,
    endDate,
    inputFields,
    isOpd,
  ]);

  const handleClose = () => {
    setPatientOverViewModal(false);
    setPatientInputFields(0);
    setPatientInputFieldsValue("");
  };

  useEffect(() => {
    if (!isMobile) return;
    const navWrap =
      tabsContainerRef.current?.querySelector(".ant-tabs-nav-wrap");
    const activeTabEl = tabsContainerRef.current?.querySelector(
      ".ant-tabs-tab-active",
    );
    if (navWrap && activeTabEl) {
      const navRect = navWrap.getBoundingClientRect();
      const tabRect = activeTabEl.getBoundingClientRect();
      if (tabRect.left < navRect.left || tabRect.right > navRect.right) {
        const offset = tabRect.left - navRect.left - 16;
        navWrap.scrollBy({ left: offset, behavior: "smooth" });
      }
    }
  }, [activeTab]);

  useEffect(() => {
    if (isMobile) {
      setTimeout(scrollActiveTabIntoView, 100);
    }
  }, [activeTab]);

  return (
    <>
      <Modal
        size="xl"
        show={patientOverViewModal}
        onHide={handleClose}
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Patient Overview</Modal.Title>
        </Modal.Header>
        <Modal.Body className="mb-1">
          <MainOverview isOpd={isOpd || false} />
          <div className="overViewTabs">
            <div className="tab-scroll-container" ref={tabsContainerRef}>
              <Tabs
                defaultActiveKey="Tab1"
                activeKey={activeTab}
                onChange={setActiveDay}
                tabBarExtraContent={
                  isMobile
                    ? {
                        left: (
                          <button
                            onClick={goToPrevTab}
                            className="tab-nav-arrow"
                          >
                            ‹
                          </button>
                        ),
                        right: (
                          <button
                            onClick={goToNextTab}
                            className="tab-nav-arrow"
                          >
                            ›
                          </button>
                        ),
                      }
                    : null
                }
              >
                <Tabs.TabPane tab="Overview" key="Tab1">
                  <Suspense fallback={<Loader />}>
                    <Overview
                      isOpd={isOpd || false}
                      patientOverViewData={patientInputFields}
                    />
                  </Suspense>
                </Tabs.TabPane>

                <Tabs.TabPane tab="Account" key="Tab2">
                  <Suspense fallback={<Loader />}>
                    <Accounts isOpd={isOpd || false} />
                  </Suspense>
                </Tabs.TabPane>
                <Tabs.TabPane tab="Treatment" key="Tab3">
                  <Suspense fallback={<Loader />}>
                    <Treatment
                      patientTreatmentCoordinators={
                        patientTreatmentCoordinators
                      }
                      isOpd={isOpd || false}
                    />
                  </Suspense>
                </Tabs.TabPane>
                <Tabs.TabPane tab="Details" key="Tab4">
                  <Suspense fallback={<Loader />}>
                    <Details
                      clinicId={inputFields}
                      patientOverViewData={patientInputFields}
                    />
                  </Suspense>
                </Tabs.TabPane>
                <Tabs.TabPane tab="Collection" key="Tab5">
                  <Suspense fallback={<Loader />}>
                    <PaymentCollection
                      patientTreatmentCoordinators={
                        patientTreatmentCoordinators
                      }
                      isopd={isOpd || false}
                    />
                  </Suspense>
                </Tabs.TabPane>
                <Tabs.TabPane tab="Communications" key="Tab6">
                  <Suspense fallback={<Loader />}>
                    <Communications
                      patientOverViewData={patientInputFields}
                      clinicId={inputFields}
                      isopd={isOpd || false}
                    />
                  </Suspense>
                </Tabs.TabPane>
                <Tabs.TabPane tab="Doc History" key="Tab7">
                  <Suspense fallback={<Loader />}>
                    <DocHistory
                      patientOverViewData={patientInputFields}
                      clinicId={inputFields}
                      isopd={isOpd || false}
                      practiceIQTxPatientOverview={practiceIQTxPatientOverview}
                      activeTab={activeTab}
                    />
                  </Suspense>
                </Tabs.TabPane>
                <Tabs.TabPane tab="Sent SMS" key="Tab8">
                  <Suspense fallback={<Loader />}>
                    <SentSMS state={patientInputFields} />
                  </Suspense>
                </Tabs.TabPane>
                <Tabs.TabPane tab=" Audit Trail" key="Tab9">
                  <Suspense fallback={<Loader />}>
                    <AuditTrail patientOverViewData={patientInputFields} />
                  </Suspense>
                </Tabs.TabPane>
              </Tabs>
            </div>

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
