import { AgGridReact } from "ag-grid-react";
import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Button } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import Skeleton from "react-loading-skeleton";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { Switch, Tooltip } from "antd";
import { fetchenterPrisePaymentRepor } from "../../../redux/EnterprisePaymentReport/EnterprisePaymentReportSlice";

const EnterprisePaymentReport = () => {
  // const [groupByClinic, setGroupByClinic] = useState(false);

  const navigation = useNavigate();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const gridRef = useRef();
  const [accessPaymentsDetails, setAccessPaymentDetails] = useState();
  const [allData, setAlldata] = useState([]);
  const {
    inputFieldsValue,
    inputFields,
    startDate,
    endDate,
    groupByClinic,
    setGroupByClinic,
  } = useContext(Context);
  const { enterPrisePaymentReporData, isenterPrisePaymentReporLoading } =
    useSelector((state) => state.enterPrisePaymentReporSlices);
  // console.log("enterPrisePaymentReporData", enterPrisePaymentReporData);
  const isMobile = window.innerWidth <= 768;
  const { authData } = useSelector((state) => state.OtpSlices);
  // console.log("authData", authData);
  const PaymentDetailsView = (params) => {
    navigation(
      "/dashboard/Enterprise-Payment-Report/EnterPrise-Payment-Details",
      {
        state: params.data,
      }
    );
  };

  const PaymentSourceReportView = (params) => {
    navigation(
      "/dashboard/Enterprise-Payment-Report/EnterPrise-Payment-Report-By-PaymentSource",
      {
        state: params.data,
      }
    );
  };

  const columnDefs = useMemo(() => {
    if (groupByClinic) {
      // When Group by Clinic = TRUE → only 2 columns
      return [
        {
          headerName: "Payment Source",
          field: "paymentSource",
          width: 180,
          cellRenderer: (params) => (
            <p
              className="ag_grid_cap edit_btn cursors"
              onClick={() => PaymentSourceReportView(params)}
            >
              {params.value}
            </p>
          ),
        },
        {
          headerName: "Total Amount",
          field: "totalAmount",
          width: 180,
          cellRenderer: (params) => (
            <p className="ag_grid_cap ">
              {Number(params.value)?.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
            </p>
          ),
        },
      ];
    }

    // When Group by Clinic = FALSE → show normal columns
    return [
      {
        headerName: "Clinic Name",
        field: "clinicName",
        width: isMobile ? 200 : 350,
        cellRenderer: (params) => (
          <p className="ag_grid_caps ag-header-cell-text">{params.value}</p>
        ),
      },
      {
        headerName: "Payment Source",
        field: "paymentSource",
        width: 180,
        cellRenderer: (params) => (
          <p
            className="ag_grid_cap edit_btn cursors"
            onClick={() => PaymentDetailsView(params)}
          >
            {params.value}
          </p>
        ),
      },
      {
        headerName: "Total Amount",
        field: "amount",
        width: 180,
        cellRenderer: (params) => (
          <p
            className="ag_grid_cap "
            // onClick={() => PaymentDetailsView(params)}
          >
            {Number(params.value)?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        ),
      },
    ];
  }, [groupByClinic, isMobile]);

  useEffect(() => {
    setRowData(enterPrisePaymentReporData);
  }, [enterPrisePaymentReporData]);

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
  const handleGroupByClinicToggle = (checked) => {
    // if (checked) {
    //   setClinicId(0);
    // }
    setGroupByClinic(checked);
    dispatch(
      fetchenterPrisePaymentRepor({
        startDate,
        endDate,
        groupByClinic: checked,
      })
    );
  };
  return (
    <>
      <div className="mt-3">
        <FilterDashboard />
        {rowData && rowData.length > 0 && (
          <div className="mt-2 mt-md-0 w-100 d-flex justify-content-end align-items-center gap-2">
            <span className="group_by" style={{ marginRight: "4px" }}>
              Group by Clinic:
            </span>

            <Tooltip
              placement="bottom"
              title={
                groupByClinic
                  ? "Disable Group by Clinic"
                  : "Enable Group by Clinic"
              }
            >
              <Switch
                size="small"
                checked={groupByClinic}
                onChange={handleGroupByClinicToggle}
                className="switch-btn"
              />
            </Tooltip>

            <Button
              onClick={onBtnExport}
              className="d-flex exportBtn align-items-center ms-2"
            >
              Export
              <FaFileDownload className="mx-1" />
            </Button>
          </div>
        )}
      </div>

      {isenterPrisePaymentReporLoading ? (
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

export default EnterprisePaymentReport;
