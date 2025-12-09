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
import { fetchProducionLeaderBoard } from "../../../redux/ProductiomLeaderBoardSlice.js/ProductionLeaderBoardSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import moment from "moment";
import { Button, Container, Form } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import { Select } from "antd";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const ProductionLeaderBoard = () => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState();
  const {
    inputFields,
    startDate,
    endDate,
    setDefaultDate,
    clinicId,
    setClinicId,
  } = useContext(Context);
  const { productionLeaderData, isLoadingProductionDataData } = useSelector(
    (state) => state.productionLeaderBoardSlices
  );
  const { clinics } = useSelector((state) => state.clinics);
  // console.log('clinics :>> ', clinics);

  useEffect(() => {
    if (window.location.pathname === "/dashboard/Production-Leaderboard") {
      // console.log('api1---------------');
      const start = moment().subtract(7, "days").tz("America/Menominee");
      const end = moment().tz("America/Menominee");

      setDefaultDate([start, end]);

      // Dispatch the action to fetch data based on this date range
      dispatch(
        fetchProducionLeaderBoard({
          inputFields,
          startDate: start.format("YYYY-MM-DD"),
          endDate: end.format("YYYY-MM-DD"),
        })
      );
    }
  }, [dispatch, inputFields, setDefaultDate]);

  // useEffect(() => {
  //   dispatch(fetchProducionLeaderBoard({ inputFields, startDate, endDate }));
  // }, [inputFields, startDate, endDate]);
  const isMobile = window.innerWidth <= 768;
  const columnDefs = [
    {
      headerName: "Provider Name",
      field: "providerName",
      floatingFilter: true,
      width: isMobile ? 290 : 340,
      minWidth: isMobile ? 220 : 340,

      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors head_td ">{params.value}</p>;
      },
    },
    {
      headerName: "Total Production",
      field: "total",
      width: isMobile ? 160 : 150,
      minWidth: isMobile ? 160 : 150,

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
      headerName: "Clinic Name",
      field: "clinicName",
      floatingFilter: true,
      width: isMobile ? 245 : 380,
      minWidth: isMobile ? 245 : 380,

      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors head_td ">{params.value}</p>;
      },
    },
  ];
  const options = [
    { value: 0, label: "All Clinics" },
    ...clinics?.map((el) => ({
      value: el?.id,
      label: el?.clinicName,
    })),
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
    const calcTotalCols = ["total"];
    calcTotalCols.forEach((column) => {
      result[0][column] = 0;
    });
    // console.log('result', result);
    result[0]["providerName"] = "TOTAL";
    // result[0]["clinicName"] = "";

    calcTotalCols.forEach((column) => {
      rowData.forEach((line) => {
        result[0][column] += line[column] || 0;
      });
    });
    api.setPinnedBottomRowData(result);
  };
  useEffect(() => {
    setRowData(productionLeaderData);
  }, [productionLeaderData]);
  useEffect(() => {
    if (gridRef.current && Array.isArray(rowData) && rowData.length > 0) {
      totalRow(gridRef.current.api, rowData);
    }
  }, [rowData]);

  const onGridReady = (params) => {
    totalRow(params?.api, rowData);
    // setRowData(productionLeaderData);
  };
  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Production Leaderboard Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: "ProductionLeaderbordReport.csv",
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, []);

  const handleChange = (value) => {
    // console.log("productionLeaderData", productionLeaderData);
    setClinicId(value);
    if (value == 0) {
      setRowData(productionLeaderData);
    } else {
      setRowData(
        productionLeaderData?.filter((item) => item.clinicid === value) || []
      );
    }
  };
  useEffect(() => {
    setClinicId(0);
  }, []);
  // useEffect(() => {
  //   if (clinicId === 0) {
  //     setRowData(productionLeaderData);
  //   } else {
  //     setRowData(productionLeaderData?.filter((item) => item.clinicid === clinicId) || []);
  //   }
  // }, [productionLeaderData, clinicId]);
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
    <Container fluid className="mt-3">
      <div className="my-2">
        <FilterDashboard />

        <div className="d-flex justify-content-end align-items-center mt-2">
          <div className="d-flex align-items-center gap-3 ">
            <Form.Group className="d-flex align-items-center filter-item">
              <Form.Label
                style={{ marginRight: "10px", marginBottom: "2px" }}
                className="form_select"
              >
                Select Clinic
              </Form.Label>
              <Select
                value={clinicId}
                style={{ width: "217px", marginRight: "10px" }}
                onChange={handleChange}
                options={options}
                dropdownClassName="custom-dropdown-style"
                dropdownStyle={{ width: "290px" }}
                popupMatchSelectWidth={false}
                className="custom_dropdown"
              />
            </Form.Group>

            {rowData && rowData.length > 0 && (
              <Button
                onClick={onBtnExport}
                className="d-flex exportBtn  exportBtnn align-items-center"
              >
                Export <FaFileDownload className="mx-1" />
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
          isLoading={isLoadingProductionDataData}
          setRowData={setRowData}
          gridOptions={gridOptions}
        />
      </div>
    </Container>
  );
};

export default ProductionLeaderBoard;
