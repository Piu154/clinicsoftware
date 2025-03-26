import { Tabs, Dropdown, Menu } from 'antd'
import React, { Suspense, lazy, useContext } from 'react'
import { Modal } from 'react-bootstrap'
import { BsThreeDots } from 'react-icons/bs';
import { Context } from '../../common/AppCentralisedDataStore'
import { Loader } from '../../../UI/Loader/Loader'
const AllPatients = lazy(() => import('./AllPatients'));
const NewPatients = lazy(() => import('../PtAcceptanceModal/NewPatients'));
const Recall = lazy(() => import('./Recall'));
const Emergency = lazy(() => import('./Emergency'));
const SameDayTreatment = lazy(() => import('./SameDayTreatment'));


const TxAcceptanceModal = ({ showTxAccept, setShowTxAccept }) => {
   const { setIsModalOpen, setMsg } = useContext(Context)

   const helpMsg = (e) => {
      setMsg(e)
      setIsModalOpen(true)
   }

   const handleClose = () => {
      setShowTxAccept(false)
   }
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
                     <Suspense fallback={<div> <Loader /> </div>}>
                        <AllPatients />
                     </Suspense>
                  </Tabs.TabPane>
                  <Tabs.TabPane tab="New Patients" key="Tab 2" className="">
                     <Suspense fallback={<div> <Loader /> </div>}>
                        <NewPatients />
                     </Suspense>
                  </Tabs.TabPane>
                  <Tabs.TabPane tab="Recall" key="Tab 3">
                     <Suspense fallback={<div> <Loader /> </div>}>
                        <Recall />
                     </Suspense>
                  </Tabs.TabPane>
                  <Tabs.TabPane tab="Emergency" key="Tab 4">
                     <Suspense fallback={<div> <Loader /> </div>}>
                        <Emergency />
                     </Suspense>
                  </Tabs.TabPane>
                  <Tabs.TabPane tab="Same Day Treatment" key="Tab 5">
                     <Suspense fallback={<div> <Loader /> </div>}>
                        <SameDayTreatment />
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
                        { label: <div onClick={() => helpMsg("Any patients whose Procedure status is in C and TP during the selected date range")}>Help </div>, key: "4" }
                     ]}
                  />
               )}
            >
               <BsThreeDots className="text_color cursors change" />
            </Dropdown>
         </Modal>
      </>
   )
}

export default TxAcceptanceModal