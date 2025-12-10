import { AgGridReact } from "ag-grid-react";
import { Button, Col, Row } from "react-bootstrap";
import React, { useCallback, useContext, useEffect, useRef } from "react";
import { useState } from "react";
import Skeleton from "react-loading-skeleton";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import SearchPatientOverview from "../../../../components/PatientOverviews/SearchPatientOverview";
import moment from "moment";
import { FaFileDownload } from "react-icons/fa";
// import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { fetchClaimsDetails } from "../../../../redux/ClaimsDataSlice/ClaimsDataSlice";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";

const ClaimsDetails = () => {
  const location = useLocation();
  const navigation = useNavigate();
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);

  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const { claimDetailsData, isLoadingclaimDetailsData } = useSelector(
    (state) => state.claimDataSlices
  );
  const { setPatientInputFields, inputFields, endDate, startDate } =
    useContext(Context);
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  //   const [activeTab, setActiveTab] = useState("Tab1");
  //   console.log("claimDetailsData", claimDetailsData);
  useEffect(() => {
    if (location?.state?.patientId) {
      dispatch(
        fetchClaimsDetails({
          inputFields,
          pid: location.state.patientId,
        })
      );
    } else {
      PaymentsView();
    }
  }, [inputFields, location?.state]);

  // const openPatientOverView = (params) => {
  //   setPatientOverViewData(params?.data?.patientId);
  //   setPatientInputFields(params?.data?.patientId);
  //   setPatientOverViewModal(true);
  // };

  const PaymentsView = () => {
    navigation("/dashboard/Claims");
  };
  const showModalPlan = (params) => {
    setSearchPatientOverviewModal(true);
    setPatientInputFields(params);
    // setActiveTab("Tab5");
  };

  const [columnDefs] = useState([
    {
      headerName: "Claims Status",
      field: "claimStatus",
      width: 200,
      maxWidth: 200,
      cellRenderer: (params) => (
        <p
          className="ag_grid_caps "
          onClick={() => showModalPlan(params?.data?.patNum)}
        >
          {params.value || "..."}
        </p>
      ),
    },
    {
      headerName: "Claims Type",
      field: "claimTypeMapped",
      width: 200,
      maxWidth: 200,
      cellRenderer: (params) => (
        <p
          className="ag_grid_caps "
          onClick={() => showModalPlan(params?.data?.patNum)}
        >
          {params.value || "..."}
        </p>
      ),
    },
    {
      headerName: "Date Created",
      field: "dateCreated",
      width: 200,
      maxWidth: 200,
      cellRenderer: (params) => (
        <p onClick={() => showModalPlan(params?.data?.patNum)}>
          {moment(params.value).format("MM-DD-YYYY")}
        </p>
      ),
    },
    {
      headerName: "Date Sent",
      field: "dateSent",
      width: 200,
      maxWidth: 200,
      cellRenderer: (params) => (
        <p>{moment(params.value).format("MM-DD-YYYY")}</p>
      ),
    },
    {
      headerName: "Date Received",
      field: "dateReceived",
      width: 200,

      cellRenderer: (params) => (
        <p>{moment(params.value).format("MM-DD-YYYY")}</p>
      ),
    },
    {
      headerName: "Primary",
      field: "primary",
      width: 80,
      cellRenderer: (params) => <p>{params.value}</p>,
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

  const onGridReady = (params) => {
    //   setRowData(paymentDetailsList);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Claims Details Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const headerTitle = `Claims Details For ${location?.state?.name}`;

    const params = {
      fileName: `Claims Details - ${location?.state?.name}`,
      customHeader: `${headerTitle}\n`,
    };

    gridRef.current.api.exportDataAsCsv(params);
  }, [location?.state?.name]);

  useEffect(() => {
    if (claimDetailsData?.length) {
      const sorted = [...claimDetailsData].sort((a, b) => {
        const getTime = (dateStr) => (dateStr ? moment(dateStr).valueOf() : 0);

        // Compare in priority order:
        return getTime(b.dateCreated) - getTime(a.dateCreated);
      });

      setRowData(sorted);
    }
  }, [claimDetailsData]);

  return (
    <>
      <Row className="my-3 align-items-center">
        <Col lg={2} md={2} sm={2}></Col>
        <Col lg={8} md={8} sm={8}>
          <h5 className="text-center" style={{ color: "#6C757D" }}>
            Claims Details For {location?.state?.name}
          </h5>
        </Col>
        <Col lg={2} md={2} sm={2}>
          <div className="d-flex justify-content-end mb-2">
            <Button
              onClick={PaymentsView}
              style={{
                width: "94px",
                backgroundColor: "007bff ",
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
      {isLoadingclaimDetailsData ? (
        <div className="mt-2" style={{ height: "80vh", width: "100%" }}>
          <Skeleton
            count={15}
            style={{ height: "2rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        </div>
      ) : (
        <div
          className="ag-theme-alpine mt-3"
          style={{ height: "500px", width: "100%" }}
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
        // activeTab={activeTab}
        // setActiveTab={setActiveTab}
        isOpd={false}
      />
    </>
  );
};

export default ClaimsDetails;
