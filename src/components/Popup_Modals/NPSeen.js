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
import { SiGoogleforms } from "react-icons/si";
import ClinicFormsModalSchedule from "../../pages/Dashboard/AppointmentList/ClinicFormsModalSchedular";
import NpSeenClinicFormsModalSchedule from "../../pages/Dashboard/AppointmentList/NpSeenClinicFormsModalSchedule";

const NPSeen = ({
  showModal,
  setShowModal,
  addTagData,
  clinicId,
  isopd = false,
}) => {
  const [selectedCount, setSelectedCount] = useState(0);
  const [globalTags, setGlobalTags] = useState([]);
  const [tags, setTags] = useState([]);
  const { practiceIQTxPatientOverview, isLoadingPatientOverview } = useSelector(
    (state) => state.practiceIQList,
  );
  const [paramsData, setParamsdata] = useState([]);
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [hasSelection, setHasSelection] = useState(false);
  const filterIcons = {
    Forms: <SiGoogleforms />,
  };
  const [selectedFilters, setSelectedFilters] = useState({
    Forms: true,
  });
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
    (state) => state.practiceIQData,
  );
  // console.log("NPSeenList", NPSeenList);
  const [showFormsModal, setShowFormsModal] = useState(false);
  const openPatientOverView = (params) => {
    const patientId = params?.data?.patientId;
    // console.log('patientId :>> ', patientId);
    setPatientOverViewData(patientId);
    setPatientOverViewModal(true);
    setPatientInputFields(patientId);
    // console.log("patientOverViewData", patientOverViewData);
  };
  const onSelectionChanged = () => {
    const selectedRows = gridRef.current?.api?.getSelectedRows?.() || [];
    setHasSelection(selectedRows.length > 0);
    setSelectedCount(selectedRows.length);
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
        patId,
      );

      if (response?.data?.status?.isSuccess) {
        toast.success("Tag Added Successfully for all patient", {
          position: "top-right",
        });
        if (gridRef?.current?.api) {
          gridRef.current.api.deselectAll();
        }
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
  // console.log("globalTags", globalTags);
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
      width: 450,
      minWidth: 450,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Forms Send",
      field: "formsSent",
      width: 200,
      minWidth: 200,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Forms Filled ",
      field: "formsFilled",
      width: 200,
      minWidth: 200,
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
        comment: `NP Seen Excel exported :  ${startDate} to ${endDate}`,
      }),
    );
    const params = {
      fileName: `${inputFieldsValue} NP Seen.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);
  const openModal = () => {
    const selectedRows = gridRef.current?.api?.getSelectedRows?.() || [];

    if (selectedRows.length === 0) {
      toast.error("Please select at least one patient", {
        position: "top-right",
      });
      return;
    }

    // Separate patients with and without email
    const patientsWithEmail = selectedRows.filter(
      (row) => row.email && row.email.trim() !== "",
    );
    const patientsWithoutEmail = selectedRows.filter(
      (row) => !row.email || row.email.trim() === "",
    );

    // Warn about patients without email
    if (patientsWithoutEmail.length > 0) {
      const names = patientsWithoutEmail.map((row) => row.patient).join(", ");
      toast.error(
        `The following patients have no email and will be excluded: ${names}`,
        {
          position: "top-right",
          autoClose: 3000,
        },
      );
    }

    // Only proceed if there are patients with email
    if (patientsWithEmail.length === 0) {
      toast.error("No selected patients have an email address.", {
        position: "top-right",
      });
      return;
    }

    const patientIds = patientsWithEmail.map((row) => row.patientId);
    setParamsdata(patientIds);
    setShowFormsModal(true);
  };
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
          <div className="d-flex align-items-start" style={{ gap: "0.6rem" }}>
            <NPSeenTag
              selectedTags={tags}
              setSelectedTags={setTags}
              clinicId={clinicId}
              mergeTag={globalTags}
              customStyle={{ marginTop: "0px" }}
              gridRef={gridRef}
              setRowData={setRowData}
              NPSeenList={NPSeenList}
              // gridRef={gridRef}
              disabled={!hasSelection}
            />
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleAssignData}
              disabled={isLoading || !hasSelection}
              style={{
                height: "40px",
                marginTop: "1px",
                marginRight: "-9px",
              }}
            >
              {isLoading ? (
                <span className="spinner-border spinner-border-sm"></span>
              ) : (
                "Assign Tag"
              )}
            </button>
            {Object.keys(filterIcons)?.map((filter) => (
              <span
                key={filter}
                onClick={() => openModal()}
                className={`log_filters_btn d-inline-flex align-items-center ${
                  selectedFilters[filter] ? "bg-primary" : "bg-secondary"
                } mx-2 px-3  mobile-filter-btn`}
                style={{
                  cursor: "pointer",
                  borderRadius: "6px",
                  color: "white",
                  // fontWeight: "bold",
                  paddingTop: "0.55rem",
                  paddingBottom: "0.55rem",
                }}
              >
                <span className="d-flex align-items-center">
                  <span
                    className="ml-1 filter-label-text"
                    style={{
                      fontSize: "16px",
                    }}
                  >
                    {filter.split("_").join(" ")}
                  </span>
                  {filterIcons[filter]}
                </span>
              </span>
            ))}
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
            onSelectionChanged={onSelectionChanged}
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
      <NpSeenClinicFormsModalSchedule
        setShowFormsModal={setShowFormsModal}
        showFormsModal={showFormsModal}
        paramsData={paramsData}
        patientOverViewData={patientOverViewData}
        isopd={isopd}
        clinicId={clinicId}
        gridRef={gridRef}
      />
    </>
  );
};

export default NPSeen;
