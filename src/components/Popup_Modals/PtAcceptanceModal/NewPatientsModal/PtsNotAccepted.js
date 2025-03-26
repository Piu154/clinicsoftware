import React from 'react'
import { useEffect } from 'react'
import { Modal } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import Grid from '../../../common/ModalGrid'
import { useRef } from 'react'
import { useState } from 'react'
import moment from 'moment'
import { Context } from '../../../common/AppCentralisedDataStore'
import { useContext } from 'react'
import { fetchPtAccepPtsNotAcceptGrid } from '../../../../redux/PracticeIQSlice/PracticeIQGridSlice'


const PtsNotAcceptedModal = ({ showPtsNotAcceptedModal, setShowPtsNotAcceptedModal }) => {
   const dispatch = useDispatch()
   const gridRef = useRef();
   const [rowData, setRowData] = useState([]);
   const { startDate, endDate, inputFields, ptAcceptFilter } = useContext(Context)
   const { PtAcceptPtsNotAcceptGrid, isLoadingPtAcceptPtsNotAcceptGrid } = useSelector((state) => state.TxAccpGridList);


   useEffect(() => {
      // eslint-disable-next-line no-lone-blocks
      { showPtsNotAcceptedModal && dispatch(fetchPtAccepPtsNotAcceptGrid({ startDate, endDate, inputFields, ptAcceptFilter })) }
      // eslint-disable-next-line react-hooks/exhaustive-deps
   }, [startDate, endDate, showPtsNotAcceptedModal, inputFields, ptAcceptFilter])



   const handleClose = () => {
      setShowPtsNotAcceptedModal(false)
   }

   const [columnDefs] = useState([
      {
         headerName: "Patient",
         field: "name",
         floatingFilter: true,
         width: 270,
         minWidth: 240,
         // checkboxSelection: true,
         cellRenderer: function (params) {
            return (
               <p className="ag_grid_caps cursors head_td ">
                  {params.value}
               </p>
            );
         },
      },
      {
         headerName: "Procdate",
         field: "procDate",
         floatingFilter: true,
         width: 100,
         minWidth: 100,
         // checkboxSelection: true,
         cellRenderer: function (params) {
            return (
               <p className="ag_grid_caps cursors head_td ">
                  {moment(params.value).format("MM-DD-YYYY")}
               </p>
            );
         },
      },
      {
         headerName: "Procfee $",
         field: "procFee",
         width: 100,
         minWidth: 100,
         cellRenderer: function (params) {
            return <p className="amtAlign ">
               {params.value}
            </p>;
         },
      },
      {
         headerName: "Proccode",
         field: "proccode",
         width: 100,
         minWidth: 100,
         cellRenderer: function (params) {
            return <p className="  ">
               {params.value}
            </p>;
         },
      },
      {
         headerName: "Procnumber",
         field: "procNum",
         width: 130,
         minWidth: 130,
         cellRenderer: function (params) {
            return <p className="  ">
               {params.value}
            </p>;
         },
      },
      {
         headerName: "Description",
         field: "descript",
         width: 300,
         minWidth: 350,
         cellRenderer: function (params) {
            return <p className="  ">
               {params.value}
            </p>;
         },
      },
      {
         headerName: "Procstatus",
         field: "procStatus",
         width: 80,
         minWidth: 120,
         cellRenderer: function (params) {
            return <p className="ag_grid_caps cursors ">{params.value}</p>;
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
      // gridApi = params.api;
      setRowData(PtAcceptPtsNotAcceptGrid);
   };


   return (
      <>
         <Modal
            size="xl"
            show={showPtsNotAcceptedModal}
            onHide={handleClose}
            className=""
            aria-labelledby="contained-modal-title-vcenter"
         >
            <Modal.Header closeButton>
               <Modal.Title>Pts Not Accepted</Modal.Title>
            </Modal.Header>
            <Modal.Body className="mb-1">
               <Grid
                  // header={"Pts Presented"}
                  onGridReady={onGridReady}
                  columnDefs={columnDefs}
                  rowData={rowData}
                  gridRef={gridRef}
                  defaultColDef={defaultColDef}
                  isLoading={isLoadingPtAcceptPtsNotAcceptGrid}
                  setRowData={setRowData}

               />
            </Modal.Body>
         </Modal>
      </>
   )
}

export default PtsNotAcceptedModal