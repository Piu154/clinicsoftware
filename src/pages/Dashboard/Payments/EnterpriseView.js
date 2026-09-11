import React, { useContext, useEffect, useState, useMemo } from "react";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { Form, Button, Modal } from "react-bootstrap";
import { Select, Table } from "antd";
import {
  fetchAdminListReport,
  fetchAdminListReportDetail,
} from "../../../redux/AdminReportSlice/AdminReportSlice";

import moment from "moment";






const EnterPriseViewReport = () => {
  const dispatch = useDispatch();
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const {
    setPatientInputFields,
    clinicId,
    setClinicId,
    inputFields,
    startDate,
    endDate,
  } = useContext(Context);
  const {
    adminListReportData,
    isLoadingadminListReport,
    adminListReportDetailsData,
    isLoadingadminListReportDetails,
  } = useSelector((state) => state.AdminReport);
  
  return (
    <>
      
        <FilterDashboard />




    </>
  );
};

export default EnterPriseViewReport;
