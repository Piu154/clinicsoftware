import React, {
  useContext,
  useEffect,
  useState,
  useRef,
  useCallback,
} from "react";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import Grid from "../../../components/common/ModalGrid";
import { useDispatch, useSelector } from "react-redux";
import { AiOutlineAudit } from "react-icons/ai";
import { Button } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { fetchTccCollectionReportData } from "../../../redux/employeeprodvalueSlice/EmployeeProdValueSlice";
import { Tooltip } from "antd";
import DetailedView from "../dashboardHome/DetailedView";
import DetailedSaleseport from "./DetailedSaleseport";
import { fetchClinics } from "../../../redux/clinicsSlice/ClinicsSlice";
import DetailedCollectionReport from "./DetailedCollectionReport";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
const EmployeeProdVal = () => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const { inputFields, setInputFields, startDate, endDate } =
    useContext(Context);
  const [rowData, setRowData] = useState([]);
  const { tccCollectionReportsData, isTccReportDataLoading } = useSelector(
    (state) => state.EmployeeProdValueSlices
  );
  const [showModal, setShowModal] = useState(false);
  const [showCollectionReport, setshowCollectionReport] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);
  const [clinicId, setClinicId] = useState([]);
  const isMobile = window.innerWidth <= 768;
  const handleModalShow = (params) => {
    setInputFields(params?.data?.clinicId);
    setSelectedRowData(params.data);
    setShowModal(true);
  };
  // console.log("tccCollectionReportsData", tccCollectionReportsData);
  const handleCollectrionReport = (params) => {
    // console.log('params------>', params);

    setInputFields(params?.data?.clinicId);
    setSelectedRowData(params?.data);
    setshowCollectionReport(true);
  };

  const columnDefs = [
    {
      headerName: "TCC names",
      field: "providerName",
      floatingFilter: true,
      width: isMobile ? 190 : 300,
      minWidth: isMobile ? 190 : 230,

      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors  ag_grid_content_small">
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Clinic Name",
      field: "clinicName",
      width: isMobile ? 260 : 400,
      minWidth: isMobile ? 260 : 400,

      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors  ag_grid_content_small">
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Production Value",
      field: "totalAmt",
      width: isMobile ? 160 : 200,
      minWidth: isMobile ? 160 : 150,

      filter: false,
      floatingFilter: true,
      cellRenderer: function (params) {
        const isPinnedRow = params?.node?.rowPinned;
        const isClickable = !isPinnedRow && params?.data?.totalAmt > 0;

        return (
          <Tooltip
            placement="top"
            title={isClickable ? "View assigned plans" : ""}
          >
            <p
              className={`ag_grid_caps ${
                isClickable ? "cursors head_td" : ""
              } ag_grid_content_small`}
              onClick={() => {
                if (isClickable) {
                  handleModalShow(params);
                }
              }}
            >
              {params.value?.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
            </p>
          </Tooltip>
        );
      },
    },

    {
      headerName: "Collection Value",
      field: "totalcollections",
      filter: false,
      floatingFilter: true,
      width: isMobile ? 140 : 200,
      minWidth: isMobile ? 140 : 170,

      cellRenderer: function (params) {
        const isPinnedRow = params?.node?.rowPinned;
        const isClickable = !isPinnedRow && params?.data?.totalcollections > 0;

        return (
          <Tooltip
            placement="top"
            title={isClickable ? "View collection details" : ""}
          >
            <p
              className={`ag_grid_caps ${
                isClickable ? "cursors head_td" : ""
              } ag_grid_content_small`}
              onClick={() => {
                if (isClickable) {
                  handleCollectrionReport(params);
                }
              }}
            >
              {params.value?.toLocaleString("en-US", {
                style: "currency",
                currency: "USD",
              })}
            </p>
          </Tooltip>
        );
      },
    },
  ];

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 50,
    enableAutoSizeColumns: true,
    suppressSizeToFit: true,
  };
  const totalRow = (api, data) => {
    let result = [{}];
    const calcTotalCols = ["totalAmt", "totalcollections"];
    calcTotalCols.forEach((column) => {
      result[0][column] = 0;
    });
    // console.log('result', result);
    result[0]["providerName"] = "TOTAL";
    result[0]["clinicName"] = "";

    calcTotalCols.forEach((column) => {
      rowData.forEach((line) => {
        result[0][column] += line[column] || 0;
      });
    });
    api.setPinnedBottomRowData(result);
  };
  useEffect(() => {
    if (Array.isArray(tccCollectionReportsData?.data)) {
      setRowData(tccCollectionReportsData.data);
    } else {
      setRowData([]); // fallback
    }
  }, [tccCollectionReportsData]);

  useEffect(() => {
    if (gridRef.current && Array.isArray(rowData) && rowData.length > 0) {
      totalRow(gridRef.current.api, rowData);
    }
  }, [rowData]);

  const onGridReady = (params) => {
    totalRow(params?.api, rowData);
    // setRowData(tccCollectionReportsData);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Production Leaderbord Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: "ProductionLeaderbordReport.csv",
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, []);
  const gridOptions = {
    groupTotalRow: "bottom",
    getRowStyle: (params) => {
      if (params.node.rowPinned) {
        return {
          fontWeight: 500,

          background: "rgb(209 209 209)",
          color: "black",
        };
      }
    },
  };

  return (
    <div className="my-2">
      <FilterDashboard />
      <div className="d-flex justify-content-between align-items-center mt-2">
        <span className="text-secondary url_show mb-0"></span>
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
      <Grid
        onGridReady={onGridReady}
        columnDefs={columnDefs}
        rowData={rowData}
        gridRef={gridRef}
        defaultColDef={defaultColDef}
        isLoading={isTccReportDataLoading}
        setRowData={setRowData}
        gridOptions={gridOptions}
      />
      <DetailedSaleseport
        setShowModal={setShowModal}
        showModal={showModal}
        setSelectedRowData={setSelectedRowData}
        selectedRowData={selectedRowData}
      />
      <DetailedCollectionReport
        setShowModal={setshowCollectionReport}
        showModal={showCollectionReport}
        setSelectedRowData={setSelectedRowData}
        selectedRowData={selectedRowData}
      />
    </div>
  );
};

export default EmployeeProdVal;
