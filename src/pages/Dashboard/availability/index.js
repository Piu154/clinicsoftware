import React, { useEffect, useRef, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchAvailability } from "../../../redux/availability/AvailabilitySlice";
import moment from "moment";
import Skeleton from "react-loading-skeleton";
import { Button, Modal } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import AddAvailability from "./AddAvailability";
import { useCallback } from "react";
import { BiEditAlt } from "react-icons/bi";
import { AiOutlineDelete } from "react-icons/ai";
import EditAvailability from "./EditAvailability";
import { RiCloseFill } from "react-icons/ri";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";
import { toast } from "react-toastify";
import { useContext } from "react";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { Tooltip } from "antd";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

// https://dentalsoftware.azurewebsites.net/api/appointment/get-availability

const Availability = () => {
  const dispatch = useDispatch();
  // const { inputFields, startDate, endDate } = useContext(Context);
  const gridRef = useRef();
  const { inputFields, inputFieldsValue, startDate, endDate } =
    useContext(Context);
  const [addModal, setAddModal] = useState(false);
  const [rowData, setRowData] = useState([]);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [deModify, setDeModify] = useState({});
  const [modify, setModify] = useState({});
  // const [accesBtn, setAccessBtn] = useState(null)
  // const [accessEdit, setAccessEdit] = useState(null)
  // const [accessDelete, setAccessDelete] = useState(null)
  const [allData, setAlldata] = useState([]);

  const { availabilityList, isLoading } = useSelector(
    (state) => state.availabilityList
  );

  const { authData } = useSelector((state) => state.OtpSlices);

  // const getUserEdit = () => {
  //   const matchEditUrl = authData.includes('/dashboard/availability/Edit')
  //   setAccessEdit(matchEditUrl)
  // }

  // const getUserBtn = () => {
  //   const matchBtnUrl = authData.includes('/dashboard/availability/Create')
  //   setAccessBtn(matchBtnUrl)
  // }

  // const getUserDelete = () => {
  //   const matchDeleteUrl = authData.includes('/dashboard/availability/Delete')

  //   setAccessDelete(matchDeleteUrl)
  // }

  const [pageVisibility, setPageVisibility] = useState({
    accesBtn: true,
    accessEdit: true,
    accessDelete: true,
  });

  const updatePageVisibility = () => {
    // Mapping of page keys to their respective URLs in authData
    const pageURLs = {
      accesBtn: "/dashboard/availability/Edit",
      accessEdit: "/dashboard/availability/Create",
      accessDelete: "/dashboard/availability/Delete",
    };

    // Create a new visibility object based on authData
    const newVisibility = Object.keys(pageVisibility).reduce((acc, key) => {
      acc[key] = authData.includes(pageURLs[key]);
      return acc;
    }, {});

    // Update state with the new visibility
    setPageVisibility(newVisibility);
  };

  useEffect(() => {
    updatePageVisibility();
  }, []);

  useEffect(() => {
    if (inputFields === "") {
      dispatch(fetchAvailability(0));
    } else {
      dispatch(fetchAvailability(inputFields));
    }

    // getUserBtn()
    // getUserEdit()
    // getUserDelete()
    // getUserSearch()
  }, [dispatch, inputFields]);

  useEffect(() => {
    // gridRef.current.api.setRowData(availabilityList)
    const options =
      availabilityList &&
      availabilityList?.map((x) => {
        return {
          ...x,
          accessDelete: pageVisibility.accessDelete,
          accessEdit: pageVisibility.accessEdit,
        };
      });
    setAlldata(options);
  }, [
    pageVisibility.accessEdit,
    pageVisibility.accessDelete,
    availabilityList,
  ]);

  const handelEditShow = (params) => {
    setShowEditModal(true);
    setModify(params.data);
  };
  const handelDeleteRoles = (params) => {
    setShowDelete(true);
    setDeModify(params.data);
  };
  // console.log("rowData", rowData)

  const [columnDefs] = useState([
    {
      headerName: "Clinic Name",
      field: "clinicName",
      width: 300,
      minWidth: 300,
      // wrapText: true,
      // wrapHeaderText: true,
      // autoHeaderHeight: true,
      // autoHeight: true,
      cellRenderer: function (params) {
        return <p className=" head_td ">{params.value}</p>;
      },
    },
    {
      headerName: "Provider Name",
      field: "providerName",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className=" head_td ">{params.value}</p>;
      },
    },
    {
      headerName: "Days",
      field: "days",
      width: 100,
      minWidth: 300,
      wrapText: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      autoHeight: true,
      cellRenderer: function (params) {
        return (
          <>
            {params.value.split("")?.map((el, indx) => (
              <span className=" " key={indx}>
                {el}
              </span>
            ))}
            {/* <span className={""}>
              {params.value ? "Active" : "Inactive"}
            </span> */}
          </>
        );
      },
    },
    {
      headerName: "Operatory Name",
      field: "operatoryName",
      width: 100,
      minWidth: 180,
      wrapText: true,
      autoHeight: true,
      wrapHeaderText: true,
      autoHeaderHeight: true,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors  p-0 m-0">{params.value}</p>;
      },
    },
    {
      headerName: "Start Time",
      field: "beginTime",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {params.value === null
              ? "..."
              : moment(params.value, "h:mm A").format("h:mm A")}
          </p>
        );
      },
    },

    {
      headerName: "End Time",
      field: "endTime",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {params.value === null
              ? "..."
              : moment(params.value, "h:mm A").format("h:mm A")}
          </p>
        );
      },
    },
    {
      headerName: "Active",
      field: "active",
      filter: "agTextColumnFilter", // Use a text column filter for 'startsWith'
      filterParams: {
        defaultOption: "startsWith", // Set 'startsWith' as the default filter
      },
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <div className="">
            <span className={`${params.value ? "is_active" : "in_active"}`}>
              {params.value ? "Active" : "Inactive"}
            </span>
          </div>
        );
      },
    },
    {
      headerName: "Created On",
      field: "createdOn",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors ">
            {moment(new Date(params.value)).format("MM-DD-YYYY")}
          </p>
        );
      },
    },
    {
      headerName: "Actions",
      width: 100,
      minWidth: 200,
      filter: false,
      cellRenderer: function (params) {
        return (
          <div className="d-flex align-items-center mt-2 actions_ag_grid">
            <>
              {params.data.accessEdit && (
                <Tooltip placement="left" title="Edit availability">
                  <BiEditAlt
                    className="mx-2 edit_btn"
                    // id={`${ === true ? "showTabs" : "dnone"}`}
                    onClick={() => handelEditShow(params)}
                    style={{
                      fontSize: "1.4rem",
                      cursor: "pointer",
                    }}
                  />
                </Tooltip>
              )}
            </>
            <>
              {params.data.accessDelete && (
                <Tooltip placement="right" title="Delete availability">
                  <AiOutlineDelete
                    className="mx-2"
                    onClick={() => handelDeleteRoles(params)}
                    // id={`${accessDelete === true ? "showTabs" : "dnone"}`}
                    style={{
                      fontSize: "1.4rem",
                      color: "#EF4444",
                      cursor: "pointer",
                    }}
                  />
                </Tooltip>
              )}
            </>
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
        comment: `Availability Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Availability.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, []);

  const handleAddModal = () => {
    setAddModal(true);
  };
  const yesDeleteBtn = () => {
    axiosInstance
      .delete(
        `api/Availability/delete-availability?NexHealthAvailabilityId=${deModify?.nexHealthAvailabilityId}&ClinicID=${deModify?.clinicId}`
      )
      .then((res) => {
        setShowDelete(false);
        toast.success("Availability deleted successfully", {
          position: "top-right",
        });
        dispatch(fetchAvailability(inputFields));
      })
      .catch((err) => {
        toast.error("Something is Wrong", {
          position: "top-right",
        });
      });
  };

  return (
    <div>
      <div className="justify-content-between mb-2 d-flex">
        {pageVisibility.accesBtn ? (
          <Button onClick={handleAddModal}>Add Availability</Button>
        ) : null}
        {rowData && rowData.length > 0 && (
          <Button
            onClick={onBtnExport}
            className="d-flex align-items-center exportBtn"
          >
            Export
            <FaFileDownload className="mx-1" />
          </Button>
        )}
      </div>
      <div className="p-3 shadow rounded bg-white mt-3">
        {isLoading ? (
          <div style={{ height: "80vh", width: "100%" }}>
            {" "}
            <Skeleton
              count={15}
              style={{ height: "3rem" }}
              baseColor="#f7f7f7"
              highlightColor="#D4D4D8"
              width="100%"
            />
          </div>
        ) : (
          <div
            className="ag-theme-alpine mt-2"
            style={{ height: "80vh", width: "100%" }}
          >
            <AgGridReact
              ref={gridRef}
              rowData={rowData}
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              animateRows={true}
              rowSelection="multiple"
              onGridReady={onGridReady}
              enableBrowserTooltips={true}
              pagination={true}
              paginationPageSize={50}
              debounceVerticalScrollbar={true}
              // paginationAutoPageSize={true}
            />
          </div>
        )}
      </div>
      <AddAvailability addModal={addModal} setAddModal={setAddModal} />
      <EditAvailability
        modify={modify}
        setShowEditModal={setShowEditModal}
        showEditModal={showEditModal}
      />

      {/* delete Model   */}
      <Modal
        size="xs"
        show={showDelete}
        className="newModels"
        centered
        aria-labelledby="contained-modal-title-vcenter"
      >
        <Modal.Body className="">
          <div className="d-flex justify-content-between">
            <h4 className="text-secondary " style={{ fontWeight: "600" }}>
              Confirmation
            </h4>
            <RiCloseFill
              onClick={() => setShowDelete(false)}
              style={{ fontSize: "2rem" }}
              className="text-secondary cursors"
            />
          </div>
          <h6 className="mt-3">Delete the selected record?</h6>
          <div className="d-flex mt-4 justify-content-around">
            <Button
              onClick={() => setShowDelete(false)}
              className="px-5 "
              variant="outline-secondary"
            >
              Cancel
            </Button>
            <Button
              onClick={() => yesDeleteBtn()}
              className="px-5 "
              variant="danger"
            >
              Delete
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Availability;
