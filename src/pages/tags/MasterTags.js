import React, {
  use,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useDispatch, useSelector } from "react-redux";

import Grid from "../../components/common/ModalGrid";
import { FaFileDownload } from "react-icons/fa";
import { Button, Col, Form, Row } from "react-bootstrap";
import { fetchAddTag } from "../../redux/tagSlice/AddTagSlice";
import AddTags from "../Dashboard/Clinics/Documents/AddTags";
import moment from "moment";
import { Select, Tooltip } from "antd";
import { BiEditAlt } from "react-icons/bi";
import EditTags from "../Dashboard/Clinics/Documents/EditTags";
import { Context } from "../../components/common/AppCentralisedDataStore";
import MasterAddTag from "../Dashboard/Clinics/Documents/MasterAddAtg";

const MasterTags = () => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const { addTagData } = useSelector((state) => state.addTagSlices);
  const [tagOpen, setNewTagtOpen] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [modifyId, setModifyId] = useState(null);
  const [editModal, setEditModal] = useState(false);
  const { clinics } = useSelector((state) => state.clinics);
  const { clinicId, inputFields, setInputFields } = useContext(Context);
  const [selectedClinic, setSelectedClinic] = useState(inputFields);
  // console.log("inputFields", inputFields);
  // // console.log("clinics", clinics);
  // console.log("addTagData", addTagData);
  const handleEditTags = (params) => {
    // console.log("params", params);
    setShowEdit(true);
    setModifyId(params);
  };
  const options = [
    {
      value: 0,
      label: "All Clinics",
    },
    {
      value: -1,
      label: "No Clinics",
    },
    ...(clinics?.map((el) => ({
      value: el?.id,
      label: el?.clinicName,
    })) || []),
  ];
  useEffect(() => {
    if (!inputFields) return;

    const selectedClinicObj = clinics.find((el) => el?.id === inputFields);

    if (selectedClinicObj) {
      setSelectedClinic(selectedClinicObj.id);
    }
  }, [inputFields, clinics]);

  const handleChange = (value) => {
    setSelectedClinic(value);
  };
  const fetchTags = useCallback(() => {
    dispatch(
      fetchAddTag({
        clinicId: 0,
        Inactive: true,
      })
    ).then((res) => {
      // console.log("Fetch result:", res);
    });
  }, []);

  useEffect(() => {
    fetchTags();
  }, [fetchTags]);
  useEffect(() => {
    setRowData(addTagData);
  }, [addTagData]);

  useEffect(() => {
    if (!Array.isArray(addTagData)) {
      setRowData([]);
      return;
    }

    const glTag = addTagData?.filter((el) => el?.clinicId === 0);

    if (selectedClinic === 0) {
      // All clinics: show everything
      setRowData([...addTagData]);
    } else if (selectedClinic === -1) {
      // No clinic: show only global (GL) tags
      setRowData([...glTag]);
    } else {
      const clinicTag = addTagData?.filter(
        (el) => el?.clinicId === selectedClinic
      );
      setRowData([...clinicTag, ...glTag]);
    }
  }, [addTagData, selectedClinic]);

  // console.log("rowData", rowData);
  const [columnDefs] = useState([
    {
      headerName: "Tag Names",
      field: "tagName",
      width: 150,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="mb-0">{params?.value}</p>;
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

      cellRenderer: (params) => {
        return (
          <div>
            <span
              className={`${
                params?.value === "Active" ? "is_active" : "in_active"
              }`}
            >
              {params?.value}
            </span>
          </div>
        );
      },
    },

    {
      headerName: "Actions",
      field: "",
      filter: false,
      sortable: false,
      cellRenderer: (params) => {
        const isGL = params?.data?.clinicId === 0;
        const clinicType = isGL ? "(GL)" : "(CL)";
        const clinicStyle = {
          fontWeight: "bold",
          marginLeft: "6px",
          color: isGL ? "#777" : "#aaa",
        };

        return (
          <div className="d-flex align-items-center">
            <BiEditAlt
              className="mx-2 edit_btn"
              style={{ fontSize: "1.6rem", cursor: "pointer" }}
              onClick={() => handleEditTags(params?.data)}
            />
            <span style={clinicStyle}>{clinicType}</span>
          </div>
        );
      },
    },
  ]);

  const onBtnExport = useCallback(() => {
    const params = {
      fileName: `Tag.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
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

  return (
    <div>
      <div className="my-3 d-flex justify-content-between align-items-center">
        <Button
          className="ne_btn ne_btn_primary"
          onClick={() => setNewTagtOpen(true)}
        >
          Add Tag
        </Button>

        <div className="d-flex align-items-center gap-3">
          {/* Clinic Selection Dropdown */}
          <div>
            <Form.Group>
              <Form.Label style={{ marginRight: "9px" }}>
                Select Clinic
              </Form.Label>
              <Select
                defaultValue={inputFields}
                value={selectedClinic}
                style={{ width: "310px" }}
                onChange={handleChange}
                options={options}
                dropdownClassName="custom-dropdown"
                dropdownStyle={{ width: "210px" }}
                popupMatchSelectWidth={false}
              />
            </Form.Group>
          </div>

          {/* Fixed space for Export Button */}
          <div style={{ minWidth: "120px", textAlign: "center" }}>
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
      </div>

      <Grid
        columnDefs={columnDefs}
        rowData={rowData}
        gridRef={gridRef}
        defaultColDef={defaultColDef}
        setRowData={setRowData}
      />

      <MasterAddTag
        clinicId={0}
        newTagOpen={tagOpen}
        setNewTagOpen={setNewTagtOpen}
        // refreshTags={fetchTags}
      />
      <EditTags
        showEdit={showEdit}
        setShowEdit={setShowEdit}
        setModifyId={setModifyId}
        modifyId={modifyId}
        // refreshTags={fetchTags}
      />
    </div>
  );
};

export default MasterTags;
