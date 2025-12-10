import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { useDispatch, useSelector } from "react-redux";
import { fetchPatientDetailstag } from "../../../redux/enterPriseslice/EnterPriseSlice";
import { Button, Modal } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import moment from "moment";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import Grid from "../../../components/common/ModalGrid";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const TagPerformancePatientdetails = ({
  newPatientsAddedShow,
  setNewPatientsAddedShow,
  clinicData,
  selectedClinicName,
}) => {
  const { PatientDetailstagData, isLoadingPatientDetailstag } = useSelector(
    (state) => state.enterPriseReportSlices
  );

  // console.log("selectedClinicName", selectedClinicName);

  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const { inputFields, setPatientInputFields, startDate, endDate } =
    useContext(Context);

  // Fetch data only when modal opens and clinicData is available
  useEffect(() => {
    if (newPatientsAddedShow && clinicData && startDate && endDate) {
      dispatch(fetchPatientDetailstag({ clinicData, startDate, endDate }));
    }
  }, [newPatientsAddedShow, clinicData, startDate, endDate, dispatch]);

  // Update rowData when API data changes
  useEffect(() => {
    if (PatientDetailstagData && Array.isArray(PatientDetailstagData)) {
      setRowData(PatientDetailstagData);
    }
  }, [PatientDetailstagData]);

  const openPatientOverView = (params) => {
    setPatientOverViewData(params?.data?.patientId);
    setPatientOverViewModal(true);
    setPatientInputFields(params?.data?.patientId);
  };

  const [columnDefs] = useState([
    {
      headerName: "Patient Name",
      field: "name",
      floatingFilter: true,
      width: 80,
      minWidth: 80,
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
      headerName: "Added by",
      field: "userName",
      width: 80,
      minWidth: 80,
      cellRenderer: function (params) {
        return <p className="">{params.value}</p>;
      },
    },
    {
      headerName: "Tag Name",
      field: "tagName",
      width: 80,
      minWidth: 80,
      cellRenderer: function (params) {
        return <p className="">{params.value}</p>;
      },
    },
    {
      headerName: "Added on",
      field: "createdOn",
      width: 80,
      minWidth: 80,
      cellRenderer: function (params) {
        return (
          <p className=""> {moment(params.value).format("MM-DD-YYYY ")}</p>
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
    minWidth: 50,
    enableAutoSizeColumns: true,
    suppressSizeToFit: true,
  };

  const onGridReady = (params) => {
    // Grid will use rowData from state
  };

  const handleClose = () => {
    setNewPatientsAddedShow(false);
  };

  // Generate filename with fallback
  const getExportFileName = useCallback(() => {
    const clinicName =
      selectedClinicName?.clinicName ||
      selectedClinicName?.userName ||
      "Tag Performance";
    return `tag_perform_details_for_${clinicName.replace(/\s+/g, "_")}.csv`;
  }, [selectedClinicName]);

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Tag Performance Patient Details Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: getExportFileName(),
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [getExportFileName]);

  // Generate modal title with fallback
  const getModalTitle = () => {
    const name = selectedClinicName?.clinicName;
    const userName = selectedClinicName?.userName;

    return `Tag performance details-${name}(${userName})`;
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
          <Modal.Title>{getModalTitle()}</Modal.Title>
        </Modal.Header>
        <div className="d-flex justify-content-end mt-2 mr-3">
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
        <Modal.Body className="mb-1 pt-0">
          <Grid
            onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingPatientDetailstag}
            setRowData={setRowData}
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

export default TagPerformancePatientdetails;
