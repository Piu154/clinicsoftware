import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchPatientDetailstag,
  fetchPatientDetailstagUser,
} from "../../../redux/enterPriseslice/EnterPriseSlice";
import { Button, Modal } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import moment from "moment";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import Grid from "../../../components/common/ModalGrid";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const TagPerformancePatientdetailsUser = ({
  userTagDetails,
  setuserTagDetails,
  clinicData,
  //   selectedClinicName,
  filteredClinicData,
  setFilteredClinicData,
}) => {
  const {
    UserlevelPatientDetailstagData,
    isLoadingUserlevelPatientDetailstag,
  } = useSelector((state) => state.enterPriseReportSlices);

  //   console.log("UserlevelPatientDetailstagData", UserlevelPatientDetailstagData);

  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const { inputFieldsValue, setPatientInputFields, startDate, endDate } =
    useContext(Context);

  useEffect(() => {
    if (userTagDetails && filteredClinicData?.createdBy) {
      dispatch(
        fetchPatientDetailstagUser({
          userId: filteredClinicData?.createdBy,
          startDate,
          endDate,
        })
      );
    }
  }, [
    userTagDetails,
    filteredClinicData?.createdBy,
    startDate,
    endDate,
    dispatch,
  ]);
  useEffect(() => {
    if (
      Array.isArray(UserlevelPatientDetailstagData) &&
      filteredClinicData?.clinicId
    ) {
      const filteredData = UserlevelPatientDetailstagData.filter(
        (item) => item.clinicId === filteredClinicData.clinicId
      );
      setRowData(filteredData);
    }
  }, [UserlevelPatientDetailstagData, filteredClinicData]);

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
    setuserTagDetails(false);
  };

  const getExportFileName = useCallback(() => {
    const userName = rowData?.[0]?.userName || "User";
    return `tag_perform_details_for_${userName.replace(/\s+/g, "_")}.csv`;
  }, [rowData]);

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

  const getModalTitle = () => {
    const userName = rowData?.[0]?.userName || "";
    const clinicName = filteredClinicData?.clinicName || "";
    return `Tag performance details-${userName}(${clinicName})`;
  };

  return (
    <>
      <Modal
        size="xl"
        show={userTagDetails}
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
            isLoading={isLoadingUserlevelPatientDetailstag}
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
export default TagPerformancePatientdetailsUser;
