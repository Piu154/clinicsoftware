import React, { useEffect } from 'react';
import { Container } from 'react-bootstrap';

import FilterDashboard from './FilterDashboard';

import BasicView from './BasicView';
import DetailedView from './DetailedView';
import { useSelector } from 'react-redux';

const DashboardHome = () => {
  const { SwitchDashHome } = useSelector((state) => state.dashboard);

  const clearCacheData = () => {
    caches.keys().then((names) => {
      names.forEach((name) => {
        caches.delete(name);
      });
    });
  };

  useEffect(() => {
    clearCacheData();
  }, []);

  return (
    <>
      {/* navbar PracticeIQ */}

      {/* reputation */}
      <Container className='dashboard_section mt-4 '>
        {/* header  */}
        <FilterDashboard />

        {SwitchDashHome ? (
          <>
            <DetailedView />
          </>
        ) : (
          <>
            <BasicView />
          </>
        )}
      </Container>
    </>
  );
};

export default DashboardHome;
