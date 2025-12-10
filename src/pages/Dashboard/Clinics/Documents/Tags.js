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
import { Button } from "react-bootstrap";
import { BiEditAlt } from "react-icons/bi";
import AddTags from "./AddTags";
import { fetchAddTag } from "../../../../redux/tagSlice/AddTagSlice";
import EditTags from "./EditTags";
import moment from "moment";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";
import { Context } from "../../../../components/common/AppCentralisedDataStore";

const Tags = ({ clinicId }) => {
  const { inputFields, startDate, endDate } = useContext(Context);
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const { addTagData } = useSelector((state) => state.addTagSlices);
  const [showEdit, setShowEdit] = useState(false);
  const [modifyId, setModifyId] = useState(null);
  const [tagOpen, setNewTagtOpen] = useState(false);
  const { isLoadingDocuments } = useSelector((state) => state.DocumentSlice);
  const { authData } = useSelector((state) => state.OtpSlices);
  const [addTagShow, setAddTagShow] = useState();

  const isMobile = window.innerWidth <= 768;
  const handleEditTags = (params) => {
    setShowEdit(true);
    setModifyId(params);
  };
  const addditTagShow = () => {
    const matchSendFormUrl = authData.includes("/dashboard/Tags/Create");
    setAddTagShow(matchSendFormUrl);
  };

  useEffect(() => {
    addditTagShow();
  }, []);
  const [columnDefs] = useState([
    {
      headerName: "Tag Names",
      field: "tagName",
      width: 250,
      minWidth: 250,
      cellRenderer: (params) => (
        <p className="mb-0 ag_provider_name_cell">{params.value}</p>
      ),
    },
    {
      headerName: "Created By",
      field: "createdBy",
      width: 150,
      minWidth: 150,
      cellRenderer: (params) => (
        <p className="mb-0 ag_provider_name_cell">{params?.value}</p>
      ),
    },
    {
      headerName: "Created On",
      field: "createdOn",
      width: 150,
      minWidth: 150,
      cellRenderer: (params) => (
        <p className="mb-0 ag_provider_name_cell">
          {moment(params?.value).format("MM-DD-YYYY h:mm A")}
        </p>
      ),
    },
    {
      headerName: "Status",
      field: "isActive",
      filter: "agTextColumnFilter",
      filterParams: {
        defaultOption: "startsWith",
      },
      width: 100,
      minWidth: 100,
      valueGetter: (params) => (params?.data?.isActive ? "Active" : "Inactive"),
      filterValueGetter: (params) =>
        params?.data?.isActive ? "Active" : "Inactive",
      cellRenderer: (params) => (
        <div>
          <span
            className={`${
              params?.value === "Active" ? "is_active" : "in_active"
            }`}
          >
            {params?.value}
          </span>
        </div>
      ),
    },
    {
      headerName: "Actions",
      field: "",
      filter: false,
      width: isMobile ? 200 : 100,
      minWidth: isMobile ? 200 : 100,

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
    minWidth: 200,
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Tag Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `Tag.csv`,
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, []);

  const fetchTags = useCallback(() => {
    dispatch(
      fetchAddTag({
        clinicId,
        Inactive: false,
      })
    );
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
        {addTagShow && (
          <Button
            className="ne_btn ne_btn_primary"
            onClick={() => setNewTagtOpen(true)}
          >
            Add Tag
          </Button>
        )}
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

      <EditTags
        showEdit={showEdit}
        setShowEdit={setShowEdit}
        setModifyId={setModifyId}
        modifyId={modifyId}
      />
    </div>
  );
};

export default Tags;
