import React, { useCallback, useContext, useEffect } from "react";
import { Button, Modal } from "react-bootstrap";
import { useRef } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import Grid from "../../../components/common/ModalGrid";
import { FaFileDownload } from "react-icons/fa";
import { fetchSchedule } from "../../../redux/clinicsSlice/ClinicsSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";

const Schedule = ({ showSchedule, setShowSchedule, dataModel }) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const { inputFields, startDate, endDate } = useContext(Context);
  const { schedule, isLoadingSchedule } = useSelector((state) => state.clinics);
  // console.log('dataModel', dataModel)
  useEffect(() => {
    {
      showSchedule && dispatch(fetchSchedule(dataModel?.id));
    }
  }, [showSchedule, dataModel?.id]);

  // console.log('schedule', schedule)
  const [columnDefs] = useState([
    {
      headerName: "Schedule Date",
      field: "scheddate",
      floatingFilter: true,
      width: 200,
      minWidth: 200,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors ">
            {params.value === null
              ? "..."
              : moment(params.value).format("MM-DD-YYYY")}
          </p>
        );
      },
    },
    {
      headerName: "Start Time",
      field: "starttime",
      width: 70,
      minWidth: 70,
      cellRenderer: function (params) {
        return (
          <p className=" ">
            {params.value === null
              ? "..."
              : moment(params.value, "h:mm A").format("h:mm A")}
          </p>
        );
      },
    },
    {
      headerName: "Stop Time",
      field: "stoptime",
      width: 70,
      minWidth: 70,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {params.value === null
              ? "..."
              : moment(params.value, "h:mm A").format("h:mm A")}
          </p>
        );
      },
    },
    {
      headerName: "Schedule Type",
      field: "schedType",
      width: 140,
      minWidth: 130,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    {
      headerName: "Provider Name",
      field: "providerName",
      width: 100,
      minWidth: 120,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
    // {
    //    headerName: "Blockout Type",
    //    field: "",
    //    width: 100,
    //    minWidth: 120,
    //    cellRenderer: function (params) {
    //       return <p className="ag_grid_caps cursors ">{params.value}</p>;
    //    },
    // },
    // {
    //    headerName: "Note ",
    //    field: "",
    //    width: 100,
    //    minWidth: 120,
    //    cellRenderer: function (params) {
    //       return <p className="ag_grid_caps cursors ">{params.value}</p>;
    //    },
    // },
    {
      headerName: "Operatory IDs",
      field: "operatories",
      width: 220,
      minWidth: 220,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    // {
    //    headerName: "Employee No. ",
    //    field: "",
    //    width: 100,
    //    minWidth: 120,
    //    cellRenderer: function (params) {
    //       return <p className="ag_grid_caps cursors ">{params.value}</p>;
    //    },
    // },
    // {
    //    headerName: "Clinic ID ",
    //    field: "",
    //    width: 100,
    //    minWidth: 120,
    //    cellRenderer: function (params) {
    //       return <p className="ag_grid_caps cursors ">{params.value}</p>;
    //    },
    // },
  ]);
  const defaultColDef = {
    filter: true,
    sortable: true,
    floatingFilter: true,
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
  };

  const onGridReady = (params) => {
    // gridApi = params.api;
    setRowData(schedule);
  };

  const handleClose = () => {
    setShowSchedule(false);
  };

  useEffect(() => {
    setRowData(schedule);
  }, [schedule]);

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Schedule Modal Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `Schedule ${dataModel?.clinicName}`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [dataModel?.clinicName]);

  return (
    <>
      <Modal
        size="xl"
        show={showSchedule}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title> Schedule : {dataModel.clinicName} </Modal.Title>
        </Modal.Header>
        <div className="d-flex justify-content-end">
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
            isLoading={isLoadingSchedule}
            setRowData={setRowData}
          />
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Schedule;
