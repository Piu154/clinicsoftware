import { Dropdown, Menu } from "antd";
import React, { useCallback, useContext, useEffect } from "react";
import { Button, Card, Col, Row } from "react-bootstrap";
import { BsThreeDots } from "react-icons/bs";
import Grid from "../../common/ModalGrid";
import { useDispatch, useSelector } from "react-redux";
import { useRef } from "react";
import { useState } from "react";
import moment from "moment";
import { Context } from "../../common/AppCentralisedDataStore";
import { Loader } from "../../../UI/Loader/Loader";
import { fetchTxAccpGrid } from "../../../redux/PracticeIQSlice/PracticeIQGridSlice";
import SelectedPatientOverview from "../../PatientOverviews/SelectedPatientOverview";
import { FaFileDownload } from "react-icons/fa";
import { audittrial } from "../../../redux/AudittrailSlice/AudittrailSlice";

const AllPatients = () => {
  const txAcceptHelpText = (
    <div style={{ lineHeight: "1.6", fontSize: "14px" }}>
      <h5>Tx Plan Accepted %</h5>
      <p>
        Percentage of the Total Treatment Plan Accepted by All Patients
        (Provider)
      </p>

      <h6 style={{ marginTop: "16px" }}>Overview</h6>
      <p>
        The Tx Plan Accepted % tracks the percentage of the dollar amount of
        treatment plan items that have been accepted (either completed or
        scheduled) out of the total dollar amount of all treatment plans
        presented to patients.
      </p>

      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>
          <strong>Accepted Treatment Plan Amount:</strong> The total dollar
          amount of treatment plan items that have been accepted, whether they
          have been completed or scheduled.
        </li>
        <li>
          <strong>Total Treatment Plan Amount:</strong> The total dollar amount
          of all treatment plans presented to patients.
        </li>
      </ul>

      <h6 style={{ marginTop: "16px" }}>Calculation</h6>
      <p>To calculate the Tx Plan Accepted %, follow these steps:</p>
      <ol style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>
          Step 1: Determine the Accepted Treatment Plan Amount for a specific
          provider.
        </li>
        <li>
          Step 2: Determine the Total Treatment Plan Amount for the same
          provider.
        </li>
        <li>
          Step 3: Use the following formula:
          <br />
          <br />
          <strong>
            Tx Plan Accepted % = (Accepted Treatment Plan Amount / Total
            Treatment Plan Amount) * 100
          </strong>
        </li>
      </ol>
    </div>
  );

  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const {
    startDate,
    endDate,
    inputFields,
    setIsModalOpen,
    setMsg,
    inputFieldsValue,
    setPatientInputFields,
  } = useContext(Context);
  const { TxAccpGridList, isLoadingTxAccpGrid } = useSelector(
    (state) => state.TxAccpGridList
  );
  const { TxAccept, isLoadingTxAccept } = useSelector(
    (state) => state.practiceIQData
  );

  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };
  // console.log('TxAccpGridList', TxAccpGridList)

  useEffect(() => {
    dispatch(fetchTxAccpGrid({ startDate, endDate, inputFields }));
  }, [startDate, endDate, inputFields, dispatch]);

  const openPatientOverView = (params) => {
    setPatientInputFields(params?.data?.id);
    setPatientOverViewData(params?.data?.id);
    setPatientOverViewModal(true);
  };

  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "patient",
      floatingFilter: true,
      width: 320,
      minWidth: 350,
      // checkboxSelection: true,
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
      headerName: "Created",
      field: "created",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="  ">{moment(params.value).format("MM-DD-YYYY")}</p>
        );
      },
    },

    {
      headerName: "Plan",
      field: "plan",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return <p className=" amtAlign ">{params.value.toFixed(2)}</p>;
      },
    },
    {
      headerName: "Accepted $",
      field: "accepted",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors amtAlign">
            {params.value.toFixed(2)}
          </p>
        );
      },
    },
    {
      headerName: "Completed $ ",
      field: "completed",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors amtAlign">
            {params.value.toFixed(2)}
          </p>
        );
      },
    },
    {
      headerName: "Scheduled $ ",
      field: "scheduled",
      width: 100,
      minWidth: 150,
      cellRenderer: function (params) {
        return (
          <p className="ag_grid_caps cursors amtAlign">
            {params.value.toFixed(2)}
          </p>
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

  const onGridReady = (params) => {
    // gridApi = params.api;
    setRowData(TxAccpGridList);
  };

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `All Patinet Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} All Patients.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <>
      <Card className="p-3 d-flex justify-content-between mb-1">
        <Row>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <strong className="progress_heading text_color">
                  Tx Acceptance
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
                            <div onClick={() => helpMsg(txAcceptHelpText)}>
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
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {" "}
                  <strong className=" mb-1">
                    {isLoadingTxAccept ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      <>
                        {(TxAccept?.txAcceptance || 0)?.toFixed(2)}
                        <span>%</span>
                      </>
                    )}
                  </strong>
                </h4>
              </div>
            </div>
          </Col>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <strong className="progress_heading text_color">
                  Pt Acceptance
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
                                helpMsg(
                                  "Total percentage of Pts accepted out of Pts presented for the time range being viewed"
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
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {" "}
                  <strong className=" mb-1">
                    {isLoadingTxAccept ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      <>
                        {(TxAccept?.ptAcceptance || 0)?.toFixed(2)}
                        <span>%</span>
                      </>
                    )}
                  </strong>
                </h4>
                {/* <ProgressBar
                           now={25}
                           label={`${25}%`}
                           className="mt-3"
                           style={{ height: "1rem", fontSize: "0.7rem" }}
                        /> */}
              </div>
            </div>
          </Col>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <strong className="progress_heading text_color">
                  Avg Tx Presented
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
                                helpMsg(
                                  "Total average of any patients plan for the time range being viewed"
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
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {" "}
                  <strong className=" mb-1">
                    {isLoadingTxAccept ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      (TxAccept?.avgTxPresented || 0)?.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })
                    )}
                  </strong>
                </h4>
                {/* <ProgressBar
                           now={25}
                           label={`${25}%`}
                           className="mt-3"
                           style={{ height: "1rem", fontSize: "0.7rem" }}
                        /> */}
              </div>
            </div>
          </Col>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <strong className="progress_heading text_color">
                  Avg Tx Accepted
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
                                helpMsg(
                                  "Total average of any patients accepted for the time range being viewed"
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
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {" "}
                  <strong className=" mb-1">
                    {isLoadingTxAccept ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      (TxAccept?.avgTxAccepted || 0)?.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })
                    )}
                  </strong>
                </h4>
                {/* <ProgressBar
                           now={25}
                           label={`${25}%`}
                           className="mt-3"
                           style={{ height: "1rem", fontSize: "0.7rem" }}
                        /> */}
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
        header={"All Treatment Plans by Provider"}
        onGridReady={onGridReady}
        columnDefs={columnDefs}
        rowData={rowData}
        gridRef={gridRef}
        defaultColDef={defaultColDef}
        isLoading={isLoadingTxAccpGrid}
        setRowData={setRowData}
      />
      <Card className="p-3 d-flex justify-content-between mt-3">
        <Row>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <strong className="progress_heading text_color">
                  Pts Presented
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
                                helpMsg(
                                  "Any Patient whose plan amount more than 0 for the time range being viewed"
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
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {" "}
                  <strong className=" mb-1">
                    {Math.round(TxAccept?.ptsPresented) || 0}
                  </strong>
                </h4>
                {/* <ProgressBar
                           now={25}
                           label={`${25}%`}
                           className="mt-3"
                           style={{ height: "1rem", fontSize: "0.7rem" }}
                        /> */}
              </div>
            </div>
          </Col>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <strong className="progress_heading text_color">
                  Pts Accepted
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
                                helpMsg(
                                  "Any Patient whose accepted amount more than 0 for the time range being viewed"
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
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {" "}
                  <strong className=" mb-1">
                    {Math.round(TxAccept?.ptsAccepted) || 0}
                  </strong>
                </h4>
                {/* <ProgressBar
                           now={25}
                           label={`${25}%`}
                           className="mt-3"
                           style={{ height: "1rem", fontSize: "0.7rem" }}
                        /> */}
              </div>
            </div>
          </Col>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <strong className="progress_heading text_color">
                  Presented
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
                                helpMsg(
                                  "Total sum of patients plan amount for the time range being viewed"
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
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  {" "}
                  <strong className=" mb-1">
                    {(TxAccept?.txPresented || 0)?.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })}
                  </strong>
                </h4>
                {/* <ProgressBar
                           now={25}
                           label={`${25}%`}
                           className="mt-3"
                           style={{ height: "1rem", fontSize: "0.7rem" }}
                        /> */}
              </div>
            </div>
          </Col>
          <Col lg={3} md={6} className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <strong className="progress_heading text_color">
                  Accepted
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
                                helpMsg(
                                  "Total sum of patients accepted amount for the time range being viewed"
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
              <div className="mt-2">
                <h4 className="d-flex justify-content-center mb-1">
                  <strong className=" mb-1">
                    {(TxAccept?.txAccepted || 0)?.toLocaleString("en-US", {
                      style: "currency",
                      currency: "USD",
                    })}
                  </strong>
                </h4>
                {/* <ProgressBar
                           now={25}
                           label={`${25}%`}
                           className="mt-3"
                           style={{ height: "1rem", fontSize: "0.7rem" }}
                        /> */}
              </div>
            </div>
          </Col>
        </Row>
      </Card>
      {/* <Card className="p-3">
            <Row>
               <Col lg={4} md={6}>
                  <DonutChart loading={false} graphData={[]} />
               </Col>
               <Col lg={4} md={6}>
                  <DonutChart loading={false} graphData={[]} />
               </Col>
            </Row>
         </Card> */}
      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />
    </>
  );
};

export default AllPatients;
