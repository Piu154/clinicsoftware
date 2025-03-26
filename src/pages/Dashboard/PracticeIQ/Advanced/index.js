import { Tabs } from 'antd'
import Operational from './Operational'
import React, { Suspense, lazy } from 'react'
import { Loader } from '../../../../UI/Loader/Loader'
const Clinical = lazy(() => import('./Clinical'));
const CancelledAndFailed = lazy(() => import('./CancelledAndFailed'));
const PatientFlow = lazy(() => import('./PatientFlow'));
const PatientDemographics = lazy(() => import('./PatientDemographics'));
const TxPlanning = lazy(() => import('./TxPlanning'));
const TxAnalytics = lazy(() => import('./TxAnalytics'));
const TxUnallocated = lazy(() => import('./TxUnallocated'));
const Productivity = lazy(() => import('./Productivity'));
const ProductionDetails = lazy(() => import('./ProductionDetails'));
const AdjustmentDetails = lazy(() => import('./AdjustmentDetails'));
const CollectionDetails = lazy(() => import('./CollectionDetails'));
const ProductionExceptions = lazy(() => import('./ProductionExceptions'));
const InsuranceAnalysis = lazy(() => import('./InsuranceAnalysis'));
const Projections = lazy(() => import('./Projections'));

const Advanced = () => {
   return (
      <div>
         <Tabs defaultActiveKey="1">
            <Tabs.TabPane tab="Operational" key="Tab 1">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <Operational />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Clinical" key="Tab 2" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <Clinical />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Cancelled and Failed" key="Tab 3" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <CancelledAndFailed />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Patient Flow" key="Tab 4" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <PatientFlow />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Patient Demographics" key="Tab 5" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <PatientDemographics />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Tx Planning" key="Tab 6" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <TxPlanning />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Tx Analytics" key="Tab 7" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <TxAnalytics />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Tx Unallocated" key="Tab 8" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <TxUnallocated />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Productivity" key="Tab 9" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <Productivity />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Production Details" key="Tab 10" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <ProductionDetails />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Adjustments Detail" key="Tab 11" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <AdjustmentDetails />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Collections Details" key="Tab 12" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <CollectionDetails />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Production Exceptions" key="Tab 13" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <ProductionExceptions />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Insurance Analysis" key="Tab 14" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <InsuranceAnalysis />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Projections" key="Tab 15" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <Projections />
               </Suspense>
            </Tabs.TabPane>

         </Tabs>
      </div>
   )
}

export default Advanced