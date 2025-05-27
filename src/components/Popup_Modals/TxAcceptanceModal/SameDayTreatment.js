import React, { useCallback, useContext, useEffect } from "react";
import Grid from "../../common/ModalGrid";
import { useRef } from "react";
import { useState } from "react";
import moment from "moment";
import { Context } from "../../common/AppCentralisedDataStore";
import { fechsameDayTreatment } from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import { useDispatch, useSelector } from "react-redux";
import SelectedPatientOverview from "../../PatientOverviews/SelectedPatientOverview";
import { set } from "date-fns";
import { Button } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";

const SameDayTreatment = () => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const {
    startDate,
    endDate,
    inputFieldsValue,
    inputFields,
    setPatientInputFields,
  } = useContext(Context);
  const { sameDayPlanData, isLoadingSameDayPlan } = useSelector(
    (state) => state.practiceIQData
  );

  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  useEffect(() => {
    dispatch(fechsameDayTreatment({ startDate, endDate, inputFields }));
  }, [startDate, endDate, inputFields, dispatch]);
  //   console.log("sameDayPlanData", sameDayPlanData);
  const openPatientOverView = (params) => {
    setPatientInputFields(params?.data?.id);
    setPatientOverViewData(params?.data?.id);
    setPatientOverViewModal(true);
  };
  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "name",
      floatingFilter: true,
      width: 150,
      minWidth: 200,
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
      headerName: "Total Fee $",
      field: "totalFee",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Services",
      field: "services",
      width: 200,
      minWidth: 250,
      cellRenderer: function (params) {
        return <p className=" ag_grid_caps cursors  ">{params.value}</p>;
      },
    },

    {
      headerName: "Provider",
      field: "provider",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className=" ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "New Patinet",
      field: "newPatient",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ag_grid_caps cursors  ">{params.value}</p>;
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
  };
  useEffect(() => {
    if (sameDayPlanData?.data) {
      setRowData(sameDayPlanData.data);
    }
  }, [sameDayPlanData]);

  const onGridReady = (params) => {
    //  gridRef.current = params.api;
  };

  //   console.log("rowData", rowData);

  const onBtnExport = useCallback(() => {
    const params = {
      fileName: `${inputFieldsValue} Smae Day Treatment.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <div>
      <div className="d-flex justify-content-end">
        {rowData && rowData.length > 0 && (
          <Button
            style={{ position: "relative", top: "1.25rem" }}
            onClick={onBtnExport}
            className="d-flex exportBtn align-items-center mr-3"
          >
            Export
            <FaFileDownload className="mx-1" />
          </Button>
        )}
      </div>
      <Grid
        header={"Same Day Treatment"}
        onGridReady={onGridReady}
        columnDefs={columnDefs}
        rowData={rowData}
        gridRef={gridRef}
        defaultColDef={defaultColDef}
        isLoading={isLoadingSameDayPlan}
        setRowData={setRowData}
      />
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
      />
    </div>
  );
};

export default SameDayTreatment;
