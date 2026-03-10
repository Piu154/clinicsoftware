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
import { Button, Form } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { fetchTccCollectionReportData } from "../../../redux/employeeprodvalueSlice/EmployeeProdValueSlice";
import { Tooltip, Select } from "antd";
import DetailedSaleseport from "./DetailedSaleseport";
import DetailedCollectionReport from "./DetailedCollectionReport";
import { fetchClinics } from "../../../redux/clinicsSlice/ClinicsSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const EmployeeProdVal = () => {
  const gridRef = useRef();
  const dispatch = useDispatch();

  const { inputFields, setInputFields, startDate, endDate } =
    useContext(Context);

  const [rowData, setRowData] = useState([]);
  const [clinicId, setClinicId] = useState(0);

  const { tccCollectionReportsData, isTccReportDataLoading } = useSelector(
    (state) => state.EmployeeProdValueSlices,
  );
  // console.log("tccCollectionReportsData", tccCollectionReportsData);
  const { clinics } = useSelector((state) => state.clinics);

  const [showModal, setShowModal] = useState(false);
  const [showCollectionReport, setshowCollectionReport] = useState(false);
  const [selectedRowData, setSelectedRowData] = useState(null);

  const isMobile = window.innerWidth <= 768;

  useEffect(() => {
    dispatch(fetchClinics(true));
  }, [dispatch]);

  const options = React.useMemo(() => {
    return [
      { value: 0, label: "All Clinics" },
      ...(clinics || []).map((el) => ({
        value: el?.id,
        label: el?.clinicName,
      })),
    ];
  }, [clinics]);

  const handleClinicChange = (value) => {
    setClinicId(value);

    const allData = tccCollectionReportsData?.data || [];

    if (value === 0) {
      setRowData(allData);
    } else {
      const filteredData = allData.filter(
        (item) => Number(item.clinicId) === Number(value),
      );

      setRowData(filteredData);
    }
  };
  useEffect(() => {
    if (Array.isArray(tccCollectionReportsData?.data)) {
      if (clinicId === 0) {
        setRowData(tccCollectionReportsData.data);
      } else {
        const filtered = tccCollectionReportsData.data.filter(
          (item) => Number(item.clinicId) === Number(clinicId),
        );
        setRowData(filtered);
      }
    } else {
      setRowData([]);
    }
  }, [tccCollectionReportsData, clinicId]);

  const handleModalShow = (params) => {
    setInputFields(params?.data?.clinicId);
    setSelectedRowData(params.data);
    setShowModal(true);
  };

  const handleCollectrionReport = (params) => {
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
      cellRenderer: (params) => (
        <p className="ag_grid_caps cursors ag_grid_content_small">
          {params.value}
        </p>
      ),
    },
    {
      headerName: "Clinic Name",
      field: "clinicName",
      width: isMobile ? 260 : 400,
      minWidth: isMobile ? 260 : 400,
      cellRenderer: (params) => (
        <p className="ag_grid_caps cursors ag_grid_content_small">
          {params.value}
        </p>
      ),
    },
    {
      headerName: "Production Value",
      field: "totalAmt",
      width: isMobile ? 160 : 200,
      minWidth: isMobile ? 160 : 150,
      filter: false,
      floatingFilter: true,
      cellRenderer: (params) => {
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
                if (isClickable) handleModalShow(params);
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
      cellRenderer: (params) => {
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
                if (isClickable) handleCollectrionReport(params);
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

    result[0]["providerName"] = "TOTAL";
    result[0]["clinicName"] = "";

    calcTotalCols.forEach((column) => {
      data.forEach((line) => {
        result[0][column] += line[column] || 0;
      });
    });

    api.setPinnedBottomRowData(result);
  };

  // useEffect(() => {
  //   if (Array.isArray(tccCollectionReportsData?.data)) {
  //     setRowData(tccCollectionReportsData.data);
  //   } else {
  //     setRowData([]);
  //   }
  // }, [tccCollectionReportsData]);

  useEffect(() => {
    if (gridRef.current && Array.isArray(rowData) && rowData.length > 0) {
      totalRow(gridRef.current.api, rowData);
    }
  }, [rowData]);

  const onGridReady = (params) => {
    totalRow(params?.api, rowData);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Production Leaderbord Excel exported : ${startDate} to ${endDate}`,
      }),
    );

    const params = {
      fileName: "ProductionLeaderbordReport.csv",
    };

    gridRef.current.api.exportDataAsCsv(params);
  }, [dispatch, inputFields, startDate, endDate]);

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
      <div className="d-flex justify-content-end align-items-center mt-2">
        <div className="d-flex align-items-center gap-3">
          <Form.Group className="d-flex align-items-center filter-item mb-0">
            <Form.Label
              style={{ marginRight: "10px", marginBottom: "0px" }}
              className="form_select"
            >
              Select Clinic
            </Form.Label>

            <Select
              value={clinicId}
              style={{ width: "220px" }}
              onChange={handleClinicChange}
              options={options}
              className="custom_dropdown"
            />
          </Form.Group>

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
