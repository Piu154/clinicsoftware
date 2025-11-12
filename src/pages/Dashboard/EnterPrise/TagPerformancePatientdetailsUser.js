// import React, {
//   useCallback,
//   useContext,
//   useEffect,
//   useRef,
//   useState,
// } from "react";
// import { Context } from "../../../components/common/AppCentralisedDataStore";
// import { useDispatch, useSelector } from "react-redux";
// import { fetchPatientDetailstag } from "../../../redux/enterPriseslice/EnterPriseSlice";
// import { Button, Modal } from "react-bootstrap";
// import { FaFileDownload } from "react-icons/fa";
// import moment from "moment";
// import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
// import Grid from "../../../components/common/ModalGrid";

// const TagPerformancePatientdetailsUser = ({
//   userTagDetails,
//   setuserTagDetails,
//   clinicData,
//   selectedClinicName,
//   filteredClinicData,
//   setFilteredClinicData,
// }) => {
//   const { tagDetailsData, isLoadingtagDetails } = useSelector(
//     (state) => state.enterPriseReportSlices
//   );

//   console.log("tagDetailsData", tagDetailsData);

//   const dispatch = useDispatch();
//   const gridRef = useRef();
//   const [rowData, setRowData] = useState([]);
//   const [patientOverViewData, setPatientOverViewData] = useState([]);
//   const [patientOverViewModal, setPatientOverViewModal] = useState(false);
//   const { inputFieldsValue, setPatientInputFields, startDate, endDate } =
//     useContext(Context);

//   // Fetch data only when modal opens and clinicData is available
//   useEffect(() => {
//     if (userTagDetails && clinicData && startDate && endDate) {
//       dispatch(fetchPatientDetailstag({ clinicData, startDate, endDate }));
//     }
//   }, [userTagDetails, clinicData, startDate, endDate, dispatch]);

//   // Priority: use filteredClinicData passed from parent
//   useEffect(() => {
//     if (filteredClinicData && Array.isArray(filteredClinicData)) {
//       // fallback if filteredClinicData is empty
//       setRowData(filteredClinicData);
//     }
//   }, [filteredClinicData]);

//   const openPatientOverView = (params) => {
//     setPatientOverViewData(params?.data?.patientId);
//     setPatientOverViewModal(true);
//     setPatientInputFields(params?.data?.patientId);
//   };

//   const [columnDefs] = useState([
//     {
//       headerName: "Clinic Name",
//       field: "clinicName",
//       cellRenderer: (params) => (
//         <p
//           className="ag_grid_caps cursors head_td"
//           onClick={() => openPatientOverView(params)}
//         >
//           {params.value}
//         </p>
//       ),
//     },
//     {
//       headerName: "#Tags Assigned",
//       field: "totalTags",
//       cellRenderer: (params) => <p>{params.value}</p>,
//     },
//     {
//       headerName: "Last Assigned On",
//       field: "lastAssignedOn",
//       cellRenderer: (params) => (
//         <p>
//           {params.value
//             ? new Date(params.value).toLocaleDateString("en-US")
//             : "-"}
//         </p>
//       ),
//     },
//   ]);

//   const defaultColDef = {
//     filter: true,
//     sortable: true,
//     floatingFilter: true,
//     flex: 1,
//     resizable: true,
//     height: 100,
//     minWidth: 50,
//     enableAutoSizeColumns: true,
//     suppressSizeToFit: true,
//   };

//   const onGridReady = (params) => {
//     // Grid will use rowData from state
//   };

//   const handleClose = () => {
//     setuserTagDetails(false);
//   };

//   // Generate filename with fallback
//   const getExportFileName = useCallback(() => {
//     const clinicName =
//       selectedClinicName?.clinicName ||
//       selectedClinicName?.userName ||
//       "Tag Performance";
//     return `tag_perform_details_for_${clinicName.replace(/\s+/g, "_")}.csv`;
//   }, [selectedClinicName]);

//   const onBtnExport = useCallback(() => {
//     const params = {
//       fileName: getExportFileName(),
//     };
//     gridRef.current.api.exportDataAsCsv(params);
//   }, [getExportFileName]);

//   // Generate modal title with fallback
//   const getModalTitle = () => {
//     const name = filteredClinicData?.userName;
//     return `Tag perform details for ${name}`;
//   };

//   return (
//     <>
//       <Modal
//         size="xl"
//         show={userTagDetails}
//         onHide={handleClose}
//         className=""
//         aria-labelledby="contained-modal-title-vcenter"
//       >
//         <Modal.Header closeButton>
//           <Modal.Title>{getModalTitle()}</Modal.Title>
//         </Modal.Header>
//         <div className="d-flex justify-content-end mt-2 mr-3">
//           {rowData && rowData.length > 0 && (
//             <Button
//               onClick={onBtnExport}
//               className="d-flex exportBtn align-items-center"
//             >
//               Export
//               <FaFileDownload className="mx-1" />
//             </Button>
//           )}
//         </div>
//         <Modal.Body className="mb-1 pt-0">
//           <Grid
//             onGridReady={onGridReady}
//             columnDefs={columnDefs}
//             rowData={rowData}
//             gridRef={gridRef}
//             defaultColDef={defaultColDef}
//             isLoading={isLoadingtagDetails}
//             setRowData={setRowData}
//           />
//         </Modal.Body>
//       </Modal>
//       <SelectedPatientOverview
//         patientOverViewModal={patientOverViewModal}
//         setPatientOverViewModal={setPatientOverViewModal}
//         patientOverViewData={patientOverViewData}
//         isOpd={false}
//       />
//     </>
//   );
// };

// export default TagPerformancePatientdetailsUser;
