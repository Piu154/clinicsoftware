import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { AgGridReact } from "ag-grid-react";
import moment from "moment";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { Tooltip } from "antd";
import { useNavigate } from "react-router-dom";
import { BsCashCoin } from "react-icons/bs";
// import FilterDashboard from "../dashboardHome/FilterDashboard";
import { FaFileDownload } from "react-icons/fa";
import { Button } from "react-bootstrap";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { fetchClaims } from "../../../../redux/ClaimsDataSlice/ClaimsDataSlice";
import SearchPatientOverview from "../../../../components/PatientOverviews/SearchPatientOverview";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";
const Claims = () => {
  const navigation = useNavigate();

  const [rowData, setRowData] = useState([]);
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [accessPaymentsDetails, setAccessPaymentDetails] = useState();
  const [allData, setAlldata] = useState([]);
  const {
    inputFieldsValue,
    inputFields,
    setPatientInputFields,
    startDate,
    endDate,
  } = useContext(Context);
  const { claimData, isLoadingclaimData } = useSelector(
    (state) => state.claimDataSlices
  );
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const isMobile = window.innerWidth <= 768;
  const { authData } = useSelector((state) => state.OtpSlices);
  //   console.log("claimData", claimData);
  const getPaymentDetailsView = () => {
    const matchPaymentDetailsUrl = authData.includes(
      "/dashboard/paymentsdetails"
    );
    setAccessPaymentDetails(matchPaymentDetailsUrl);
  };

  const PaymentDetailsView = (params) => {
    navigation("/dashboard/Claims/Claims-Details", {
      state: {
        ...params?.data,
        patientId: params?.data?.id, // Extract the patient ID
      },
    });
  };

  useEffect(() => {
    dispatch(fetchClaims({ inputFields }));
  }, [inputFields]);
  useEffect(() => {
    getPaymentDetailsView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (claimData?.length) {
      setRowData(claimData);
    }
  }, [claimData]);
  const showModal = (data) => {
    // console.log("data", data);
    setSearchPatientOverviewModal(true);
    setPatientInputFields(data?.id);
  };
  const [columnDefs] = useState([
    {
      headerName: "Patient Name",
      field: "name",
      width: 100,
      cellRenderer: (params) => (
        <p
          className="ag_grid_caps cursors head_td"
          onClick={() => showModal(params.data)}
        >
          {params.value}
        </p>
      ),
    },
    {
      headerName: "Age",
      field: "age",
      width: 120,
      cellRenderer: (params) => <p>{params.value || "-"}</p>,
    },
    {
      headerName: "Date Created",
      field: "dateCreated",
      width: 100,
      cellRenderer: (params) => (
        <p>{moment(params.value).format("MM-DD-YYYY")}</p>
      ),
    },
    {
      headerName: "Claims Status",
      field: "claimStatus",
      width: 80,
      cellRenderer: (params) => <p>{params.value}</p>,
    },
    {
      headerName: "Claims Type",
      field: "claimTypeMapped",
      width: 80,
      cellRenderer: (params) => <p>{params.value}</p>,
    },
    {
      headerName: "Primary",
      field: "primary",
      width: 80,
      cellRenderer: (params) => <p>{params.value}</p>,
    },
    {
      headerName: "Insurance",
      field: "insurance",

      width: 180,
      cellRenderer: (params) => <p>{params.value}</p>,
    },
    {
      headerName: "Actions",
      width: 100,
      filter: false,
      cellRenderer: (params) => (
        <div className="actions_ag_grid">
          <Tooltip title="Claims Details">
            <BsCashCoin
              className="mx-2 edit_btn"
              onClick={() => PaymentDetailsView(params)}
              style={{ fontSize: "1.4rem", cursor: "pointer" }}
            />
          </Tooltip>
        </div>
      ),
    },
  ]);

  useEffect(() => {
    setRowData(allData);
  }, [allData]);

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

  const onBtnExport = useCallback(() => {
    const headerTitle = `Claims - ${inputFieldsValue}`;
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Claims Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} claimData.csv`,
      customHeader: `${headerTitle}\n`,
    };

    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <div className="mt-3">
        {/* <FilterDashboard /> */}
        {rowData && rowData.length > 0 && (
          <div className="mt-2 mt-md-0 w-100 d-flex justify-content-md-end justify-content-end">
            <Button
              onClick={onBtnExport}
              className="d-flex exportBtn align-items-center"
            >
              Export
              <FaFileDownload className="mx-1" />
            </Button>
          </div>
        )}
      </div>

      {isLoadingclaimData ? (
        <div className="mt-2" style={{ height: "80vh", width: "100%" }}>
          <Skeleton
            count={15}
            style={{ height: "3rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        </div>
      ) : (
        <div
          className="ag-theme-alpine mt-1"
          style={{ height: "500px", width: "100%" }}
        >
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            // defaultColDef={paymentDefaultColDef}
            animateRows={true}
            rowSelection="multiple"
            enableBrowserTooltips={true}
            pagination={true}
            paginationPageSize={50}
            debounceVerticalScrollbar={true}
            gridOptions={gridOptions}
            // domLayout="autoHeight"
            // style={{
            //   fontSize: window.innerWidth < 768 ? "12px" : "14px",
            // }}
            // paginationAutoPageSize={true}
          />
        </div>
      )}
      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        isOpd={false}
        // setOptionsPatients={setOptionsPatients}
      />
    </>
  );
};

export default Claims;
