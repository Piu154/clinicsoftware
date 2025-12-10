import { AgGridReact } from "ag-grid-react";
import { Button, Form } from "react-bootstrap";
import React, { useCallback, useContext, useEffect, useRef } from "react";
import { useState } from "react";
import Skeleton from "react-loading-skeleton";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import moment from "moment";
import { FaFileDownload } from "react-icons/fa";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { Select } from "antd";
import { fetchUsers } from "../../../redux/getUsers/getUsersSlice";
import { useDispatch } from "react-redux";
import { fetchUsersAudit } from "../../../redux/getUsers/userAuditSlice";
import * as XLSX from "xlsx";
import Auditcompare from "./AuditCompare";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const UserAudit = () => {
  const { Option } = Select;
  const [selectedRow, setSelectedRow] = useState(null);

  const [selectedUser, setSelectedUser] = useState("");
  const [setName, setUserName] = useState("");
  // const { RangePicker } = DatePicker;
  // const dateFormat = "MM-DD-YYYY";
  const location = useLocation();
  const navigation = useNavigate();
  // const dispatch = useDispatch();
  const gridRef = useRef();

  const [rowData, setRowData] = useState([]);
  const {
    userSelected,
    startDate,
    setStartDate,
    endDate,

    setInputFields,
    inputFields,
    user,
  } = useContext(Context);
  const [selectedClinic, setSelectedClinic] = useState(null);
  const dispatch = useDispatch();

  const { usersAudit, isLoadingAudit } = useSelector(
    (state) => state.usersAuditList
  );
  const [viewCompareJsonModal, setCompareViewJsonModal] = useState(false);
  const { clinics } = useSelector((state) => state.clinics);
  const { setUserSelected } = useContext(Context);
  // const { users } = useSelector((state) => state.usersList);
  // console.log("user", user);
  // console.log("useusersAuditrs :>> ", usersAudit);
  const isMobile = window.innerWidth <= 768;
  useEffect(() => {
    setSelectedUser(userSelected);
    if (userSelected === 0) userView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    const data = user.filter((el, index) => el?.id === userSelected);
    // console.log('data :>> ', data);
    if (data.length !== 0) {
      setUserName(`${data[0]?.firstName} ${data[0]?.lastName}`);
    } else {
      // setUserName(``);
    }
    // data.length !== 0
    //   ?
    //   : setUserName(``);
  }, [userSelected, user]);

  const userView = () => {
    navigation("/dashboard/users");
  };

  const handleChange = (value, n) => {
    // console.log('n', n);
    setUserSelected(value);
    setUserName(n.label);
    setSelectedUser(value);
    // console.log('calllllllllllllllllllllllllllllll--1 :>> ');
    // dispatch(fetchUsersAudit({ startDate, endDate, id: value })); //123123
  };

  const handleChangee = (value) => {
    // console.log("value", value);
    setSelectedClinic(value);
    // setInputFields(value);
    // setRowData(usersAudit?.filter((item) => item.clinicid === value) || []);
    // }
  };
  // useEffect(() => {
  //   dispatch(fetchUsers());
  // }, []);
  useEffect(() => {
    dispatch(
      fetchUsersAudit({
        startDate,
        endDate,
        id: userSelected,
        inputFields: selectedClinic === null ? "" : selectedClinic,
      })
    );
  }, [userSelected, selectedClinic, inputFields]);

  const [columnDefs] = useState([
    {
      headerName: "Date",
      field: "activity",
      // filter: "agDateColumnFilter",
      // filterParams: dateFilterParams,
      width: 70,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {/* {params.value} */}
            {moment(new Date(params.value)).format("MM-DD-YYYY h:mm:ss A")}
          </p>
        );
      },
    },
    {
      headerName: "Description",
      field: "description",
      width: isMobile ? 300 : 900,
      minWidth: isMobile ? 300 : 680,
      cellRenderer: function (params) {
        return (
          <span
            className="ag_grid_caps head_td selectable-text"
            title="Double-click to select text"
            onDoubleClick={(e) => {
              const selection = window.getSelection();
              const range = document.createRange();
              range.selectNodeContents(e.target);
              selection.removeAllRanges();
              selection.addRange(range);
            }}
          >
            {params.value}
          </span>
        );
      },
    },
    {
      headerName: "User Name",
      field: "userName",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps head_td ">{params.value}</p>;
      },
    },
    {
      headerName: "IP Address",
      field: "ipAddress",
      width: 86,
      minWidth: 86,

      cellRenderer: function (params) {
        return <p className="  cursors ">{params.value}</p>;
      },
    },

    {
      headerName: "Action",
      field: "",
      width: 120,
      minWidth: 100,
      cellRenderer: function (params) {
        const { jsonData, compareJsonData } = params.data || {};

        const hasCompare =
          jsonData !== null &&
          jsonData !== "" &&
          compareJsonData !== null &&
          compareJsonData !== "";

        return hasCompare ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",

              height: "100%",
            }}
          >
            <button
              className="custom-compare-btn"
              onClick={() => {
                setSelectedRow(params.data);
                setCompareViewJsonModal(true);
              }}
            >
              Compare
            </button>
          </div>
        ) : null;
      },
    },
  ]);

  const gridOptions = {
    columnDefs: columnDefs,
    defaultColDef: {
      filter: true,
      flex: 1,
      minWidth: 150,
      resizable: true,
      sortable: true,
      floatingFilter: true,
      suppressRowClickSelection: true,
      enableCellTextSelection: true,
    },
  };
  // console.log("usersAudit", usersAudit);
  useEffect(() => {
    if (Array.isArray(usersAudit)) {
      setRowData(usersAudit);
    } else if (Array.isArray(usersAudit?.data)) {
      setRowData(usersAudit.data);
    } else {
      setRowData([]); // fallback to empty array so grid won't break
    }
  }, [usersAudit]);

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `User Audit Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const transformedData = usersAudit?.map((item) => ({
      Date: moment(new Date(item.activity)).format("MM-DD-YYYY h:mm:ss A"),
      Description: item?.description,

      "Patient Name": item?.patientName,
      "Office Location ": item?.officeLocation,
      "Phone Number": item?.phonenumber,
      User: item?.userName,
      "IP Address": item?.ipAddress,
    }));

    const worksheet = XLSX.utils.json_to_sheet(transformedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Service Report");

    const wscols = [
      { wch: 25 },
      { wch: 15 },
      { wch: 20 },
      { wch: 50 },
      { wch: 20 },
    ];
    worksheet["!cols"] = wscols;

    XLSX.writeFile(workbook, "UserAudit.xlsx");
  }, [usersAudit]);

  const options = [
    { value: null, label: "All Users" },
    ...user?.map((el) => ({
      value: el?.id, //12312312
      label: `${el?.firstName} ${el?.lastName}`, //priya
    })),
  ];
  const optionss = [
    { value: null, label: "All Clinics" },
    ...(clinics?.map((el) => ({
      value: el?.id,
      label: el?.clinicName,
    })) || []),
  ];

  return (
    <>
      <div className="d-flex justify-content-end">
        <Button onClick={userView}>Go Back</Button>
      </div>
      <h3 className="text-center">
        {setName === "" ? "" : `Audit Trail For ${setName}`}
      </h3>
      <div className="m-2 d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-2">
        <FilterDashboard selectedClinic={selectedClinic} />

        {/* Select Clinic */}
        <div className="d-flex flex-md-row align-items-center gap-2">
          <Form.Group className="d-flex align-items-center filter-item">
            <Form.Label
              style={{
                marginRight: "5px",
                marginBottom: "2px",
                fontSize: "12px",
              }}
            >
              Select Clinic
            </Form.Label>
            <Select
              value={selectedClinic}
              style={{ width: rowData?.length > 0 ? 273 : 310 }}
              onChange={handleChangee}
              options={optionss}
              dropdownClassName="custom-dropdown"
              // dropdownStyle={{ width: "210px" }}
              popupMatchSelectWidth={false}
            />
          </Form.Group>
        </div>

        {/* Select User + Export in same row */}
        <div className="d-flex flex-md-row align-items-center gap-2">
          <Form.Group className="d-flex align-items-center">
            <Form.Label
              style={{
                marginRight: "5px",
                marginBottom: "2px",
                fontSize: rowData?.length > 0 ? "12px" : "inherit",
              }}
            >
              Select User
            </Form.Label>
            <Select
              defaultValue={userSelected}
              style={{
                width: rowData?.length > 0 ? 126 : 155,
              }}
              onChange={handleChange}
              options={options}
            />
          </Form.Group>

          {Array.isArray(rowData) && rowData.length > 0 && (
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

      {isLoadingAudit ? (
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
            // defaultColDef={paymentDefaultColDef}
            animateRows={true}
            rowSelection="multiple"
            // onGridReady={onGridReady}
            enableBrowserTooltips={true}
            pagination={true}
            paginationPageSize={50}
            debounceVerticalScrollbar={true}
            gridOptions={gridOptions}
            // paginationAutoPageSize={true}
          />
        </div>
      )}
      <Auditcompare
        usersAudit={usersAudit}
        setCompareViewJsonModal={setCompareViewJsonModal}
        viewCompareJsonModal={viewCompareJsonModal}
        selectedRow={selectedRow}
      />
    </>
  );
};

export default UserAudit;
