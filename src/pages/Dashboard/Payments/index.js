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
import { useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { Tooltip } from "antd";
import { useNavigate } from "react-router-dom";
import { BsCashCoin } from "react-icons/bs";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { FaFileDownload } from "react-icons/fa";
import { Button } from "react-bootstrap";
import { Context } from "../../../components/common/AppCentralisedDataStore";

const Payments = () => {
  const navigation = useNavigate();

  const [rowData, setRowData] = useState([]);
  const gridRef = useRef();
  const [accessPaymentsDetails, setAccessPaymentDetails] = useState();
  const [allData, setAlldata] = useState([]);
  const { inputFieldsValue } = useContext(Context);
  const { paymentsList, isLoading } = useSelector(
    (state) => state.paymentsList
  );
  const isMobile = window.innerWidth <= 768;
  const { authData } = useSelector((state) => state.OtpSlices);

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
      width: isMobile ? 250 : 600,
      minWidth: isMobile ? 250 : 560,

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
      headerName: "Collection Amount",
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
      // cellRender: function (params) {
      //   return <p className=' '>${params.value}</p>;
      // },
    },
    {
      headerName: "Actions",
      width: isMobile ? 100 : 120,
      minWidth: isMobile ? 150 : 290,

      filter: false,
      cellRenderer: function (params) {
        return (
          <div className="d-flex justify-content-end mt-2 actions_ag_grid">
            {params.data.accessPaymentsDetails && (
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
            )}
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
    const params = {
      fileName: `${inputFieldsValue} Payments.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-2 w-100 narrow-rangepicker">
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
