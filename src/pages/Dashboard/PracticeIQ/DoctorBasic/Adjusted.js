import React, {
  useCallback,
  useContext,
  useRef,
  useState,
  useEffect,
} from "react";
import { Button, Modal } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import Grid from "../../../../components/common/ModalGrid";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchDoctorDashBoard,
  fetchDoctorgross,
} from "../../../../redux/DoctorSlice/doctorSlice";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";

const Adjusted = ({ adjustedOpen, setAdjustedOpen }) => {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const { inputFields, inputFieldsValue, startDate, endDate } =
    useContext(Context);
  const dispatch = useDispatch();
  const { doctorDashBoard, isLoadingdoctorDashBoard } = useSelector(
    (state) => state.doctorSlice
  );
  // console.log("doctorDashBoard", doctorDashBoard);
  useEffect(() => {
    if (adjustedOpen) {
      dispatch(fetchDoctorDashBoard({ inputFields, startDate, endDate }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [adjustedOpen]);

  const [columnDefs] = useState([
    {
      headerName: "Provider Name",
      field: "providerName",
      floatingFilter: true,
      width: 300,
      minWidth: 250,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors head_td ">{params.value}</p>;
      },
    },
    {
      headerName: "Total",
      field: "total",
      width: 100,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className=" ">
            {params.value?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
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
    // gridApi = params.api;
    setRowData(doctorDashBoard);
  };

  const handleClose = () => {
    setAdjustedOpen(false);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Adjusted Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Gross.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <Modal
        size="xl"
        show={adjustedOpen}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title> Production Leaderboard </Modal.Title>
        </Modal.Header>

        <div className="d-flex justify-content-end mt-2 mr-4">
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
            isLoading={isLoadingdoctorDashBoard}
            setRowData={setRowData}
          />
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Adjusted;
