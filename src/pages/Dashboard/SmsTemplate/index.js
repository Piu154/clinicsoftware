import { AgGridReact } from "ag-grid-react";
import React, { useCallback, useContext } from "react";
import { useState } from "react";
import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSms } from "../../../redux/smsSlice/smsSlice";
import Skeleton from "react-loading-skeleton";
import { useEffect } from "react";
import { BiEditAlt } from "react-icons/bi";
import { Tooltip } from "antd";
import EditTemplate from "./editTemplate";
import moment from "moment";
import { FaFileDownload } from "react-icons/fa";
import { Button } from "react-bootstrap";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const SMSTemplate = () => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [showEdit, setShowEdit] = useState(false);
  const [modifyId, setModifyId] = useState(null);
  const [allData, setAlldata] = useState([]);
  const [accessSmsEdit, setAccessSmsEdit] = useState();
  const { inputFieldsValue, inputFields, startDate, endDate } =
    useContext(Context);

  const { authData } = useSelector((state) => state.OtpSlices);

  const getPaymentDetailsView = () => {
    const matchSmsEditUrl = authData.includes("/dashboard/SMSTemplate/Edit");
    setAccessSmsEdit(matchSmsEditUrl);
  };

  const { sms, isLoading } = useSelector((state) => state.smsList);
  // console.log('allData', allData)
  useEffect(() => {
    dispatch(fetchSms());
    getPaymentDetailsView();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const options = sms?.map((x) => {
      return {
        ...x,
        accessSmsEdit: accessSmsEdit,
      };
    });
    setAlldata(options);
  }, [accessSmsEdit, sms]);

  const handelEditShow = (params) => {
    setShowEdit(true);
    setModifyId(params.data);
  };

  const [columnDefs] = useState([
    {
      headerName: "Template Name",
      field: "templateName",
      width: 260,
      minWidth: 300,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors head_td ">{params.value}</p>;
      },
    },
    {
      headerName: "Template Message",
      field: "templateMessage",
      width: 800,
      minWidth: 860,
      cellRenderer: function (params) {
        return <p className="  cursors">{params.value}</p>;
      },
    },
    {
      headerName: "Created On",
      field: "createdOn",
      width: 150,
      minWidth: 200,
      cellRenderer: function (params) {
        return (
          <p className="  cursors ">
            {moment(params.value).format("MM-DD-YYYY")}
          </p>
        );
      },
    },
    {
      headerName: "Actions",
      field: "",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <div className="d-flex align-items-center mt-2 actions_ag_grid">
            {/* {console.log('accessSmsEdit', params.data.accessSmsEdit)} */}
            {params.data.accessSmsEdit && (
              <Tooltip placement="right" title="Edit Template">
                <BiEditAlt
                  className="mx-2 edit_btn"
                  onClick={() => handelEditShow(params)}
                  style={{
                    fontSize: "1.4rem",
                    cursor: "pointer",
                  }}
                />
              </Tooltip>
            )}
          </div>
        );
      },
    },
  ]);

  const gridOptions = {
    // columnDefs: columnDefs,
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
  };

  useEffect(() => {
    setRowData(allData);
  }, [allData]);

  const onGridReady = (params) => {
    setRowData(allData);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `SMS Templates Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} SMS Templates.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <h5 className="text-center" style={{ color: "#6C757D" }}>
        SMS Templates{" "}
      </h5>
      <div className="d-flex justify-content-end">
        {rowData && rowData.length > 0 && (
          <Button
            onClick={onBtnExport}
            className="d-flex exportBtn align-items-center "
          >
            Export
            <FaFileDownload className="mx-1" />
          </Button>
        )}
      </div>
      {isLoading ? (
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
            onGridReady={onGridReady}
            enableBrowserTooltips={true}
            pagination={true}
            paginationPageSize={50}
            debounceVerticalScrollbar={true}
            gridOptions={gridOptions}
            // paginationAutoPageSize={true}
          />
        </div>
      )}
      <EditTemplate
        showEdit={showEdit}
        setShowEdit={setShowEdit}
        modifyId={modifyId}
      />
    </>
  );
};

export default SMSTemplate;
