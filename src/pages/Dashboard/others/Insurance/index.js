import React, { useCallback, useEffect } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { BsCalendarDate, BsCheck2Square, BsThreeDots } from "react-icons/bs";
import { GrDocumentUser } from "react-icons/gr";
import { FaUserCheck, FaFileDownload } from "react-icons/fa";
import { Dropdown, Menu, Select, Switch, Tooltip } from "antd";
import RunningLoader from "../../../../UI/Loader/RunningLoader";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import { useRef } from "react";
import { useState } from "react";
import Help from "../../../../components/common/HelpMessage";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { useContext } from "react";
import { Loader } from "../../../../UI/Loader/Loader";
import SelectedPatientOverview from "../../../../components/PatientOverviews/SelectedPatientOverview";
import Skeleton from "react-loading-skeleton";
import { AgGridReact } from "ag-grid-react";
import FilterDashboard from "../../dashboardHome/FilterDashboard";
import { toast } from "react-toastify";
import PatientEliModal from "./PatientEliModal";
import axiosInstance from "../../../../helper/axiosInstance/axiosInstance";
import DentalBenefitForm from "./DentalBenefitForm";
import { useDispatch, useSelector } from "react-redux";
import SearchPatientOverview from "../../../../components/PatientOverviews/SearchPatientOverview";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";

const Insurance = () => {
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [toggle, setToggle] = useState(null);
  const [selected, setSelected] = useState({});
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [allPatData, setAllPatData] = useState([]);
  const [columnDefs, setColumnDefs] = useState([]);
  const [dentalBenefitFormOpen, setDentalBenefitFormOpen] = useState(false);
  const [patientEliModalOpen, setPatientEliModalOpen] = useState(false);
  const [checkEligibility, setCheckEligibility] = useState({});
  const [patId, setPatId] = useState({});
  const [activeTab, setActiveTab] = useState("Tab1");
  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const dispatch = useDispatch();
  const {
    inputFields,
    inputFieldsValue,
    isModalOpen,
    setIsModalOpen,
    msg,
    setMsg,
    setPatientInputFields,
    startDate,
    endDate,
  } = useContext(Context);
  const {
    insuranceList,
    insuranceBasic,
    isLoadingInsuranceBasic,
    insurancePatient,
    isLoadingInsurancePatient,
  } = useSelector((state) => state.insurancePageSlice);
  const isMobile = window.innerWidth <= 768;
  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };

  const handelEligibility = async (params) => {
    setPatId(params.data.id);
    // setLoading(true)
    // console.log("params", params);
    if (params.data.carrierNum && params.data.carrierName) {
      try {
        const finalValues = {
          clinicid: inputFields,
          patientid: params.data.patientid,
          carrierNum: params.data.carrierNum,
          carrierName: params.data.carrierName,
        };
        // console.log('finalValues', finalValues)
        const response = await axiosInstance.post(
          "/api/Insurance/check-eligibility",
          finalValues
        );
        // console.log('response', response)
        if (response?.data?.status?.isSuccess === true) {
          toast.success("Eligibility Checked", {
            position: "top-right",
          });
          setCheckEligibility(response?.data?.data);
          setPatientEliModalOpen(true);
        } else {
          toast.error("Eligibility Check Failed", {
            position: "top-right",
          });
        }
      } catch (error) {
        console.log("error", error);
        // Handle validation errors or other errors
        // setLoading(false)
        toast.error(error.message, {
          position: "top-right",
        });
      }
    }
  };

  useEffect(() => {
    setAllPatData(insurancePatient);
  }, [insurancePatient, insuranceList]);

  const showModalPlan = (params) => {
    // console.log("params?.data?.patientId", params);
    setSearchPatientOverviewModal(true);
    setPatientInputFields(params);
    setActiveTab("Tab4");
  };

  useEffect(() => {
    setColumnDefs([
      {
        headerName: "Patient",
        field: "name",
        width: isMobile ? 100 : 300,
        minWidth: isMobile ? 100 : 350,

        cellRenderer: function (params) {
          // console.log("params", params);
          return (
            <p
              className="ag_grid_caps cursors head_td"
              onClick={() => showModalPlan(params?.data?.patientid)}
            >
              {params.value}
            </p>
          );
        },
      },
      {
        headerName: "Insurance Company",
        field: "carrierName",
        width: isMobile ? 150 : 200,
        minWidth: isMobile ? 150 : 250,

        cellRenderer: function (params) {
          return (
            <p className="ag_grid_caps ag_provider_name_cell">
              {params.value === null ? "..." : params.value}
            </p>
          );
        },
      },
      {
        headerName: "Payer",
        field: "carrierName",
        width: isMobile ? 250 : 200,
        minWidth: isMobile ? 250 : 250,

        cellRenderer: function (params) {
          return (
            <Select
              className="responsive-insurance-select"
              style={{ width: "99%" }}
              defaultValue={params.data.carrierName}
              placeholder="No Payer Selected"
            >
              {insuranceList?.map((option, id) => (
                <Select.Option key={id} value={option.carrierName}>
                  {option.carrierName}
                </Select.Option>
              ))}
            </Select>
          );
        },
      },
      {
        headerName: "Subscriber ID",
        field: "subscriberId",
        width: isMobile ? 130 : 180,
        minWidth: isMobile ? 130 : 230,

        cellRenderer: function (params) {
          return (
            <p className="ag_grid_caps ag_provider_name_cell">
              {params.value === null ? "..." : params.value}
            </p>
          );
        },
      },
      {
        headerName: "Actions",
        field: "",
        width: isMobile ? 120 : 100,
        minWidth: isMobile ? 120 : 100,

        filter: false,
        cellRenderer: function (params) {
          return (
            <div className="ag_grid_caps ag_action_buttons">
              {params.data.subscriberId && params.data.carrierName && (
                <>
                  <Tooltip placement="left" title="Check Eligibility">
                    <BsCheck2Square
                      className="mx-2 edit_btn action_icon"
                      onClick={() => handelEligibility(params)}
                      style={{
                        cursor: "pointer",
                      }}
                    />
                  </Tooltip>
                  <Tooltip placement="right" title="Dental Benefits">
                    <Button
                      onClick={() => {
                        setSelected(params.data);
                        setDentalBenefitFormOpen(true);
                      }}
                      className="actions_ag_grid_btn shadow rounded align-items-center forms action_button"
                      style={{
                        cursor: "pointer",
                        backgroundColor: "transparent",
                      }}
                    >
                      <img
                        src={require("../../../../assets/img/Form/form.svg")}
                        alt="form"
                        className="form_icon"
                      />
                    </Button>
                  </Tooltip>
                </>
              )}
            </div>
          );
        },
      },
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [insuranceList]);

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
    // alert("Hello")
    if (toggle) {
      const newData = allPatData?.filter(
        (e) => e.subscriberId !== null && e.carrierName !== null
      );
      setRowData(newData);
    } else {
      // console.log('allPatData', allPatData)
      setRowData(allPatData);
    }
  }, [toggle, allPatData]);

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Insurance Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Insurance.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [gridRef, inputFieldsValue]);

  const switchChange = (checked) => {
    setToggle(checked);
  };
  // console.log('insuranceBasic', insuranceBasic)
  return (
    <div>
      <Container className="dashboard_section mt-4">
        <div className="d-md-flex align-items-start justify-content-start mb-0 mb-md-5">
          <div
            className=" pr-5 mr-5 pr-md-4 mb-3 mb-md-0"
            style={{ width: "260px" }}
          >
            <h3> Insurance</h3>
          </div>
          <div className="border-left pl-md-4 divider insurence-text">
            <h4 className="mb-0">
              Good Morning Nitesh! You have{" "}
              <strong style={{ color: "#4DD3BC" }}>
                {/* {isLoadingInsuranceBasic ? (<RunningLoader />) : (insuranceBasic?.patientsScheduled)} */}
                {isLoadingInsuranceBasic ? (
                  <RunningLoader />
                ) : (
                  insuranceBasic.patientsScheduled
                )}
              </strong>{" "}
              patients scheduled out of which{" "}
              <strong style={{ color: "#4DD3BC" }}>
                {" "}
                {/* {isLoadingInsuranceBasic ? (<RunningLoader />) : (insuranceBasic?.insuredPatients */}
                {isLoadingInsuranceBasic ? (
                  <RunningLoader />
                ) : (
                  insuranceBasic.insuredPatients
                )}
              </strong>{" "}
              have an insurance plan. You have{" "}
              <strong style={{ color: "#4DD3BC" }}>
                {/* {isLoadingInsuranceBasic ? (<RunningLoader />) : (insuranceBasic?.verified)}{" "} */}
                {isLoadingInsuranceBasic ? (
                  <RunningLoader />
                ) : (
                  insuranceBasic.verified
                )}{" "}
              </strong>
              patients already verified.
            </h4>
          </div>
        </div>
      </Container>

      <Container className="mt-3">
        <div className="filter_dashboard_left_side d-flex align-items-center mb-2">
          <FilterDashboard />
        </div>
        {/* cards 1st section *********************************************************************** */}
        <Row className="mt-3">
          <Col className="insurence_col">
            <div className="p-3  justify-content-center text-center shadow-sm bg-white d-flex border_radius">
              <div className="w-100">
                <BsCalendarDate className="cards_icons mb-2" />
                <div className="details mt-2">
                  <div className="d-flex justify-content-between mb-1">
                    <p className="progress_heading text_color ">
                      Patients Scheduled
                    </p>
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
                                      "Total Patients Scheduled for the time range being viewed"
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
                  <div className="">
                    {/* {/ <small className="text_color">$</small> /} */}
                    <h4 className="amt_data ">
                      {isLoadingInsuranceBasic ? (
                        <Loader paramsHeight={4} imgSize={"60px"} />
                      ) : (
                        insuranceBasic?.patientsScheduled || 0
                      )}

                      {/* {/ {isLoadingInsuranceBasic ? (<Loader paramsHeight={7} imgSize={"60px"} />) : insuranceBasic?.patientsScheduled} /} */}
                    </h4>
                  </div>
                </div>
                {/* <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                Today
              </small> */}
              </div>
            </div>
          </Col>

          <Col className="">
            <div className="p-3  justify-content-center text-center shadow-sm bg-white d-flex border_radius">
              <div className="w-100">
                <GrDocumentUser className="cards_icons mb-2" />
                <div className="details mt-2">
                  <div className="d-flex justify-content-between mb-1">
                    <p className="progress_heading text_color ">
                      Insured Patients
                    </p>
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
                                      "Total Insured Patients for the time range being viewed"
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
                  <div className="">
                    {/* {/ <small className="text_color">$</small> /} */}
                    <h4 className="amt_data ">
                      {isLoadingInsuranceBasic ? (
                        <Loader paramsHeight={4} imgSize={"60px"} />
                      ) : (
                        insuranceBasic?.insuredPatients || 0
                      )}

                      {/* {/ {isLoadingInsuranceBasic ? (<Loader paramsHeight={7} imgSize={"60px"} />) : insuranceBasic?.insuredPatients} /} */}
                    </h4>
                  </div>
                </div>
                {/* <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                Today
              </small> */}
              </div>
            </div>
          </Col>

          <Col className="">
            <div className="p-3  justify-content-center text-center shadow-sm bg-white d-flex border_radius">
              <div className="w-100">
                <FaUserCheck className="cards_icons mb-2" />
                <div className="details mt-2">
                  <div className="d-flex justify-content-between mb-1">
                    <p className="progress_heading text_color ">
                      Verified (within 1 month)
                    </p>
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
                                      "Total number of verified patients within the one-month time range being  viewed"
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
                  <div className="">
                    {/* {/ <small className="text_color">$</small> /} */}
                    <h4 className="amt_data ">
                      {isLoadingInsuranceBasic ? (
                        <Loader paramsHeight={4} imgSize={"60px"} />
                      ) : (
                        insuranceBasic?.verified || 0
                      )}
                      {/* {/ {isLoadingInsuranceBasic ? (<Loader paramsHeight={7} imgSize={"60px"} />) : insuranceBasic?.verified} /} */}
                    </h4>
                  </div>
                </div>
                {/* <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                Today
              </small> */}
              </div>
            </div>
          </Col>

          <Col className="">
            <div className="p-3  justify-content-center text-center shadow-sm bg-white d-flex border_radius insurence_div">
              <div className="w-100">
                <FaUserCheck className="cards_icons mb-2" />
                <div className="details mt-2">
                  <div className="d-flex justify-content-between mb-1">
                    <p className="progress_heading text_color ">
                      Staff Costs Saved
                    </p>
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
                                      "Total Staff Costs Saved for the time range being viewed"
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
                  <div className="">
                    {/* {/ <small className="text_color">$</small> /} */}
                    <h4 className="amt_data ">
                      xxx
                      {/* {/ {isLoadingInsuranceBasic ? (<Loader paramsHeight={7} imgSize={"60px"} />) : insuranceBasic?.verified} /} */}
                    </h4>
                  </div>
                </div>
                {/* <small className=" mt-2 font_bold text_color justify-content-start d-flex">
                Today
              </small> */}
              </div>
            </div>
          </Col>
        </Row>

        {/* cards 2nd section *********************************************  */}

        <Card className="mt-4 p-3">
          <div className="d-flex justify-content-end align-items-center mb-2">
            <h5 className="mr-2 progress_heading text_color mb-0">
              Show Insured Patients
            </h5>
            <Switch
              size="small"
              defaultChecked={toggle}
              onChange={switchChange}
            />
          </div>
          <div className="d-flex justify-content-between align-items-center mt-2">
            <h5 className="mb-2 p-0 progress_heading text_color ">
              Insurance Verification
            </h5>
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
          {/* ag grids  */}
          {isLoadingInsurancePatient ? (
            <div className="mt-0" style={{ height: "70vh", width: "100%" }}>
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
              style={{ height: "60vh", width: "100%", color: "#1b2a55" }}
            >
              <AgGridReact
                // key={gridKey}
                ref={gridRef}
                rowData={rowData}
                columnDefs={columnDefs}
                defaultColDef={defaultColDef}
                animateRows={true}
                rowSelection="multiple"
                // onGridReady={onGridReady}
                enableBrowserTooltips={true}
                pagination={true}
                paginationPageSize={50}
                debounceVerticalScrollbar={true}
                // paginationAutoPageSize={true}
              />
            </div>
          )}
        </Card>
      </Container>
      <Help
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        msg={msg}
      />
      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        activeTab={activeTab}
        isOpd={false}
        setActiveTab={setActiveTab}
      />
      <PatientEliModal
        patientEliModalOpen={patientEliModalOpen}
        patId={patId}
        setPatientEliModalOpen={setPatientEliModalOpen}
        checkEligibility={checkEligibility}
        setCheckEligibility={setCheckEligibility}
      />
      <DentalBenefitForm
        dentalBenefitFormOpen={dentalBenefitFormOpen}
        setDentalBenefitFormOpen={setDentalBenefitFormOpen}
        selected={selected}
        setSelected={setSelected}
      />
    </div>
  );
};

export default Insurance;
