import React, { useCallback, useContext, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";
import Grid from "../common/ModalGrid";
import { useRef } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPatientAdded } from "../../redux/PracticeIQSlice/DashboardDataSlice";
import moment from "moment";
import { Context } from "../common/AppCentralisedDataStore";
import SelectedPatientOverview from "../PatientOverviews/SelectedPatientOverview";
import { FaFileDownload } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { audittrial } from "../../redux/AudittrailSlice/AudittrailSlice";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";
import BrokenApptTag from "../../../src/pages/Dashboard/dashboardHome/BrokenApptTag";
import { toast } from "react-toastify";

const NewPatientAddedModal = ({
  newPatientsAddedShow,
  setNewPatientsAddedShow,
  clinicName,
  clinicId,
  addTagData,
}) => {
  // console.log(addTagData);
  // console.log("newPatientsAddedShow", newPatientsAddedShow);
  // console.log("clinicName", clinicName);
  // console.log("clinicId", clinicId);
  const location = useLocation();
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState();
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [hasSelection, setHasSelection] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [globalTags, setGlobalTags] = useState([]);
  const [tags, setTags] = useState([]);

  const {
    startDate,
    endDate,
    inputFields,
    clinicReport,
    setClinicReport,
    inputFieldsValue,
    setPatientInputFields,
    patientInputFields,
  } = useContext(Context);

  const { PatientAdded, isLoadingPatientAdded } = useSelector(
    (state) => state.practiceIQData,
  );

  // Helper function to filter valid tags
  const filterValidTags = (tagData, clinicId) => {
    // if (!Array.isArray(tagData)) return [];
    // console.log("tagData", tagData);
    // console.log("clinicId", clinicId);
    const seenTagNames = new Set();
    const uniqueTags = [];

    for (const tag of tagData) {
      const isValidTag =
        tag.isActive && (tag.clinicId === clinicId || tag.clinicId === 0);
      // console.log("isValidTag", isValidTag);
      if (isValidTag && !seenTagNames.has(tag.tagName)) {
        seenTagNames.add(tag.tagName);
        uniqueTags.push(tag);
      }
    }
    // console.log("uniqueTags", uniqueTags);
    return uniqueTags;
  };

  // Set global tags from addTagData when component mounts or addTagData changes
  useEffect(() => {
    if (addTagData && clinicId) {
      const filteredTags = filterValidTags(addTagData, clinicId);
      setGlobalTags(filteredTags);
    }
  }, [addTagData, clinicId]);

  useEffect(() => {
    if (newPatientsAddedShow) {
      const payload =
        location.pathname === "/dashboard/admin-report"
          ? { startDate, endDate, inputFields: clinicName?.id }
          : { startDate, endDate, inputFields: inputFields };

      dispatch(fetchPatientAdded(payload));
    }
  }, [
    startDate,
    endDate,
    newPatientsAddedShow,
    inputFields,
    dispatch,
    location.pathname,
    clinicReport,
  ]);

  const openPatientOverView = (params) => {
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
    },
    {
      headerName: "Patient",
      field: "patient",
      floatingFilter: true,
      width: 200,
      minWidth: 200,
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
      headerName: "Phone No.",
      field: "phonenumber",
      floatingFilter: true,
      width: 150,
      minWidth: 150,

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
      headerName: "Date Entered",
      field: "dateEntered",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="  ">{moment(params.value).format("MM-DD-YYYY")}</p>
        );
      },
    },
    {
      headerName: "Next Regular",
      field: "nextRegular",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="  ">{moment(params.value).format("MM-DD-YYYY")}</p>
        );
      },
    },
    {
      headerName: "First Date Visit",
      field: "dateFirstVisit",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="  ">{moment(params.value).format("MM-DD-YYYY")}</p>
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
    height: 100,
    minWidth: 100,
    suppressRowTransform: true,
  };

  const onGridReady = (params) => {
    gridRef.current.api = params.api;
    gridRef.current.columnApi = params.columnApi;
    setRowData(PatientAdded);
  };

  const onSelectionChanged = useCallback(() => {
    const api = gridRef.current?.api;
    if (!api) return;

    const selectedNodes = api.getSelectedNodes();
    setHasSelection(selectedNodes.length > 0);
    api.refreshCells({ force: true });
  }, []);

  useEffect(() => {
    if (Array.isArray(PatientAdded)) {
      setRowData(PatientAdded);
    } else {
      setRowData([]);
    }
  }, [PatientAdded]);

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `New Patient Added Excel exported :  ${startDate} to ${endDate}`,
      }),
    );
    const params = {
      fileName: `${
        location.pathname === "/dashboard/Admin-Report"
          ? clinicReport.name
          : inputFieldsValue
      } New Patient Added.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [clinicReport.name, inputFieldsValue, location.pathname]);

  const handleClose = () => {
    setNewPatientsAddedShow(false);
    setClinicReport({
      id: 0,
      name: "",
    });
    setTags([]);
    setHasSelection(false);
    setIsLoading(false);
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

    gridRef.current.api.paginationGoToPage(0);
    setIsLoading(true);
    try {
      const response = await axiosInstance.post(
        `/api/Patient/postassigntag/${clinicId}/tag/${tags[0]?.id}/${tags[0]?.name}`,
        patId,
      );

      if (response?.data?.status?.isSuccess) {
        toast.success("Tag Added Successfully for selected patient", {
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

  return (
    <>
      <Modal
        size="xl"
        show={newPatientsAddedShow}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            New Patients Added :{" "}
            {location.pathname === "/dashboard/admin-report"
              ? clinicName?.clinicName
              : inputFieldsValue}
          </Modal.Title>
        </Modal.Header>
        <div className="d-flex justify-content-end mr-3 mt-2">
          <div className="d-flex align-items-start gap-4">
            <BrokenApptTag
              selectedTags={tags}
              setSelectedTags={setTags}
              clinicId={clinicId}
              mergeTag={globalTags}
              customStyle={{ marginTop: "0px" }}
              gridRef={gridRef}
              setRowData={setRowData}
              disabled={!hasSelection}
            />

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleAssignData}
              disabled={isLoading || !hasSelection}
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
            onSearch={onSearch}
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingPatientAdded}
            rowSelection="multiple"
            ref={gridRef}
            onSelectionChanged={onSelectionChanged}
            suppressRowClickSelection={true}
            suppressRowTransform={true}
            rowMultiSelectWithClick={true}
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

export default NewPatientAddedModal;
