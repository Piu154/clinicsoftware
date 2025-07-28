import React, {
  useState,
  useEffect,
  useRef,
  useContext,
  useCallback,
} from "react";
import { Button, Modal } from "react-bootstrap";
import { useDispatch } from "react-redux";
import moment from "moment";
import { FaFileDownload, FaFilter } from "react-icons/fa";

import Grid from "../../../components/common/ModalGrid";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import { Context } from "../../../components/common/AppCentralisedDataStore";

import RevenueLostFilter from "./RevenueLostFilter";
import RevenueLostStatusFilter from "./RevenueLostStatusFilter";

const RevenueLostModal = ({
  revenueLostShow,
  setRevenueLost,
  revenueLostData,
  isLoadingRevenueLost,
}) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const filterBoxRef = useRef();

  const [rowData, setRowData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  const { inputFieldsValue, setPatientInputFields } = useContext(Context);

  const [selectedItems, setSelectedItems] = useState([]);
  const [showFilter, setShowFilter] = useState(false);

  const handleClose = () => {
    setRevenueLost(false);
  };

  const openPatientOverView = (params) => {
    setPatientOverViewData(params?.data?.id);
    setPatientInputFields(params?.data?.id);
    setPatientOverViewModal(true);
  };

  const columnDefs = [
    {
      headerName: "Patient ",
      field: "patientName",
      width: 200,
      minWidth: 200,
      cellRenderer: (params) => (
        <p
          className="ag_grid_caps cursors head_td"
          onClick={() => openPatientOverView(params)}
          style={{ margin: 0 }}
        >
          {params.value}
        </p>
      ),
    },
    {
      headerName: "Original Date",
      field: "lastVisit",
      width: 90,
      minWidth: 90,
      cellRenderer: (params) => (
        <p style={{ margin: 0 }}>
          {params.value ? moment(params.value).format("MM-DD-YYYY") : ""}
        </p>
      ),
    },
    {
      headerName: "Codes",
      field: "procedures",
      width: 120,
      minWidth: 120,
      cellRenderer: (params) => <p style={{ margin: 0 }}>{params.value}</p>,
    },
    {
      headerName: "$ Amount",
      field: "totalFee",
      width: 60,
      minWidth: 60,
      cellRenderer: (params) => <p style={{ margin: 0 }}>{params.value}</p>,
    },
    {
      headerName: "Next Appointment",
      field: "nextAppt",
      width: 100,
      minWidth: 100,
      cellRenderer: (params) => (
        <p style={{ margin: 0 }}>
          {params.value ? moment(params.value).format("MM-DD-YYYY h:mm A") : ""}
        </p>
      ),
    },
    // {
    //   headerName: "Status",
    //   field: "",
    //   width: 100,
    //   minWidth: 100,
    //   cellRenderer: (params) => <p style={{ margin: 0 }}>{params.value}</p>,
    // },
  ];

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    minWidth: 100,
  };

  const updatePinnedTotalRow = (data = []) => {
    const api = gridRef.current?.api;
    if (!api) return;

    const totalFee = data.reduce((sum, item) => sum + (item.totalFee || 0), 0);
    const averageFee = data.length ? totalFee / data.length : 0;
    const pinnedRow = [
      {
        patientName: "TOTAL",
        totalFee: totalFee.toFixed(2),
        lastVisit: "",
        procedures: "",
        nextAppt: "",
      },
      {
        patientName: "AVERAGE",
        lastVisit: "",
        procedures: "",
        nextAppt: "",
        totalFee: averageFee.toFixed(2),
      },
    ];
    api.setPinnedBottomRowData(pinnedRow);
  };

  const onGridReady = (params) => {
    gridRef.current = params;
    updatePinnedTotalRow(filteredData);
  };

  const onBtnExport = useCallback(() => {
    if (gridRef.current?.api) {
      gridRef.current.api.exportDataAsCsv({ fileName: "Revenue Lost.csv" });
    }
  }, []);

  // Filter logic
  useEffect(() => {
    const records = revenueLostData?.data?.records || [];
    let filtered = records;

    if (selectedItems.includes("yes") && !selectedItems.includes("no")) {
      filtered = records.filter((item) => item?.nextAppt !== null);
    } else if (!selectedItems.includes("yes") && selectedItems.includes("no")) {
      filtered = records.filter((item) => item?.nextAppt === null);
    }

    setFilteredData(filtered);
    updatePinnedTotalRow(filtered);
  }, [revenueLostData, selectedItems]);

  // Close filter on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        filterBoxRef.current &&
        !filterBoxRef.current.contains(event.target)
      ) {
        setShowFilter(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <Modal
        size="xl"
        show={revenueLostShow}
        onHide={handleClose}
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Revenue Lost : {inputFieldsValue}</Modal.Title>
        </Modal.Header>

        <div
          className="d-flex align-items-center justify-content-end mt-2 mx-3"
          style={{ position: "relative", gap: "12px" }}
        >
          <div style={{ position: "relative" }}>
            <FaFilter
              size={20}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                setShowFilter((prev) => !prev);
              }}
            />

            {showFilter && (
              <div
                ref={filterBoxRef}
                style={{
                  position: "absolute",
                  top: "30px",
                  right: "-76px",
                  zIndex: 9999,
                  backgroundColor: "#fff",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                  padding: "16px",
                  borderRadius: "8px",
                  minWidth: "130px",
                }}
              >
                <RevenueLostFilter
                  open={showFilter}
                  selectedItems={selectedItems}
                  onChange={setSelectedItems}
                  setOpen={setShowFilter}
                />
                {/* <RevenueLostStatusFilter /> */}
              </div>
            )}
          </div>

          {filteredData?.length > 0 && (
            <Button
              onClick={onBtnExport}
              className="d-flex exportBtn align-items-center"
            >
              Export
              <FaFileDownload className="mx-1" />
            </Button>
          )}
        </div>

        <Modal.Body className="mb-1 pt-0">
          <Grid
            onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={filteredData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingRevenueLost}
            setRowData={setRowData}
            rowHeight={40}
            gridOptions={{
              groupTotalRow: "bottom",
              getRowStyle: (params) =>
                params.node.rowPinned
                  ? {
                      fontWeight: 500,
                      background: "rgb(209 209 209)",
                      color: "black",
                    }
                  : {},
            }}
          />
        </Modal.Body>
      </Modal>

      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />
    </>
  );
};

export default RevenueLostModal;
