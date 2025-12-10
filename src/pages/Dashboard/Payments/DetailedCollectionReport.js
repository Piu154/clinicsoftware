import React, { useCallback, useContext, useRef, useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { AiOutlineAudit } from "react-icons/ai";
import Grid from "../../../components/common/ModalGrid";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import moment from "moment";
import { FaFileDownload } from "react-icons/fa";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import { useDispatch } from "react-redux";

const DetailedCollectionReport = ({
  setShowModal,
  showModal,
  selectedRowData,
  setSelectedRowData,
}) => {
  const {
    setPatientInputFields,
    setInputFields,
    startDate,
    endDate,
    inputFields,
  } = useContext(Context);
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const dispatch = useDispatch();

  // console.log('selectedRowData---->', selectedRowData);
  const gridRef = useRef();
  const [activeTab, setActiveTab] = useState("Tab1");
  const showModalPlan = (params) => {
    setSearchPatientOverviewModal(true);
    setPatientInputFields(params);
    setActiveTab("Tab5");
  };
  const [rowData, setRowData] = useState();
  const closeModal = () => {
    setInputFields(66);
    setShowModal(false);
  };

  const columnDefs = [
    {
      headerName: "Patient Name",
      field: "patientName",
      cellRenderer: function (params) {
        // console.log('params xxxxx', params);
        return (
          <p
            className="ag_grid_caps cursors head_td"
            style={{ cursor: "pointer" }}
            onClick={() => showModalPlan(params?.data?.patientId)}
          >
            {params?.data?.patientName}
          </p>
        );
      },
    },

    {
      headerName: "Collection Amount",
      field: "amount",
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors ">
            {" "}
            {params?.data?.amount.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        );
      },
    },
    {
      headerName: "Created On",
      field: "createdOn",
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors ">
            {" "}
            <p className="ag_grid_caps cursors ">
              {moment(params?.data?.createdOn).format("MM-DD-YYYY")}
            </p>
          </p>
        );
      },
    },
  ];

  const defaultColDef = {
    filter: true,
    sortable: true,
    flex: 1,
    resizable: true,
    minWidth: 150,
    enableAutoSizeColumns: true,
    suppressSizeToFit: true,
  };
  const onGridReady = (params) => {
    setRowData(selectedRowData?.totalcollectionsDetails);
  };
  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Detailed Collection Excel exported :  ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: "AssignedollectionsInSalesReport.csv",
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, []);
  // console.log('rowData->', rowData);
  return (
    <>
      <Modal
        size="xl"
        show={showModal}
        onHide={closeModal}
        className="pr"
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <div className="d-flex justify-content-between align-items-center mt-4 px-4">
          <Modal.Title className="mb-0">
            {selectedRowData?.providerName} - Collection Details
          </Modal.Title>
          <div className="d-flex align-items-center">
            {rowData && rowData?.length > 0 && (
              <Button
                className="d-flex exportBtn align-items-center me-3 mt-2"
                onClick={onBtnExport}
              >
                Export
                <FaFileDownload className="mx-1" />
              </Button>
            )}

            <Modal.Header closeButton className="p-0 border-0" />
          </div>
        </div>
        <Modal.Body>
          {selectedRowData?.totalcollectionsDetails?.length > 0 ? (
            <Grid
              onGridReady={onGridReady}
              columnDefs={columnDefs}
              rowData={selectedRowData?.totalcollectionsDetails}
              defaultColDef={defaultColDef}
              isLoading={false}
              gridRef={gridRef}
            />
          ) : (
            <p>No details available for this provider.</p>
          )}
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

export default DetailedCollectionReport;
