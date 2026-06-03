import React, {
  useState,
  useRef,
  useCallback,
  useContext,
  useEffect,
} from "react";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import Grid from "../../../components/common/ModalGrid";

import moment from "moment";
import { Button, Form } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTreatmentCoOrdinator,
  getPatientTCC,
  getPatientTreatmentCoordinators,
  submitTCC,
  submitTreatmentCoordinators,
  TCC,
} from "../../../redux/TreateMentCoOrdinatorSlice/TreatMentCoOrdinatorSlice";
import { object } from "yup";
import { toast } from "react-toastify";
import { Loader } from "../../../UI/Loader/Loader";
import SearchPatientOverview from "../../../components/PatientOverviews/SearchPatientOverview";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import { Switch, Tooltip } from "antd";

const TraetmentCoordinator = () => {
  const [showCollection, setShowCollection] = useState(false);
  const [loading, setLoading] = useState(false);
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const [roles, setRoles] = useState({});
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const [value, setValue] = useState({});
  const { authData } = useSelector((state) => state.OtpSlices);
  const [tCCChange, setTccChnage] = useState();
  const [activeTab, setActiveTab] = useState("Tab3");
  const {
    TCCData,
    isLoadingTCCData,
    patientTCC,
    isLoadingPatientTreatmentCoordinators,
    submitTreatmentCoordinatorsLoading,
  } = useSelector((state) => state.TreatMentCoOrdinatorSlices);
  const { inputFields, startDate, endDate, setPatientInputFields } =
    useContext(Context);
  // console.log("TCCData", TCCData);
  useEffect(() => {
    dispatch(getPatientTCC(inputFields));
  }, [inputFields]);
  const isMobile = window.innerWidth <= 768;
  useEffect(() => {
    setRowData(TCCData);
  }, [TCCData]);
  const getTCCAssign = () => {
    const matchSendFormUrl = authData.includes(
      "/dashboard/Treatment-Coordinator/Assign Treatment-Coordinator",
    );

    setTccChnage(matchSendFormUrl);
  };
  useEffect(() => {
    dispatch(
      TCC({
        startDate,
        endDate,
        id: inputFields,
        showCollection,
      }),
    );
  }, [startDate, endDate, inputFields, showCollection]);
  useEffect(() => {
    getTCCAssign();
  }, []);
  const handleRoleChange = (empId, newRoleId) => {
    setLoading(true);
    const emp = TCCData.find((e) => e.id === empId);
    if (emp) {
      const newValues = {
        PatNum: emp.patnum,
        AptNum: emp.aptnum,
        AptDate: emp.aptdatetime,
        EmpId: Number(newRoleId),
        Plan: emp.planName,
        clinicid: emp.clinicid,
        TreatPlanNum: emp.id,
      };
      dispatch(submitTCC(newValues))
        .unwrap()
        .then(() => {
          setLoading(false);
          toast.success("Treatment Coordinators changed successfully!", {
            position: "top-right",
          });
          setRoles((prev) => ({
            ...prev,
            [empId]: newRoleId,
          }));
        })
        .catch((error) => {
          toast.error("Something is wrong.", {
            position: "top-right",
          });
          console.log(error);
          setLoading(false);
          // setRoles((prev) => ({
          //   ...prev,
          //   [empId]: newRoleId,
          // }));
        });
    }
  };

  const showModal = (data) => {
    // console.log("data", data);
    setSearchPatientOverviewModal(true);
    setPatientInputFields(data?.patientid || data?.id);
    setActiveTab("Tab3");
  };

  const columnDefs = [
    {
      headerName: "Patient Name",
      field: "patientName",
      floatingFilter: true,
      filter: true,
      width: isMobile ? 150 : 180,
      minWidth: isMobile ? 150 : 180,

      cellRenderer: function (params) {
        return (
          <p
            onClick={() => showModal(params.data)}
            className="ag_grid_caps cursors head_td "
          >
            <div>{params.value}</div>
          </p>
        );
      },
    },
    {
      headerName: "Appt Date",
      field: "aptdatetime",
      width: 180,
      floatingFilter: false,
      filter: false,
      width: isMobile ? 150 : 180,
      minWidth: isMobile ? 150 : 180,

      cellRenderer: (params) => {
        if (params.node.rowPinned) return "";

        return moment(params.value).format("MM/DD/YYYY");
      },
    },
    {
      headerName: "Treatment Plan Name",
      field: "planName",
      floatingFilter: false,
      filter: false,
      hide: showCollection,
      width: isMobile ? 250 : 600,
      minWidth: isMobile ? 250 : 460,

      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors head_td ">{params.value}</p>;
      },
    },
    {
      headerName: "Treatment Co-ordinator",
      field: "treatmentCoordinator",
      floatingFilter: false,
      filter: false,
      width: isMobile ? 200 : 300,
      minWidth: isMobile ? 200 : 300,

      cellRenderer: (params) => {
        if (params.node.rowPinned) {
          return "";
        }

        return (
          <div style={{ display: "flex", alignItems: "center" }}>
            {params?.context?.tCCChange && (
              <Form.Select
                value={roles[params.data.id] || params.data.tid}
                onChange={(e) => {
                  const newRoleId = e.target.value;
                  handleRoleChange(params.data.id, newRoleId);
                }}
                className="custom-select"
                style={{ width: "230px", backgroundColor: "#fff" }}
              >
                <option value={0}>Select</option>
                {patientTCC?.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.employeeName}
                  </option>
                ))}
              </Form.Select>
            )}
          </div>
        );
      },
    },
    {
      headerName: "Collections",
      field: showCollection ? "amount" : "collections",
      floatingFilter: false,
      filter: false,

      width: isMobile ? 200 : 600,
      minWidth: isMobile ? 200 : 460,

      cellRenderer: function (params) {
        const value = params.value || 0;

        return (
          <p className="ag_grid_caps head_td">
            {Number(value).toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        );
      },
    },
  ];
  const totalRow = (api, data) => {
    const collectionField = showCollection ? "amount" : "collections";

    const totalCollections = data.reduce(
      (sum, row) => sum + (Number(row[collectionField]) || 0),
      0,
    );

    api.setPinnedBottomRowData([
      {
        patientName: "TOTAL",
        aptdatetime: "",
        planName: "",
        treatmentCoordinator: "",
        [collectionField]: totalCollections,
      },
    ]);
  };
  useEffect(() => {
    if (gridRef.current?.api && rowData.length > 0) {
      totalRow(gridRef.current.api, rowData);
    }
  }, [rowData, showCollection]);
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
    setRowData(TCCData);

    if (TCCData?.length) {
      totalRow(params.api, TCCData);
    }
  };
  const gridOptions = {
    getRowStyle: (params) => {
      if (params.node.rowPinned) {
        return {
          fontWeight: 600,
          background: "rgb(209 209 209)",
          color: "black",
        };
      }
    },
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Treatment Co-ordinator Excel exported : ${startDate} to ${endDate}`,
      }),
    );
    const params = {
      fileName: "TreatmentCoordinator.csv",
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, []);

  return (
    <div className="my-2">
      {loading ? (
        <div>
          <div
            className="w-100 d-flex justify-content-center align-items-center"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              backgroundColor: "rgba(0, 0, 0, 0.1)",
              zIndex: 1,
              width: "100%",
              height: "100vh",
            }}
          >
            <img
              className="loader"
              // src="/assets/img/spinner/Spinnerloader.svg"
              src="../../../assets/img/spinner/Spinnerloader.svg"
              alt="affordable-spinner"
              style={{
                marginLeft: "5rem",
                width: "80px",
                marginBottom: ``,
              }}
            />
          </div>
        </div>
      ) : null}
      <FilterDashboard showCollection={showCollection} />
      <div className="d-flex justify-content-between align-items-center mt-2">
        <span className="text-secondary url_show mb-0"></span>

        <div className="d-flex align-items-center gap-3">
          <div className="d-flex align-items-center gap-1">
            <span className="fw-semibold">
              {showCollection ? "Collections" : "Collections"}
            </span>

            <Tooltip placement="rightBottom">
              <Switch
                size="small"
                checked={showCollection}
                onChange={(checked) => setShowCollection(checked)}
                className="switch-btn"
              />
            </Tooltip>
          </div>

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
        onGridReady={onGridReady}
        columnDefs={columnDefs}
        rowData={rowData}
        gridRef={gridRef}
        defaultColDef={defaultColDef}
        isLoading={isLoadingTCCData}
        setRowData={setRowData}
        context={{ tCCChange }}
        gridOptions={gridOptions}
      />
      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        isOpd={false}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        // setOptionsPatients={setOptionsPatients}
      />
    </div>
  );
};

export default TraetmentCoordinator;
