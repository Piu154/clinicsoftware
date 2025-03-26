import React, { useContext } from 'react'
import { fetchPatientDetails } from '../../../../redux/patientsSlice/PatientsSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useState } from 'react';
import Skeleton from 'react-loading-skeleton';
import { AgGridReact } from 'ag-grid-react';
import moment from 'moment';
import { Context } from '../../../../components/common/AppCentralisedDataStore';

const SentSMS = ({ state }) => {
   const dispatch = useDispatch();
   const gridRef = useRef();
   const [rowData, setRowData] = useState([])
   const { inputFields } = useContext(Context)

   const { patientDetailsList, patientDetailsIsLoading } = useSelector(
      (state) => state.patientDetailsList
   );

   useEffect(() => {
      dispatch(fetchPatientDetails({ id: state, clinicId: inputFields }));
   }, [state, inputFields, dispatch]);


   const [columnDefs] = useState([
      {
         headerName: "Location",
         field: "clinicName",
         width: 210,
         maxWidth: 270,
         cellRenderer: function (params) {
            return <p className="  cursors ">{params.value}</p>;
         },
      },
      {
         headerName: "Provider Name",
         field: "providerName",
         width: 120,
         maxWidth: 190,
         cellRenderer: function (params) {
            return <p className="  cursors head_td">{params.value}</p>;
         },
      },
      {
         headerName: "Message",
         field: "message",
         width: 850,
         maxWidth: 910,
         cellRenderer: function (params) {
            return (
               <p className="ag_grid_caps cursors head_td ">
                  {params.value}
               </p>
            );
         },
      },
      {
         headerName: "Created On",
         field: "createdOn",
         width: 120,
         maxWidth: 190,
         cellRenderer: function (params) {
            return <p className="  cursors ">
               {moment(params.value).format("MM-DD-YYYY")}</p>;
         },
      },

   ]);

   const gridOptions = {
      columnDefs: columnDefs,
      defaultColDef: {
         filter: true,
         flex: 1,
         minWidth: 150,
         resizable: true,
         sortable: true,
         floatingFilter: true,
      },
   };

   useEffect(() => {
      setRowData(patientDetailsList)
   }, [patientDetailsList])


   return (
      <div>
         {patientDetailsIsLoading ?
            (<div className="mt-2" style={{ height: "80vh", width: "100%" }}>
               <Skeleton
                  count={15}
                  style={{ height: "2rem" }}
                  baseColor="#f7f7f7"
                  highlightColor="#D4D4D8"
                  width="100%"
               />
            </div>)
            :
            (<div className="ag-theme-alpine"
               style={{ height: "100vh", width: "100%" }}>
               <AgGridReact
                  ref={gridRef}
                  rowData={rowData}
                  columnDefs={columnDefs}
                  animateRows={true}
                  rowSelection="multiple"
                  enableBrowserTooltips={true}
                  pagination={true}
                  paginationPageSize={50}
                  debounceVerticalScrollbar={true}
                  gridOptions={gridOptions}
               // paginationAutoPageSize={true}
               />
            </div>)}
      </div>
   )
}

export default SentSMS