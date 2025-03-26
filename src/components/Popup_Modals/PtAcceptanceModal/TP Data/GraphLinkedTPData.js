import React, { useContext } from 'react'
import DrilldownPieChartAccept from '../../../../pages/Dashboard/PracticeIQ/Donut-Highchart/DonutChartAccepted';
import { Card, Col, Row } from 'react-bootstrap';
import { Dropdown, Menu } from 'antd';
import { BsThreeDots } from 'react-icons/bs';
import DrilldownPieChartPresent from '../../../../pages/Dashboard/PracticeIQ/Donut-Highchart/DonutChartPresented';
import { Loader } from '../../../../UI/Loader/Loader';
import { useSelector } from 'react-redux';
import Skeleton from 'react-loading-skeleton';
import { Context } from '../../../common/AppCentralisedDataStore';

const GraphLinkedTPData = ({ linked }) => {
   const { PtAcceptGraph, isLoadingPtAcceptGraph } = useSelector((state) => state.TxAccpGridList);
   const { setIsModalOpen, setMsg } = useContext(Context)
   const { PtAcceptLinkedTP, isLoadingPtAcceptLinkedTP } = useSelector((state) => state.TxAccpGridList);

   const helpMsg = (e) => {
      setMsg(e)
      setIsModalOpen(true)
   }
   return (
      <>
         <Card className="p-3 my-3">
            {isLoadingPtAcceptGraph ?
               <>
                  <Skeleton
                     count={7}
                     style={{ height: "3rem" }}
                     baseColor="#f7f7f7"
                     highlightColor="#D4D4D8"
                     width="100%"
                  />
               </> :
               <Row>
                  <Col lg={6} md={6} className="">
                     <div className="w-100">
                        <div className="d-flex justify-content-between my-3">
                           <strong className="progress_heading text_color">Presented</strong>
                           <Dropdown
                              placement="bottomRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                 <Menu
                                    items={[
                                       { label: <span>Set Goal</span>, key: "0" },
                                       { label: <span>Add to Home Page</span>, key: "1" },
                                       { label: <span>Show Detail Panel</span>, key: "3" },
                                       { label: <div onClick={() => helpMsg("Sum of all patient's plan amount for the time range being viewed")}>Help </div>, key: "4" }
                                    ]}
                                 />
                              )}
                           >
                              <BsThreeDots className="text_color cursors" />
                           </Dropdown>
                        </div>
                        <div className="mt-2">
                           <h4 className="d-flex justify-content-center mb-1">
                              {" "}
                              <strong className=" mb-1">

                                 {isLoadingPtAcceptLinkedTP ? (<Loader paramsHeight={10} />) : ((PtAcceptLinkedTP[0]?.totalPlan || 0)?.toLocaleString('en-US', {
                                    style: 'currency',
                                    currency: 'USD'
                                 }))}
                              </strong>
                           </h4>

                        </div>
                        {PtAcceptLinkedTP[0]?.totalPlan && <DrilldownPieChartPresent loading={isLoadingPtAcceptGraph} linked={linked} graphData={PtAcceptGraph?.presentedData} />}
                     </div>
                  </Col>
                  <Col lg={6} md={6} className="">
                     <div className="w-100">
                        <div className="d-flex justify-content-between my-3">
                           <strong className="progress_heading text_color">Accepted</strong>
                           <Dropdown
                              placement="bottomRight"
                              arrow
                              trigger={["click"]}
                              overlay={() => (
                                 <Menu
                                    items={[
                                       { label: <span>Set Goal</span>, key: "0" },
                                       { label: <span>Add to Home Page</span>, key: "1" },
                                       { label: <span>Show Detail Panel</span>, key: "3" },
                                       { label: <div onClick={() => helpMsg("Sum of all patient's accepted amount for the time range being viewed")}>Help </div>, key: "4" }
                                    ]}
                                 />
                              )}
                           >
                              <BsThreeDots className="text_color cursors" />
                           </Dropdown>
                        </div>
                        <div className="mt-2">
                           <h4 className="d-flex justify-content-center mb-1">
                              {" "}
                              <strong className=" mb-1">

                                 {isLoadingPtAcceptLinkedTP ? (<Loader paramsHeight={10} />) : ((PtAcceptLinkedTP[0]?.totalAccepted || 0)?.toLocaleString('en-US', {
                                    style: 'currency',
                                    currency: 'USD'
                                 }))}
                              </strong>
                           </h4>

                        </div>
                        {PtAcceptLinkedTP[0]?.totalAccepted && <DrilldownPieChartAccept loading={isLoadingPtAcceptGraph} linked={linked} graphData={PtAcceptGraph?.acceptedData} />}
                     </div>
                  </Col>
               </Row>}
         </Card>

      </>
   )
}

export default GraphLinkedTPData