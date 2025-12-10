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
    //  gridRef.current = params.api;
  };

  //   console.log("rowData", rowData);

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Same Day Treatment Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Smae Day Treatment.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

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
