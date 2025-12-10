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
import { fetchRevenueLostData } from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const RevenueLostModal = ({
  revenueLostShow,
  setRevenueLost,
  revenueLostData,
  isLoadingRevenueLost,
}) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const filterBoxRef = useRef();
  const {
    inputFields,
    inputFieldsValue,
    setPatientInputFields,
    startDate,
    endDate,
  } = useContext(Context);
  useEffect(() => {
    if (revenueLostShow) {
      dispatch(fetchRevenueLostData({ inputFields, startDate, endDate }));
    }
  }, [startDate, endDate, inputFields, revenueLostShow]);
  const [rowData, setRowData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  const [selectedItems, setSelectedItems] = useState(["yes", "no"]);
  const [showFilter, setShowFilter] = useState(false);
  // console.log("revenueLostData", revenueLostData);
  const isMobile = window.innerWidth <= 768;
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
    {
      headerName: "Status",
      field: "status",
      width: isMobile ? 120 : 100,
      minWidth: isMobile ? 120 : 150,

      cellRenderer: function (params) {
        const statusClass =
          params.value === "Failed" ? "status_broken" : "status_scheduled";

        return (
          <span className={`${statusClass} ag_provider_name_cell`}>
            {params.value}
          </span>
        );
      },
    },
    // {
    //   headerName: "Status",
    //   field: "status",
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
        status: "",
      },
      {
        patientName: "AVERAGE",
        lastVisit: "",
        procedures: "",
        nextAppt: "",
        status: "",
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
      dispatch(
        audittrial({
          clinicId: inputFields,
          comment: `Revenue Lost Modal Report downloaded for the period ${startDate} to ${endDate}`,
        })
      );
      gridRef.current.api.exportDataAsCsv({ fileName: "Revenue Lost.csv" });
    }
  }, []);

  useEffect(() => {
    const records = revenueLostData?.data?.records || [];
    let filtered = [];

    if (selectedItems.includes("yes") && !selectedItems.includes("no")) {
      filtered = records.filter((item) => item?.nextAppt !== null);
    } else if (!selectedItems.includes("yes") && selectedItems.includes("no")) {
      filtered = records.filter((item) => item?.nextAppt === null);
    } else if (selectedItems.includes("yes") && selectedItems.includes("no")) {
      filtered = records; // show all
    }
    // else case (none selected) → filtered remains empty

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
          className="d-flex align-items-center justify-content-between mt-2 mx-3"
          style={{ position: "relative", gap: "12px" }}
        >
          {/* Left: Filter Icon */}
          <div
            style={{ position: "relative", display: "inline-block" }}
            onClick={(e) => e.stopPropagation()}
          >
            <FaFilter
              size={20}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                setShowFilter((prev) => !prev);
              }}
            />
            {showFilter && (
              <div className="filter-pill-wrapper">
                <RevenueLostFilter
                  open={showFilter}
                  selectedItems={selectedItems}
                  onChange={setSelectedItems}
                  setOpen={setShowFilter}
                />
              </div>
            )}
          </div>

          {/* Right: Export Button */}
          <div>
            <Button
              onClick={onBtnExport}
              className="d-flex exportBtn align-items-center"
              style={{
                visibility: filteredData?.length > 0 ? "visible" : "hidden",
              }}
            >
              Export
              <FaFileDownload className="mx-1" />
            </Button>
          </div>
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
