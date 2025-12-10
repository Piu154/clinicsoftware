import React, { useCallback, useContext, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";
import Grid from "../common/ModalGrid";
import { useRef } from "react";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Context } from "../common/AppCentralisedDataStore";
import moment from "moment";
import SelectedPatientOverview from "../PatientOverviews/SelectedPatientOverview";
import { FaFileDownload } from "react-icons/fa";
import { fetchTreatmentPlan } from "../../redux/PracticeIQSlice/PracticeIQSlice";
import { fetchNPSeen } from "../../redux/PracticeIQSlice/DashboardDataSlice";
import NPSeenTag from "./NPSeenTag";
import { toast } from "react-toastify";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";
import { audittrial } from "../../redux/AudittrailSlice/AudittrailSlice";

const NPSeen = ({ showModal, setShowModal, addTagData, clinicId }) => {
  const [globalTags, setGlobalTags] = useState([]);
  const [tags, setTags] = useState([]);

  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const {
    inputFieldsValue,
    setPatientInputFields,
    startDate,
    endDate,
    inputFields,
  } = useContext(Context);
  useEffect(() => {
    if (showModal) {
      dispatch(fetchNPSeen({ startDate, endDate, inputFields }));
    }
  }, [startDate, endDate, inputFields, showModal]);
  const { NPSeenList, isLoadingNPSeen } = useSelector(
    (state) => state.practiceIQData
  );
  // console.log("NPSeenList", NPSeenList);

  const openPatientOverView = (params) => {
    const patientId = params?.data?.patientId;
    // console.log('patientId :>> ', patientId);
    setPatientOverViewData(patientId);
    setPatientOverViewModal(true);
    setPatientInputFields(patientId);
    // console.log("patientOverViewData", patientOverViewData);
  };
  const filterValidTags = (tagData, clinicId) => {
    if (!Array.isArray(tagData)) return [];

    const seenTagNames = new Set();
    const uniqueTags = [];

    for (const tag of tagData) {
      const isValidTag =
        tag.isActive && (tag.clinicId === clinicId || tag.clinicId === 0);

      if (isValidTag && !seenTagNames.has(tag.tagName)) {
        seenTagNames.add(tag.tagName);
        uniqueTags.push(tag);
      }
    }

    return uniqueTags;
  };
  useEffect(() => {
    if (addTagData && clinicId) {
      const filteredTags = filterValidTags(addTagData, clinicId);
      setGlobalTags(filteredTags);
    }
  }, [addTagData, clinicId]);

  const handleAssignData = async () => {
    const selectedRows = gridRef.current?.api?.getSelectedRows?.() || [];
    const patId = [...new Set(selectedRows.map((row) => row.patientId))];
    // console.log("patId", patId);
    // console.log("selectedRows", selectedRows);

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

    gridRef.current.api.paginationGoToPage(0);
    setIsLoading(true);

    try {
      const response = await axiosInstance.post(
        `/api/Patient/postassigntag/${clinicId}/tag/${tags[0]?.id}/${tags[0]?.name}`,
        patId
      );

      if (response?.data?.status?.isSuccess) {
        toast.success("Tag Added Successfully for all patient", {
          position: "top-right",
        });
        setTags([]);

        // Refresh tags from addTagData after successful assignment
        if (addTagData) {
          const filteredTags = filterValidTags(addTagData, clinicId);
          setGlobalTags(filteredTags);
        }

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
  // useEffect(() => {
  //   if (NPSeenList) {
  //     const validRows = NPSeenList.filter((row) => row.id !== 0);
  //     setRowData(validRows);
  //   }
  // }, [NPSeenList]);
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
    },

    {
      headerName: "Patient",
      field: "patient",
      floatingFilter: true,
      width: 300,
      minWidth: 250,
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
      headerName: "First Seen",
      field: "firstseen",
      width: 100,
      minWidth: 120,
      cellRenderer: (params) => (
        <p>{params.value ? moment(params.value).format("MM-DD-YYYY") : ""}</p>
      ),
    },

    {
      headerName: "Service",
      field: "services",
      width: 370,
      minWidth: 370,
      cellRenderer: function (params) {
        // console.log("params.value", params.value);
        const services = params.value?.replace(/,/g, ", ") || "";

        // console.log("services", services);
        return <p className="ag_grid_caps cursors">{services}</p>;
      },
    },
    {
      headerName: "$ Amount ",
      field: "procfee",
      width: 100,
      minWidth: 120,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Provider ",
      field: "provAbbr",
      width: 750,
      minWidth: 750,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
  ]);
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

  const onGridReady = (params) => {
    const validRows = NPSeenList?.filter((row) => row?.id !== 0) || [];
    setRowData(validRows);
  };

  const handleClose = () => {
    setShowModal(false);
    setTags([]);
    setIsLoading(false);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `NP Seen Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} NP Seen.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <Modal
        size="xl"
        show={showModal}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title> NP Seen</Modal.Title>
        </Modal.Header>
        <div className="d-flex justify-content-end mt-2 mr-3">
          <div className="d-flex align-items-start gap-4">
            <NPSeenTag
              selectedTags={tags}
              setSelectedTags={setTags}
              clinicId={clinicId}
              mergeTag={globalTags}
              customStyle={{ marginTop: "0px" }}
              gridRef={gridRef}
              setRowData={setRowData}
              NPSeenList={NPSeenList}
            />
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleAssignData}
              disabled={isLoading}
              style={{ height: "40px", marginTop: "1px", marginRight: "14px" }}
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
        <Modal.Body className="mb-1 pt-0  ">
          <Grid
            onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingNPSeen}
            setRowData={setRowData}
            rowSelection="multiple"
            getRowId={(params) => params.data.patientId}
            rowMultiSelectWithClick={true}
            suppressRowTransform={true}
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

export default NPSeen;
