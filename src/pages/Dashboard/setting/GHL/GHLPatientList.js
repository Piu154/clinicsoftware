import React, { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import { useSelector } from "react-redux";
import Grid from "../../../../components/common/ModalGrid";
import SelectedPatientOverview from "../../../../components/PatientOverviews/SelectedPatientOverview";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { useContext } from "react";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";

const GHLPatientList = ({ inputValue }) => {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewData, setPatientOverViewData] = useState(0);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const {
    inputFieldsValue,
    setPatientInputFields,
    inputFields,
    startDate,
    endDate,
  } = useContext(Context);
  const { data, isLoading } = useSelector((state) => state.GHLPatientData);

  const openPatientOverView = (params) => {
    setPatientInputFields(params?.data?.id);
    setPatientOverViewData(params?.data?.id);
    setPatientOverViewModal(true);
  };

  const [columnDefs] = useState([
    {
      headerName: "Patient Name",
      field: "name",
      width: 500,
      minWidth: 500,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps head_td cursors"
            onClick={() => openPatientOverView(params)}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "GHL Contact ID",
      field: "goHighlevel_ContactID",
      width: 250,
      minWidth: 250,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps">{params.value}</p>;
      },
    },
    {
      headerName: "Status",
      field: "patStatus",
      width: 250,
      minWidth: 250,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps">{params.value}</p>;
      },
    },
    {
      headerName: "GHL Conversation",
      field: "patConversation",
      width: 150,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <span
            style={{ fontSize: "1rem" }}
            className={`${params.value ? "status_complete" : "status_broken"}`}
          >
            {params.value ? "Active" : "Inactive"}
          </span>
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

  useEffect(() => {
    setRowData(data);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `GHL Patient List Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} GHL Report.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // console.log('inputValue', inputValue.length, inputValue === "" || inputValue.length <= 15)
  return (
    <>
      <div>
        {rowData && rowData.length > 0 ? (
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
              rowData={rowData}
              gridRef={gridRef}
              defaultColDef={defaultColDef}
              isLoading={isLoading}
              setRowData={setRowData}
            />
          </>
        ) : inputValue === "" || inputValue.length <= 15 ? (
          <h4 className="text-center text_color lh-lg mt-5">
            Please Enter a Valid Contact ID
          </h4>
        ) : (
          <h4 className="text-center text_color lh-lg mt-5">
            No Data Available
          </h4>
        )}
        <SelectedPatientOverview
          patientOverViewModal={patientOverViewModal}
          setPatientOverViewModal={setPatientOverViewModal}
          patientOverViewData={patientOverViewData}
        />
      </div>
    </>
  );
};

export default GHLPatientList;
