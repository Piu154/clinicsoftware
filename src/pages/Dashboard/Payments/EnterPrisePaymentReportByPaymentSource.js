import { AgGridReact } from "ag-grid-react";
import { Button, Col, Row } from "react-bootstrap";
import React, { useCallback, useContext, useEffect, useRef } from "react";
import { useState } from "react";
import Skeleton from "react-loading-skeleton";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { fetchPaymentDetails } from "../../../redux/paymentsSlice/paymentsSlice";
import moment from "moment";
import { FaFileDownload } from "react-icons/fa";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import { fetchenterPrisePaymentRepor } from "../../../redux/EnterprisePaymentReport/EnterprisePaymentReportSlice";

const EnterPrisePaymentReportByPaymentSource = () => {
  const location = useLocation();
  const navigation = useNavigate();
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);

  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const { enterPrisePaymentReporData, isenterPrisePaymentReporLoading } =
    useSelector((state) => state.enterPrisePaymentReporSlices);
  //   console.log("enterPrisePaymentReporData", enterPrisePaymentReporData);
  const {
    setPatientInputFields,
    inputFields,
    startDate,
    endDate,
    groupByClinic,
  } = useContext(Context);
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const [activeTab, setActiveTab] = useState("Tab1");

  // console.log("paymentDetailsList", paymentDetailsList);
  useEffect(() => {
    if (location?.state) {
      dispatch(
        fetchenterPrisePaymentRepor({
          startDate,
          endDate,
          groupByClinic: true,
        })
      );
    } else {
      PaymentsView();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inputFields, location?.state]);

  const PaymentsView = () => {
    navigation("dashboard/Enterprise-Payemnt-Report");
  };
  const showModalPlan = (params) => {
    setSearchPatientOverviewModal(true);
    setPatientInputFields(params);
    setActiveTab("Tab5");
  };

  const [columnDefs] = useState([
    {
      headerName: "Clinic Name",
      field: "clinicName",
      width: 800,
      maxWidth: 860,
      cellRenderer: function (params) {
        // console.log('params xxxxx', params);
        return (
          <p
            className="ag_grid_caps  "
            // onClick={() => showModalPlan(params?.data?.patientId)}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Date",
      field: "date",
      width: 260,
      maxWidth: 220,
      cellRenderer: function (params) {
        return (
          <p className=" ">
            {moment(params.value).format("MM-DD-YYYY") || "..."}
          </p>
        );
      },
    },
    {
      headerName: "Amount",
      field: "amount",
      width: 180,
      minWidth: 170,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {params.value?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        );
      },
    },
    {
      headerName: "Payment Source",
      field: "paymentSource",
      width: 180,
      minWidth: 180,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps ag-header-cell-text">{params.value}</p>
        );
      },
    },
    {
      headerName: "Source Type",
      field: "sourceType",
      width: 280,
      minWidth: 270,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps ag-header-cell-text">{params.value}</p>
        );
      },
    },
  ]);

  const gridOptions = {
    columnDefs: columnDefs,
    defaultColDef: {
      filter: true,
      flex: 1,
      minWidth: 150,
      resizable: true,
      sortable: true,
      floatingFilter: true,
    },
  };
  const paymentSource = location.state?.paymentSource || null;

  useEffect(() => {
    const list =
      enterPrisePaymentReporData
        ?.flatMap((item) => (Array.isArray(item?.details) ? item.details : []))
        ?.filter((obj) => obj && typeof obj === "object") || [];

    if (paymentSource) {
      setRowData(list.filter((x) => x?.paymentSource === paymentSource));
    } else {
      setRowData(list);
    }
  }, [enterPrisePaymentReporData, paymentSource]);

  const onGridReady = (params) => {
    // setRowData(paymentDetailsList);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `EnterPrise Payment Details By Payment Source  Excel exported : ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `EnterPrise Payment Details By Payment Source  ${location?.state?.clinicName}`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [location?.state?.clinicName]);

  return (
    <>
      <Row className="my-3 align-items-center">
        <Col lg={2} md={2} sm={2}></Col>
        <Col lg={8} md={8} sm={8}>
          <h6 className="text-center" style={{ color: "#6C757D" }}>
            Payment Details For {location?.state?.paymentSource}
          </h6>
        </Col>
        <Col lg={2} md={2} sm={2}>
          <div className="d-flex justify-content-end mb-2">
            <Button
              onClick={PaymentsView}
              style={{
                width: "94px",
              }}
            >
              Go Back
            </Button>
          </div>
        </Col>
      </Row>

      <div className="d-flex justify-content-end ">
        {rowData && rowData.length > 0 && (
          <Button
            onClick={onBtnExport}
            className="d-flex exportBtn align-items-center"
          >
            Export
            <FaFileDownload className="mx-1" />
          </Button>
        )}
      </div>
      {isenterPrisePaymentReporLoading ? (
        <div className="mt-2" style={{ height: "80vh", width: "100%" }}>
          <Skeleton
            count={20}
            style={{ height: "2rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        </div>
      ) : (
        <div
          className="ag-theme-alpine mt-3"
          style={{ height: "100vh", width: "100%" }}
        >
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            animateRows={true}
            rowSelection="multiple"
            onGridReady={onGridReady}
            enableBrowserTooltips={true}
            pagination={true}
            paginationPageSize={50}
            debounceVerticalScrollbar={true}
            gridOptions={gridOptions}
            // paginationAutoPageSize={true}
          />
        </div>
      )}
      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpd={false}
      />
    </>
  );
};

export default EnterPrisePaymentReportByPaymentSource;
