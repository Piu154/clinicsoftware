import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useMemo,
} from "react";
import { Dropdown, Input, Menu } from "antd";
import { AgGridReact } from "ag-grid-react";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import SelectedPatientOverview from "../../../components/PatientOverviews/SelectedPatientOverview";
import { BsThreeDots } from "react-icons/bs";
import { FaFileDownload } from "react-icons/fa";
import Help from "../../../components/common/HelpMessage";
import { Button } from "react-bootstrap";
import Grid from "../../../components/common/ModalGrid";

const PatientSeen = () => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [searchText, setSearchText] = useState("");
  const [rowData, setRowData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);

  const { PatientSeenData } = useSelector((state) => state.PatientSeenSlices);
  // console.log("PatientSeenData", PatientSeenData);

  const {
    inputFieldsValue,
    inputFields,
    startDate,
    endDate,
    setPatientInputFields,
    isModalOpen,
    setIsModalOpen,
    msg,
    setMsg,
  } = useContext(Context);

  const [patientOverViewData, setPatientOverViewData] = useState(null);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);

  const patientsSeenHelpText = (
    <>
      <h5>Patients Seen – Help Guide</h5>
      <div style={{ marginTop: "4px" }}>
        <strong>Purpose:</strong> To track and understand patient traffic within
        a specified timeframe.
      </div>
      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <div style={{ marginTop: "4px" }}>
        The KPI is calculated by simply counting each unique patient that has
        been seen by the dental office during the selected time range. Each
        patient is counted only once, regardless of the number of visits they
        make.
      </div>
      <div style={{ marginTop: "8px" }}>
        <strong>For example:</strong>
      </div>
      <div style={{ marginTop: "4px" }}>
        If in the month of January, Patient A visits 3 times, and Patients B, C,
        and D visit 1 time each, the Number of Patients Seen is 4. Each patient
        is counted only once within the month.
      </div>
    </>
  );

  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };

  useEffect(() => {
    if (!inputFields) return;
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Details of patient seen on Doctor page for ${startDate} to ${endDate}`,
      })
    );
  }, [dispatch, startDate, endDate, inputFields]);

  /* ===================== GRID DATA ===================== */
  useEffect(() => {
    if (PatientSeenData?.data?.patients) {
      setRowData(PatientSeenData.data.patients);
      setFilteredData(PatientSeenData.data.patients);
    }
  }, [PatientSeenData]);

  /* ===================== SEARCH ===================== */
  const applySearch = useCallback((data, query) => {
    if (!query) return data;
    const q = query.toLowerCase().trim();
    return data.filter((row) => row?.name?.toLowerCase().includes(q));
  }, []);

  const onSearchChange = (e) => {
    const value = e.target.value;
    setSearchText(value);
    const filtered = applySearch(rowData, value);
    setFilteredData(filtered);
    setTimeout(() => {
      gridRef.current?.api?.paginationGoToFirstPage();
      if (gridRef.current?.api) {
        updatePinnedTotals(gridRef.current.api);
      }
    });
  };

  /* ===================== PATIENT OVERVIEW ===================== */
  const openPatientOverView = (params) => {
    const patientId = params?.data?.id;
    if (!patientId) return;
    setPatientOverViewData(patientId);
    setPatientInputFields(patientId);
    setPatientOverViewModal(true);
  };

  /* ===================== COLUMNS ===================== */
  const columnDefs = useMemo(
    () => [
      {
        headerName: "Patient",
        field: "name",
        width: 250,
        cellRenderer: (params) => (
          <p
            className="ag_grid_caps cursors head_td"
            onClick={() => openPatientOverView(params)}
          >
            {params.value}
          </p>
        ),
      },
      {
        headerName: "Services",
        field: "services",
        width: 180,
      },
      {
        headerName: "Next Appmnt",
        field: "nextAppt",
        width: 150,
        cellRenderer: (params) => {
          if (!params.value) return null;
          const date = moment(params.value);
          return date.isValid() ? date.format("MM-DD-YYYY") : null;
        },
      },
      {
        headerName: "Amount",
        field: "amount",
        width: 120,
        cellRenderer: (params) =>
          params.value?.toLocaleString("en-US", {
            style: "currency",
            currency: "USD",
          }),
      },
      {
        headerName: "Cell No.",
        field: "wirelessPhone",
        width: 180,
      },
      {
        headerName: "Home No.",
        field: "phoneNumber",
        width: 180,
      },
    ],
    []
  );

  /* ===================== PINNED TOTALS ===================== */
  const updatePinnedTotals = useCallback(
    (api) => {
      if (!api || !PatientSeenData?.data) return;

      const { totalAmount = 0, averageAmount = 0 } = PatientSeenData.data;

      api.setPinnedBottomRowData([
        {
          name: "TOTAL",
          amount: totalAmount,
        },
        {
          name: "AVERAGE",
          amount: Number(averageAmount.toFixed(2)),
        },
      ]);
    },
    [PatientSeenData]
  );

  useEffect(() => {
    if (gridRef.current?.api && PatientSeenData?.data) {
      updatePinnedTotals(gridRef.current.api);
    }
  }, [PatientSeenData, updatePinnedTotals]);

  /* ===================== GRID OPTIONS ===================== */
  const gridOptions = {
    groupTotalRow: "bottom",
    getRowStyle: (params) => {
      if (params.node.rowPinned) {
        return {
          fontWeight: 600,
          background: "rgb(209, 209, 209)",
          color: "black",
        };
      }
    },
  };

  const onGridReady = (params) => {
    updatePinnedTotals(params.api);
  };

  /* ===================== EXPORT ===================== */
  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Patient Seen Excel exported : ${startDate} to ${endDate}`,
      })
    );
    gridRef.current?.api.exportDataAsCsv({
      fileName: `${inputFieldsValue} Patient seen.csv`,
    });
  }, [dispatch, inputFields, startDate, endDate, inputFieldsValue]);

  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <strong>Patients Seen</strong>
        <Dropdown
          placement="topRight"
          arrow
          trigger={["click"]}
          overlay={() => (
            <Menu
              items={[
                { label: <span>Set Goal</span>, key: "0" },
                { label: <span>Add to Home Page</span>, key: "1" },
                { label: <span>Show Detail Panel</span>, key: "3" },
                {
                  label: (
                    <div onClick={() => helpMsg(patientsSeenHelpText)}>
                      Help
                    </div>
                  ),
                  key: "4",
                },
              ]}
            />
          )}
        >
          <BsThreeDots className="text_color cursors" />
        </Dropdown>
      </div>

      <div className="d-flex justify-content-end mt-2 gap-3">
        {rowData && rowData.length > 0 && (
          <Button
            onClick={onBtnExport}
            className="d-flex exportBtn align-items-center"
          >
            Export <FaFileDownload className="mx-1" />
          </Button>
        )}
      </div>

      <div className="d-flex justify-content-end mt-4">
        <div className="search_wrapper">
          <Input
            placeholder="Search patient name"
            value={searchText}
            allowClear
            onChange={onSearchChange}
            style={{
              borderRadius: "999px",
              padding: "6px 16px",
              height: "36px",
            }}
          />
        </div>
      </div>

      {/* ✅ REMOVED OUTER DIV - Let Grid component handle styling */}
      <Grid
        ref={gridRef}
        rowData={filteredData}
        columnDefs={columnDefs}
        gridOptions={gridOptions}
        animateRows
        rowSelection="multiple"
        pagination
        paginationPageSize={50}
        debounceVerticalScrollbar
        enableBrowserTooltips
        onGridReady={onGridReady}
        onSortChanged={(params) => updatePinnedTotals(params.api)}
        onFilterChanged={(params) => updatePinnedTotals(params.api)}
        onRowDataUpdated={(params) => updatePinnedTotals(params.api)}
      />

      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />

      <Help
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        msg={msg}
      />
    </>
  );
};

export default PatientSeen;
