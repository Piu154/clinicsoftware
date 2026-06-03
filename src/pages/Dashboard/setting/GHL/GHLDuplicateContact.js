import React, { useCallback, useRef, useState } from "react";
import { Button } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useContext } from "react";
import { Modal } from "antd";
import { useNavigate } from "react-router-dom";
import Grid from "../../../../components/common/ModalGrid";
import SelectedPatientOverview from "../../../../components/PatientOverviews/SelectedPatientOverview";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";
import { fetchGetPatientByContact } from "../../../../redux/GHLSlice/GHLSlice";

const GHLDuplicateContact = ({
  GetDuplicatecontactdata,
  GetDuplicatecontactisLoading,
  inputValue,
}) => {
  const gridRef = useRef();
  const detailGridRef = useRef();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [patientOverViewData, setPatientOverViewData] = useState(0);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [detailModal, setDetailModal] = useState(false);
  const [selectedContactId, setSelectedContactId] = useState("");

  const {
    inputFieldsValue,
    setPatientInputFields,
    inputFields,
    startDate,
    endDate,
  } = useContext(Context);

  const { GetPatientByContactData, GetPatientByContactisLoading } = useSelector(
    (state) => state.GHLPatientData,
  );
  const openPatientOverView = (params) => {
    // console.log("params", params);
    setPatientInputFields(params?.data?.id);
    setPatientOverViewData(params?.data?.id);
    setPatientOverViewModal(true);
  };

  // ── Main grid: GHL Contact ID + Count + Show Details ──────────────────
  const [columnDefs] = useState([
    {
      headerName: "GHL Contact ID",
      field: "goHighlevel_ContactID",
      width: 350,
      minWidth: 250,
      cellRenderer: ({ value }) => <p className="ag_grid_caps">{value}</p>,
    },
    {
      headerName: "Patient Count",
      field: "patientCount",
      width: 200,
      minWidth: 150,
      cellRenderer: ({ value }) => <p className="ag_grid_caps">{value}</p>,
    },
    {
      headerName: "Details",
      field: "goHighlevel_ContactID",
      width: 180,
      minWidth: 150,
      sortable: false,
      filter: false,
      cellRenderer: (params) => (
        <Button
          size="sm"
          // className="mt-1"
          onClick={() => handleShowDetails(params.data)}
        >
          Show Details
        </Button>
      ),
    },
  ]);

  // ── Detail modal grid columns ──────────────────────────────────────────
  const detailColumnDefs = [
    {
      headerName: "Name",
      field: "name",
      width: 220,
      minWidth: 180,
      cellRenderer: (params) => (
        <p
          className="ag_grid_caps head_td cursors"
          onClick={() => openPatientOverView(params)}
        >
          {params.value}
        </p>
      ),
    },
    {
      headerName: "Email",
      field: "email",
      width: 250,
      minWidth: 200,
      cellRenderer: ({ value }) => <p className="ag_grid_caps">{value}</p>,
    },
    {
      headerName: "Phone Number",
      field: "phoneNumber",
      width: 180,
      minWidth: 150,
      cellRenderer: ({ value }) => <p className="ag_grid_caps">{value}</p>,
    },
    {
      headerName: "Patient Status",
      field: "patStatus",
      width: 160,
      minWidth: 130,
      cellRenderer: ({ value }) => <p className="ag_grid_caps">{value}</p>,
    },
  ];
  const onDetailExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `GHL Patient By Contact exported : ${selectedContactId}`,
      }),
    );
    detailGridRef.current.api.exportDataAsCsv({
      fileName: `${inputFieldsValue} GHL Contact ${selectedContactId}.csv`,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedContactId]);
  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    minWidth: 50,
    suppressSizeToFit: true,
  };

  // ── Handlers ───────────────────────────────────────────────────────────
  const handleShowDetails = (rowData) => {
    setSelectedContactId(rowData.goHighlevel_ContactID);
    dispatch(
      fetchGetPatientByContact({
        id: inputFields,
        contactId: rowData.goHighlevel_ContactID,
      }),
    );
    setDetailModal(true);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `GHL Duplicate Contact List Excel exported : ${startDate} to ${endDate}`,
      }),
    );
    gridRef.current.api.exportDataAsCsv({
      fileName: `${inputFieldsValue} GHL Duplicate Report.csv`,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const hasData = GetDuplicatecontactdata && GetDuplicatecontactdata.length > 0;
  const getRowStyle = () => ({
    top: "-9px",
    height: "55px",
  });
  return (
    <>
      <div>
        {hasData ? (
          <>
            <div className="d-flex justify-content-end mt-2">
              <Button
                onClick={onBtnExport}
                className="d-flex exportBtn align-items-center"
              >
                Export
                <FaFileDownload className="mx-1" />
              </Button>
            </div>
            <Grid
              columnDefs={columnDefs}
              rowData={GetDuplicatecontactdata}
              gridRef={gridRef}
              defaultColDef={defaultColDef}
              isLoading={GetDuplicatecontactisLoading}
              rowHeight={55}
              // getRowStyle={() => ({ top: "-5px", height: "55px" })}
            />
          </>
        ) : inputValue === "" || inputValue.length <= 15 ? (
          <></>
        ) : (
          <h4 className="text-center text_color lh-lg mt-5">
            No Data Available
          </h4>
        )}

        <Modal
          title={`Patients for Contact ID: ${selectedContactId}`}
          open={detailModal}
          onCancel={() => setDetailModal(false)}
          footer={null}
          width={1000}
          destroyOnClose
        >
          {GetPatientByContactisLoading ? (
            <div className="text-center py-4">Loading...</div>
          ) : GetPatientByContactData?.length > 0 ? (
            <>
              {/* ── Export button ── */}
              <div
                className="d-flex justify-content-end mb-2"
                style={{
                  padding: "8px ",
                }}
              >
                <Button
                  onClick={onDetailExport}
                  className="d-flex exportBtn align-items-center"
                >
                  Export
                  <FaFileDownload className="mx-1" />
                </Button>
              </div>

              {/* ── Detail grid ── */}
              <Grid
                columnDefs={detailColumnDefs}
                rowData={GetPatientByContactData}
                gridRef={detailGridRef}
                defaultColDef={defaultColDef}
                isLoading={GetPatientByContactisLoading}
                rowHeight={55}
                getRowStyle={getRowStyle}
              />
            </>
          ) : (
            <h5 className="text-center mt-4">
              No patients found for this contact.
            </h5>
          )}
        </Modal>

        <SelectedPatientOverview
          patientOverViewModal={patientOverViewModal}
          setPatientOverViewModal={setPatientOverViewModal}
          patientOverViewData={patientOverViewData}
          isOpd={false}
        />
      </div>
    </>
  );
};

export default GHLDuplicateContact;
