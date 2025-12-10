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

const UnCollectioin = ({ UnCollectionOpen, setUnCollectionOpen }) => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);
  //   const { colectionData, isLoadingcollectionData } = useSelector(
  //     (state) => state.collectionSlice
  //   );

  const { unColectionData, colectionData, isLoadingcollectionData } =
    useSelector((state) => state.collection);
  useEffect(() => {
    if (UnCollectionOpen) {
      dispatch(
        audittrial({
          clinicId: inputFields, // if you need clinic id
          comment: `Details of Collection (Unallocated) on Doctor page for ${startDate} to ${endDate}`,
        })
      );
    }
  }, [startDate, endDate, inputFields, UnCollectionOpen]);

  const [columnDefs] = useState([
    {
      headerName: "Provider Name",
      field: "providerName",
      width: 80,
      minWidth: 90,
      cellRenderer: function (params) {
        return <p className=" ">{params.value}</p>;
      },
    },
    {
      headerName: "Total Sum",
      field: "totalSum",
      width: 110,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className="  ">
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
    setRowData(unColectionData);
  };

  const handleClose = () => {
    setUnCollectionOpen(false);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Un Collection Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Collectioin.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <Modal
        size="xl"
        show={UnCollectionOpen}
        onHide={handleClose}
        className=""
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Header closeButton>
          <Modal.Title> Collection </Modal.Title>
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
            isLoading={isLoadingcollectionData}
            setRowData={setRowData}
          />
        </Modal.Body>
      </Modal>
    </>
  );
};

export default UnCollectioin;
