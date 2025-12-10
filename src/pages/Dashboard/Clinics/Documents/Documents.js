import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDocuments } from "../../../../redux/clinicsSlice/DocumentSlice";
import { Tooltip } from "antd";
import Grid from "../../../../components/common/ModalGrid";
import { FaFileDownload } from "react-icons/fa";
import { Button, Col, Row } from "react-bootstrap";
import { AiOutlineDelete } from "react-icons/ai";
import AddDocuments from "./AddDocuments";
import { BiEditAlt } from "react-icons/bi";
import EditDocument from "./EditDocuments";
import DeleteDocument from "./DeleteDocuments";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";
import { Context } from "../../../../components/common/AppCentralisedDataStore";

const Documents = ({ clinic }) => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const [newDocumentOpen, setNewDocumentOpen] = useState(false);
  const [editDocumentOpen, setEditDocumentOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedData, setSelectedData] = useState({});
  const { Documents, isLoadingDocuments } = useSelector(
    (state) => state.DocumentSlice
  );
  const { inputFields, startDate, endDate } = useContext(Context);
  useEffect(() => {
    dispatch(fetchDocuments(clinic.clinicId));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clinic.clinicId]);

  useEffect(() => {
    if (Documents?.status?.isSuccess === true) {
      setRowData(Documents.data); // Make sure your state is named appropriately (e.g., setFormData)
    } else {
      setRowData([]);
    }
  }, [Documents]);

  const handleUpdateClick = (document) => {
    setSelectedData(document);
    setEditDocumentOpen(true);
  };

  const [columnDefs] = useState([
    {
      headerName: "Document",
      field: "formName",
      width: 450,
      minWidth: 450,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps mb-0 ag_provider_name_cell">
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Doc Category",
      field: "docName",
      width: 450,
      minWidth: 450,
      cellRenderer: function (params) {
        return <p className="mb-0 ag_provider_name_cell">{params.value}</p>;
      },
    },
    {
      headerName: "Actions",
      width: 200,
      minWidth: 200,
      filter: false,
      cellRenderer: function (params) {
        return (
          <div className="d-flex align-items-center p-1 actions_ag_grid">
            <Tooltip placement="top" title="Edit">
              <BiEditAlt
                className="edit_btn mx-2"
                onClick={() => handleUpdateClick(params.data)}
                style={{
                  fontSize: "1.6rem",
                  cursor: "pointer",
                }}
              />
            </Tooltip>
            <Tooltip>
              <AiOutlineDelete
                className="mx-2"
                onClick={() => {
                  setSelectedData(params.data);
                  setOpenDelete(true);
                }}
                // id={`${accessDelete === true ? "showTabs" : "dnone"}`}
                style={{
                  fontSize: "1.4rem",
                  color: "#EF4444",
                  cursor: "pointer",
                }}
              />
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
    autoHeight: true,
    wrapText: true,
    enableColResize: true,
    autoSizeColumns: true,
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Document Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${clinic.clinicName} Document.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <div
        className="my-3"
        style={{ display: "flex", justifyContent: "space-between" }}
      >
        <Button
          className="ne_btn ne_btn_primary"
          onClick={() => setNewDocumentOpen(true)}
        >
          Add Document
        </Button>
        <div className="">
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
      </div>

      <Grid
        // onGridReady={onGridReady}
        columnDefs={columnDefs}
        rowData={rowData}
        gridRef={gridRef}
        defaultColDef={defaultColDef}
        isLoading={isLoadingDocuments}
        setRowData={setRowData}
      />
      <AddDocuments
        clinicId={clinic.clinicId}
        newDocumentOpen={newDocumentOpen}
        setNewDocumentOpen={setNewDocumentOpen}
      />
      <EditDocument
        clinicId={clinic.clinicId}
        editDocumentOpen={editDocumentOpen}
        setEditDocumentOpen={setEditDocumentOpen}
        selectedData={selectedData}
        setSelectedData={setSelectedData}
      />
      <DeleteDocument
        clinicId={clinic.clinicId}
        selectedData={selectedData}
        setSelectedData={setSelectedData}
        openDelete={openDelete}
        setOpenDelete={setOpenDelete}
      />
    </div>
  );
};

export default Documents;
