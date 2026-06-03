import { AgGridReact } from "ag-grid-react";
import React, {
  useCallback,
  useContext,
  useState,
  useRef,
  useEffect,
  useMemo,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import { BiEditAlt } from "react-icons/bi";
import { Tooltip, Select } from "antd";
import { FaFileDownload } from "react-icons/fa";
import { Button } from "react-bootstrap";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import { fetchEmail } from "../../../redux/emailSlice/emailSlice";
import { fetchAllClinics } from "../../../redux/clinicsSlice/ClinicsSlice";

const EmailTemplate = () => {
  const [selectedClinic, setSelectedClinic] = useState(0);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const gridRef = useRef();
  const { getAllClinics } = useSelector((state) => state.clinics);
  const [rowData, setRowData] = useState([]);
  const [accessSmsEdit, setAccessSmsEdit] = useState(false);
  const { authData } = useSelector((state) => state.OtpSlices);
  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);
  // const { authData } = useSelector((state) => state.OtpSlices);

  const getPaymentDetailsView = () => {
    const matchSmsEditUrl = authData.includes("/dashboard/SMSTemplate/Edit");
    setAccessSmsEdit(matchSmsEditUrl);
  };
  const permissions = useMemo(() => {
    if (!authData || !Array.isArray(authData)) {
      return {
        accessCreate: false,
        accessEdit: false,
        accessUserAudit: false,
      };
    }

    const perms = {
      accessCreate: authData.includes("/dashboard/Email-Templates/Create"),
      accessEdit: authData.includes("/dashboard/Email-Templates/Edit"),
      // accessUserAudit: authData.includes("/dashboard/UserAudit"),
    };

    return perms;
  }, [authData]);
  const shouldShowActionsColumn =
    permissions.accessCreate || permissions.accessEdit;
  useEffect(() => {
    dispatch(fetchAllClinics(true));
  }, []);

  const { email, isLoadingemail } = useSelector(
    (state) => state.emailFormatSlices,
  );

  useEffect(() => {
    dispatch(fetchEmail());
    getPaymentDetailsView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clinicOptions = [
    { value: 0, label: "All Clinics" },
    ...(getAllClinics || []).map((clinic) => ({
      value: clinic.id,
      label: clinic.clinicName,
    })),
  ];

  const clinicMap = (getAllClinics || []).reduce((acc, clinic) => {
    acc[clinic.id] = clinic.clinicName;
    return acc;
  }, {});

  useEffect(() => {
    const allTemplates = email?.data || [];
    let filtered = allTemplates;
    if (selectedClinic !== 0) {
      filtered = allTemplates.filter((row) =>
        row.clinicIds?.includes(selectedClinic),
      );
    }
    const rows = filtered.map((row) => ({
      ...row,
      clinicNames: (row.clinicIds || [])
        .map((id) => clinicMap[id] || `ID:${id}`)
        .join(", "),
    }));
    setRowData(rows);
  }, [email, getAllClinics, selectedClinic]);

  // ── Navigate to Add page ──
  const handleAddClick = () => {
    navigate("/dashboard/Email-Templates/AddEditEmailTemplate");
  };

  // ── Navigate to Edit page, passing row data via router state ──
  const handleEditClick = (params) => {
    navigate("/dashboard/Email-Templates/AddEditEmailTemplate", {
      state: { editData: params.data },
    });
  };

  const handleClinicFilter = (value) => {
    setSelectedClinic(value);
    const allTemplates = email?.data || [];
    const filtered =
      value === 0
        ? allTemplates
        : allTemplates.filter((row) => row.clinicIds?.includes(value));
    setRowData(
      filtered.map((row) => ({
        ...row,
        clinicNames: (row.clinicIds || [])
          .map((id) => clinicMap[id] || `ID:${id}`)
          .join(", "),
      })),
    );
  };

  const [columnDefs] = useState([
    {
      headerName: "Template Name",
      field: "templateName",
      minWidth: 220,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors head_td">{params.value}</p>;
      },
    },
    {
      headerName: "Subject",
      field: "subject",
      width: 250,
      minWidth: 250,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors head_td">{params.value}</p>;
      },
    },
    {
      headerName: "Template Message",
      field: "templateBody",
      width: 500,
      minWidth: 550,
      cellRenderer: function (params) {
        return (
          <p
            className="cursors"
            style={{ whiteSpace: "pre-wrap", lineHeight: "1.5" }}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Locations",
      field: "clinicNames",
      width: 380,
      minWidth: 380,
      cellRenderer: function (params) {
        return (
          <p
            className="cursors"
            style={{ whiteSpace: "normal", lineHeight: "1.4" }}
          >
            {params.value || "—"}
          </p>
        );
      },
    },
    {
      headerName: "Actions",
      field: "",
      width: 100,
      minWidth: 100,
      sortable: false,
      filter: false,
      floatingFilter: false,
      cellRenderer: function (params) {
        if (!params.context?.accessSmsEdit) return null;
        return (
          <div className="d-flex align-items-center mt-2 actions_ag_grid">
            {permissions.accessEdit && (
              <Tooltip placement="right" title="Edit Template">
                <BiEditAlt
                  className="mx-2 edit_btn"
                  onClick={() => params.context.handleEditClick(params)}
                  style={{ fontSize: "1.4rem", cursor: "pointer" }}
                />
              </Tooltip>
            )}
          </div>
        );
      },
    },
  ]);

  const gridOptions = {
    defaultColDef: {
      filter: true,
      flex: 1,
      minWidth: 150,
      resizable: true,
      sortable: true,
      floatingFilter: true,
      autoHeight: true,
      wrapText: true,
    },
    context: { handleEditClick, accessSmsEdit },
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Email Templates Excel exported : ${startDate} to ${endDate}`,
      }),
    );
    const params = { fileName: `${inputFieldsValue} Email Templates.csv` };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <div className="d-flex gap_class">
        {permissions.accessCreate && (
          <Button onClick={handleAddClick}>Add</Button>
        )}
        <h5 className="m-0" style={{ color: "#6C757D" }}>
          Email Templates
        </h5>
      </div>

      <div className="d-flex justify-content-end align-items-center gap-3 mb-2">
        <span className="form_select">Select Clinic</span>
        <Select
          value={selectedClinic}
          style={{ width: 260 }}
          onChange={handleClinicFilter}
          options={clinicOptions}
          className="custom_dropdown"
        />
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

      {isLoadingemail ? (
        <div className="mt-2" style={{ height: "80vh", width: "100%" }}>
          <Skeleton
            count={15}
            style={{ height: "2rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        </div>
      ) : (
        <div
          className="ag-theme-alpine mt-3"
          style={{ height: "100vh", width: "100%" }}
        >
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            animateRows={true}
            rowSelection="multiple"
            enableBrowserTooltips={true}
            pagination={true}
            paginationPageSize={50}
            debounceVerticalScrollbar={true}
            gridOptions={gridOptions}
          />
        </div>
      )}
    </>
  );
};

export default EmailTemplate;
