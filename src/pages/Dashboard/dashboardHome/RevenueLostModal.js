import React, {
  useState,
  useEffect,
  useRef,
  useContext,
  useCallback,
} from "react";
import { Button, Modal } from "react-bootstrap";
import { Checkbox } from "antd";
import { useDispatch } from "react-redux";
import moment from "moment";
import { FaFileDownload } from "react-icons/fa";

import Grid from "../../../components/common/ModalGrid";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import { Context } from "../../../components/common/AppCentralisedDataStore";

const RevenueLostModal = ({
  revenueLostShow,
  setRevenueLost,
  revenueLostData,
  isLoadingRevenueLost,
}) => {
  const dispatch = useDispatch();
  const gridRef = useRef();

  const [rowData, setRowData] = useState([]);

  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  const { inputFieldsValue, setPatientInputFields } = useContext(Context);

  const nextApptOptions = [
    { id: "yes", name: "Yes" },
    { id: "no", name: "No" },
  ];
  const [openDropdown, setOpenDropdown] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [selectAll, setSelectAll] = useState(false);
  const [filteredData, setFilteredData] = useState([]);

  const dropdownRef = useRef(null);

  const options = [
    { label: "Yes", value: "yes" },
    { label: "No", value: "no" },
  ];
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
      floatingFilter: true,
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
          {params.value
            ? moment(params.value).format("YYYY-MM-DD HH:mm:ss")
            : ""}
        </p>
      ),
    },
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
    const pinnedRow = [
      {
        patientName: "TOTAL",
        totalFee: totalFee.toFixed(2),
        lastVisit: "",
        procedures: "",
        nextAppt: "",
      },
    ];
    api.setPinnedBottomRowData(pinnedRow);
  };

  // Run on grid ready
  const onGridReady = (params) => {
    gridRef.current = params;
    updatePinnedTotalRow(filteredData); // Set total when grid first renders
  };

  const totalRow = (api) => {
    const result = [{ patientName: "TOTAL", lastVisit: "", totalFee: 0 }];
    rowData.forEach((line) => {
      result[0].totalFee += line.totalFee || 0;
    });
    api.setPinnedBottomRowData(result);
  };

  useEffect(() => {
    if (gridRef.current && rowData.length > 0) {
      totalRow(gridRef.current.api);
    }
  }, [rowData]);

  const onBtnExport = useCallback(() => {
    if (gridRef.current?.api) {
      gridRef.current.api.exportDataAsCsv({ fileName: "Revenue Lost.csv" });
    } else {
      console.warn("Grid API not ready");
    }
  }, []);

  // useEffect(() => {
  //   const records = revenueLostData?.data?.records || [];
  //   let filtered = records;
  //   if (selectedItems.includes("yes") && !selectedItems.includes("no")) {
  //     setFilteredData(records.filter((item) => item?.nextAppt !== null));
  //   } else if (!selectedItems.includes("yes") && selectedItems.includes("no")) {
  //     setFilteredData(records.filter((item) => item?.nextAppt === null));
  //     updatePinnedTotalRow(filtered);
  //   } else {
  //     // Either both selected or none => show all
  //     setFilteredData(records);
  //     updatePinnedTotalRow(filtered);
  //   }
  // }, [revenueLostData, selectedItems]);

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

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCheckboxChange = (checkedValues) => {
    setSelectedItems(checkedValues);

    if (checkedValues.includes("yes") && checkedValues.includes("no")) {
      setSelectAll(true);
    } else {
      setSelectAll(false);
    }
  };

  const handleSelectAll = (e) => {
    const checked = e.target.checked;
    setSelectAll(checked);
    setSelectedItems(checked ? ["yes", "no"] : []);
  };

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

        <div className="d-flex align-items-center justify-content-between mt-2 mx-3">
          <div className="popover_containerr" ref={dropdownRef}>
            <div
              className="drop_trigger"
              onClick={() => setOpenDropdown((prev) => !prev)}
            >
              <div className="drop_container_outline">
                <p className="filter-label">Has Next Appt</p>
              </div>
            </div>

            {openDropdown && (
              <div
                className="drop_container"
                onClick={(e) => e.stopPropagation()}
              >
                <div
                  className="sch_checkbox_container"
                  style={{
                    marginTop: -13,
                    fontWeight: "bold",
                    marginLeft: -19,
                  }}
                >
                  <Checkbox checked={selectAll} onChange={handleSelectAll}>
                    Select all
                  </Checkbox>

                  <Checkbox.Group
                    options={options}
                    value={selectedItems}
                    onChange={handleCheckboxChange}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      // paddingLeft: 10,
                    }}
                  />
                </div>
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
