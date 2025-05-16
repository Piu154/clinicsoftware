import { Dropdown, Menu, Progress, Select, Popover } from "antd";
import React, { useContext, useEffect } from "react";
import { Card, Col, Container, Row, Button } from "react-bootstrap";
import { BsFillCalendar2CheckFill, BsThreeDots } from "react-icons/bs";
import { FaHandshake } from "react-icons/fa";
import { MdOutlineAttachMoney } from "react-icons/md";
import { RiMoneyDollarBoxFill } from "react-icons/ri";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useRef } from "react";
import { useState } from "react";
import Search from "antd/lib/input/Search";
import FilterDashboard from "../dashboardHome/FilterDashboard";
import { useDispatch, useSelector } from "react-redux";
import { Loader } from "../../../UI/Loader/Loader";
import Gross from "./DoctorBasic/Gross";
import Collectioin from "./DoctorBasic/Collection";
import Adjusted from "./DoctorBasic/Adjusted";
import UnCollectioin from "./DoctorBasic/UnCollection";
import MultidropDown from "./MultidropDown";
import CheckboxMenu from "./CheckboxMenu";
// import 'antd/dist/antd.css';
import { fetchProviders } from "../../../redux/operatoriesSlice/OperatoriesSlice";
import { Checkbox, Divider } from "antd";
import { Input } from "antd";
import { fetchDashboardProvider } from "../../../redux/DashboardProvider/DashboardProviderSlice";

import {
  fetchDoctorDashBoard,
  fetchGrossGraphData,
} from "../../../redux/DoctorSlice/doctorSlice";
import { Context } from "../../../components/common/AppCentralisedDataStore";
import { fetchCollectionGraph } from "../../../redux/CollectionSlice/CollectionSlice";
import Skeleton from "react-loading-skeleton";

const defaultCheckedList = ["Apple", "Orange"];

const Doctor = () => {
  const [isPopoverVisible, setPopoverVisible] = useState(false);

  const handleVisibleChange = (visible) => {
    setPopoverVisible(visible);
  };

  const closePopover = () => {
    setPopoverVisible(false);
  };
  ////////
  const [isAdjustedPopoverVisible, setAdjustedPopoverVisible] = useState(false);

  const handleAdjustedVisibleChange = (visible) => {
    setAdjustedPopoverVisible(visible);
  };

  const closeAdjustedPopover = () => {
    setAdjustedPopoverVisible(false);
  };
  //////////

  const [isCollectionPopoverVisible, setCollectionPopoverVisible] =
    useState(false);

  const handleCollectionVisibleChange = (visible) => {
    setCollectionPopoverVisible(visible);
  };

  const [isunCollectionPopoverVisible, setUnCollectionPopoverVisible] =
    useState(false);

  const handleUnCollectionVisibleChange = (visible) => {
    setUnCollectionPopoverVisible(visible);
  };

  const closeCollectionPopover = () => {
    setCollectionPopoverVisible(false);
  };
  //////////

  const [isPatientPopoverVisible, setPatientPopoverVisible] = useState(false);

  const handlePatientVisibleChange = (visible) => {
    setPatientPopoverVisible(visible);
  };

  const closePatientPopover = () => {
    setPatientPopoverVisible(false);
  };

  ///////////////

  const [isProductionPopoverVisible, setProductionPopoverVisible] =
    useState(false);

  const handleProductionVisibleChange = (visible) => {
    setProductionPopoverVisible(visible);
  };

  const closeProductionPatientPopover = () => {
    setProductionPopoverVisible(false);
  };
  const { startDate, endDate } = useContext(Context);

  const grossClick = () => {
    setGrossOpen(true);
    dispatch(fetchGrossGraphData({ inputFields, startDate, endDate }));
  };

  const collectionClick = () => {
    setcollectionOpen(true);
    dispatch(fetchCollectionGraph({ inputFields, startDate, endDate }));
  };

  ////////////
  const dispatch = useDispatch();
  const { inputFields } = useContext(Context);
  const gridRef = useRef();
  const { Option } = Select;
  const [rowData, setRowData] = useState([]);
  const [grossOpen, setGrossOpen] = useState(false);
  const [collectionOpen, setcollectionOpen] = useState(false);
  const [UnCollectionOpen, setUnCollectionOpen] = useState(false);
  const [checkedList, setCheckedList] = useState(defaultCheckedList);
  const [adjustedOpen, setAdjustedOpen] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState([]);
  const { colectionData, isLoadingcollectionData, unColectionData } =
    useSelector((state) => state.collection);

  // const { inputFields, inputFieldsValue, isModalOpen, setIsModalOpen, msg, setMsg } = useContext(Context)
  const { grossData, isLoadinggrossData } = useSelector(
    (state) => state.doctorSlice
  );
  const { dshboardProvider } = useSelector((state) => state.dashboardProvider);

  const onSearch = (value) => console.log(value);

  function handleChange(value) {
    console.log(`selected ${value}`);
  }

  const children = [];
  for (let i = 10; i < 36; i++) {
    children.push(
      <Option key={i.toString(36) + i}>{i.toString(36) + i}</Option>
    );
  }

  const [columnDefs] = useState([
    {
      headerName: "Code",
      field: "code",
      floatingFilter: true,
      width: 250,
      minWidth: 100,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps ">{params.value}</p>;
      },
    },
    {
      headerName: "Gross Production",
      field: "grossProduction",
      width: 110,
      minWidth: 180,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {params.value?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        );
      },
    },
    {
      headerName: "Count",
      field: "count",
      width: 80,
      minWidth: 90,
      cellRenderer: function (params) {
        return <p className=" ">{params.value}</p>;
      },
    },
    {
      headerName: "$Per",
      field: "per",
      width: 110,
      minWidth: 120,
      cellRenderer: function (params) {
        return (
          <p className="  ">
            {params.value?.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        );
      },
      // headerRenderer: () => (
      //   <div style={{ display: 'flex', alignItems: 'center' }}>
      //     <span style={{ marginRight: '4px' }}>$</span>
      //     <span>Per</span>
      //   </div>
      // ),
      // cellRender: function (params) {
      //   return <p className=' '>${params.value}</p>;
      // },
    },
    {
      headerName: "Description",
      field: "description",
      width: 600,
      minWidth: 580,
      cellRenderer: function (params) {
        return <p className="  ">{params.value}</p>;
      },
    },
  ]);
  const defaultColDef = {
    flex: 1,
    resizable: true,
    height: 100,
    minWidth: 100,
  };

  const onGridReady = (params) => {
    // gridApi = params.api;
    setRowData([]);
  };

  useEffect(() => {
    dispatch(fetchDashboardProvider(inputFields)); // Assuming clinicId is 66 for this example
  }, [inputFields]);

  // const indeterminate = {};

  const options = dshboardProvider?.map((el) => {
    return {
      id: el.id,
      name: el.providerName,
    };
  });
  const onChange = (selection) => {};

  const onCheckboxChange = (selection) => {
    setSelectedProvider(selection);
  };

  return (
    <>
      <Container className="dashboard_section mt-2">
        <div className="d-flex flex-column flex-md-row justify-content-between mb-2">
          <div className="filter_dashboard_left_side d-flex align-items-center mb-2 mb-md-0">
            <FilterDashboard />
          </div>
          <div className="filter_dashboard_right_side d-flex align-items-center">
            <div className="App" style={{ borderRadius: "20px" }}>
              <CheckboxMenu
                options={options}
                selectedProvider={selectedProvider}
                onCheckboxChange={onCheckboxChange}
              />
            </div>
          </div>
        </div>

        <div className="mb-2">
          <strong>Basics</strong>
          <div className="  mt-3 xxxxxxxxxx">
            <div className="card_doc">
              <div className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                <div className="w-100">
                  <BsFillCalendar2CheckFill className="clock_icon dash_icon" />
                  <div className="d-flex justify-content-between my-3">
                    <strong className=" text_color">Gross </strong>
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
                                <div className="gross_nn">
                                  <Popover
                                    placement="bottomLeft"
                                    content={
                                      <div
                                        style={{
                                          width: "400px",
                                          display: "flex",
                                          flexDirection: "column",
                                          padding: "0px",
                                          width: "400px", // Set a fixed width
                                        }}
                                      >
                                        <span
                                          style={{
                                            fontWeight: "bold",
                                            marginBottom: "8px",
                                            display: "flex",
                                            justifyContent: "space-between", // Aligns text and close icon
                                            alignItems: "center",
                                          }}
                                        >
                                          Help
                                          <span
                                            onClick={closePopover}
                                            style={{
                                              cursor: "pointer",
                                              fontSize: "16px",
                                              marginLeft: "8px",
                                            }}
                                          >
                                            &times;{" "}
                                            {/* Close icon (using HTML entity) */}
                                          </span>
                                        </span>
                                        <hr style={{ margin: "8px 0" }} />
                                        <div>
                                          <p
                                            style={{
                                              margin: "0",
                                            }}
                                          >
                                            Total Complete Appointment
                                            Procedurelogs for the time range
                                            being viewed by selected Doctors.
                                          </p>
                                          {/* <hr style={{ margin: "8px 0" }} />
                                          <p style={{ margin: "0" }}>
                                            Total gross production for the time
                                            range being viewed
                                          </p> */}
                                        </div>
                                      </div>
                                    }
                                    trigger="click"
                                    visible={isPopoverVisible}
                                    onVisibleChange={handleVisibleChange}
                                    style={{ zIndex: "9999999" }}
                                  >
                                    <span>Help</span>
                                  </Popover>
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

                  <div style={{ marginTop: "2.2rem" }}>
                    {/* <strong className=" text_color mb-1">$</strong> 290,954 */}
                    {isLoadinggrossData ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <h4
                        className=" text-center d-flex mb-1 cursors"
                        onClick={grossClick}
                      >
                        {(grossData?.[0]?.totalSum || 0)?.toLocaleString(
                          "en-US",
                          {
                            style: "currency",
                            currency: "USD",
                          }
                        )}{" "}
                      </h4>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="card_doc">
              <div className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                <div className="w-100">
                  <RiMoneyDollarBoxFill className="clock_icon dash_icon" />
                  <div className="d-flex justify-content-between my-3">
                    <strong className=" text_color">Adjusted</strong>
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
                                <Popover
                                  placement="bottomLeft"
                                  content={
                                    <div
                                      style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        width: "400px", // Set a fixed width
                                      }}
                                    >
                                      <span
                                        style={{
                                          fontWeight: "bold",
                                          marginBottom: "8px",
                                          display: "flex",
                                          justifyContent: "space-between", // Aligns text and close icon
                                          alignItems: "center",
                                        }}
                                      >
                                        Help
                                        <span
                                          onClick={closeAdjustedPopover}
                                          style={{
                                            cursor: "pointer",
                                            fontSize: "16px",
                                            marginLeft: "8px",
                                          }}
                                        >
                                          &times;{" "}
                                          {/* Close icon (using HTML entity) */}
                                        </span>
                                      </span>
                                      <hr style={{ margin: "8px 0" }} />
                                      <div>
                                        <p
                                          style={{
                                            margin: "0",
                                          }}
                                        >
                                          Total Adjusted amount for the time
                                          range being viewed by selected
                                          Doctors.
                                        </p>

                                        {/* <p style={{ margin: "0" }}>
                                          Total adjusted (net) production for
                                          the time range being viewed.
                                          Calculation: Gross Production -
                                          Adjustments = Adjusted Production
                                        </p> */}
                                      </div>
                                    </div>
                                  }
                                  trigger="click"
                                  visible={isAdjustedPopoverVisible}
                                  onVisibleChange={handleAdjustedVisibleChange}
                                  style={{ zIndex: "9999999" }}
                                >
                                  <span>Help</span>
                                </Popover>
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
                  <div style={{ marginTop: "2.2rem" }}>
                    {isLoadinggrossData ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <h4
                        className=" text-center d-flex mb-1 cursors"
                        onClick={() => setAdjustedOpen(true)}
                      >
                        {(grossData?.[0]?.adjusted || 0)?.toLocaleString(
                          "en-US",
                          {
                            style: "currency",
                            currency: "USD",
                          }
                        )}{" "}
                      </h4>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="card_doc">
              <div className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                <div className="w-100">
                  <MdOutlineAttachMoney className="clock_icon dash_icon" />
                  <div
                    className="d-flex justify-content-between my-3"
                    style={{ margin: "5px 0" }}
                  >
                    <strong className=" text_color">
                      Collection (Allocated){" "}
                    </strong>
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
                                <Popover
                                  placement="bottomLeft"
                                  content={
                                    <div
                                      style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        width: "400px", // Set a fixed width
                                      }}
                                    >
                                      <span
                                        style={{
                                          fontWeight: "bold",
                                          marginBottom: "8px",
                                          display: "flex",
                                          justifyContent: "space-between", // Aligns text and close icon
                                          alignItems: "center",
                                        }}
                                      >
                                        Help
                                        <span
                                          onClick={closeCollectionPopover}
                                          style={{
                                            cursor: "pointer",
                                            fontSize: "16px",
                                            marginLeft: "8px",
                                          }}
                                        >
                                          &times;{" "}
                                          {/* Close icon (using HTML entity) */}
                                        </span>
                                      </span>
                                      <hr style={{ margin: "8px 0" }} />
                                      <div>
                                        {/* <p
                                          style={{
                                            margin: "0",
                                          }}
                                        >
                                          Collections
                                        </p> */}

                                        <p style={{ margin: "0" }}>
                                          Total collection amount for the time
                                          range being viewed by selected
                                          Doctors.
                                        </p>
                                      </div>
                                    </div>
                                  }
                                  trigger="click"
                                  visible={isCollectionPopoverVisible}
                                  onVisibleChange={
                                    handleCollectionVisibleChange
                                  }
                                  style={{ zIndex: "9999999" }}
                                >
                                  <span>Help</span>
                                </Popover>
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
                  <div className="mt-4">
                    {/* {console.log(' colectionData:>> ', colectionData)} */}
                    {/* <strong className=" text_color mb-1">$</strong> 290,954 */}
                    {isLoadingcollectionData ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <div
                        className=" text-center d-flex  cursors justify-content-between"
                        style={{ marginTop: "35px" }}
                      >
                        <h4
                          className=" text-center d-flex mb-1 cursors"
                          onClick={collectionClick}
                        >
                          <p
                            className=" text_color"
                            style={{ fontSize: "14px" }}
                          ></p>
                          {(
                            colectionData?.[0]?.collections || 0
                          )?.toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD",
                          })}
                        </h4>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="card_doc">
              <div className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                <div className="w-100">
                  <MdOutlineAttachMoney className="clock_icon dash_icon" />
                  <div
                    className="d-flex justify-content-between my-3"
                    style={{ margin: "5px 0", width: "184px" }}
                  >
                    <strong
                      className=" text_color"
                      style={{ width: "154px", textAlign: "start" }}
                    >
                      Collections
                    </strong>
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
                                <Popover
                                  placement="bottomLeft"
                                  content={
                                    <div
                                      style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        width: "400px", // Set a fixed width
                                      }}
                                    >
                                      <span
                                        style={{
                                          fontWeight: "bold",
                                          marginBottom: "8px",
                                          display: "flex",
                                          justifyContent: "space-between", // Aligns text and close icon
                                          alignItems: "center",
                                        }}
                                      >
                                        Help
                                        <span
                                          onClick={closeCollectionPopover}
                                          style={{
                                            cursor: "pointer",
                                            fontSize: "16px",
                                            marginLeft: "8px",
                                          }}
                                        >
                                          &times;{" "}
                                          {/* Close icon (using HTML entity) */}
                                        </span>
                                      </span>
                                      <hr style={{ margin: "8px 0" }} />
                                      <div>
                                        {/* <p
                                          style={{
                                            margin: "0",
                                          }}
                                        >
                                          Collections
                                        </p> */}

                                        <p style={{ margin: "0" }}>
                                          Total collection amount for the time
                                          range being viewed by selected
                                          Doctors.
                                        </p>
                                      </div>
                                    </div>
                                  }
                                  trigger="click"
                                  visible={isunCollectionPopoverVisible}
                                  onVisibleChange={
                                    handleUnCollectionVisibleChange
                                  }
                                  style={{ zIndex: "9999999" }}
                                >
                                  <span>Help</span>
                                </Popover>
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
                  <div className="" style={{ marginTop: "2rem" }}>
                    {/* {console.log(' colectionData:>> ', colectionData)} */}
                    {/* <strong className=" text_color mb-1">$</strong> 290,954 */}
                    {isLoadingcollectionData ? (
                      <Loader paramsHeight={7} imgSize={"60px"} />
                    ) : (
                      <div
                        className=" text-center d-flex  cursors justify-content-between"
                        style={{ marginTop: "0px" }}
                      >
                        <h4
                          className=" text-center d-flex mb-1 cursors"
                          onClick={() => setUnCollectionOpen(true)}
                        >
                          <p
                            className=" text_color"
                            style={{ fontSize: "14px" }}
                          ></p>
                          {(
                            unColectionData?.[0]?.collections || 0
                          )?.toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD",
                          })}
                        </h4>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="card_doc">
              <div className="p-3 mb-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
                <div className="w-100">
                  <FaHandshake className="clock_icon dash_icon" />
                  <div className="d-flex justify-content-between my-3">
                    <strong className=" text_color">Patient Acceptance</strong>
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
                                <Popover
                                  placement="bottomLeft"
                                  content={
                                    <div
                                      style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        width: "400px", // Set a fixed width
                                      }}
                                    >
                                      <span
                                        style={{
                                          fontWeight: "bold",
                                          marginBottom: "8px",
                                          display: "flex",
                                          justifyContent: "space-between", // Aligns text and close icon
                                          alignItems: "center",
                                        }}
                                      >
                                        Help
                                        <span
                                          onClick={closePatientPopover}
                                          style={{
                                            cursor: "pointer",
                                            fontSize: "16px",
                                            marginLeft: "8px",
                                          }}
                                        >
                                          &times;{" "}
                                          {/* Close icon (using HTML entity) */}
                                        </span>
                                      </span>
                                      <div>
                                        <p
                                          style={{
                                            margin: "0",
                                          }}
                                        >
                                          Percentage of patients that Accepted
                                          Treatment for All Exam Types
                                        </p>
                                        <hr style={{ margin: "8px 0" }} />
                                        <p style={{ margin: "0" }}>
                                          Percentage of patients where at least
                                          one plan item was accepted (completed
                                          or scheuled) out of all patients
                                          presented a treatment plan. This KPI
                                          is calculated per provider. For us to
                                          allocate a treatment plan to a
                                          provider, there must be an exam
                                          performed on that patient within 30
                                          days of when the treatment plan was
                                          created. You can edit the actual exam
                                          codes on the Settings - Service Code
                                          Sets page.
                                        </p>
                                      </div>
                                    </div>
                                  }
                                  trigger="click"
                                  visible={isPatientPopoverVisible}
                                  onVisibleChange={handlePatientVisibleChange}
                                  style={{ zIndex: "9999999" }}
                                >
                                  <span>Help</span>
                                </Popover>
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
                  <div className="" style={{ marginTop: "2rem" }}>
                    <h4 className=" text-start d-flex mb-1"> XX</h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <Row>
            <Col lg={4} md={6}>
              <div className="big_cards_card  mt-3  p-3 bg-white shadow-sm">
                {/*card heading  */}
                <div className="d-flex px-2 justify-content-between ">
                  <h6 className="font_bold">Production</h6>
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
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <div
                                    style={{
                                      display: "flex",
                                      flexDirection: "column",
                                      width: "600px", // Set a fixed width
                                    }}
                                  >
                                    <span
                                      style={{
                                        fontWeight: "bold",
                                        marginBottom: "8px",
                                        display: "flex",
                                        justifyContent: "space-between", // Aligns text and close icon
                                        alignItems: "center",
                                      }}
                                    >
                                      Help
                                      <span
                                        onClick={
                                          closeProductionPatientPopover /* Add your close function here */
                                        }
                                        style={{
                                          cursor: "pointer",
                                          fontSize: "16px",
                                          marginLeft: "8px",
                                        }}
                                      >
                                        &times;{" "}
                                        {/* Close icon (using HTML entity) */}
                                      </span>
                                    </span>
                                    <div>
                                      <p
                                        style={{
                                          margin: "0",
                                        }}
                                      >
                                        Production (gross)
                                      </p>
                                      <hr style={{ margin: "8px 0" }} />
                                      <p style={{ margin: "0" }}>
                                        Total gross production for the time
                                        range being viewed
                                      </p>
                                      <p
                                        style={{
                                          margin: "16px 0 0 0", // Add margin-top to increase the gap
                                        }}
                                      >
                                        Production by Type
                                      </p>
                                      <hr style={{ margin: "8px 0" }} />
                                      <p style={{ margin: "0" }}>
                                        Production categorized by provider type,
                                        service type, and then service code
                                      </p>
                                      <p
                                        style={{
                                          margin: "16px 0 0 0", // Add margin-top to increase the gap
                                        }}
                                      >
                                        Production Adjusted
                                      </p>
                                      <hr style={{ margin: "8px 0" }} />
                                      <p style={{ margin: "0" }}>
                                        Total adjusted (net) production for the
                                        time range being viewed. Calculation:
                                        Gross Production - Adjustments =
                                        Adjusted Production Collections
                                      </p>
                                      <p
                                        style={{
                                          margin: "16px 0 0 0", // Add margin-top to increase the gap
                                        }}
                                      >
                                        Collections
                                      </p>
                                      <hr style={{ margin: "8px 0" }} />
                                      <p style={{ margin: "0" }}>
                                        Total amount of collections in the time
                                        range.
                                      </p>
                                      <p
                                        style={{
                                          margin: "16px 0 0 0", // Add margin-top to increase the gap
                                        }}
                                      >
                                        Adjustments
                                      </p>
                                      <hr style={{ margin: "8px 0" }} />
                                      <p style={{ margin: "0" }}>
                                        Total adjustments for the time period
                                      </p>
                                      <p
                                        style={{
                                          margin: "16px 0 0 0", // Add margin-top to increase the gap
                                        }}
                                      >
                                        Number of Patients Seen
                                      </p>
                                      <hr style={{ margin: "8px 0" }} />
                                      <p style={{ margin: "0" }}>
                                        Count of unique Patients seen during the
                                        given time range.
                                      </p>
                                    </div>
                                  </div>
                                }
                                trigger="click"
                                visible={isProductionPopoverVisible}
                                onVisibleChange={handleProductionVisibleChange}
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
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
                {/*end card heading  */}
                <div className="d-flex mt-2 align-items-center">
                  <div
                    className=" px-4   py-2 shadow mr-2 bg-white"
                    style={{ borderRadius: "16px", cursor: "pointer" }}
                  >
                    Hyg
                  </div>
                  <div
                    className="  px-4   py-2  mr-2 bg-white"
                    style={{ borderRadius: "16px", cursor: "pointer" }}
                  >
                    Detail
                  </div>
                </div>
                {/* rounded progress  */}
                <div className="border-bottom py-1 progress_card">
                  <div className="d-flex align-items-center justify-content-between px-2 ">
                    <div></div>
                    <div className="mt-2">
                      {/* <strong className=" text_color mb-1">$</strong> 290,954 */}
                      {isLoadinggrossData ? (
                        <Loader paramsHeight={7} imgSize={"60px"} />
                      ) : (
                        <h5>
                          {(grossData?.[0]?.totalSum || 0)?.toLocaleString(
                            "en-US",
                            {
                              style: "currency",
                              currency: "USD",
                            }
                          )}{" "}
                        </h5>
                      )}
                    </div>
                    <Dropdown
                      className="mt-4"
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
                                <Popover
                                  placement="bottomLeft"
                                  content={
                                    <p>
                                      Total data for the time range being viewed
                                    </p>
                                  }
                                  trigger="click"
                                  style={{ zIndex: "9999999" }}
                                >
                                  <span>Help</span>
                                </Popover>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color hover_dots text-white" />
                    </Dropdown>
                  </div>
                  <div className="d-flex justify-content-around align-items-center">
                    <Progress
                      type="dashboard"
                      percent={75}
                      width={80}
                      gapDegree={180}
                      strokeColor="rgb(69, 210, 185)"
                    />
                  </div>
                </div>
                {/* end rounded progress  */}

                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Adjusted
                  </Col>
                  <Col xs={6} style={{ textAlign: "left" }}>
                    <div>
                      {isLoadinggrossData ? (
                        <Loader paramsHeight={7} imgSize={"60px"} />
                      ) : (
                        <h6 xs={6} style={{ textAlign: "left" }}>
                          {(grossData?.[0]?.adjusted || 0)?.toLocaleString(
                            "en-US",
                            {
                              style: "currency",
                              currency: "USD",
                            }
                          )}{" "}
                        </h6>
                      )}
                    </div>
                  </Col>
                </Row>
                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Collection
                  </Col>
                  <Col xs={6} style={{ textAlign: "left" }}>
                    <div>
                      {isLoadingcollectionData ? (
                        <Loader paramsHeight={7} imgSize={"60px"} />
                      ) : (
                        <h6 xs={6} style={{ textAlign: "left" }}>
                          {(
                            unColectionData?.[0]?.collections || 0
                          )?.toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD",
                          })}{" "}
                        </h6>
                      )}
                    </div>
                  </Col>
                </Row>
                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Adjustments
                  </Col>

                  <Col xs={6} style={{ textAlign: "left" }}>
                    <div>
                      {isLoadingcollectionData ? (
                        <Loader paramsHeight={7} imgSize={"60px"} />
                      ) : (
                        <h6 xs={6} style={{ textAlign: "left" }}>
                          {(
                            grossData?.[0]?.totalAdjustment || 0
                          )?.toLocaleString("en-US", {
                            style: "currency",
                            currency: "USD",
                          })}{" "}
                        </h6>
                      )}
                    </div>
                  </Col>
                </Row>
                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Average Production/NP
                  </Col>

                  <Col xs={6} style={{ textAlign: "left" }}>
                    <div>
                      {isLoadingcollectionData ? (
                        <Loader paramsHeight={7} imgSize={"60px"} />
                      ) : (
                        <h6 xs={6} style={{ textAlign: "left" }}>
                          {(colectionData?.[0]?.avgProd || 0)?.toLocaleString(
                            "en-US",
                            {
                              style: "currency",
                              currency: "USD",
                            }
                          )}{" "}
                        </h6>
                      )}
                    </div>
                  </Col>
                </Row>
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className="big_cards_card  mt-3  p-3 bg-white shadow-sm">
                {/*card heading  */}
                <div className="d-flex px-2 justify-content-between ">
                  <h6 className="font_bold">Avg Production/Hour(Adj)</h6>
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
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots />
                  </Dropdown>
                </div>
                {/*end card heading  */}
                <div className="d-flex mt-2 align-items-center">
                  <div
                    className=" px-4   py-2 shadow mr-2 bg-white"
                    style={{ borderRadius: "16px", cursor: "pointer" }}
                  >
                    Hyg
                  </div>
                  <div
                    className="  px-4   py-2  mr-2 bg-white"
                    style={{ borderRadius: "16px", cursor: "pointer" }}
                  >
                    Detail
                  </div>
                </div>
                {/* rounded progress  */}
                <div className="border-bottom py-1 progress_card">
                  <div className="d-flex align-items-center justify-content-between px-2 ">
                    <div></div>
                    <p className="progress_heading  text_color text-center">
                      Hyg Pre-appmt
                    </p>
                    <Dropdown
                      className="mt-4"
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
                                <Popover
                                  placement="bottomLeft"
                                  content={
                                    <p>
                                      Total data for the time range being viewed
                                    </p>
                                  }
                                  trigger="click"
                                  style={{ zIndex: "9999999" }}
                                >
                                  <span>Help</span>
                                </Popover>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color hover_dots text-white" />
                    </Dropdown>
                  </div>
                  <div className="d-flex justify-content-around align-items-center">
                    <span className="text_color">XX.x%</span>
                    <Progress
                      type="dashboard"
                      percent={75}
                      width={80}
                      gapDegree={180}
                      strokeColor="rgb(69, 210, 185)"
                    />
                  </div>
                </div>
                {/* end rounded progress  */}

                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Hyg Pts Seen
                  </Col>
                  <Col xs={6}>XXX</Col>
                </Row>
                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Hyg Not Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Hyg Pts Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className="big_cards_card  mt-3  p-3 bg-white shadow-sm">
                {/*card heading  */}
                <div className="d-flex px-2 justify-content-between ">
                  <h6 className="font_bold">Restoration/Crown Ratio</h6>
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
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color" />
                  </Dropdown>
                </div>
                {/*end card heading  */}
                <div className="d-flex mt-2 align-items-center">
                  <div
                    className=" px-4   py-2 shadow mr-2 bg-white"
                    style={{ borderRadius: "16px", cursor: "pointer" }}
                  >
                    Hyg
                  </div>
                  <div
                    className="  px-4   py-2  mr-2 bg-white"
                    style={{ borderRadius: "16px", cursor: "pointer" }}
                  >
                    Detail
                  </div>
                </div>
                {/* rounded progress  */}
                <div className="border-bottom py-1 progress_card">
                  <div className="d-flex align-items-center justify-content-between px-2 ">
                    <div></div>
                    <p className="progress_heading  text_color text-center">
                      Hyg Pre-appmt
                    </p>
                    <Dropdown
                      className="mt-4"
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
                                <Popover
                                  placement="bottomLeft"
                                  content={
                                    <p>
                                      Total data for the time range being viewed
                                    </p>
                                  }
                                  trigger="click"
                                  style={{ zIndex: "9999999" }}
                                >
                                  <span>Help</span>
                                </Popover>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color hover_dots text-white" />
                    </Dropdown>
                  </div>
                  <div className="d-flex justify-content-around align-items-center">
                    <span className="text_color">XX.x%</span>
                    <Progress
                      type="dashboard"
                      percent={75}
                      width={80}
                      gapDegree={180}
                      strokeColor="rgb(69, 210, 185)"
                    />
                  </div>
                </div>
                {/* end rounded progress  */}

                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Hyg Pts Seen
                  </Col>
                  <Col xs={6}>XXX</Col>
                </Row>
                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Hyg Not Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Hyg Pts Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
              </div>
            </Col>
            <Col lg={4} md={6}>
              <div className="big_cards_card  mt-3  p-3 bg-white shadow-sm">
                {/*card heading  */}
                <div className="d-flex px-2 justify-content-between ">
                  <h6 className="font_bold">Treatment Acceptance</h6>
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
                              <Popover
                                placement="bottomLeft"
                                content={
                                  <p>
                                    Total data for the time range being viewed
                                  </p>
                                }
                                trigger="click"
                                style={{ zIndex: "9999999" }}
                              >
                                <span>Help</span>
                              </Popover>
                            ),
                            key: "4",
                          },
                        ]}
                      />
                    )}
                  >
                    <BsThreeDots className="text_color" />
                  </Dropdown>
                </div>
                {/*end card heading  */}
                <div className="d-flex mt-2 align-items-center">
                  <div
                    className=" px-4   py-2 shadow mr-2 bg-white"
                    style={{ borderRadius: "16px", cursor: "pointer" }}
                  >
                    Hyg
                  </div>
                  <div
                    className="  px-4   py-2  mr-2 bg-white"
                    style={{ borderRadius: "16px", cursor: "pointer" }}
                  >
                    Detail
                  </div>
                </div>
                {/* rounded progress  */}
                <div className="border-bottom py-1 progress_card">
                  <div className="d-flex align-items-center justify-content-between px-2 ">
                    <div></div>
                    <p className="progress_heading  text_color text-center">
                      Hyg Pre-appmt
                    </p>
                    <Dropdown
                      className="mt-4"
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
                                <Popover
                                  placement="bottomLeft"
                                  content={
                                    <p>
                                      Total data for the time range being viewed
                                    </p>
                                  }
                                  trigger="click"
                                  style={{ zIndex: "9999999" }}
                                >
                                  <span>Help</span>
                                </Popover>
                              ),
                              key: "4",
                            },
                          ]}
                        />
                      )}
                    >
                      <BsThreeDots className="text_color hover_dots text-white" />
                    </Dropdown>
                  </div>
                  <div className="d-flex justify-content-around align-items-center">
                    <span className="text_color">XX.x%</span>
                    <Progress
                      type="dashboard"
                      percent={75}
                      width={80}
                      gapDegree={180}
                      strokeColor="rgb(69, 210, 185)"
                    />
                  </div>
                </div>
                {/* end rounded progress  */}

                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Hyg Pts Seen
                  </Col>
                  <Col xs={6}>XXX</Col>
                </Row>
                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Hyg Not Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
                <Row className="border-bottom py-2">
                  <Col xs={6} style={{ textAlign: "right" }}>
                    Hyg Pts Re-appntd.
                  </Col>
                  <Col xs={6}>XX</Col>
                </Row>
              </div>
            </Col>
            <Col lg={8} md={12}>
              <Card className="p-3 mt-3">
                <strong className="mb-3">Top Production Codes</strong>
                {/* <div className='d-flex justify-content-between'>
                  <Select
                    // mode="multiple"
                    style={{ width: '30%' }}
                    placeholder='Select Any'
                    // defaultValue={['a10', 'c12']}
                    onChange={handleChange}
                  >
                    {children}
                  </Select>
                  <Search
                    placeholder='input search text'
                    onSearch={onSearch}
                    style={{ width: 200 }}
                  />
                </div> */}
                <div
                  className="ag-theme-alpine mt-2"
                  style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
                >
                  {isLoadinggrossData ? (
                    <Skeleton
                      count={12}
                      style={{ height: "3rem", marginBottom: "0.5rem" }}
                      baseColor="#f7f7f7"
                      highlightColor="#D4D4D8"
                      width="100%"
                    />
                  ) : (
                    <AgGridReact
                      ref={gridRef}
                      rowData={grossData}
                      columnDefs={columnDefs}
                      defaultColDef={defaultColDef}
                      animateRows={true}
                      rowSelection="multiple"
                      onGridReady={onGridReady}
                      enableBrowserTooltips={true}
                      pagination={true}
                      paginationPageSize={50}
                      debounceVerticalScrollbar={true}
                    />
                  )}
                </div>
              </Card>
            </Col>
          </Row>
          <Card className="p-3 mt-3">
            <strong className="">Patients Seen</strong>
            <div className="d-flex justify-content-between mt-4">
              <Dropdown
                placement="rightTop"
                arrow
                trigger={["click"]}
                overlay={() => (
                  <Menu
                    items={[
                      { label: <span>Campaigns</span>, key: "0" },
                      { label: <span>Tasks</span>, key: "1" },
                    ]}
                  />
                )}
              >
                <Button
                  className="addOne mb-2"
                  style={{ width: "max-content" }}
                >
                  <strong>Create +</strong>
                </Button>
              </Dropdown>
              <Search
                placeholder="input search text"
                onSearch={onSearch}
                style={{ width: 200 }}
              />
            </div>
            <div
              className="ag-theme-alpine mt-1"
              style={{ height: "40vh", width: "100%", color: "#1b2a55" }}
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
          </Card>
        </div>
      </Container>
      <Gross setGrossOpen={setGrossOpen} grossOpen={grossOpen} />
      <Collectioin
        setcollectionOpen={setcollectionOpen}
        collectionOpen={collectionOpen}
      />
      <UnCollectioin
        setUnCollectionOpen={setUnCollectionOpen}
        UnCollectionOpen={UnCollectionOpen}
      />
      <Adjusted setAdjustedOpen={setAdjustedOpen} adjustedOpen={adjustedOpen} />
    </>
  );
};

export default Doctor;
