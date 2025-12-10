import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { AiOutlineDelete } from "react-icons/ai";
import { Button, Col, Row } from "react-bootstrap";
import Skeleton from "react-loading-skeleton";
import { fetchClinicFormsForClinics } from "../../../../redux/clinicsSlice/ClinicsSlice";
import AddForm from "./AddForm";
import EditForm from "./EditForm";
import { BiEditAlt } from "react-icons/bi";
import Grid from "../../../../components/common/ModalGrid";
import { Tooltip } from "antd";
import { FaFileDownload } from "react-icons/fa";
import DeleteForms from "./DeleteForms";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";
import { Context } from "../../../../components/common/AppCentralisedDataStore";

const ClinicFormsClinics = ({ showEdit, clinicId }) => {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const dispatch = useDispatch();
  const [openDelete, setOpenDelete] = useState(false);
  const [newFormOpen, setNewFormOpen] = useState(false);
  const [editFormOpen, setEditFormOpen] = useState(false);
  const [selectedData, setSelectedData] = useState({});
  // const [loading, setLoading] = useState({});
  const { ClinicFormsForClinics, isLoadingClinicFormsForClinics } = useSelector(
    (state) => state.clinics
  );
  const { inputFields, startDate, endDate } = useContext(Context);
  // console.log('clinicId', clinicId)
  useEffect(() => {
    if (showEdit) {
      dispatch(fetchClinicFormsForClinics(clinicId?.id));
    }
  }, [showEdit, clinicId?.id]); // Added dispatch and clinicId as dependencies

  useEffect(() => {
    if (ClinicFormsForClinics?.status?.isSuccess === true) {
      // Initialize formData as an array of objects, each containing necessary fields
      const initialFormData = ClinicFormsForClinics.data?.map((item) => ({
        id: item.id, // Include the ID if you need to reference it later
        formName: item.formName,
        formUrl: item.formUrl,
        docName: item.docName,
        docId: item.docId,
        // Include any other fields you need here
      }));
      setRowData(initialFormData); // Make sure your state is named appropriately (e.g., setFormData)
    } else {
      setRowData([]);
    }
  }, [ClinicFormsForClinics]);

  const [columnDefs] = useState([
    {
      headerName: "Form Name",
      field: "formName",
      width: 200,
      minWidth: 200,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps ag_provider_name_cell">{params.value}</p>
        );
      },
    },
    {
      headerName: "Form Url",
      field: "formUrl",
      width: 500,
      minWidth: 500,
      cellRenderer: function (params) {
        return <p className=" ag_provider_name_cell">{params.value}</p>;
      },
    },
    {
      headerName: "Doc Category",
      field: "docName",
      width: 200,
      minWidth: 200,
      cellRenderer: function (params) {
        return <p className="ag_provider_name_cell">{params.value}</p>;
      },
    },
    {
      headerName: "Actions",
      width: 200,
      minWidth: 200,
      filter: false,
      cellRenderer: function (params) {
        return (
          <div className="d-flex justify-content-between align-items-center p-1 actions_ag_grid">
            <Tooltip placement="top" title="Edit">
              <BiEditAlt
                className="edit_btn"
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
            <Tooltip placement="top" title="View Sample">
              <Button className="border border-white rounded bg-white shadow">
                <img
                  onClick={() => handleLinkClick(params.data.formUrl)}
                  src="https://admin.formstack.com/images/formstack-forms.svg"
                  alt="a"
                  style={{ width: "4rem" }}
                />
              </Button>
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
  };
  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Clinic Forms Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${clinicId.clinicName} Forms.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [clinicId.clinicName]);

  const handleLinkClick = (link) => {
    // Open the link in a new tab
    window.open(link, "_blank");
  };

  const handleUpdateClick = (form) => {
    setSelectedData(form);
    setEditFormOpen(true);
  };

  return (
    <div>
      <Row className="p-2">
        <Col>
          <Button
            style={{
              width: "6.5rem",
              position: "absolute",
              top: "0.85rem",
              right: "62rem",
            }}
            className="ne_btn ne_btn_primary"
            onClick={() => setNewFormOpen(true)}
          >
            Add Form
          </Button>
        </Col>
      </Row>
      {isLoadingClinicFormsForClinics ? (
        <div className="p-2" style={{ height: "20vh", width: "100%" }}>
          <Skeleton
            count={4}
            style={{ height: "2rem", top: "2rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        </div>
      ) : (
        <div className="">
          <div className="d-flex justify-content-end">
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
            // onGridReady={onGridReady}
            columnDefs={columnDefs}
            rowData={rowData}
            gridRef={gridRef}
            defaultColDef={defaultColDef}
            isLoading={isLoadingClinicFormsForClinics}
            setRowData={setRowData}
          />
        </div>
      )}
      <DeleteForms
        openDelete={openDelete}
        setOpenDelete={setOpenDelete}
        clinicId={clinicId?.id}
        selectedData={selectedData}
        setSelectedData={setSelectedData}
      />
      <EditForm
        editFormOpen={editFormOpen}
        setEditFormOpen={setEditFormOpen}
        clinicId={clinicId?.id}
        selectedData={selectedData}
        setSelectedData={setSelectedData}
      />
      <AddForm
        newFormOpen={newFormOpen}
        setNewFormOpen={setNewFormOpen}
        clinicId={clinicId?.id}
      />
    </div>
  );
};

export default ClinicFormsClinics;
