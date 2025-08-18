import React, { useContext, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";

import { useRef } from "react";
import { useState } from "react";

import { useDispatch, useSelector } from "react-redux";

import moment from "moment";

import { FaFileDownload } from "react-icons/fa";
import { useCallback } from "react";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import Grid from "../../../components/common/ModalGrid";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { fetchRecallPts } from "../../../redux/REcallPtsSlice/RecallPatientSlice";
import { Switch, Tooltip } from "antd";
import { fetchRecallOverduePts } from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import RecallTag from "./RecallTags";
import { fetchAddTag } from "../../../redux/tagSlice/AddTagSlice";
import { toast } from "react-toastify";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";

const RecallOverduePtsModal = ({
  recallOverduePtsShow,
  setRecallOverduePtsShow,
  clinicId,
}) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [isSheduled, setIsScheduled] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const originalDataRef = useRef([]); // Keep reference to original data order
  const {
    startDate,
    endDate,
    isOpdRecall,
    setIsOpdRecall,
    inputFieldsValue,
    patientInputFields,
    setPatientInputFields,
    inputFields,
  } = useContext(Context);
  useEffect(() => {
    if (recallOverduePtsShow) {
      dispatch(fetchRecallOverduePts({ inputFields }));
    }
  }, [inputFields, recallOverduePtsShow]);
  const { recallOverduePtsData, isLoadingrecallOverduePtsDatas } = useSelector(
    (state) => state.practiceIQData
  );
  const { addTagData } = useSelector((state) => state.addTagSlices);
  const [isLoading, setIsLoading] = useState(false);
  const seenTagNames = new Set();
  const uniqueTags = [];
  const [globalTags, setGlobalTags] = useState([]);
  const [tags, setTags] = useState([]);

  // Removed originalDataRef and isGridReordering as they're causing issues

  const openPatientOverView = (params) => {
    setPatientOverViewData(params?.data?.id);
    setPatientInputFields(params?.data?.id);
    setPatientOverViewModal(true);
  };

  const onSearch = (value) => console.log(value);

  const [columnDefs] = useState([
    {
      headerName: "",
      field: "checkbox",
      checkboxSelection: true,
      headerCheckboxSelection: true,
      filter: false,
      sortable: false,
      floatingFilter: false,
      resizable: false,
      suppressMenu: true,
      cellClass: "ag-center-cols-cell",
      cellStyle: { cursor: "pointer" },
      onCellClicked: (params) => {
        const api = params.api;
        const node = params.node;

        node.setSelected(!node.isSelected());
      },
    },
    {
      headerName: "Patient",
      field: "patientName",
      floatingFilter: true,
      width: 180,
      minWidth: 180,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps cursors head_td "
            onClick={() => openPatientOverView(params)}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Last Seen",
      field: "lastSeen",
      width: 100,
      minWidth: 100,
      cellRenderer: function (params) {
        const date = params.value;
        return (
          <p className="">{date ? moment(date).format("MM-DD-YYYY") : ""}</p>
        );
      },
    },
    {
      headerName: "Services",
      field: "services",
      width: 230,
      minWidth: 230,
      autoHeight: true,
      wrapText: true,
      cellStyle: { whiteSpace: "pre-wrap", lineHeight: "1.6" },
      cellRenderer: function (params) {
        if (!params.value) return null;

        const servicesArray = params.value.split(",").map((s) => s.trim());
        const chunks = [];
        for (let i = 0; i < servicesArray.length; i += 4) {
          chunks.push(servicesArray.slice(i, i + 4).join(", "));
        }
        return chunks.join("\n");
      },
    },
    {
      headerName: "Recall Date",
      field: "recallDate",
      width: 130,
      minWidth: 130,
      cellRenderer: function (params) {
        const date = params.value;
        return (
          <p className="">{date ? moment(date).format("MM-DD-YYYY") : ""}</p>
        );
      },
    },
    {
      headerName: "Overdue",
      field: "overdue",
      width: 150,
      minWidth: 90,
      sortable: true,
      comparator: (valueA, valueB) => {
        const order = {
          "30 Days": 1,
          "60 Days": 2,
          "90 Days": 3,
          "120 Days": 4,
          "150 Days": 5,
          "180 Days": 6,
          ">180 Days": 7,
        };

        const normalizedA = valueA?.trim();
        const normalizedB = valueB?.trim();

        return (order[normalizedA] || 99) - (order[normalizedB] || 99);
      },
      cellRenderer: function (params) {
        return <p className="">{params.value}</p>;
      },
    },
    {
      headerName: "Next Appmt",
      field: "nextAppt",
      width: 110,
      minWidth: 110,
      cellRenderer: function (params) {
        const date = params.value;
        return (
          <p className="">{date ? moment(date).format("MM-DD-YYYY") : ""}</p>
        );
      },
    },
  ]);

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    minWidth: 100,
    suppressRowTransform: true,
  };

  const onGridReady = (params) => {
    gridRef.current.api = params.api;
    gridRef.current.columnApi = params.columnApi;
  };

  const onSelectionChanged = useCallback(() => {
    const api = gridRef.current?.api;
    if (!api) return;

    const selectedNodes = api.getSelectedNodes();

    api.refreshCells({ force: true });
  }, []);

  useEffect(() => {
    if (Array.isArray(recallOverduePtsData?.data)) {
      setRowData(recallOverduePtsData.data);
      originalDataRef.current = recallOverduePtsData.data; // Store original order
    } else {
      setRowData([]);
      originalDataRef.current = [];
    }
  }, [recallOverduePtsData]);

  const onBtnExport = useCallback(() => {
    if (gridRef.current?.api) {
      gridRef.current.api.exportDataAsCsv({ fileName: "ReCallPts.csv" });
    } else {
      console.warn("Grid API not ready");
    }
  }, []);

  const handleClose = () => {
    setTags([]);
    setIsLoading(false);

    // Reset grid to original order when closing
    if (gridRef.current?.api && originalDataRef.current) {
      gridRef.current.api.setRowData(originalDataRef.current);
    }

    setRecallOverduePtsShow(false);
  };

  const handleAssignData = async () => {
    const selectedRows = gridRef.current?.api?.getSelectedRows?.() || [];
    const patId = [...new Set(selectedRows.map((row) => row.id))];

    if (tags.length === 0) {
      toast.error("Please select at least one tag.", {
        position: "top-right",
      });
      return;
    }

    if (patId.length === 0) {
      toast.error("Please select at least one patient.", {
        position: "top-right",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await axiosInstance.post(
        `/api/Patient/postassigntag/${clinicId}/${tags?.[0]}/tag`,
        patId
      );

      if (response?.data?.status?.isSuccess) {
        toast.success("Tag Added Successfully for all patient", {
          position: "top-right",
        });
        setTags([]);

        // Refresh tags
        dispatch(
          fetchAddTag({
            clinicId: clinicId,
            Inactive: true,
          })
        ).then((result) => {
          if (result.payload?.data) {
            const newUniqueTags = [];
            const newSeenTagNames = new Set();

            for (const tag of result.payload?.data || []) {
              if (
                tag.isActive &&
                (tag.clinicId === clinicId || tag.clinicId === 0)
              ) {
                if (!newSeenTagNames.has(tag.tagName)) {
                  newSeenTagNames.add(tag.tagName);
                  newUniqueTags.push(tag);
                }
              }
            }
            setGlobalTags(newUniqueTags);
          }
        });

        setIsLoading(false);
      } else {
        toast.error("Failed to Add Tag", { position: "top-right" });
        setIsLoading(false);
      }
    } catch (error) {
      console.error("API Error:", error);
      toast.error("Something went wrong. Please try again.", {
        position: "top-right",
      });
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (recallOverduePtsShow) {
      // only run when modal opens
      dispatch(
        fetchAddTag({
          clinicId: clinicId,
          Inactive: true,
        })
      ).then((result) => {
        if (result.payload?.data) {
          const newUniqueTags = [];
          const newSeenTagNames = new Set();

          for (const tag of result.payload?.data || []) {
            if (
              tag.isActive &&
              (tag.clinicId === clinicId || tag.clinicId === 0)
            ) {
              if (!newSeenTagNames.has(tag.tagName)) {
                newSeenTagNames.add(tag.tagName);
                newUniqueTags.push(tag);
              }
            }
          }
          setGlobalTags(newUniqueTags);
        }
      });
    }
  }, [recallOverduePtsShow, clinicId, dispatch]);

  return (
    <>
      <Modal
        size="xl"
        show={recallOverduePtsShow}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>Recall Overdue Pts: {inputFieldsValue}</Modal.Title>
        </Modal.Header>

        <div className="d-flex justify-content-end mr-3 mt-2 gap-3">
          <div className="d-flex align-items-start gap-2">
            <RecallTag
              selectedTags={tags}
              setSelectedTags={setTags}
              clinicId={clinicId}
              mergeTag={globalTags}
              customStyle={{ marginTop: "0px" }}
              gridRef={gridRef}
              setRowData={setRowData} // Pass setRowData function
            />

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleAssignData}
              disabled={isLoading}
              style={{ height: "35px", marginTop: "1px", marginRight: "14px" }}
            >
              {isLoading ? (
                <span className="spinner-border spinner-border-sm"></span>
              ) : (
                "Assign Tag"
              )}
            </button>
          </div>

          <div>
            {rowData && rowData.length > 0 && (
              <Button
                onClick={onBtnExport}
                className="d-flex exportBtn align-items-center "
              >
                Export
                <FaFileDownload className="mx-1" />
              </Button>
            )}
          </div>
        </div>

        <Modal.Body className="mb-1 pt-0">
          <Grid
            onGridReady={onGridReady}
            onSearch={onSearch}
            columnDefs={columnDefs}
            rowData={rowData || []}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingrecallOverduePtsDatas}
            setRowData={setRowData}
            rowSelection="multiple"
            ref={gridRef}
            onSelectionChanged={onSelectionChanged}
            suppressRowTransform={true}
            // Additional props for better performance
            animateRows={true}
            enableCellChangeFlash={false}
            suppressScrollOnNewData={true}
            getRowId={(params) => params.data.id}
            suppressRowClickSelection={true}
          />
        </Modal.Body>
      </Modal>

      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpdRecall={isOpdRecall}
        isOpd={false}
      />
    </>
  );
};

export default RecallOverduePtsModal;
