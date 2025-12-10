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
  fetchPtAcceptUnLinkedTP,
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
import GraphUnLinkedTPData from "./GraphUnLinkedTPData";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";

///////////////////////////////  UNLINKED TP DATA = PROCEDURE LOG BASED  //////////////////////

const UnLinkedTPData = ({ tab }) => {
  const ptAcceptHelpText = (
    <div style={{ lineHeight: "1.6", fontSize: "14px" }}>
      <h5>PtAccept Report – Help Guide</h5>
      <p>
        Percentage of patients where at least one plan item was accepted
        (completed or scheduled) out of all patients presented a treatment plan.
      </p>

      <h6 style={{ marginTop: "16px" }}>Description</h6>
      <p>
        This KPI measures the percentage of patients who have accepted (either
        completed or scheduled) at least one item from their treatment plan
        after being presented with it. The calculation is specific to each
        provider. To appropriately allocate a treatment plan to a provider, the
        patient must have undergone an exam within the 30 days leading up to the
        creation of the treatment plan.
      </p>

      <ul style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>
          <strong>Exam Code:</strong> The specific codes for the types of exams
          can be edited in the Settings - Service Code Sets page.
        </li>
        <li>
          <strong>Timeline:</strong> The exam must be performed within 30 days
          before the creation of the treatment plan.
        </li>
      </ul>

      <h6 style={{ marginTop: "16px" }}>Calculation</h6>
      <p>To calculate the KPI:</p>
      <ol style={{ paddingLeft: "20px", marginBottom: "16px" }}>
        <li>
          Count the number of patients who have accepted (completed or
          scheduled) at least one item from their treatment plan.
        </li>
        <li>
          Count the total number of patients who were presented with a treatment
          plan.
        </li>
        <li>
          Divide the number of patients who accepted the treatment by the total
          number of patients who were presented a treatment plan and multiply by
          100 to get the percentage.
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
  const { PtAccept, isLoadingPtAccept } = useSelector(
    (state) => state.practiceIQData
  );
  const { PtAcceptUnLinkedTP, isLoadingPtAcceptUnLinkedTP } = useSelector(
    (state) => state.TxAccpGridList
  );

  const helpMsg = (e) => {
    setMsg(e);
    setIsModalOpen(true);
  };

  // console.log('PtAcceptGraph', PtAcceptGraph)
  useEffect(() => {
    if (ptAcceptFilter) {
      dispatch(fetchPtAcceptUnLinkedTP({ startDate, endDate, inputFields }));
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
      minWidth: 200,
      width: 250,
      // minWidth: 150,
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
      minWidth: 50,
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
      minWidth: 50,
      cellRenderer: function (params) {
        return <p className=" amtAlign ">{params.value.toFixed(2)}</p>;
      },
    },
    {
      headerName: "Accepted $",
      field: "accepted",
      width: 100,
      minWidth: 50,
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
      minWidth: 50,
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
      minWidth: 50,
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
    // minWidth: 100,
    enableAutoSizeColumns: true,
  };

  useEffect(() => {
    if (PtAcceptUnLinkedTP?.status?.isSuccess === false) {
      setRowData([]);
    } else {
      setRowData(PtAcceptUnLinkedTP);
    }
  }, [PtAcceptUnLinkedTP]);

  const onBtnExport = useCallback(() => {
    dispatch(
      audittrial({
        clinicId: inputFields,
        comment: `UnLinked TP Data Report downloaded for the period ${startDate} to ${endDate}`,
      })
    );
    const params = {
      fileName: `${inputFieldsValue} Procedure Log Based.csv`, // Set your custom file name here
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
                    {isLoadingPtAccept ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      (PtAccept?.txAcceptance || 0)?.toFixed(2)
                    )}
                    <span>%</span>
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
                            <div onClick={() => helpMsg(ptAcceptHelpText)}>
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
                    {isLoadingPtAccept ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      (PtAccept?.ptAcceptance || 0)?.toFixed(2)
                    )}
                    <span>%</span>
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
                    {isLoadingPtAccept ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      (PtAccept?.avgTxPresented || 0)?.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })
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
                    {isLoadingPtAccept ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      (PtAccept?.avgTxAccepted || 0)?.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })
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
        // header={"New Patient UnLinked Treatment Plans by Provider"}
        columnDefs={columnDefs}
        rowData={rowData}
        gridRef={gridRef}
        defaultColDef={defaultColDef}
        isLoading={isLoadingPtAcceptUnLinkedTP}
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
                    {isLoadingPtAccept ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      PtAccept?.ptsPresented || 0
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
                    {isLoadingPtAccept ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      PtAccept?.ptsAccepted || 0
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
                    {isLoadingPtAccept ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      PtAccept?.ptsUnAccepted || 0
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
                    {isLoadingPtAccept ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      PtAccept?.compExams || 0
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
                    {isLoadingPtAccept ? (
                      <Loader paramsHeight={10} />
                    ) : (
                      <>
                        {(PtAccept?.diag || 0)?.toFixed(2)}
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
      <GraphUnLinkedTPData unLinked={ptAcceptFilter} />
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

export default UnLinkedTPData;
