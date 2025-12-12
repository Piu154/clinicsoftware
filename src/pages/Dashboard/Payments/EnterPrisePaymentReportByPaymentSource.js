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
      width: 600,
      maxWidth: 600,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps">{params.value}</p>;
      },
    },

    {
      headerName: "Amount",
      field: "amount",
      width: 180,
      minWidth: 170,
      cellRenderer: function (params) {
        if (params.value == null) return "$0.00";

        return (
          <p>
            {params.value.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        );
      },
    },
  ]);

  const totalRow = (api, data) => {
    if (!data || data.length === 0) {
      api.setPinnedBottomRowData([]);
      return;
    }

    let totalAmount = 0;

    data.forEach((row) => {
      totalAmount += row.amount || 0;
    });

    let averageAmount = totalAmount / data.length;

    const pinnedRows = [
      {
        clinicName: "TOTAL",
        date: "",
        amount: totalAmount,
      },
      {
        clinicName: "AVERAGE",
        date: "",
        amount: averageAmount,
      },
    ];

    api.setPinnedBottomRowData(pinnedRows);
  };

  useEffect(() => {
    if (gridRef.current && rowData.length > 0) {
      totalRow(gridRef.current.api, rowData);
    }
  }, [rowData]);

  const onGridReady = (params) => {
    totalRow(params.api, rowData);
  };

  const gridOptions = {
    groupTotalRow: "bottom",

    getRowStyle: (params) => {
      if (params.node.rowPinned) {
        return {
          fontWeight: 600,
          background: "rgb(209 209 209)",
          color: "black",
        };
      }
    },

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

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `EnterPrise Payment Details By Payment Source  Excel exported : ${startDate} to ${endDate}`,
      })
    );

    const params = {
      fileName: `EnterPrise Payment Details By Payment Source  ${location?.state?.clinicName}`,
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
            <Button onClick={PaymentsView} style={{ width: "94px" }}>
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
