import React, { useCallback, useContext, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";
import Grid from "../common/ModalGrid";
import { useRef } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAppmtBroken } from "../../redux/PracticeIQSlice/DashboardDataSlice";
import moment from "moment";
import { Context } from "../common/AppCentralisedDataStore";
import SelectedPatientOverview from "../PatientOverviews/SelectedPatientOverview";
import { FaFileDownload } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import {
  fetchAddTag,
  fetchAddTagPracticeIQ,
} from "../../redux/tagSlice/AddTagSlice";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";
import BrokenApptTag from "../../../src/pages/Dashboard/dashboardHome/BrokenApptTag";
import { toast } from "react-toastify";
const stateAbbreviation = [
  { name: "Alabama", abbreviation: "AL" },
  { name: "Alaska", abbreviation: "AK" },
  { name: "American samoa", abbreviation: "AS" },
  { name: "Arizona", abbreviation: "AZ" },
  { name: "Arkansas", abbreviation: "AR" },
  { name: "California", abbreviation: "CA" },
  { name: "Colorado", abbreviation: "CO" },
  { name: "Connecticut", abbreviation: "CT" },
  { name: "Delaware", abbreviation: "DE" },
  { name: "District of columbia", abbreviation: "DC" },
  { name: "Federated states of micronesia", abbreviation: "FM" },
  { name: "Florida", abbreviation: "FL" },
  { name: "Georgia", abbreviation: "GA" },
  { name: "Guam", abbreviation: "GU" },
  { name: "Hawaii", abbreviation: "HI" },
  { name: "Idaho", abbreviation: "ID" },
  { name: "Illinois", abbreviation: "IL" },
  { name: "Indiana", abbreviation: "IN" },
  { name: "Iowa", abbreviation: "IA" },
  { name: "Kansas", abbreviation: "KS" },
  { name: "Kentucky", abbreviation: "KY" },
  { name: "Louisiana", abbreviation: "LA" },
  { name: "Maine", abbreviation: "ME" },
  { name: "Marshall islands", abbreviation: "MH" },
  { name: "Maryland", abbreviation: "MD" },
  { name: "Massachusetts", abbreviation: "MA" },
  { name: "Michigan", abbreviation: "MI" },
  { name: "Minnesota", abbreviation: "MN" },
  { name: "Mississippi", abbreviation: "MS" },
  { name: "Missouri", abbreviation: "MO" },
  { name: "Montana", abbreviation: "MT" },
  { name: "Nebraska", abbreviation: "NE" },
  { name: "Nevada", abbreviation: "NV" },
  { name: "New hampshire", abbreviation: "NH" },
  { name: "New jersey", abbreviation: "NJ" },
  { name: "New mexico", abbreviation: "NM" },
  { name: "New york", abbreviation: "NY" },
  { name: "North carolina", abbreviation: "NC" },
  { name: "North dakota", abbreviation: "ND" },
  { name: "Northern mariana islands", abbreviation: "MP" },
  { name: "Ohio", abbreviation: "OH" },
  { name: "Oklahoma", abbreviation: "OK" },
  { name: "Oregon", abbreviation: "OR" },
  { name: "Palau", abbreviation: "PW" },
  { name: "Pennsylvania", abbreviation: "PA" },
  { name: "Puerto rico", abbreviation: "PR" },
  { name: "Rhode island", abbreviation: "RI" },
  { name: "South carolina", abbreviation: "SC" },
  { name: "South dakota", abbreviation: "SD" },
  { name: "Tennessee", abbreviation: "TN" },
  { name: "Texas", abbreviation: "TX" },
  { name: "Utah", abbreviation: "UT" },
  { name: "Vermont", abbreviation: "VT" },
  { name: "Virgin islands", abbreviation: "VI" },
  { name: "Virginia", abbreviation: "VA" },
  { name: "Washington", abbreviation: "WA" },
  { name: "West virginia", abbreviation: "WV" },
  { name: "Wisconsin", abbreviation: "WI" },
  { name: "Wyoming", abbreviation: "WY" },
];

const BrokenAppmtModal = ({
  brokenAppmtShow,
  setBrokenAppmtShow,
  clinicName,
  clinicId,
}) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  const {
    startDate,
    endDate,
    inputFields,
    clinicReport,
    setClinicReport,
    inputFieldsValue,
    setPatientInputFields,
  } = useContext(Context);
  const { AppmtBroken, isLoadingAppmtBroken } = useSelector(
    (state) => state.practiceIQData
  );
  const { addTagData } = useSelector((state) => state.addTagSlices);
  const [isLoading, setIsLoading] = useState(false);
  const seenTagNames = new Set();
  const uniqueTags = [];
  const [globalTags, setGlobalTags] = useState([]);
  const [tags, setTags] = useState([]);
  const originalDataRef = useRef([]);
  const selectionTimeoutRef = useRef(null);
  const [isGridReordering, setIsGridReordering] = useState(false);
  // console.log("AppmtBroken", AppmtBroken);
  const getFullState = (stateValue) => {
    if (stateValue) {
      const matchingState = stateAbbreviation.find(
        (state) => state.abbreviation === stateValue
      );
      return matchingState ? matchingState.name : stateValue;
    }
    return stateValue;
  };

  useEffect(() => {
    if (brokenAppmtShow) {
      const payload =
        location.pathname === "/dashboard/admin-report"
          ? { startDate, endDate, inputFields: clinicName?.id }
          : { startDate, endDate, inputFields: inputFields };

      dispatch(fetchAppmtBroken(payload));
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    startDate,
    endDate,
    brokenAppmtShow,
    inputFields,
    location.pathname,
    clinicReport,
  ]);
  // console.log("AppmtBroken", AppmtBroken);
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
      field: "patient",
      floatingFilter: true,

      width: 220,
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
      headerName: "Added On",
      field: "addedOn",
      width: 120,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {/* {params.value} */}
            {moment(params.value).format("MM-DD-YYYY")}
          </p>
        );
      },
    },
    {
      headerName: "Appmt Date",
      field: "appmtdate",
      width: 120,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {/* {params.value} */}
            {moment(params.value).format("MM-DD-YYYY")}
          </p>
        );
      },
    },
    {
      headerName: "Phone No.",
      field: "phonenumber",
      width: 180,
      minWidth: 130,
      cellRenderer: function (params) {
        return <p className=" ">{params.value}</p>;
      },
    },
    {
      headerName: "Email Address",
      field: "email",
      width: 250,
      minWidth: 220,
      cellRenderer: function (params) {
        return <p className=" ">{params.value}</p>;
      },
    },
    {
      headerName: "Notes",
      field: "howheard",
      width: 350,
      minWidth: 400,
      cellRenderer: function (params) {
        return <p className=" text-wrap ">{params.value}</p>;
      },
    },
    {
      headerName: "Address",
      field: "address",
      width: 250,
      minWidth: 230,
      cellRenderer: function (params) {
        return <p className=" ">{params.value}</p>;
      },
    },
    {
      headerName: "State",
      field: "state",
      width: 150,
      minWidth: 100,
      cellRenderer: function (params) {
        return <p className=" ">{getFullState(params.value)}</p>;
      },
    },
    {
      headerName: "City",
      field: "city",
      width: 150,
      minWidth: 100,
      cellRenderer: function (params) {
        return <p className=" ">{params.value}</p>;
      },
    },
    {
      headerName: "Zip Code",
      field: "zipCode",
      width: 150,
      minWidth: 100,
      cellRenderer: function (params) {
        return <p className=" ">{params.value}</p>;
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

    setRowData(AppmtBroken);
  };
  const onSelectionChanged = useCallback(() => {
    const api = gridRef.current?.api;
    if (!api) return;

    const selectedNodes = api.getSelectedNodes();

    api.refreshCells({ force: true });
  }, []);

  useEffect(() => {
    if (Array.isArray(AppmtBroken)) {
      setRowData(AppmtBroken);
      originalDataRef.current = AppmtBroken;
    } else {
      setRowData([]);
      originalDataRef.current = [];
    }
  }, [AppmtBroken]);
  const onBtnExport = useCallback(() => {
    const params = {
      fileName: `${
        location.pathname === "/dashboard/admin-report"
          ? clinicReport.name
          : inputFieldsValue
      } Broken Appointments.csv`,
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [clinicReport.name, inputFieldsValue, location.pathname]);

  const handleClose = () => {
    setBrokenAppmtShow(false);
    setClinicReport({
      id: 0,
      name: "",
    });
    setTags([]);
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
        `/api/Patient/postassigntag/${clinicId}/${tags?.[0]}/tag`,
        patId
      );

      if (response?.data?.status?.isSuccess) {
        toast.success("Tag Added Successfully for all patient", {
          position: "top-right",
        });
        setTags([]);

        dispatch(
          fetchAddTagPracticeIQ({
            clinicId,
            Inactive: true,
          })
        ).then((result) => {
          if (result.payload?.data) {
            for (const tag of result.payload?.data || []) {
              if (
                tag.isActive &&
                (tag.clinicId === clinicId || tag.clinicId === 0)
              ) {
                if (!seenTagNames.has(tag.tagName)) {
                  seenTagNames.add(tag.tagName);
                  uniqueTags.push(tag);
                }
              }
            }
            setGlobalTags(uniqueTags);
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
    if (brokenAppmtShow && clinicId) {
      dispatch(
        fetchAddTagPracticeIQ({
          clinicId: clinicId,
          Inactive: true,
        })
      ).then((result) => {
        const seenTagNames = new Set();
        const uniqueTags = [];

        if (result.payload?.data) {
          for (const tag of result.payload.data) {
            if (
              tag.isActive &&
              (tag.clinicId === clinicId || tag.clinicId === 0)
            ) {
              if (!seenTagNames.has(tag.tagName)) {
                seenTagNames.add(tag.tagName);
                uniqueTags.push(tag);
              }
            }
          }
          setGlobalTags(uniqueTags);
        }
      });
    }
  }, [brokenAppmtShow, clinicId, dispatch]);

  return (
    <>
      <Modal
        size="xl"
        show={brokenAppmtShow}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Broken Appointments :{" "}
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
            />

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleAssignData}
              disabled={isLoading}
              style={{ height: "40px", marginTop: "1px", marginRight: "14px" }} // match Select height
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
            isLoading={isLoadingAppmtBroken}
            rowSelection="multiple"
            ref={gridRef}
            onSelectionChanged={onSelectionChanged}
            suppressRowClickSelection={true}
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

export default BrokenAppmtModal;
