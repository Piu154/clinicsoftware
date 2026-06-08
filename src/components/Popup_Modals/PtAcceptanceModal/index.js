import { Tabs } from "antd";
import React, { Suspense, useContext, useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { Dropdown, Menu } from "antd";
import { BsThreeDots } from "react-icons/bs";
import { Context } from "../../common/AppCentralisedDataStore";
import { Loader } from "../../../UI/Loader/Loader";
import { lazyWithTracking } from "../../../lazyWithRetry";
const AllPatients = lazyWithTracking(
  () => import("../TxAcceptanceModal/AllPatients"),
  "AllPatients",
  "../TxAcceptanceModal/AllPatients",
);

const NewPatients = lazyWithTracking(
  () => import("./NewPatients"),
  "NewPatients",
  "./NewPatients",
);

const Recall = lazyWithTracking(() => import("./Recall"), "Recall", "./Recall");

const Emergency = lazyWithTracking(
  () => import("./Emergency"),
  "Emergency",
  "./Emergency",
);

const SameDayTreatment = lazyWithTracking(
  () => import("./SameDayTreatment"),
  "SameDayTreatment",
  "./SameDayTreatment",
);
const PtAcceptance = ({
  showPtAccept,
  setShowPtAccept,
  sameDayPlanData,
  isLoadingSameDayPlan,
}) => {
  const { setIsModalOpen, setMsg, setPTAcceptFilter } = useContext(Context);

  const handleClose = () => {
    setShowPtAccept(false);
  };

  useEffect(() => {
    // eslint-disable-next-line no-lone-blocks
    {
      showPtAccept && setPTAcceptFilter(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showPtAccept]);

  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };
  const ptAcceptHelpText = (
    <>
      <h5>PtAccept Report – Help Guide</h5>

      <p>
        This report provides a detailed view of patient-level treatment plan
        acceptance. It focuses on patients who have had a comprehensive exam
        (D0150) completed and evaluates how much of the planned treatment has
        been accepted and completed, offering both individual and overall clinic
        performance metrics.
      </p>

      <div style={{ marginTop: "8px" }}>
        <strong>Plan</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The total value of all procedures
          (Completed or Treatment Planned) within the treatment plan.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Accepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The total value of procedures in the plan
          that were accepted by the patient, indicated by being linked to an
          appointment.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Completed</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The value of procedures from the plan
          that have been fully completed.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Scheduled</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The value of procedures that are planned
          and scheduled for a future date (not yet completed).
        </div>
      </div>

      <h6 style={{ marginTop: "16px" }}>Aggregate & Performance Metrics</h6>
      <p>
        These values represent overall clinic-level performance based on the
        data returned:
      </p>

      <div style={{ marginTop: "8px" }}>
        <strong>TotalPlan</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Sum of the total treatment value
          presented across all patients during the date range.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>TotalAccepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Sum of accepted treatment value across
          all patients.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>AvgPlan</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Average treatment plan value per patient.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>AvgAccepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Average accepted treatment value per
          patient.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>CompExams</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Total number of completed comprehensive
          exams (D0150) during the date range.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>PtsPresented</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Number of patients who were presented
          with a treatment plan (plan &gt; $0).
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>PtsAccepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Number of patients who accepted at least
          some part of their treatment plan (accepted &gt; $0).
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Diag (%)</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Diagnosis Rate – the percentage of
          patients who were presented with a treatment plan out of all patients
          with completed exams.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Formula:</strong> <em>(PtsPresented ÷ CompExams) × 100</em>
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>PtAcceptance (%)</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Patient Acceptance Rate – the percentage
          of patients who accepted treatment out of those who were presented
          with a plan.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Formula:</strong> <em>(PtsAccepted ÷ PtsPresented) × 100</em>
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>TxAcceptance (%)</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Treatment Acceptance Rate – total dollar
          value of accepted treatment compared to the total planned treatment.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Formula:</strong> <em>(TotalAccepted ÷ TotalPlan) × 100</em>
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>PtsUnAccepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Number of patients who were presented
          with treatment but did not accept any portion of it.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Formula:</strong> <em>PtsPresented - PtsAccepted</em>
        </div>
      </div>
    </>
  );

  return (
    <>
      <Modal
        size="xl"
        show={showPtAccept}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Pt Accept % </Modal.Title>
        </Modal.Header>

        <Modal.Body className="mb-1">
          <Tabs defaultActiveKey="Tab2">
            <Tabs.TabPane tab="All Patients" key="Tab1">
              <Suspense
                fallback={
                  <div>
                    {" "}
                    <Loader />{" "}
                  </div>
                }
              >
                <AllPatients />
              </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="New Patients" key="Tab2" className="">
              <Suspense
                fallback={
                  <div>
                    {" "}
                    <Loader />{" "}
                  </div>
                }
              >
                <NewPatients />
              </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Recall" key="Tab3">
              <Suspense
                fallback={
                  <div>
                    {" "}
                    <Loader />{" "}
                  </div>
                }
              >
                <Recall />
              </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Emergency" key="Tab4">
              <Suspense
                fallback={
                  <div>
                    {" "}
                    <Loader />{" "}
                  </div>
                }
              >
                <Emergency />
              </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Same Day Treatment" key="Tab5">
              <Suspense
                fallback={
                  <div>
                    {" "}
                    <Loader />{" "}
                  </div>
                }
              >
                <SameDayTreatment
                  sameDayPlanData={sameDayPlanData}
                  isLoadingSameDayPlan={isLoadingSameDayPlan}
                />
              </Suspense>
            </Tabs.TabPane>
            {/* <Tabs.TabPane tab="Data" key="Tab6">
                     <Data />
                  </Tabs.TabPane> */}
          </Tabs>
        </Modal.Body>
        <Dropdown
          placement="topRight"
          arrow
          trigger={["click"]}
          overlay={() => (
            <Menu
              items={[
                { label: <span>Set Goal</span>, key: "0" },
                { label: <span>Add to Home Page</span>, key: "1" },
                { label: <span>Show Detail Panel</span>, key: "3" },
                {
                  label: (
                    <div onClick={() => helpMsg(ptAcceptHelpText)}>Help </div>
                  ),
                  key: "4",
                },
              ]}
            />
          )}
        >
          <BsThreeDots className="text_color cursors change" />
        </Dropdown>
      </Modal>
    </>
  );
};

export default PtAcceptance;
