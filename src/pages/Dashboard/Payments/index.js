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
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { FaFileDownload } from "react-icons/fa";
import { Button } from "react-bootstrap";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const Payments = () => {
  const navigation = useNavigate();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const gridRef = useRef();
  const [accessPaymentsDetails, setAccessPaymentDetails] = useState();
  const [allData, setAlldata] = useState([]);
  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);
  const { paymentsList, isLoading } = useSelector(
    (state) => state.paymentsList
  );
  // console.log("paymentsList", paymentsList);
  const isMobile = window.innerWidth <= 768;
  const { authData } = useSelector((state) => state.OtpSlices);
  ///dashboard/payments/payments-Details
  const getPaymentDetailsView = () => {
    const matchPaymentDetailsUrl = authData.includes(
      "/dashboard/paymentsdetails"
    );
    setAccessPaymentDetails(matchPaymentDetailsUrl);
  };

  const PaymentDetailsView = (params) => {
    navigation("/dashboard/payments/payments-Details", { state: params.data });
  };

  useEffect(() => {
    getPaymentDetailsView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const options = paymentsList?.map((x) => {
      return {
        ...x,
        accessPaymentsDetails: accessPaymentsDetails,
      };
    });
    setAlldata(options);
  }, [accessPaymentsDetails, paymentsList]);

  const [columnDefs] = useState([
    {
      headerName: "Clinic Name",
      field: "clinicName",
      width: isMobile ? 250 : 300,
      minWidth: isMobile ? 250 : 360,

      cellRenderer: function (params) {
        return <p className="ag_grid_cap ">{params.value}</p>;
      },
    },
    {
      headerName: "Date",
      field: "date",
      width: isMobile ? 100 : 160,
      minWidth: isMobile ? 100 : 120,

      cellRenderer: function (params) {
        return (
          <p className=" ">
            {/* {params.value} */}
            {moment(params.value).format("MM-DD-YYYY") || "..."}
          </p>
        );
      },
    },

    {
      headerName: "Amount",
      field: "amount",
      width: isMobile ? 160 : 180,
      minWidth: isMobile ? 160 : 180,

      cellRenderer: function (params) {
        return (
          <p className="  ">
            {Number(params.value)?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        );
      },
    },
    {
      headerName: "Payment Details",
      width: isMobile ? 100 : 120,
      minWidth: isMobile ? 150 : 290,

      filter: false,
      cellRenderer: function (params) {
        return (
          <div className="d-flex  mt-2 actions_ag_grid">
            <Tooltip placement="right" title="Payment Details">
              <BsCashCoin
                className="mx-2 edit_btn"
                onClick={() => {
                  PaymentDetailsView(params);
                }}
                style={{
                  fontSize: "1.4rem",
                  cursor: "pointer",
                }}
              />
            </Tooltip>
          </div>
        );
      },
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
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Payment Report Excel exported : ${startDate} to ${endDate}`,
      })
    );

    const params = {
      fileName: `${inputFieldsValue} Payments.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <div className="mt-3">
        <FilterDashboard />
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

      {isLoading ? (
        <div className="mt-2" style={{ height: "80vh", width: "100%" }}>
          <Skeleton
            count={20}
            style={{ height: "3rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        </div>
      ) : (
        <div
          className="ag-theme-alpine mt-1"
          style={{ height: "100vh", width: "100%" }}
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
            // style={{
            //   fontSize: window.innerWidth < 768 ? "12px" : "14px",
            // }}
            // paginationAutoPageSize={true}
          />
        </div>
      )}
    </>
  );
};

export default Payments;
