import React, { useCallback, useContext, useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import Grid from "../ModalGrid";
import Skeleton from "react-loading-skeleton";
import moment from "moment";
import { FaFileDownload } from "react-icons/fa";
import { Button, Form } from "react-bootstrap";
import {
  fetchTreatmentCoOrdinator,
  getPatientTreatmentCoordinators,
} from "../../../redux/TreateMentCoOrdinatorSlice/TreatMentCoOrdinatorSlice";
import { Context } from "../AppCentralisedDataStore";
import { fetchCollectionReportPayment } from "../../../redux/CollectionPaymentSlice/CollectionPaymentSlice";
import { toast } from "react-toastify";
import { fetchPracticePatientOverviewCollection } from "../../../redux/PracticeIQSlice/PracticeIQSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
const PaymentCollection = ({
  patientOverViewData,
  patientTreatmentCoordinators,
  isopd,
}) => {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const { practiceIQTxPatientOverview } = useSelector(
    (state) => state.practiceIQList
  );
  const {
    practiceIQTxPatientOverviewCollection,
    isLoadingPatientOverviewCollection,
  } = useSelector((state) => state.practiceIQList);
  // console.log("isopd", isopd);
  // console.log(
  //   "practiceIQTxPatientOverviewCollection",
  //   practiceIQTxPatientOverviewCollection
  // );
  const [treatmentCo, setTreatmentCo] = useState("");
  const isMobile = window.innerWidth <= 768;
  const { inputFields, startDate, endDate, patientInputFields } =
    useContext(Context);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(
      fetchPracticePatientOverviewCollection({
        patientOverViewData: patientInputFields,
        isopd: false,
        clinicid: inputFields,
        startDate,
        endDate,
      })
    );
  }, [inputFields, startDate, endDate, patientInputFields]);
  const handleTccChange = (newval, patientData) => {
    // console.log('patientData', patientData);
    // console.log('newval', newval);
    const values = {
      PatNum: patientData?.patNum,
      PayDate: patientData?.date,
      EmpId: Number(newval),
      PaymentSource: patientData?.source,
      clinicid: inputFields,
      PaymentNum: patientData?.id,
      Amount: patientData?.amount,
    };
    dispatch(fetchCollectionReportPayment(values))
      .unwrap()
      .then(() => {
        dispatch(
          fetchPracticePatientOverviewCollection({
            patientOverViewData: patientInputFields,
            isopd: false,
            clinicid: inputFields,
            startDate,
            endDate,
          })
        );
        toast.success("Treatment Coordinator changed successfully!", {
          position: "top-right",
        });

        // dispatch(
        //   fetchTreatmentCoOrdinator({
        //     startDate,
        //     endDate,
        //     id: inputFields,
        //   })
        // );

        setTreatmentCo(newval);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // console.log('practiceIQTxPatientOverviewCollection', practiceIQTxPatientOverviewCollection)

  const [columnDefs] = useState([
    {
      headerName: "Created On",
      field: "createdOn",
      floatingFilter: true,
      width: isMobile ? 200 : 250,
      minWidth: isMobile ? 200 : 250,

      // checkboxSelection: true,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps ag_provider_name_cell">
            {/* {moment(params.value).format("MM-DD-YYYY")} */}
            {params.value === null
              ? "..."
              : moment(params.value).format("MM-DD-YYYY")}
          </p>
        );
      },
    },
    {
      headerName: "Date",
      field: "date",
      width: isMobile ? 120 : 150,
      minWidth: isMobile ? 120 : 150,

      cellRenderer: function (params) {
        return (
          <p className=" ">
            {params.value === null
              ? "..."
              : moment(params.value).format("MM-DD-YYYY")}
          </p>
        );
      },
    },
    {
      headerName: "$ Amount",
      field: "amount",
      width: isMobile ? 100 : 140,
      minWidth: isMobile ? 100 : 250,

      cellRenderer: function (params) {
        return <p className=" ">${params.value}</p>;
      },
    },
    {
      field: "",
      headerName: "Treatment Co-ordinator",
      width: 350,
      minWidth: 350,
      filter: false,
      sortable: false,
      cellRenderer: (params) => (
        <div style={{ display: "flex", alignItems: "center" }}>
          <Form.Select
            value={params?.data?.empId}
            onChange={(e) => handleTccChange(e.target.value, params?.data)}
            className="custom-select"
            style={{ width: "225px", backgroundColor: "#fff" }}
          >
            <option value={0}>No Co-ordinator available</option>
            {patientTreatmentCoordinators?.length > 0
              ? patientTreatmentCoordinators?.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.employeeName}
                  </option>
                ))
              : null}
          </Form.Select>
        </div>
      ),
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

  // useEffect(() => {
  //   const emp = patientTreatmentCoordinators?.find(
  //     (item) => item.default === true
  //   );
  //   if (emp) {
  //     setTreatmentCo(emp?.id);
  //   } else {
  //     setTreatmentCo('');
  //   }
  // }, [patientTreatmentCoordinators]);

  useEffect(() => {
    dispatch(getPatientTreatmentCoordinators(inputFields));
  }, [dispatch, inputFields]);

  const onGridReady = (params) => {
    // gridApi = params.api;
    setRowData(practiceIQTxPatientOverviewCollection);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Payment Collection Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${practiceIQTxPatientOverview.name} Collection.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [practiceIQTxPatientOverview.name]);

  return (
    <>
      {isLoadingPatientOverviewCollection ? (
        <div className="mt-2" style={{ height: "80vh", width: "100%" }}>
          {" "}
          <Skeleton
            count={15}
            style={{ height: "2rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        </div>
      ) : (
        <>
          <div className="d-flex justify-content-end">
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
          <Grid
            // header={"Treatment Plans"}
            onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingPatientOverviewCollection}
            setRowData={setRowData}
          />
        </>
      )}
    </>
  );
};

export default PaymentCollection;
