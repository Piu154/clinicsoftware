import React, {
  useState,
  useRef,
  useCallback,
  useContext,
  useEffect,
} from "react";
import { AgGridReact } from "ag-grid-react";
import { Button, Container, Form } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { FaFileDownload } from "react-icons/fa";
import { fetchBookingReport, fetchBookingReportDetails } from "../../../redux/BookingReportSlice.js/BookingReportSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { Select, Switch, Tooltip } from "antd";
import Skeleton from "react-loading-skeleton";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { fetchUsers } from "../../../redux/getUsers/getUsersSlice";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";
import BookingReportModal from "./BookingReportModal";

const BookingReport = () => {
  const gridRef = useRef();
  const dispatch = useDispatch();
  const [rowData, setRowData] = useState([]);
  const { bookingReportData, isLoadingbookingReportData,bookingReportDetailsData,isLoadingbookingReportDetails } = useSelector(
    (state) => state.bookigReportSlices
  );
  const [showBookingReportModal, setShowBookingReportModal] = useState(false);

  // console.log("bookingReportDetailsData",bookingReportDetailsData);
  // console.log("bookingReportData",bookingReportData);
  const {
    clinicId,
    setClinicId,
    userId,
    setUserId,
    startDate,
    endDate,
    groupByDate,
    setGroupByDate,
    groupByClinic,
    setGroupByClinic,
    isNewPatientActive,
    setIsNewPatientActive,
    user,
    Setuser,
    inputFields,
  } = useContext(Context);

  const { clinics } = useSelector((state) => state.clinics);
  // const { users } = useSelector((state) => state.usersList);
  const [originalRowData, setOriginalRowData] = useState([]);

  const isMobile = window.innerWidth <= 768;
  const columnDefs = [
    {
      headerName: "User Name",
      field: "userName",
      width: isMobile ? 150 : 190,
      minWidth: isMobile ? 150 : 140,

      // hide: groupByClinic,
      cellRenderer: (params) => (
        <p className="ag_grid_caps ag-header-cell-text">{params.value}</p>
      ),
    },
    {
      headerName: "Clinic Name",
      width: isMobile ? 200 : 400,
      minWidth: isMobile ? 250 : 350,

      field: "clinicName",
      hide: groupByClinic,
      cellRenderer: (params) => (
        <p className="ag_grid_caps ag-header-cell-text">{params.value}</p>
      ),
    },
    {
      headerName: "Date",
      field: "date",
      width: isMobile ? 150 : 190,
      minWidth: isMobile ? 100 : 140,

      hide: groupByDate,
      cellRenderer: (params) => {
        return params.value ? moment(params.value).format("MM-DD-YYYY") : "";
      },
    },
    {
      headerName: "Appts Booked",
      field: "aptBooked",
      width: isMobile ? 150 : 190,
      minWidth: isMobile ? 110 : 140,

      cellRenderer: (params) => (
        <p className="ag_grid_caps ag-header-cell-text cursors">{params.value}</p>
      ),
      aggFunc: "sum",
    },
    {
      headerName: "Appts Showed",
      field: "aptShowed",
      width: isMobile ? 160 : 190,
      minWidth: isMobile ? 110 : 140,
      cellRenderer: (params) => (
        <p className="ag_grid_caps ag-header-cell-text cursors">{params.value}</p>
      ),
      aggFunc: "sum",
    },
    {
      headerName: "New Patient Added",
      field: "newPt",
      width: isMobile ? 170 : 190,
      minWidth: isMobile ? 170 : 170,
      cellRenderer: (params) => (
        <p className="ag_grid_caps ag-header-cell-text cursors">{params.value || 0}</p>
      ),
      aggFunc: "sum",
    },
    {
      headerName: "New Patient Showed",
      field: "newPtShowed",
      width: isMobile ? 180 : 190,
      minWidth: isMobile ? 180 : 170,
      cellRenderer: (params) => (
        <p className="ag_grid_caps ag-header-cell-text cursors">{params.value || 0}</p>
      ),
      aggFunc: "sum",
    },
  ];

  const defaultColDef = {
    filter: true,
    sortable: true,
    flex: 1,
    resizable: true,
  };

  const totalRow = (api, data) => {
    let result = [{}];
    const calcTotalCols = ["aptBooked", "aptShowed", "newPt", "newPtShowed"];
    calcTotalCols.forEach((column) => {
      result[0][column] = 0;
    });
    // console.log('result', result);
    result[0]["userName"] = "TOTAL";
    result[0]["date"] = "";

    calcTotalCols.forEach((column) => {
      rowData.forEach((line) => {
        result[0][column] += line[column] || 0;
      });
    });
    api.setPinnedBottomRowData(result);
  };

  const onGridReady = (params) => {
    // console.log("params",params);
    totalRow(params.api, rowData);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Booking Report Excel exported : ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: "bookingReport.csv",
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, []);

  const handleChange = (value) => {
    setClinicId(value);
    // setGroupByClinic(false);
    dispatch(
      fetchBookingReport({
        startDate,
        endDate,
        id: value,
        userId,
        groupByDate,
        groupByClinic,
      })
    );
  };

  const handleChangeUser = (value) => {
    setUserId(value);
    dispatch(
      fetchBookingReport({
        startDate,
        endDate,
        id: clinicId,
        userId: value,
        groupByDate,
        groupByClinic,
      })
    );
  };

  // useEffect(() => {
  //   dispatch(fetchBookingReportDetails({  startDate,
  //       endDate,
  //        clinicId,
  //       user: value,
  //       sourace:source
  //       }));
  // }, [dispatch,startDate,endDate,clinicId,source,value]);
  useEffect(() => {
    if (gridRef.current && rowData.length > 0) {
      totalRow(gridRef.current.api, rowData);
    }
  }, [rowData]);

  useEffect(() => {
    setRowData(bookingReportData);
    setOriginalRowData(bookingReportData);
    // let data = [];
    // if (clinicId > 0 && groupByClinic) {
    //   const newDataRow = bookingReportData?.filter(
    //     (el) => el.clinicid == clinicId
    //   );

    //   // console.log('newDataRow', newDataRow);
    //   setRowData(newDataRow);
    //   data = newDataRow;
    // console.log('newDataRow', newDataRow);
    // }
    if (isNewPatientActive) {
      const filteredData = bookingReportData.filter(
        (item) => item.newPtShowed > 0
      );
      setRowData(filteredData);
    }
  }, [
    groupByClinic,
    clinicId,
    groupByDate,
    isNewPatientActive,
    bookingReportData,
  ]);

  const handleNewPatientToggle = (checked) => {
    if (checked) {
    } else {
      setRowData(originalRowData);
    }

    setIsNewPatientActive(checked);
  };

  const handleGroupByDateToggle = (checked) => {
    // console.log('Group by date toggle:', checked);
    setGroupByDate(checked);
    dispatch(
      fetchBookingReport({
        startDate,
        endDate,
        id: clinicId,
        userId,
        groupByDate: checked,
        groupByClinic,
      })
    );
  };
  const handleGroupByClinicToggle = (checked) => {
    // if (checked) {
    //   setClinicId(0);
    // }
    setGroupByClinic(checked);
    dispatch(
      fetchBookingReport({
        startDate,
        endDate,
        id: clinicId,
        userId,
        groupByDate,
        groupByClinic: checked,
      })
    );
  };
const handleCellClick = (params) => {
  const headerName = params.colDef.headerName;
  const row = params.data;



  dispatch(
    fetchBookingReportDetails({
      startDate,
      endDate,
      clinicId,
      userId: row?.userId,
      source: headerName,
    })
  );

  setShowBookingReportModal(true); 
};


  const options = [
    { value: 0, label: "All Clinics" },
    ...(clinics?.map((el) => ({
      value: el.id,
      label: el.clinicName,
    })) || []),
  ];

  const userOptions = [
    { value: null, label: "All Users" },
    ...(user?.map((el) => ({
      value: el.id,
      label: el.firstName + " " + el.lastName,
    })) || []),
  ];
  const gridOptions = {
    groupTotalRow: "bottom",
    getRowStyle: (params) => {
      if (params.node.rowPinned) {
        return {
          fontWeight: 500,
          background: "rgb(209 209 209)",
          color: "#000",
        };
      }
    },
  };
  //  useEffect(() => {

  //   gridRef.setGridOption("rowData", rowData);

  // }, [rowData]);
// console.log("rowData",rowData);
  return (
    <>
      <Container fluid className="mt-3">
        <div className="d-flex flex-wrap align-items-center justify-content-between">
          <div className="filter-item mb-3">
            <FilterDashboard />
          </div>

          <div className="filter-item mb-3">
            <Form.Group>
              <Form.Label style={{ marginRight: "9px" }}>
                Select User
              </Form.Label>
              <Select
                value={userId}
                style={{ width: "150px" }}
                onChange={handleChangeUser}
                options={userOptions}
                className="user-select"
              />
            </Form.Group>
          </div>

          <div className="filter-item mb-3 booking_report_clinic">
            <Form.Group>
              <Form.Label style={{ marginRight: "9px" }}>
                Select Clinic
              </Form.Label>
              <Select
                className="clinic-select"
                value={clinicId}
                style={{ width: "313px" }}
                onChange={handleChange}
                options={options}
                dropdownClassName="custom-dropdown"
                dropdownStyle={{ width: "290px" }}
                popupMatchSelectWidth={false}
              />
            </Form.Group>
          </div>

          <div className="filter-item mb-3">
            {rowData.length > 0 && (
              <div className="d-flex justify-content-end w-100 justify-content-md-end">
                <Button
                  onClick={onBtnExport}
                  className="d-flex exportBtn align-items-center"
                >
                  Export
                  <FaFileDownload className="mx-1" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </Container>
      <div
        style={{
          margin: "0 10px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <p style={{ margin: 0, flexGrow: 1 }}>
          <span style={{ fontWeight: "bold" }}>Note :</span>{" "}
          <span
            style={{ color: "#6C757D", fontWeight: "bold" }}
            className="responsive-note-text"
          >
            Report shows data booked only from DentalBooking System
          </span>
        </p>
        <div className="ml-3">
          <span style={{ marginRight: "8px" }} className="group_by">
            Group by Clinic:
          </span>
          <Tooltip
            placement="bottom"
            title={
              groupByClinic
                ? "Disable Group by Clinic"
                : "Enable Group by Clini"
            }
          >
            <Switch
              size="small"
              checked={groupByClinic}
              onChange={handleGroupByClinicToggle}
              className="switch-btn"
            />
          </Tooltip>
        </div>
        <div className="ml-3">
          <span style={{ marginRight: "8px" }} className="group_by">
            Group by Date:
          </span>
          <Tooltip
            placement="bottom"
            title={
              groupByDate ? "Disable Group by Date" : "Enable Group by Date"
            }
          >
            <Switch
              size="small"
              checked={groupByDate}
              onChange={handleGroupByDateToggle}
              className="switch-btn"
            />
          </Tooltip>
        </div>
        <div className="ml-3">
          <span style={{ marginRight: "8px" }} className="group_by">
            New Patients:
          </span>
          <Tooltip
            placement="bottom"
            title={
              isNewPatientActive
                ? "Disable New Patients"
                : "Enable New Patients"
            }
          >
            <Switch
              size="small"
              checked={isNewPatientActive}
              onChange={handleNewPatientToggle}
              className="switch-btn"
            />
          </Tooltip>
        </div>
      </div>

      <h5 className="text-secondary text-center">
        {bookingReportData?.[0]?.lastSyncOn &&
          `Last Data Update: ${moment(bookingReportData[0].lastSyncOn).format(
            "MM-DD-YYYY h:mm A"
          )}`}
      </h5>

      {isLoadingbookingReportData ? (
        <div style={{ height: "75vh", width: "100%" }}>
          <Skeleton count={20} height={30} />
        </div>
      ) : (
        <div
          className="ag-theme-alpine mt-3"
          style={{ height: "80vh", width: "100%" }}
        >
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
            onGridReady={onGridReady}
            pagination={true}
            paginationPageSize={50}
            animateRows={true}
            gridOptions={gridOptions}
            onCellClicked={handleCellClick} 
          />
        </div>
      )}
      <BookingReportModal bookingReportDetailsData={bookingReportDetailsData} isLoadingbookingReportDetails={isLoadingbookingReportDetails}
      showBookingReportModal={showBookingReportModal} setShowBookingReportModal={setShowBookingReportModal}
      />
    </>
  );
};

export default BookingReport;
