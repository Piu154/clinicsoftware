import { Tabs } from "antd";
import React, { Suspense, lazy, useContext, useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import { Dropdown, Menu } from "antd";
import { BsThreeDots } from "react-icons/bs";
import { Context } from "../../common/AppCentralisedDataStore";
import { Loader } from "../../../UI/Loader/Loader";
const AllPatients = lazy(() => import("../TxAcceptanceModal/AllPatients"));
const NewPatients = lazy(() => import("./NewPatients"));
const Recall = lazy(() => import("./Recall"));
const Emergency = lazy(() => import("./Emergency"));
const SameDayTreatment = lazy(() => import("./SameDayTreatment"));

const PtAcceptance = ({ showPtAccept, setShowPtAccept }) => {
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
                <SameDayTreatment />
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
                    <div
                      onClick={() =>
                        helpMsg(
                          "Any patient who has an appointment with 'IsNewPatient' = 1 OR ('IsNewPatient' = 0 and 'TPCode' in ('D0150', 'D0180')) during the selected date range."
                        )
                      }
                    >
                      Help{" "}
                    </div>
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
