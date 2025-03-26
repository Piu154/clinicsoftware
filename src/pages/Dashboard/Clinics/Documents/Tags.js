import React, { useCallback, useEffect, useRef, useState } from "react";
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
import AddTags from "./AddTags";
import { fetchAddTag } from "../../../../redux/tagSlice/AddTagSlice";
import EditTag from "./EditTag";
import moment from "moment";

const Tags = ({ clinicId }) => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const { addTagData } = useSelector((state) => state.addTagSlices);
  const [editTagName, setEditTagName] = useState("");
  const [tagOpen, setNewTagtOpen] = useState(false);
  const { Documents, isLoadingDocuments } = useSelector(
    (state) => state.DocumentSlice
  );

  const [columnDefs] = useState([
    {
      headerName: "Tag Names",
      field: "tagName",
      width: 250,
      minWidth: 250,
      cellRenderer: function (params) {
        // console.log("params--------->", params);
        setEditTagName(params.value);
        return <p className="mb-0">{params.value}</p>;
      },
    },
    {
      headerName: "Created By",
      field: "createdBy",
      width: 150,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="mb-0">{params?.value}</p>;
      },
    },
    {
      headerName: "Created On",
      field: "createdOn",
      width: 150,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="mb-0">
            {moment(params?.value).format("MM-DD-YYYY h:mm A")}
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
    minWidth: 100,
  };

  const onBtnExport = useCallback(() => {
    const params = {
      fileName: `Tag.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchTags = useCallback(() => {
    dispatch(fetchAddTag(clinicId));
  }, [dispatch, clinicId]);

  useEffect(() => {
    fetchTags();
  }, [fetchTags]);
  useEffect(() => {
    setRowData(addTagData);
  }, [addTagData]);
  return (
    <div>
      <div
        className="my-3"
        style={{ display: "flex", justifyContent: "space-between" }}
      >
        <Button
          className="ne_btn ne_btn_primary"
          onClick={() => setNewTagtOpen(true)}
        >
          Add Tag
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
      <AddTags
        clinicId={clinicId}
        newTagOpen={tagOpen}
        setNewTagOpen={setNewTagtOpen}
        refreshTags={fetchTags}
      />
    </div>
  );
};

export default Tags;
