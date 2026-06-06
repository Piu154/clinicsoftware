import React, { useCallback, useContext, useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import Grid from "../ModalGrid";
import Skeleton from "react-loading-skeleton";
import moment from "moment";
import { FaFileDownload, FaWpforms } from "react-icons/fa";
import { Button, Col, Modal, Row, Spinner } from "react-bootstrap";
import { Tooltip } from "antd";
import { fetchFormsHistory } from "../../../redux/FormsSlice/FormsSlice";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";
import { toast } from "react-toastify";
import { SiGoogleforms } from "react-icons/si";
import ClinicFormsModal from "../../../pages/Dashboard/AppointmentList/ClinicForms";
import ClinicFormsModalSchedule from "../../../pages/Dashboard/AppointmentList/ClinicFormsModalSchedular";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import { Context } from "../AppCentralisedDataStore";
import { Loader } from "../../../UI/Loader/Loader";
const DocHistory = ({
  patientOverViewData,
  isopd,
  clinicId,
  practiceIQTxPatientOverview,
  activeTab,
}) => {
  // console.log("patientOverViewData", patientOverViewData);
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [isPDFModalOpen, setIsPDFModalOpen] = useState(false);
  const [rowData, setRowData] = useState([]);
  const [pdfUrl, setPdfUrl] = useState("");
  const [pdfName, setPdfName] = useState("");
  const [selectedFilters, setSelectedFilters] = useState({
    Forms: true,
  });
  const { inputFields, startDate, endDate } = useContext(Context);
  const [paramsData, setParamsdata] = useState([]);
  const [pdfLoading, setPdfLoading] = useState(false);

  // console.log("practiceIQTxPatientOverview", practiceIQTxPatientOverview);
  const [showFormsModal, setShowFormsModal] = useState(false);
  // const { practiceIQTxPatientOverview } = useSelector(
  //   (state) => state.practiceIQList
  // );
  const { FormsHistory, isLoadingFormsHistory } = useSelector(
    (state) => state.FormsSlice,
  );
  // console.log("FormsHistory", FormsHistory);
  const filterColors = {
    Forms: "bg-primary",
  };
  const filterIcons = {
    Forms: <SiGoogleforms />,
  };
  useEffect(() => {
    console.log("------");
    dispatch(
      fetchFormsHistory({
        patientOverViewData,
        isopd,
        clinicid: clinicId,
      }),
    );
  }, [patientOverViewData, activeTab]);

  const formDownload = async (params) => {
    const firstUnderscoreIndex = params.docDetails.indexOf("_");
    const patientName = params.docDetails.substring(0, firstUnderscoreIndex);
    const dateMatch = params.docDetails.match(/\d{4}-\d{2}-\d{2}/);
    const cleaned = dateMatch
      ? `${patientName}_${dateMatch[0]}.pdf`
      : patientName;

    setPdfName(cleaned);
    setPdfLoading(true); // <<=== START LOADER
    setIsPDFModalOpen(true); // <<=== OPEN MODAL IMMEDIATELY

    try {
      const response = await axiosInstance.get(
        `/api/Patient/view-document/${params.id}`,
      );

      if (response?.data?.status?.isSuccess === false) {
        toast.error("An Error Occured");
      } else {
        const blob = base64ToBlob(response?.data?.data);
        const blobUrl = URL.createObjectURL(blob);
        setPdfUrl(blobUrl);
        setPdfLoading(false);
      }
    } catch (error) {
      toast.error("An Error Occured");
    }
  };

  const base64ToBlob = (base64) => {
    const binaryString = window.atob(base64); // Decode base64 format
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return new Blob([bytes], { type: "application/pdf" });
  };

  // const downloadPDF = () => {
  //    // Create an anchor element and trigger download
  //    const link = document.createElement('a');
  //    link.href = pdfUrl;
  //    link.download = pdfName.replace(/ /g, '_') + '.pdf'; // Optional: Replace spaces with underscores and add file extension
  //    document.body.appendChild(link);
  //    link.click();
  //    document.body.removeChild(link);
  // };

  const [columnDefs] = useState([
    {
      headerName: "Doc Type",
      field: "remarks",
      width: 230,
      minWidth: 230,
      cellRenderer: function (params) {
        const mapRemarks = {
          "Patient Health History form": "Health History Sheet",
          "Patient Form": "Patient Information Form",
          "Patient Arbitration Agreement form": "Arbitration Agreement",
          "Arbitration Agreement": "Arbitration Agreement",
        };
        const cleaned = mapRemarks[params.value];
        // console.log("cleaned", cleaned);
        return <p className="ag_grid_caps">{cleaned}</p>;
      },
    },
    {
      headerName: "Form",
      field: "docDetails",
      width: 400,
      minWidth: 400,
      cellRenderer: function (params) {
        const value = params.value;
        if (!value) return "";

        const firstUnderscoreIndex = value.indexOf("_");
        const patientName = value.substring(0, firstUnderscoreIndex);

        const dateMatch = value.match(/\d{4}-\d{2}-\d{2}/);

        const cleaned = dateMatch
          ? `${patientName}_${dateMatch[0]}.pdf`
          : patientName;

        return <p className="ag_grid_caps">{cleaned}</p>;
      },
    },
    {
      headerName: "Sent On",
      field: "createdOn",
      width: 160,
      minWidth: 160,
      cellRenderer: function (params) {
        return <p className=" ">{moment(params.value).format("MM-DD-YYYY")}</p>;
      },
    },
    {
      headerName: "Submitted On",
      field: "modifiedOn",
      width: 160,
      minWidth: 160,
      cellRenderer: function (params) {
        return <p className=" ">{moment(params.value).format("MM-DD-YYYY")}</p>;
      },
    },
    {
      headerName: "Action",
      width: 160,
      cellRenderer: (params) => {
        const forms = params?.data || [];

        return (
          <div style={{ display: "flex", gap: "10px" }}>
            {/* {forms.map((form, i) => (
              <Tooltip key={i} title={form.docName || "Form"}>
                <FaWpforms
                  onClick={() => formDownload(form)}
                  style={{ fontSize: "1.5rem", cursor: "pointer" }}
                />
              </Tooltip>
            ))} */}
            <Tooltip title={forms.docName || "View Form"}>
              {/* <FaWpforms
                onClick={() => formDownload(forms)}
                style={{ fontSize: "1.5rem", cursor: "pointer" }}
              /> */}
              <Button
                onClick={() => formDownload(forms)}
                className="actions_ag_grid_btn shadow rounded align-items-center d-flexo-row forms action_button"
                style={{
                  cursor: "pointer",
                  backgroundColor: "transparent",
                }}
              >
                <img
                  src={require("../../../assets/img/Form/form.svg")}
                  alt="form"
                  className="form_icon"
                  style={{ marginBottom: "5px" }}
                />
              </Button>
            </Tooltip>
          </div>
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
    minWidth: 100,
  };

  const onGridReady = (params) => {
    if (FormsHistory?.status?.isSuccess === true) {
      const sortedData = [...FormsHistory.data].sort(
        (a, b) =>
          new Date(b.modifiedOn || b.createdOn) -
          new Date(a.modifiedOn || a.createdOn),
      );
      setRowData(sortedData);
    } else {
      setRowData([]);
    }
  };
  //Appointments Excel exported: 2025-12-08 to 2025-12-10 for Affordable Dentist Near Me – Meadowbrook
  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Doc history Excel exported : ${startDate} to ${endDate}`,
      }),
    );
    const params = {
      fileName: `${practiceIQTxPatientOverview.name} FormHistory.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [practiceIQTxPatientOverview.name]);
  const openModal = (params) => {
    setShowFormsModal(true);

    setParamsdata(patientOverViewData);
  };

  const FormPDF = () => {
    return (
      <Row>
        <Modal
          size="xl"
          show={isPDFModalOpen}
          onHide={() => {
            setIsPDFModalOpen(false);
            URL.revokeObjectURL(pdfUrl); // Clean up the blob URL
            setPdfUrl("");
          }}
          centered
          aria-labelledby="contained-modal-title-vcenter"
        >
          <Modal.Header closeButton>
            <Modal.Title>{pdfName}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {pdfLoading && (
              <div
                className="d-flex justify-content-center align-items-center"
                style={{ height: "80vh" }}
              >
                <Loader />
              </div>
            )}

            {!pdfLoading && pdfUrl && (
              <embed
                src={pdfUrl + "#toolbar=0"}
                style={{ width: "100%", height: "80vh" }}
                frameBorder="0"
                onLoad={() => setPdfLoading(false)}
              />
            )}
          </Modal.Body>
        </Modal>
      </Row>
    );
  };

  return (
    <>
      {isLoadingFormsHistory ? (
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
          <div>
            <Row className="align-items-center mb-1">
              <Col xs={12}>
                <div className="d-flex justify-content-end align-items-center">
                  {/* Filter (Form) Button */}
                  {Object.keys(filterIcons)?.map((filter) => (
                    <span
                      key={filter}
                      onClick={() => openModal()}
                      className={`log_filters_btn d-inline-flex align-items-center ${
                        selectedFilters[filter] ? "bg-success" : "bg-secondary"
                      } mx-2 px-3 py-1 mobile-filter-btn`}
                      style={{
                        cursor: "pointer",
                        borderRadius: "4px",
                        color: "white",
                        fontWeight: "bold",
                      }}
                    >
                      <span className="d-flex align-items-center">
                        <span className="ml-1 filter-label-text">
                          {/* {console.log("filter", filter)} */}
                          {filter.split("_").join(" ")}
                        </span>
                        {filterIcons[filter]}
                      </span>
                    </span>
                  ))}

                  {/* Conditionally show Export button when data exists */}
                  {rowData && rowData.length > 0 && (
                    <Button
                      onClick={onBtnExport}
                      className="d-flex exportBtn align-items-center mx-2 px-3 py-1"
                      style={{
                        padding: "3px",
                        width: "94px",
                        cursor: "pointer",
                        borderRadius: "4px",
                        color: "white",
                        fontWeight: "bold",
                        fontSize: "13px",
                      }}
                    >
                      <span style={{ marginLeft: "7px" }}>Export</span>
                      <FaFileDownload fontSize="14px" />
                    </Button>
                  )}
                </div>
              </Col>
            </Row>

            <Row>
              <Grid
                onGridReady={onGridReady}
                columnDefs={columnDefs}
                rowData={rowData}
                gridRef={gridRef}
                defaultColDef={defaultColDef}
                isLoading={isLoadingFormsHistory}
                setRowData={setRowData}
              />
            </Row>
          </div>
        </>
      )}
      <FormPDF />
      <ClinicFormsModalSchedule
        setShowFormsModal={setShowFormsModal}
        showFormsModal={showFormsModal}
        paramsData={practiceIQTxPatientOverview}
        patientOverViewData={patientOverViewData}
        isopd={isopd}
        clinicId={clinicId}
      />
    </>
  );
};

export default DocHistory;
