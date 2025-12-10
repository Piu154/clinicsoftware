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
import { MdDeleteForever, MdHelp } from "react-icons/md";
import { toast } from "react-toastify";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";
import DeleteTag from "./DeleteTagModal";
import MasterTagHelp from "./MastertagHelp";
import { audittrial } from "../../redux/AudittrailSlice/AudittrailSlice";
const MasterTags = () => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const [clinicTypeFilter, setClinicTypeFilter] = useState("");

  const { addTagData, isLoadingAddTag } = useSelector(
    (state) => state.addTagSlices
  );
  const [loading, setLoading] = useState(false);
  const [tagOpen, setNewTagtOpen] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [modifyId, setModifyId] = useState(null);
  const [editModal, setEditModal] = useState(false);
  const { clinics } = useSelector((state) => state.clinics);
  const { clinicId, inputFields, setInputFields, startDate, endDate } =
    useContext(Context);
  const [selectedClinic, setSelectedClinic] = useState(inputFields);
  const { authData } = useSelector((state) => state.OtpSlices);
  const [editTagShow, setEditTagShow] = useState();
  const [removeTagShow, setRemoveTagShow] = useState();
  const [addTagShow, setAddTagShow] = useState();
  const [statusSelect, setStatusSelect] = useState("Active");
  const [alternateModal, setAlternateModalVisible] = useState(false);
  const [tags, setTags] = useState();
  const [showHelpModal, setShowHelpModal] = useState(false);
  // console.log("authData", authData);
  const geteditTagShow = () => {
    const matchSendFormUrl = authData.includes("/dashboard/Tags/Edit");
    setEditTagShow(matchSendFormUrl);
  };
  const getremoveTagShow = () => {
    const matchSendFormUrl = authData.includes("/dashboard/Tags/Remove");
    console.log("matchSendFormUrl", matchSendFormUrl);
    setRemoveTagShow(matchSendFormUrl);
  };
  const handleSubmit = (tag) => {
    setAlternateModalVisible(true);
    setTags(tag);
  };

  const addditTagShow = () => {
    const matchSendFormUrl = authData.includes("/dashboard/Tags/Create");
    setAddTagShow(matchSendFormUrl);
  };

  useEffect(() => {
    geteditTagShow();
    addditTagShow();
    getremoveTagShow();
  }, []);

  const handleEditTags = (params) => {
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

    if (value === 0) {
      dispatch(fetchAddTag({ clinicId: 0, Inactive: true }));
    } else {
      dispatch(fetchAddTag({ clinicId: value, Inactive: true }));
    }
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

  // Function to handle column visibility - ADDED THIS MISSING FUNCTION
  const handleColumnVisibility = useCallback(() => {
    if (!gridRef.current?.columnApi) return;

    // Show clinic name column only when "All Clinics" is selected (value = 0)
    if (selectedClinic === 0) {
      gridRef.current.columnApi.setColumnVisible("clinicName", true);
    } else {
      gridRef.current.columnApi.setColumnVisible("clinicName", false);
    }
  }, [selectedClinic]);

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

    let filteredData = [];
    if (selectedClinic === 0) {
      // All clinics
      filteredData = [...addTagData];
    } else if (selectedClinic === -1) {
      // No clinic → only global tags
      filteredData = [...glTag];
    } else {
      const clinicTag = addTagData?.filter(
        (el) => el?.clinicId === selectedClinic
      );
      filteredData = [...clinicTag, ...glTag];
    }

    // 🔹 Apply Status filter
    if (statusSelect === "Active") {
      filteredData = filteredData.filter((el) => el?.isActive);
    } else if (statusSelect === "Inactive") {
      filteredData = filteredData.filter((el) => !el?.isActive);
    }

    if (clinicTypeFilter === "GL") {
      filteredData = filteredData.filter((el) => el?.clinicId === 0);
    } else if (clinicTypeFilter === "CL") {
      filteredData = filteredData.filter((el) => el?.clinicId !== 0);
    }

    filteredData.sort((a, b) =>
      a.tagName.localeCompare(b.tagName, undefined, { sensitivity: "base" })
    );

    setRowData(filteredData);
  }, [addTagData, selectedClinic, statusSelect, clinicTypeFilter]);

  // ✅ Use columnApi for column visibility and call handleColumnVisibility
  useEffect(() => {
    handleColumnVisibility();
  }, [handleColumnVisibility]);

  const [columnDefs] = useState([
    {
      headerName: "Tag Names",
      field: "tagName",
      width: 180,
      minWidth: 180,
      cellRenderer: (params) => <p className="mb-0">{params?.value}</p>,
    },
    {
      headerName: "Clinic Name",
      field: "clinicName",
      width: 400,
      minWidth: 400,
      cellRenderer: (params) => <p className="mb-0">{params?.value}</p>,
    },
    {
      headerName: "Created By",
      field: "createdBy",
      width: 90,
      minWidth: 90,
      cellRenderer: (params) => <p className="mb-0">{params?.value}</p>,
    },
    {
      headerName: "Created On",
      field: "createdOn",
      width: 150,
      minWidth: 150,
      cellRenderer: (params) => (
        <p className="mb-0">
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
      sortable: false,
      width: 160,
      minWidth: 160,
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
            {/* Edit Tag */}
            {params?.context?.editTagShow && (
              <Tooltip placement="top" title="Edit Tag">
                <BiEditAlt
                  className="mx-2 edit_btn"
                  style={{ fontSize: "1.6rem", cursor: "pointer" }}
                  onClick={() => handleEditTags(params.data)}
                />
              </Tooltip>
            )}

            {/* GL / CL label */}
            <span style={clinicStyle}>{clinicType}</span>

            {/* Delete Tag */}
            {params?.context?.removeTagShow && (
              <Tooltip placement="top" title="Delete Tag">
                <MdDeleteForever
                  className="mx-2 edit_btn"
                  style={{ fontSize: "1.6rem", cursor: "pointer" }}
                  onClick={() => handleSubmit(params.data)}
                />
              </Tooltip>
            )}
          </div>
        );
      },
    },
  ]);

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Master Tags Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `Tag.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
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
  const handleMerge = async (e) => {
    e.preventDefault();

    //https://api.dentalbookingonline.com/api/clinic/MergeTags

    setLoading(true);
    // setIsSubmitting(true);
    try {
      const response = await axiosInstance.post(
        `/api/clinic/MergeTags`
        // finalValues
      );
      // console.log("response", response);
      if (response?.data?.status?.isSuccess) {
        toast.success("Tags Merged Successfully", {
          position: "top-right",
        });

        // setChartNumber("");
      } else {
        toast.error("Failed to Merge Tags", { position: "top-right" });
      }
    } catch (err) {
      console.log("err", err);
      toast.error("Something went wrong", { position: "top-right" });
    } finally {
      setLoading(false);
    }
  };
  return (
    <div>
      <div className="my-3">
        {/* First Row on mobile: Add Tag + Export */}
        <div className="d-flex d-md-none justify-content-between align-items-center mb-3">
          {addTagShow && (
            <Button
              className="ne_btn ne_btn_primary tag_add_button"
              onClick={() => setNewTagtOpen(true)}
            >
              Add Tag
            </Button>
          )}

          {rowData && rowData.length > 0 && (
            <Button
              onClick={onBtnExport}
              className="exportBtn d-flex align-items-center tag_add_export_button"
            >
              Export
              <FaFileDownload className="mx-1" />
            </Button>
          )}
        </div>

        {/* Desktop Row: Add Tag + Select + Export */}
        <div className="d-none d-md-flex align-items-center mb-3 gap-3">
          {addTagShow && (
            <Button
              className="ne_btn ne_btn_primary"
              onClick={() => setNewTagtOpen(true)}
            >
              Add Tag
            </Button>
          )}
          {/* Status beside Add Tag */}
          <Form.Group className="d-flex align-items-center gap-2">
            <Form.Label className="mb-0">Status</Form.Label>
            <Select
              value={statusSelect}
              style={{ width: 100 }}
              onChange={(value) => setStatusSelect(value)}
              options={[
                { value: "", label: "All" },
                { value: "Active", label: "Active" },
                { value: "Inactive", label: "Inactive" },
              ]}
            />
          </Form.Group>
          <Form.Group className="d-flex align-items-center gap-2">
            <Form.Label className="mb-0">Tag label</Form.Label>
            <Select
              value={clinicTypeFilter}
              style={{ width: 100 }}
              onChange={(value) => setClinicTypeFilter(value)}
              options={[
                { value: "", label: "All" },
                { value: "CL", label: "CL" },
                { value: "GL", label: "GL" },
              ]}
            />
          </Form.Group>
          <div className="btn-group">
            <button
              className="ne_btn ne_btn_primary"
              onClick={(e) => handleMerge(e)}
              disabled={loading} // disable while merging
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  />
                  Merging...
                </>
              ) : (
                "Merge Tags"
              )}
            </button>

            <button
              className="ne_btn ne_btn_icon"
              onClick={() => setShowHelpModal(true)}
              disabled={loading} // optional: block help while merging
            >
              <MdHelp size={18} />
            </button>
          </div>

          {/* Rest of controls */}
          <div className="d-flex align-items-center gap-3 ms-auto">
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

        {/* Select Clinic for mobile only */}
        <div className="d-md-none mb-3">
          <Form.Group>
            <Form.Label>Select Clinic</Form.Label>
            <Select
              defaultValue={inputFields}
              value={selectedClinic}
              style={{ width: "100%" }}
              onChange={handleChange}
              options={options}
              dropdownClassName="custom-dropdown"
              dropdownStyle={{ width: "210px" }}
              popupMatchSelectWidth={false}
            />
          </Form.Group>
        </div>
      </div>

      <Grid
        columnDefs={columnDefs}
        rowData={rowData}
        gridRef={gridRef}
        defaultColDef={defaultColDef}
        setRowData={setRowData}
        context={{
          editTagShow,
          removeTagShow, // 👈 add this
          addTagShow, // 👈 and this if needed
        }}
        isLoading={isLoadingAddTag}
        onGridReady={(params) => {
          gridRef.current = {
            api: params.api,
            columnApi: params.columnApi,
          };
          // Set initial column visibility after grid is ready
          handleColumnVisibility();
        }}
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
      <DeleteTag
        alternateModal={alternateModal}
        setAlternateModalVisible={setAlternateModalVisible}
        tags={tags}
      />
      <MasterTagHelp
        show={showHelpModal}
        onClose={() => setShowHelpModal(false)}
      />
    </div>
  );
};

export default MasterTags;
