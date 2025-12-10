import React from "react";
import { useCallback } from "react";
import { FaFileDownload } from "react-icons/fa";
import { Card, Col, Row } from "react-bootstrap";
import { BsThreeDots } from "react-icons/bs";
import { Dropdown, Menu } from "antd";
import Grid from "../../../common/ModalGrid";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import {
  fetchPtAcceptGraph,
  fetchPtAcceptLinkedTP,
} from "../../../../redux/PracticeIQSlice/PracticeIQGridSlice";
import { Context } from "../../../common/AppCentralisedDataStore";
import { useContext } from "react";
import SelectedPatientOverview from "../../../PatientOverviews/SelectedPatientOverview";
import moment from "moment";
import { useRef } from "react";
import { useEffect } from "react";
import { Button } from "react-bootstrap";
import CompExamsModal from "../NewPatientsModal/CompExams";
import PtsAcceptedModal from "../NewPatientsModal/PtsAccepted";
import PtsPresentedModal from "../NewPatientsModal/PtsPresented";
import { Loader } from "../../../../UI/Loader/Loader";
import PtsNotAcceptedModal from "../NewPatientsModal/PtsNotAccepted";
import GraphLinkedTPData from "./GraphLinkedTPData";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";

///////////////////////////////  LINKED TP DATA = TREATMENT PLAN BASED  //////////////////////

const LinkedTPData = ({ tab }) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const [patientOverViewModal, setPatientOverViewModal] = useState(false);
  const [patientOverViewData, setPatientOverViewData] = useState([]);
  const {
    startDate,
    endDate,
    inputFields,
    ptAcceptFilter,
    setIsModalOpen,
    setMsg,
    inputFieldsValue,
    setPatientInputFields,
  } = useContext(Context);
  const [showPtsPresentedModal, setShowPtsPresentedModal] = useState(false);
  const [showPtsAcceptedModal, setShowPtsAcceptedModal] = useState(false);
  const [showPtsNotAcceptedModal, setShowPtsNotAcceptedModal] = useState(false);
  const [showCompExamsModal, setShowCompExamsModal] = useState(false);
  const { PtAcceptLinkedTP, isLoadingPtAcceptLinkedTP } = useSelector(
    (state) => state.TxAccpGridList
  );

  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };

  useEffect(() => {
    if (!ptAcceptFilter) {
      dispatch(fetchPtAcceptLinkedTP({ startDate, endDate, inputFields }));
      dispatch(
        fetchPtAcceptGraph({ startDate, endDate, inputFields, ptAcceptFilter })
      );
    }
  }, [startDate, endDate, inputFields, ptAcceptFilter, dispatch]);

  const openPatientOverView = (params) => {
    setPatientInputFields(params?.data?.id);
    setPatientOverViewData(params?.data?.id);
    setPatientOverViewModal(true);
  };

  // console.log('ptAcceptFilter', ptAcceptFilter)

  const [columnDefs] = useState([
    {
      headerName: "Patient",
      field: "patient",
      floatingFilter: true,
      minWidth: 250,
      width: 250,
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
      headerName: "Plan Name",
      field: "planName",
      floatingFilter: true,
      width: 200,
      minWidth: 220,
      // checkboxSelection: true,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors">{params.value}</p>;
      },
    },
    {
      headerName: "Created",
      field: "created",
      width: 100,
      // minWidth: 50,
      cellRenderer: function (params) {
        return (
          <p className="  ">{moment(params.value).format("MM-DD-YYYY")}</p>
        );
      },
    },

    {
      headerName: "Plan $",
      field: "plan",
      width: 100,
      // minWidth: 50,
      cellRenderer: function (params) {
        return <p className=" amtAlign ">{params.value.toFixed(2)}</p>;
      },
    },
    {
      headerName: "Accepted $",
      field: "accepted",
      width: 100,
      // minWidth: 50,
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
      // minWidth: 50,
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
      // minWidth: 50,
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
    enableAutoSizeColumns: true,
    minWidth: 50,
  };

  useEffect(() => {
    if (PtAcceptLinkedTP?.status?.isSuccess === true) {
      setRowData(PtAcceptLinkedTP);
    } else {
      setRowData([]);
    }
  }, [PtAcceptLinkedTP]);

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `Linked TP Data Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Treatment Plan Based.csv`, // Set your custom file name here
    };
    gridRef.current.api.exportDataAsCsv(params);
  }, [inputFieldsValue]);

  return (
    <div>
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
                            <div
                              onClick={() =>
                                helpMsg(
                                  "Total percentage of Accepted out of Presented for the time range being viewed"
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
                    {isLoadingPtAcceptLinkedTP ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      <>
                        {(PtAcceptLinkedTP[0]?.txAcceptance || 0)?.toFixed(2)}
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
                    {isLoadingPtAcceptLinkedTP ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      <>
                        {(PtAcceptLinkedTP[0]?.ptAcceptance || 0)?.toFixed(2)}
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
                    {isLoadingPtAcceptLinkedTP ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      (PtAcceptLinkedTP[0]?.avgPlan || 0)?.toLocaleString(
                        "en-US",
                        {
                          style: "currency",
                          currency: "USD",
                        }
                      )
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
                    {isLoadingPtAcceptLinkedTP ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      (PtAcceptLinkedTP[0]?.avgAccepted || 0)?.toLocaleString(
                        "en-US",
                        {
                          style: "currency",
                          currency: "USD",
                        }
                      )
                    )}
                  </strong>
                </h4>
              </div>
            </div>
          </Col>
        </Row>
      </Card>
      <div className="d-flex justify-content-end">
        {rowData && rowData.length > 0 && (
          <Button
            style={{ position: "relative", margin: "0.35rem 0rem" }}
            onClick={onBtnExport}
            className="d-flex exportBtn align-items-center"
          >
            Export
            <FaFileDownload className="mx-1" />
          </Button>
        )}
      </div>
      <Grid
        // header={"New Patient Linked Treatment Plans by Provider"}
        // onGridReady={onGridReady}
        columnDefs={columnDefs}
        rowData={rowData}
        gridRef={gridRef}
        defaultColDef={defaultColDef}
        isLoading={isLoadingPtAcceptLinkedTP}
        setRowData={setRowData}
      />
      <Card className="p-3 d-flex justify-content-between mt-3">
        <Row>
          <Col className="">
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
                                  "Any patients whose plan amount is more than 0 for the time range being viewed"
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
                  <strong
                    className=" mb-1 cursors"
                    onClick={() => setShowPtsPresentedModal(true)}
                  >
                    {isLoadingPtAcceptLinkedTP ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      PtAcceptLinkedTP[0]?.ptsPresented || 0
                    )}
                  </strong>
                </h4>
              </div>
            </div>
          </Col>
          <Col className="">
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
                                  "Any patients whose Accepted amount is more than 0 for the time range being viewed"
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
                  <strong
                    className=" mb-1 cursors"
                    onClick={() => setShowPtsAcceptedModal(true)}
                  >
                    {isLoadingPtAcceptLinkedTP ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      PtAcceptLinkedTP[0]?.ptsAccepted || 0
                    )}
                  </strong>
                </h4>
              </div>
            </div>
          </Col>
          <Col className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <strong className="progress_heading text_color">
                  Pts Not Accepted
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
                                  "Any patients whose Accepted amount is equal to 0 for the time range being viewed"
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
                  <strong
                    className=" mb-1 cursors"
                    onClick={() => setShowPtsNotAcceptedModal(true)}
                  >
                    {isLoadingPtAcceptLinkedTP ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      PtAcceptLinkedTP[0]?.ptsUnAccepted || 0
                    )}
                  </strong>
                </h4>
              </div>
            </div>
          </Col>
          <Col className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <strong className="progress_heading text_color">
                  Comp Exams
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
                                  "Completed patients with D0150 procedurecode during date range "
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
                  <strong
                    className=" mb-1 cursors"
                    onClick={() => setShowCompExamsModal(true)}
                  >
                    {isLoadingPtAcceptLinkedTP ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      PtAcceptLinkedTP[0]?.compExams || 0
                    )}
                  </strong>
                </h4>
              </div>
            </div>
          </Col>
          <Col className="">
            <div className="w-100">
              <div className="d-flex justify-content-between my-3">
                <strong className="progress_heading text_color">Diag %</strong>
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
                                  "Total percentage of Pts presented out of Comp Exam for the time range being viewed"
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
                    {isLoadingPtAcceptLinkedTP ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      <>
                        {(PtAcceptLinkedTP[0]?.diag || 0)?.toFixed(2)}
                        <span>%</span>
                      </>
                    )}
                  </strong>
                </h4>
              </div>
            </div>
          </Col>
        </Row>
      </Card>
      <GraphLinkedTPData linked={ptAcceptFilter} />
      <PtsPresentedModal
        showPtsPresentedModal={showPtsPresentedModal}
        setShowPtsPresentedModal={setShowPtsPresentedModal}
      />
      <PtsAcceptedModal
        showPtsAcceptedModal={showPtsAcceptedModal}
        setShowPtsAcceptedModal={setShowPtsAcceptedModal}
      />
      <PtsNotAcceptedModal
        showPtsNotAcceptedModal={showPtsNotAcceptedModal}
        setShowPtsNotAcceptedModal={setShowPtsNotAcceptedModal}
      />
      <CompExamsModal
        showCompExamsModal={showCompExamsModal}
        setShowCompExamsModal={setShowCompExamsModal}
      />

      <SelectedPatientOverview
        patientOverViewModal={patientOverViewModal}
        setPatientOverViewModal={setPatientOverViewModal}
        patientOverViewData={patientOverViewData}
        isOpd={false}
      />
    </div>
  );
};

export default LinkedTPData;
