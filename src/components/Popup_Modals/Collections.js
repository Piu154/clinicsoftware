import React, { useContext, useEffect, useRef, useState } from "react";
import { Button, Modal } from "react-bootstrap";
import Grid from "../common/ModalGrid";
import { useDispatch, useSelector } from "react-redux";
import { Context } from "../common/AppCentralisedDataStore";
import moment from "moment";
import { fetchPracticeIQCollection } from "../../redux/PracticeIQSlice/PracticeIQGridSlice";
import { useCallback } from "react";
import { FaFileDownload } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import SearchPatientOverview from "../PatientOverviews/SearchPatientOverview";
import { audittrial } from "../../redux/AudittrailSlice/AudittrailSlice";

const CollectionModal = ({
  showCollectionModal,
  setShowCollectionModal,
  clinicName,
}) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [activeTab, setActiveTab] = useState("Tab1");
  const {
    startDate,
    endDate,
    inputFields,
    clinicReport,
    setClinicReport,
    inputFieldsValue,
    setPatientInputFields,
  } = useContext(Context);
  const { PracticeIQCollection, isLoadingPracticeIQCollection } = useSelector(
    (state) => state.TxAccpGridList
  );
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  // console.log("clinicName", clinicName);
  useEffect(() => {
    if (showCollectionModal) {
      const payload =
        location.pathname === "/dashboard/admin-report"
          ? { startDate, endDate, inputFields: clinicName?.id }
          : { startDate, endDate, inputFields: inputFields };
      dispatch(fetchPracticeIQCollection(payload));
    }
  }, [
    startDate,
    endDate,
    showCollectionModal,
    inputFields,
    dispatch,
    location.pathname,
    clinicReport.id,
  ]);

  // const showPatientDetails = (params) => {
  //   setSearchPatientOverviewModal(true);
  //   setPatientInputFields(params);
  // };
  const showModalPlan = (params) => {
    setSearchPatientOverviewModal(true);
    setPatientInputFields(params);
    setActiveTab("Tab5");
  };

  const columnDefs = [
    {
      headerName: "Patient",
      field: "patientName",
      floatingFilter: true,
      width: 500,
      minWidth: 500,
      cellRenderer: function (params) {
        // console.log('params-------->', params);
        return (
          <p
            className="ag_grid_caps cursors head_td "
            onClick={() => showModalPlan(params?.data?.patientId)}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Date",
      field: "date",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="  ">{moment(params.value).format("MM-DD-YYYY")}</p>
        );
      },
    },
    {
      headerName: "Total Amount",
      field: "amount",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {params.value?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        );
      },
    },
  ];

  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
  };

  const onGridReady = () => {
    setRowData(PracticeIQCollection);
  };

  const handleClose = () => {
    setShowCollectionModal(false);
    setClinicReport({
      id: 0,
      name: "",
    });
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Collection Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${
        location.pathname === "/dashboard/Admin-Report"
          ? clinicReport.name
          : inputFieldsValue
      } Collections.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [clinicReport.name, inputFieldsValue, location.pathname]);

  return (
    <>
      <Modal
        size="xl"
        show={showCollectionModal}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title>
            Collections : {clinicName?.clinicName}
            {location.pathname === "/dashboard/Admin-Report"
              ? `: ${clinicReport.name}`
              : ""}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="mb-1 pt-0">
          <div className="d-flex justify-content-end mt-2">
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
          <Grid
            onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingPracticeIQCollection}
          />
        </Modal.Body>
      </Modal>
      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpd={false}
      />
    </>
  );
};

export default CollectionModal;
