import { Tabs } from 'antd'
import React, { Suspense, lazy } from 'react'
import { Loader } from '../../../../UI/Loader/Loader'
const CPRDoc = lazy(() => import('./CPR-Doc'));
const CPRHyg = lazy(() => import('./CPR-Hyg'));
const CPROffice = lazy(() => import('./CPR-Office'));
const Apex = lazy(() => import('./Apex'));
const ApecTrends = lazy(() => import('./ApecTrends'));
const OKC1 = lazy(() => import('./OKC1'));
const OKCTrends = lazy(() => import('./OKCTrends'));
const OKCMarketing = lazy(() => import('./OKCMarketing'));
const Jmsn = lazy(() => import('./Jmsn'));
const JmsnHyg = lazy(() => import('./JmsnHyg'));
const SharedPractices = lazy(() => import('./SharedPractices'));
const DeliveringWOW = lazy(() => import('./DeliveringWOW'));

const DashboardLib = () => {
   return (
      <div>
         <Tabs defaultActiveKey="1">
            <Tabs.TabPane tab="CPR-Doc" key="Tab 1">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <CPRDoc />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="CPR-Hyg" key="Tab 2" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <CPRHyg />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="CPR-Office" key="Tab 3" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <CPROffice />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Apex" key="Tab 4" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <Apex />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Apex Trends" key="Tab 5" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <ApecTrends />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="OKC1" key="Tab 6" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <OKC1 />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="OKC Trends" key="Tab 7" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <OKCTrends />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="OKC Marketing" key="Tab 8" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <OKCMarketing />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Jmsn" key="Tab 9" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <Jmsn />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Jmsn Hyg" key="Tab 10" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <JmsnHyg />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Shared Practices" key="Tab 11" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <SharedPractices />
               </Suspense>
            </Tabs.TabPane>
            <Tabs.TabPane tab="Delivering WOW" key="Tab 12" className="pb-2">
               <Suspense fallback={<div> <Loader /> </div>}>
                  <DeliveringWOW />
               </Suspense>
            </Tabs.TabPane>
         </Tabs>
      </div>
   )
}

export default DashboardLib