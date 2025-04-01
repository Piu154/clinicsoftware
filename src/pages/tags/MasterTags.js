import React, { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Grid from "../../components/common/ModalGrid";
import { FaFileDownload } from "react-icons/fa";
import { Button, Col, Row } from "react-bootstrap";
import { fetchAddTag } from "../../redux/tagSlice/AddTagSlice";
import AddTags from "../Dashboard/Clinics/Documents/AddTags";
import moment from "moment";
import { Tooltip } from "antd";
import { BiEditAlt } from "react-icons/bi";

const MasterTags = ({ clinicId }) => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState("");
  const { addTagData } = useSelector((state) => state.addTagSlices);
  const [tagOpen, setNewTagtOpen] = useState(false);
  const [editModal, setEditModal] = useState(false);
  console.log("addTagData", addTagData);
  const fetchTags = useCallback(() => {
    dispatch(fetchAddTag(0));
  }, []);

  useEffect(() => {
    fetchTags();
  }, [fetchTags]);
  useEffect(() => {
    setRowData(addTagData);
  }, [addTagData]);

  const handleEditTags = () => {
    setEditModal(true);
  };

  const [columnDefs] = useState([
    {
      headerName: "Tag Names",
      field: "tagName",
      width: 150,
      minWidth: 150,
      cellRenderer: function (params) {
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
    {
      headerName: "Status",
      field: "",
      width: 150,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="mb-0"></p>;
      },
    },
    {
      headerName: "Actions",
      field: "",
      filter: false,
      sortable: false,
      cellRenderer: (params) => (
        <Tooltip placement="top" title="Edit Tags">
          <BiEditAlt
            className="mx-2 edit_btn"
            style={{ fontSize: "1.6rem", cursor: "pointer" }}
            onClick={() => handleEditTags(params.data)}
          />
        </Tooltip>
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

  const onBtnExport = useCallback(() => {
    const params = {
      fileName: `Tag.csv`, // Set your custom file name here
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
        // isLoading={isLoadingDocuments}
        setRowData={setRowData}
      />
      <AddTags
        clinicId={0}
        newTagOpen={tagOpen}
        setNewTagOpen={setNewTagtOpen}
        refreshTags={fetchTags}
      />
    </div>
  );
};

export default MasterTags;
