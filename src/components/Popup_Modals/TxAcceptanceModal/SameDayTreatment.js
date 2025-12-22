import React, { useCallback, useContext, useEffect } from "react";
import Grid from "../../common/ModalGrid";
import { useRef } from "react";
import { useState } from "react";
import moment from "moment";
import { Context } from "../../common/AppCentralisedDataStore";
import { fechsameDayTreatment } from "../../../redux/PracticeIQSlice/DashboardDataSlice";
import { useDispatch, useSelector } from "react-redux";
import SelectedPatientOverview from "../../PatientOverviews/SelectedPatientOverview";
import { set } from "date-fns";
import { Button, Card, Col, Row } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import { Dropdown, Menu } from "antd";
import { BsThreeDots } from "react-icons/bs";
import { Loader } from "../../../UI/Loader/Loader";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const SameDayTreatment = ({ sameDayPlanData, isLoadingSameDayPlan }) => {
  // console.log("sameDayPlanData", sameDayPlanData);
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const {
    startDate,
    endDate,
    inputFieldsValue,
    inputFields,
    setIsModalOpen,
    setMsg,
    setPatientInputFields,
  } = useContext(Context);
  // const { sameDayPlanData, isLoadingSameDayPlan } = useSelector(
  //   (state) => state.practiceIQData
  // );

  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  // useEffect(() => {
  //   dispatch(fechsameDayTreatment({ startDate, endDate, inputFields }));
  // }, [startDate, endDate, inputFields, dispatch]);
  // console.log("sameDayPlanData", sameDayPlanData);
  const openPatientOverView = (params) => {
    setPatientInputFields(params?.data?.id);
    setPatientOverViewData(params?.data?.id);
    setPatientOverViewModal(true);
  };
  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "name",
      floatingFilter: true,
      width: 150,
      minWidth: 200,
      cellRenderer: function (params) {
        return (
          <p
            className="ag_grid_caps cursors head_td "
            onClick={() => openPatientOverView(params)}
          >
            {params.value}
          </p>
        );
      },
    },
    {
      headerName: "Total Fee $",
      field: "totalFee",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "Services",
      field: "services",
      width: 200,
      minWidth: 250,
      cellRenderer: function (params) {
        return <p className=" ag_grid_caps cursors  ">{params.value}</p>;
      },
    },

    {
      headerName: "Provider",
      field: "provider",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className=" ag_grid_caps cursors ">{params.value}</p>;
      },
    },
    {
      headerName: "New Patient",
      field: "newPatient",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className="  ag_grid_caps cursors  ">{params.value}</p>;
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
    if (sameDayPlanData?.data) {
      setRowData(sameDayPlanData.data);
    }
  }, [sameDayPlanData]);

  const onGridReady = (params) => {
    gridRef.current = params;
  };

  const onBtnExport = useCallback(() => {
    if (!gridRef.current?.api) return;

    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Same Day treatment Excel exported : ${startDate} to ${endDate}`,
      })
    );

    gridRef.current.api.exportDataAsCsv({
      fileName: `${inputFieldsValue} Same Day Treatment.csv`,
    });
  }, [inputFieldsValue, startDate, endDate, inputFields]);

  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };
  const sameDayTreatmentHelpText = (
    <>
      <h5>Same Day Treatment – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        The dollar amount of all treatment items completed on the same day the
        treatment plan was created.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Scope:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        Includes all treatment procedures that are completed on the same day
        they are planned, covering various dental services.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        To calculate Same Day Treatment, you need to sum up the dollar amounts
        of all treatment items that are finalized on the same day the treatment
        plan is established.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Example:</strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        Treatment A: $300
        <br />
        Treatment B: $150
        <br />
        Treatment C: $200
      </div>
      <p style={{ marginTop: "8px" }}>
        <strong>Total Same Day Treatment = $300 + $150 + $200 = $650</strong>
      </p>
    </>
  );
  const sameDayPatientHelpText = (
    <>
      <h5>Same Day Treatment Patients – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        The number of patients who receive their treatment on the same day as
        their initial consultation.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Scope:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        Includes all patients who complete at least one treatment procedure on
        the same day their consultation or treatment plan is created.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        To calculate Same Day Treatment Patients, count the total number of
        unique patients whose treatment date matches their consultation date.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Example:</strong>
      </div>
      <div style={{ marginLeft: "16px" }}>
        Patient A: Consultation & Treatment on same day ✔️
        <br />
        Patient B: Consultation & Treatment on same day ✔️
        <br />
        Patient C: Treatment on a later date ❌
      </div>

      <p style={{ marginTop: "8px" }}>
        <strong>Total Same Day Treatment Patients = 2</strong>
      </p>
    </>
  );
  const sameDayNPTreatmentHelpText = (
    <>
      <h5>Same Day NP Treatment – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This data measures the amount of new patients who receive their
        treatment on the same day of their first visit to the dental office.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        This data is calculated by summing up the total amount of new patients
        who receive same day treatment within a specified period.
      </div>
    </>
  );
  const sameDayNPsCountHelpText = (
    <>
      <h5>Same Day NPs Count – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This data measures the number of new patients who receive their
        treatment on the same day of their first visit to the dental office.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        This data is calculated by count number of new patients who receive same
        day treatment within a specified period.
      </div>
    </>
  );
  const sameDayEmerTreatmentHelpText = (
    <>
      <h5>Same Day Emer Treatment – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        This data measures and tracks the number of emergency patients who
        received treatment on the same day they arrived at the dental office.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>

      <div style={{ marginLeft: "16px", marginTop: "8px" }}>
        1. Identify the total amount of emergency patients who visited the
        office within a given time period.
        <br />
        2. summing up the total amount of emergency patients who receive same
        day treatment within a specified period.
      </div>
    </>
  );

  const sameDayNPTxPercentHelpText = (
    <>
      <h5>Same Day NP Tx % – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        The percentage of new patients who receive treatment on the same day of
        their initial visit.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Data Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        The Same Day Treatment New Patients Percent is calculated by dividing
        the number of new patients who receive treatment on the same day of
        their initial visit by the total number of new patients, then
        multiplying by 100 to get a percentage.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Simple Math Explanation:</strong>
      </div>

      <div style={{ marginLeft: "16px", marginTop: "8px" }}>
        If 30 new patients visited the dental office in a month, and 10 of those
        patients received same-day treatment, the calculation would be:
      </div>

      <div style={{ marginLeft: "16px", marginTop: "8px" }}>
        Number of patients who received same-day treatment: 10
        <br />
        Total number of new patients: 30
        <br />
        Formula: (10 / 30) x 100
      </div>

      <p style={{ marginTop: "8px" }}>
        <strong>Result: 33.33% (rounded to two decimal places)</strong>
      </p>
    </>
  );
  const sameDayEmerCountHelpText = (
    <>
      <h5>Same Day Emer Count – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        Same Day Treatment Emergency Patients Count measures the number of
        emergency patients who receive treatment on the same day they visit the
        dental office.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        Total number of emergency patients on the same day they are seen:
      </div>
    </>
  );
  const sameDayEmerTxPercentHelpText = (
    <>
      <h5>Same Day Emer Tx % – Help Guide</h5>

      <strong>Description:</strong>
      <div style={{ marginTop: "8px" }}>
        The number of emergency patients who receive treatment on the same day.
      </div>

      <div style={{ marginTop: "8px" }}>
        <strong>Simple Math Calculation:</strong>
      </div>
      <div style={{ marginTop: "8px" }}>
        (Number of Same Day Emergency Patients / Total Number of new Patients) *
        100
      </div>
    </>
  );

  return (
    <>
      <Card className="p-3 d-flex justify-content-between mb-1">
        <Row>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <strong className="progress_heading text_color">
                  Same Day Treatment
                </strong>
                <Dropdown
                  placement="bottomRight"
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
                              onClick={() => helpMsg(sameDayTreatmentHelpText)}
                            >
                              Help{" "}
                            </div>
                          ),
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </div>
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {" "}
                  {isLoadingSameDayPlan ? (
                    <Loader paramsHeight={10} />
                  ) : sameDayPlanData?.data?.length > 0 ? (
                    Number(
                      sameDayPlanData.data[0]?.totalAmount || 0
                    ).toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })
                  ) : (
                    "$0.00"
                  )}
                </h4>
              </div>
            </div>
          </Col>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <stong className="progress_heading text_color">
                  Same Day Patient
                </stong>
                <Dropdown
                  placement="bottomRight"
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
                              onClick={() => helpMsg(sameDayPatientHelpText)}
                            >
                              Help{" "}
                            </div>
                          ),
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </div>
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {isLoadingSameDayPlan ? (
                    <Loader paramsHeight={10} />
                  ) : sameDayPlanData?.data?.length > 0 ? (
                    <strong className="mb-1">
                      {sameDayPlanData.data[0].sameDayPatient}
                    </strong>
                  ) : (
                    "00"
                  )}
                </h4>
              </div>
            </div>
          </Col>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <stong className="progress_heading text_color">
                  Same Day NP Treatment
                </stong>
                <Dropdown
                  placement="bottomRight"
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
                                helpMsg(sameDayNPTreatmentHelpText)
                              }
                            >
                              Help{" "}
                            </div>
                          ),
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </div>
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {" "}
                  {isLoadingSameDayPlan ? (
                    <Loader paramsHeight={10} />
                  ) : sameDayPlanData?.data?.length > 0 ? (
                    Number(
                      sameDayPlanData.data[0]?.sameDayNPTreatment || 0
                    ).toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })
                  ) : (
                    "$0.00"
                  )}
                </h4>
              </div>
            </div>
          </Col>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <stong className="progress_heading text_color">
                  Same Day NPs Count
                </stong>
                <Dropdown
                  placement="bottomRight"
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
                              onClick={() => helpMsg(sameDayNPsCountHelpText)}
                            >
                              Help{" "}
                            </div>
                          ),
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </div>
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {isLoadingSameDayPlan ? (
                    <Loader paramsHeight={10} />
                  ) : sameDayPlanData?.data?.length > 0 ? (
                    <strong className="mb-1">
                      {sameDayPlanData.data[0].sameDayNPPatient}
                    </strong>
                  ) : (
                    "00"
                  )}
                </h4>
              </div>
            </div>
          </Col>
        </Row>

        <Row>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <strong className="progress_heading text_color">
                  Same Day NP TX %
                </strong>
                <Dropdown
                  placement="bottomRight"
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
                                helpMsg(sameDayNPTxPercentHelpText)
                              }
                            >
                              Help{" "}
                            </div>
                          ),
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </div>
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {isLoadingSameDayPlan ? (
                    <Loader paramsHeight={10} />
                  ) : sameDayPlanData?.data?.length > 0 ? (
                    `${Number(
                      sameDayPlanData?.data[0]?.sameDayNPtxper || 0
                    ).toFixed(2)}%`
                  ) : (
                    "0.00%"
                  )}
                </h4>
              </div>
            </div>
          </Col>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <stong className="progress_heading text_color">
                  Same Day Emer Treatment
                </stong>
                <Dropdown
                  placement="bottomRight"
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
                                helpMsg(sameDayEmerTreatmentHelpText)
                              }
                            >
                              Help{" "}
                            </div>
                          ),
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </div>
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {isLoadingSameDayPlan ? (
                    <Loader paramsHeight={10} />
                  ) : sameDayPlanData?.data?.length > 0 ? (
                    <strong className="mb-1">
                      {sameDayPlanData?.data[0]?.sameDayEmerTotal}
                    </strong>
                  ) : (
                    "00"
                  )}
                </h4>
              </div>
            </div>
          </Col>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <stong className="progress_heading text_color">
                  Same Day Emer Count
                </stong>
                <Dropdown
                  placement="bottomRight"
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
                              onClick={() => helpMsg(sameDayEmerCountHelpText)}
                            >
                              Help{" "}
                            </div>
                          ),
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </div>
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {" "}
                  {isLoadingSameDayPlan ? (
                    <Loader paramsHeight={10} />
                  ) : sameDayPlanData?.data?.length > 0 ? (
                    Number(
                      sameDayPlanData?.data[0]?.sameDayEmerCount || 0
                    ).toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })
                  ) : (
                    "$0.00"
                  )}
                </h4>
              </div>
            </div>
          </Col>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <stong className="progress_heading text_color">
                  Same Day Emer TX %
                </stong>
                <Dropdown
                  placement="bottomRight"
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
                                helpMsg(sameDayEmerTxPercentHelpText)
                              }
                            >
                              Help{" "}
                            </div>
                          ),
                        },
                      ]}
                    />
                  )}
                >
                  <BsThreeDots className="text_color cursors" />
                </Dropdown>
              </div>
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {isLoadingSameDayPlan ? (
                    <Loader paramsHeight={10} />
                  ) : sameDayPlanData?.data?.length > 0 ? (
                    <strong className="mb-1">
                      {Number(
                        sameDayPlanData?.data[0]?.sameDayEmertxper || 0
                      ).toFixed(2)}
                      %
                    </strong>
                  ) : (
                    "0.00%"
                  )}
                </h4>
              </div>
            </div>
          </Col>
        </Row>
      </Card>
      <div className="d-flex justify-content-end">
        {rowData && rowData.length > 0 && (
          <Button
            style={{ position: "relative", top: "1.25rem" }}
            onClick={onBtnExport}
            className="d-flex exportBtn align-items-center mr-3"
          >
            Export
            <FaFileDownload className="mx-1" />
          </Button>
        )}
      </div>
      <Grid
        header={"Same Day Treatment"}
        onGridReady={onGridReady}
        columnDefs={columnDefs}
        rowData={rowData}
        gridRef={gridRef}
        defaultColDef={defaultColDef}
        isLoading={isLoadingSameDayPlan}
        setRowData={setRowData}
        animateRows={true}
        rowSelection="multiple"
        enableBrowserTooltips={true}
        pagination={true}
        paginationPageSize={50}
        debounceVerticalScrollbar={true}
      />
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />
    </>
  );
};

export default SameDayTreatment;
