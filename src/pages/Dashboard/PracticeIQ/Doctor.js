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
import HelpMessage from "../../../components/common/HelpMessage";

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
  const { setIsModalOpen, setMsg, isModalOpen, msg } = useContext(Context);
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
  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };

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
  const providerCollectionsAllocatedHelpText = (
    <>
      <h5>Collection (Allocated) – Help Guide</h5>

      <p>
        This KPI represents the total amount of collections specifically
        attributed to a provider (doctor) within the selected date range. It
        helps track the actual cash revenue generated by individual providers,
        offering insights into performance and productivity.
      </p>

      <h6 style={{ marginTop: "16px" }}>KPI Calculation Explanation</h6>
      <p>Collections for a provider are calculated by summing:</p>
      <ul style={{ paddingLeft: "20px" }}>
        <li>
          <strong>
            Patient Payments (<code>SplitAmt</code>):
          </strong>{" "}
          Payments made directly by patients and attributed to the provider.
        </li>
        <li>
          <strong>
            Insurance Payments (<code>InsPayAmt</code>):
          </strong>{" "}
          Reimbursements received from insurance companies for procedures
          completed by the provider.
        </li>
      </ul>

      <p>
        <strong>Formula:</strong>
        <br />
        Provider Collections = SUM(<code>SplitAmt</code> for Provider) + SUM(
        <code>InsPayAmt</code> for Provider)
      </p>

      <h6 style={{ marginTop: "16px" }}>Example</h6>
      <p>
        For <strong>Dr. Smith</strong>, during the month of May:
      </p>
      <ul style={{ paddingLeft: "20px" }}>
        <li>Patient Payments = $12,000</li>
        <li>Insurance Payments = $18,000</li>
      </ul>
      <p>
        <strong>Collections = $12,000 + $18,000 = $30,000</strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Purpose</h6>
      <p>
        This metric helps evaluate the financial contribution of individual
        providers to the clinic. It supports compensation planning, performance
        reviews, and strategic financial management.
      </p>
    </>
  );
  const collectionsHelpText = (
    <>
      <h5>Collections – Help Guide</h5>

      <p>
        This KPI tracks the total amount collected by the dental office within
        the selected date range. It includes all payments received directly from
        patients as well as reimbursements from insurance providers. This metric
        is crucial for understanding the clinic’s cash inflow and overall
        financial health.
      </p>

      <h6 style={{ marginTop: "16px" }}>KPI Calculation Explanation</h6>
      <p>Collections are calculated by summing:</p>
      <ul style={{ paddingLeft: "20px" }}>
        <li>
          <strong>
            Patient Payments (<code>SplitAmt</code>):
          </strong>{" "}
          Amounts directly collected from patients, typically entered through
          payment splits.
        </li>
        <li>
          <strong>
            Insurance Payments (<code>InsPayAmt</code>):
          </strong>{" "}
          Amounts reimbursed by insurance companies for claims submitted.
        </li>
      </ul>

      <p>
        <strong>Formula:</strong>
        <br />
        Total Collections = Patient Payments (<code>SplitAmt</code>) + Insurance
        Payments (<code>InsPayAmt</code>)
      </p>

      <h6 style={{ marginTop: "16px" }}>Example</h6>
      <p>During the selected date range:</p>
      <ul style={{ paddingLeft: "20px" }}>
        <li>Patient Payments = $30,000</li>
        <li>Insurance Payments = $20,000</li>
      </ul>
      <p>
        <strong>Total Collections = $30,000 + $20,000 = $50,000</strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Purpose</h6>
      <p>
        This metric helps evaluate the effectiveness of revenue collection
        processes and supports financial planning and cash flow management.
      </p>
    </>
  );
  const productionGrossHelpText = (
    <>
      <h5>Production (Gross) – Help Guide</h5>

      <p>
        This section calculates the total revenue generated from all completed
        dental procedures performed during the selected time range{" "}
        <strong>for the selected providers</strong>. It represents the{" "}
        <strong>gross production value</strong> before applying any deductions
        such as adjustments, write-offs, or discounts.
      </p>

      <h6 style={{ marginTop: "16px" }}>Logic and Calculation</h6>
      <p>
        The system filters all procedure records (<code>Procedurelog</code>)
        where:
      </p>
      <ul style={{ paddingLeft: "20px" }}>
        <li>
          The <strong>ProcStatus</strong> is marked as <code>'C'</code>{" "}
          (Completed), and the procedure is performed by one of the{" "}
          <strong>selected providers</strong>.
        </li>
        <li>
          The <strong>ProcDate</strong> falls within the selected date range{" "}
          <strong>and</strong> is also associated with one of the selected
          providers.
        </li>
        <li>
          The total gross production is calculated by summing the{" "}
          <strong>ProcFee</strong> values of these completed procedures.
        </li>
      </ul>

      <h6 style={{ marginTop: "16px" }}>Formula</h6>
      <p>
        <strong>Gross Production = Sum of ProcFee</strong> for all completed
        procedures (ProcStatus = 'C') by selected providers within the date
        range.
      </p>

      <h6 style={{ marginTop: "16px" }}>Example Calculation</h6>
      <p>
        If Dr. A and Dr. B completed the following procedures between May 1 and
        May 10:
      </p>
      <ul style={{ paddingLeft: "20px" }}>
        <li>Dr. A: $200, $300</li>
        <li>Dr. B: $150</li>
      </ul>
      <p>
        <strong>Production (Gross) = $200 + $300 + $150 = $650</strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Purpose</h6>
      <p>
        This metric helps assess the total clinical output per provider and
        gives insight into productivity trends across the practice. It's useful
        for setting benchmarks, evaluating performance, and guiding business
        decisions.
      </p>
    </>
  );
  const adjustedProductionPerProviderHelpText = (
    <>
      <h5>Adjusted Production (Per Provider) – Help Guide</h5>

      <p>
        This KPI measures the <strong>net production</strong> generated by a
        specific provider within the selected time range. It adjusts gross
        production by subtracting write-offs and applying financial adjustments,
        offering a more accurate view of the provider’s actual revenue
        contribution.
      </p>

      <p>
        <strong>Adjusted production</strong> reflects only the portion of
        production that is collected or expected to be collected, making it
        useful for tracking true financial performance at the provider level.
      </p>

      <h6 style={{ marginTop: "16px" }}>KPI Calculation Explanation</h6>
      <p>The calculation combines the following components:</p>
      <ul style={{ paddingLeft: "20px" }}>
        <li>
          <strong>Gross Production:</strong> Total procedural value from
          completed work by the provider, based on payments received.
        </li>
        <li>
          <strong>Write-Offs:</strong> Insurance reductions or contractual
          adjustments tied to the provider’s procedures.
        </li>
        <li>
          <strong>Adjustments:</strong> Financial modifications such as:
          <ul style={{ paddingLeft: "20px" }}>
            <li>
              <strong>Negative Adjustments:</strong> Reductions like discounts
              or refunds.
            </li>
            <li>
              <strong>Positive Adjustments:</strong> Additions like backdated
              charges or corrections.
            </li>
          </ul>
        </li>
      </ul>

      <h6 style={{ marginTop: "16px" }}>Formula</h6>
      <p>
        <strong>
          Adjusted Production = Gross Production - Write-Offs - Negative
          Adjustments + Positive Adjustments
        </strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Example</h6>
      <p>If for Dr. Lee in a given period:</p>
      <ul style={{ paddingLeft: "20px" }}>
        <li>Gross Production = $40,000</li>
        <li>Write-Offs = $3,000</li>
        <li>Negative Adjustments = $1,500</li>
        <li>Positive Adjustments = $500</li>
      </ul>
      <p>
        Then:
        <br />
        <strong>Total Adjustment = 3,000 + 1,500 - 500 = $4,000</strong>
        <br />
        <strong>Adjusted Production = 40,000 - 4,000 = $36,000</strong>
      </p>

      <h6 style={{ marginTop: "16px" }}>Purpose</h6>
      <p>
        This KPI helps evaluate each provider’s true contribution to the
        clinic’s revenue by considering all financial factors that affect
        production. It supports more accurate compensation, forecasting, and
        performance analysis.
      </p>
    </>
  );

  return (
    <>
      <Container className="dashboard_section mt-2">
        <div className="d-flex flex-column flex-md-row justify-content-between mb-2 ">
          <div className="filter_dashboard_left_side d-flex align-items-center mb-2 mb-sm-0 doctorDashboard">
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
          <div className="  mt-1 mb-md-3 xxxxxxxxxx">
            <div className="card_doc">
              <div className="p-3 mb-1 mb-md-4 justify-content-center text-center shadow-sm bg-white d-flex border_radius">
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
                                <div
                                  onClick={() =>
                                    helpMsg(productionGrossHelpText)
                                  }
                                >
                                  Help{" "}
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
              <div className="p-3  mb-1 mb-md-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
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
                                <div
                                  onClick={() =>
                                    helpMsg(
                                      adjustedProductionPerProviderHelpText
                                    )
                                  }
                                >
                                  Help{" "}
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
              <div className="p-3  mb-1 mb-md-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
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
                                <div
                                  onClick={() =>
                                    helpMsg(
                                      providerCollectionsAllocatedHelpText
                                    )
                                  }
                                >
                                  Help{" "}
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
              <div className="p-3  mb-1 mb-md-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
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
                                <div
                                  onClick={() => helpMsg(collectionsHelpText)}
                                >
                                  Help{" "}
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
              <div className="p-3  mb-1 mb-md-4   justify-content-center text-center shadow-sm bg-white d-flex border_radius">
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
                              label: <div>Help </div>,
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
                            label: <div>Help </div>,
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
      <HelpMessage
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        msg={msg}
      />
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
