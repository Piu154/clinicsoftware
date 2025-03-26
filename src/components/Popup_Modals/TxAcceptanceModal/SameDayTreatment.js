
import React from 'react'
import Grid from '../../common/ModalGrid'
import { useRef } from 'react'
import { useState } from 'react'
import moment from 'moment'

const SameDayTreatment = () => {
   const gridRef = useRef();
   const [rowData, setRowData] = useState([]);
   // const { startDate, setStartDate, endDate, setEndDate } = useContext(Context)

   const [columnDefs] = useState([
      {
         headerName: "Patient",
         field: "patient",
         floatingFilter: true,
         width: 150,
         minWidth: 200,
         cellRenderer: function (params) {
            return (
               <p className="ag_grid_caps cursors head_td ">
                  {params.value}
               </p>
            );
         },
      },
      {
         headerName: "Amount",
         field: "cellNO",
         width: 100,
         minWidth: 150,
         cellRenderer: function (params) {
            return <p className="  cursors ">{params.value}</p>;
         },
      },
      {
         headerName: "Services",
         field: "homeno",
         width: 100,
         minWidth: 150,
         cellRenderer: function (params) {
            return <p className="  ">{params.value}</p>;
         },
      },

      {
         headerName: "Seen By",
         field: "lastseen",
         width: 100,
         minWidth: 150,
         cellRenderer: function (params) {
            return <p className="  ">
               {/* {params.value} */}
               {moment(params.value).format("MM-DD-YYYY")}
            </p>;
         },
      },
      // {
      //    headerName: "Insurance",
      //    field: "",
      //    width: 100,
      //    minWidth: 150,
      //    cellRenderer: function (params) {
      //       return (
      //          <div className="">
      //             <span className={`${params.value ? "is_active" : "in_active"}`}>
      //                {params.value ? "Active" : "Inactive"}
      //             </span>
      //          </div>
      //       );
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
      setRowData();
   };

   return (
      <div>
         <Grid
            header={"Same Day Treatment"}
            onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            // isLoading={isLoadingNPSeen}
            setRowData={setRowData}
         />
      </div>
   )
}

export default SameDayTreatment