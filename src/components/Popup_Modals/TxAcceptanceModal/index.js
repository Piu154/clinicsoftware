import { Tabs, Dropdown, Menu } from "antd";
import React, { Suspense, useContext } from "react";
import { Modal } from "react-bootstrap";
import { BsThreeDots } from "react-icons/bs";
import { Context } from "../../common/AppCentralisedDataStore";
import { Loader } from "../../../UI/Loader/Loader";
import { lazyWithTracking } from "../../../lazyWithRetry";
const AllPatients = lazyWithTracking(
  () => import("./AllPatients"),
  "AllPatients",
  "./AllPatients",
);

const NewPatients = lazyWithTracking(
  () => import("../PtAcceptanceModal/NewPatients"),
  "NewPatients",
  "../PtAcceptanceModal/NewPatients",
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
const TxAcceptanceModal = ({
  showTxAccept,
  setShowTxAccept,
  sameDayPlanData,
  isLoadingSameDayPlan,
}) => {
  const { setIsModalOpen, setMsg } = useContext(Context);

  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };

  const handleClose = () => {
    setShowTxAccept(false);
  };
  const txAcceptHelpText = (
    <>
      <h5>Tx Accept % – Help Guide</h5>

      <p>
        This report provides key performance indicators to help assess your
        clinic’s treatment planning, acceptance, and completion metrics. Each
        metric is derived from patient procedures recorded in the system during
        the selected date range.
      </p>

      <div style={{ marginTop: "8px" }}>
        <strong>Plan (Treatment Planned)</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The total value of all procedures that
          are either Treatment Planned (TP) or Completed (C) for patients during
          the selected date range.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Purpose:</strong> Represents the total amount of treatment
          presented to patients, whether accepted or not.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Accepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The total value of all Treatment Planned
          (TP) or Completed (C) procedures that have been linked to an
          appointment.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Purpose:</strong> Indicates the portion of the presented
          treatment that was accepted by the patient, demonstrated by scheduling
          the procedures.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Completed</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The total value of procedures marked as
          Completed (C) that are associated with an appointment within the
          selected date range.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Purpose:</strong> Measures the actual production—procedures
          that were completed and contribute directly to clinic revenue.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Scheduled</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The total value of procedures with a
          Treatment Planned (TP) status that are already scheduled for a future
          appointment.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Purpose:</strong> Helps track pending treatments that have
          been accepted and are awaiting completion.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Tx Presented</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Placeholder for tracking the total number
          or value of treatments presented to patients.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Tx Accepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Placeholder for tracking the total number
          or value of treatments accepted by patients.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Tx Acceptance (%)</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Percentage of accepted treatment value
          compared to total treatment presented.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Formula:</strong> <em>(Accepted ÷ Plan) × 100</em>
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Avg Tx Presented</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Average dollar value of treatment plans
          presented per patient.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Avg Tx Accepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Average dollar value of accepted
          treatment plans per patient.
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Pts Accepted</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Number of patients who accepted at least
          part of their treatment plan (i.e., accepted &gt; $0).
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Pts Presented</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> Number of patients who were presented
          with a treatment plan (i.e., plan &gt; $0).
        </div>
      </div>

      <div style={{ marginTop: "12px" }}>
        <strong>Pt Acceptance (%)</strong>
        <br />
        <div style={{ marginTop: "4px" }}>
          <strong>Definition:</strong> The percentage of patients who accepted
          treatment out of those who were presented with a treatment plan.
        </div>
        <div style={{ marginTop: "4px" }}>
          <strong>Formula:</strong>{" "}
          <em>(Pts Accepted ÷ Pts Presented) × 100</em>
        </div>
      </div>
    </>
  );
  return (
    <>
      <Modal
        size="xl"
        show={showTxAccept}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Tx Accept %</Modal.Title>
        </Modal.Header>
        <Modal.Body className="mb-1">
          <Tabs defaultActiveKey="1">
            <Tabs.TabPane tab="All Patients" key="Tab 1">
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
            <Tabs.TabPane tab="New Patients" key="Tab 2" className="">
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
            <Tabs.TabPane tab="Recall" key="Tab 3">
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
            <Tabs.TabPane tab="Emergency" key="Tab 4">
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
            <Tabs.TabPane tab="Same Day Treatment" key="Tab 5">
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
                    <div onClick={() => helpMsg(txAcceptHelpText)}>Help </div>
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

export default TxAcceptanceModal;
