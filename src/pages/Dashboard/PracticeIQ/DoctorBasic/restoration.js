import React, { useCallback, useContext, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";
import { useRef } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FaFileDownload } from "react-icons/fa";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import Grid from "../../../../components/common/ModalGrid";
import { fetchcollections } from "../../../../redux/CollectionSlice/CollectionSlice";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";
import SelectedPatientOverview from "../../../../components/PatientOverviews/SelectedPatientOverview";

const Restoration = ({  setRestoration, restoration}) => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const { inputFieldsValue, inputFields, startDate, endDate,setPatientInputFields, } =
    useContext(Context);
      const [patientOverViewData, setPatientOverViewData] = useState([]);
      const [patientOverViewModal, setPatientOverViewModal] = useState(false);
const {
    
    RestorationData,
    isLoadingRestoration,
  } = useSelector((state) => state.doctorDashboardtSlices);
//    console.log("RestorationData", RestorationData);
  useEffect(() => {
    if (restoration) {
      dispatch(
        audittrial({
          clinicId: inputFields, // if you need clinic id
          comment: `Details of Restoration on Doctor page for ${startDate} to ${endDate}`,
        })
      );
    }
  }, [startDate, endDate, inputFields, restoration]);
   const openPatientOverView = (params) => {
    // console.log("params?.data?", params?.data);
    setPatientOverViewData(params?.data?.id);

    setPatientInputFields(params?.data?.id);
    setPatientOverViewModal(true);
  };

  const [columnDefs] = useState([
  {
    headerName: "Patient",
    field: "name",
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
    headerName: "Total Fee ($)",
    field: "totalFee",
    minWidth: 120,
    valueFormatter: (params) =>
      params.value?.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
      }),
  },
//   {
//     headerName: "Patient No",
//     field: "patNum",
//     minWidth: 110,
//   },

  {
    headerName: "Services",
    field: "services",
    minWidth: 120,
  },
    {
    headerName: "Provider",
    field: "provider",
    minWidth: 160,
  },
  {
    headerName: "New Patient",
    field: "newPatient",
    minWidth: 130,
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
    setRowData(RestorationData);
  };

  const handleClose = () => {
    setRestoration(false);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Restoration Excel exported : ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Restoration.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <Modal
        size="xl"
        show={restoration}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title> Restoration/Crown Ratio </Modal.Title>
        </Modal.Header>
        <div className="d-flex justify-content-end mt-2 mr-3">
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
        <Modal.Body className="mb-1 pt-0  ">
          <Grid
            onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingRestoration}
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

export default Restoration;
