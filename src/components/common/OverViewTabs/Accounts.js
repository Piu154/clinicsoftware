import moment from "moment";
import React, { useContext, useEffect, useState } from "react";
import { Button, Col, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Loader } from "../../../UI/Loader/Loader";
import { IoLockOpenOutline } from "react-icons/io5";
import { FaClipboardCheck } from "react-icons/fa";
import { MdHelp, MdOutlineCancel } from "react-icons/md";
import ServiceHistoryModal from "../../../pages/Dashboard/RevenueIQ/ServiceHistoryHelpModal";
import AppointmentHelpModal from "../../../pages/Dashboard/RevenueIQ/AppitmentsHelpModal";
import { fetchPracticePatientServices } from "../../../redux/PracticeIQSlice/PracticeIQSlice";
import { Context } from "../AppCentralisedDataStore";
import AccountNoteModal from "../../../pages/Dashboard/schedule/AccountNoteModal";
import { FiEdit2 } from "react-icons/fi";
const Accounts = ({ isOpd }) => {
  const { inputFields, patientInputFields } = useContext(Context);
  const dispatch = useDispatch();
  const { practiceIQTxPatientServices, isLoadingPatientServices } = useSelector(
    (state) => state.practiceIQList,
  );
  // console.log("practiceIQTxPatientServices", practiceIQTxPatientServices);
  const [activeFilter, setActiveFilter] = useState("");
  // const [activeServiceFilter, setActiveServiceFilter] = useState("");
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showHelpModalAppt, setShowHelpModalAppt] = useState(false);
  const [excludedFilters, setExcludedFilters] = useState(new Set());
  const [excludeAppointment, setExcludeAppointment] = useState(new Set());
  // In Accounts.jsx — add these two new state variables at the top of the component:
  const [noteModalEvent, setNoteModalEvent] = useState(null);
  const [noteModalDate, setNoteModalDate] = useState(null);
  useEffect(() => {
    dispatch(
      fetchPracticePatientServices({
        patientOverViewData: patientInputFields,
        isopd: isOpd,
        clinicid: inputFields,
      }),
    );
  }, [patientInputFields, isOpd, inputFields]);
  const handleFilter = (filter) => {
    setExcludeAppointment((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(filter)) {
        newSet.delete(filter);
      } else {
        newSet.add(filter);
      }
      return newSet;
    });
  };
  const handleServiceFilter = (filterKey) => {
    setExcludedFilters((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(filterKey)) {
        newSet.delete(filterKey); // un-exclude
      } else {
        newSet.add(filterKey); // exclude
      }
      return newSet;
    });
  };

  const filteredAppointments =
    practiceIQTxPatientServices?.appointmentsHistory?.filter(
      (item) =>
        !excludeAppointment.has(
          Object.entries({
            COMPLETED: "Complete",
            OPEN: "Scheduled",
            CANCELLED: "Broken",
          }).find(([key, value]) => value === item?.status)?.[0],
        ),
    ) || [];

  const filterServiceHistory =
    practiceIQTxPatientServices?.serviceHistory?.filter(
      (item) =>
        !excludedFilters.has(
          Object.entries({
            SERVICES: "Services",
            $$: "Collection",
            Adjs: "Adj",
          }).find(([key, value]) => value === item?.source)?.[0],
        ),
    ) || [];
  // console.log("filterServiceHistory", filterServiceHistory);
  const sortedServiceHistory = [...filterServiceHistory].sort(
    (a, b) => new Date(b.procdate) - new Date(a.procdate),
  );
  const openNoteModal = (items) => {
    setNoteModalEvent({
      id: items?.id,
      title: items?.patientName,
      note: items?.notes,
      start: items?.procDate,
      end: items?.procDate,
      totalProcFee: items?.totalProcedurefee,
    });
    setNoteModalDate(items?.procDate);
  };

  return (
    <>
      {isLoadingPatientServices ? (
        <Loader />
      ) : (
        <div className="d-flex justify-content-between m-2 responsive-container">
          <div style={{ width: "48%" }} className="responsive-column">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div className="filter-header-wrapper">
                <h4 className="responsive-title-h4 service_label">
                  Service History
                </h4>
              </div>
              <div className="d-flex align-items-center gap-1 mb-3 filter-buttons">
                <span
                  className="fw-semibold text-muted filters_label"
                  style={{ fontSize: "14px" }}
                >
                  Filters :
                </span>
                <Button
                  variant={
                    excludedFilters.has("SERVICES") ? "secondary" : "primary"
                  }
                  size="sm"
                  onClick={() => handleServiceFilter("SERVICES")}
                  style={{
                    padding: "3px",
                    fontSize: "11px",
                    fontWeight: "bold",
                  }}
                >
                  Services
                </Button>

                <Button
                  variant={excludedFilters.has("$$") ? "secondary" : "success"}
                  size="sm"
                  onClick={() => handleServiceFilter("$$")}
                  style={{
                    padding: "3px",
                    fontSize: "11px",
                    fontWeight: "bold",
                  }}
                >
                  $$
                </Button>

                <Button
                  variant={
                    excludedFilters.has("Adjs") ? "secondary" : undefined
                  }
                  size="sm"
                  onClick={() => handleServiceFilter("Adjs")}
                  className={
                    excludedFilters.has("Adjs") ? "" : "btn-custom-light-pink"
                  }
                  style={{
                    padding: "3px",
                    fontSize: "11px",
                    fontWeight: "bold",
                  }}
                >
                  Adjs
                </Button>

                <MdHelp
                  size={22}
                  style={{
                    cursor: "pointer",
                    marginLeft: "auto",
                  }}
                  onClick={() => setShowHelpModal(true)}
                  title="Service History Help"
                />
              </div>
            </div>

            {sortedServiceHistory?.length === 0 ? (
              <h6 className="text_color">No Service History</h6>
            ) : (
              sortedServiceHistory?.map((items, id) => {
                const sourceColorMap = {
                  Services: "#0d6efd",
                  Collection: "#198754",
                  Adj: "#dc3545",
                };

                const borderColor = sourceColorMap[items?.source] || "#00cbe6";

                return (
                  <Row className="" key={id}>
                    <Col lg={12} md={12} sm={12} className="mb-4">
                      <Row
                        className="p-2 mb-2"
                        style={{
                          borderRadius: "6px",
                          backgroundColor: "aliceblue",
                        }}
                      >
                        <Col
                          lg={4}
                          md={4}
                          sm={4}
                          className="text_color mb-0 mobile-text-sm"
                          style={{
                            borderLeft: `5px solid ${borderColor}`,
                            paddingLeft: "1rem",
                          }}
                        >
                          {moment(items?.procdate).format("MM-DD-YYYY")}
                        </Col>
                        <Col
                          lg={4}
                          md={4}
                          sm={4}
                          className="text_color mb-0 mobile-text-sm"
                        >
                          {items?.proccode}
                        </Col>
                        <Col
                          lg={4}
                          md={4}
                          sm={4}
                          className="text_color mb-0 d-flex justify-content-end mobile-text-sm"
                        >
                          ${items?.procfee ?? "0.00"}
                        </Col>
                      </Row>

                      <Row>
                        <Col lg={4} md={4} sm={4} className="mb-2">
                          <h6 className="text_color">Description</h6>
                        </Col>
                        <Col lg={8} md={8} sm={8} className="mb-2">
                          <h6 className="text_color mobile-text-sm">
                            {items?.descript}
                          </h6>
                        </Col>

                        <Col lg={4} md={4} sm={4}>
                          <h6 className="text_color">Provider</h6>
                        </Col>
                        <Col
                          lg={8}
                          md={8}
                          sm={8}
                          className="mb-2 text_color mobile-text-sm"
                        >
                          {items?.providerName || " ..."}
                        </Col>
                      </Row>
                    </Col>
                  </Row>
                );
              })
            )}
          </div>
          <div style={{ width: "48%" }} className="responsive-column">
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <h4 className="responsive-title-h4 appt_label">Appointments</h4>
              </div>

              {/* Filter Pills */}
              <div className="d-flex align-items-center gap-1 mb-3 filter-buttons">
                <span
                  className="fw-semibold text-muted filters_label"
                  style={{ fontSize: "14px" }}
                >
                  Filters :
                </span>
                <Button
                  variant={
                    excludeAppointment.has("COMPLETED")
                      ? "secondary"
                      : "primary"
                  }
                  size="sm"
                  onClick={() => handleFilter("COMPLETED")}
                  style={{
                    padding: "3px",
                    fontSize: "11px",
                    fontWeight: "bold",
                  }}
                >
                  Completed
                </Button>

                <Button
                  variant={
                    excludeAppointment.has("OPEN") ? "secondary" : "success"
                  }
                  size="sm"
                  onClick={() => handleFilter("OPEN")}
                  style={{
                    padding: "3px",
                    fontSize: "11px",
                    fontWeight: "bold",
                  }}
                >
                  Open
                </Button>

                <Button
                  variant={
                    excludeAppointment.has("CANCELLED")
                      ? "secondary"
                      : undefined
                  }
                  size="sm"
                  onClick={() => handleFilter("CANCELLED")}
                  className={
                    excludeAppointment.has("CANCELLED")
                      ? ""
                      : "btn-custom-light-pink"
                  }
                  style={{
                    padding: "3px",
                    fontSize: "11px",
                    fontWeight: "bold",
                  }}
                >
                  Cancelled
                </Button>

                <MdHelp
                  size={22}
                  style={{
                    cursor: "pointer",
                    marginLeft: "auto",
                  }}
                  onClick={() => setShowHelpModalAppt(true)}
                  title="Appointments Help"
                />
              </div>
            </div>

            {/* Appointments List */}
            {filteredAppointments?.length === 0 ? (
              <h6 className="text_color">No Appointments</h6>
            ) : (
              filteredAppointments?.map((items, id) => (
                <Row className="" key={id}>
                  <Col lg={12} md={12} sm={12} className="mb-4">
                    <Row
                      className="p-2 mb-2 align-items-center justify-content-between mobile-text-sm"
                      style={{
                        borderRadius: "6px",
                        backgroundColor: moment(items?.procDate).isBefore(
                          moment(),
                        )
                          ? "#e9ecef"
                          : "aliceblue",
                      }}
                    >
                      {/* Left side: Date + Status + Icon */}
                      <Col
                        lg={6}
                        md={6}
                        sm={6}
                        className={`d-flex align-items-center gap-2 mobile-text-sm ${(() => {
                          const isPast = moment(items?.procDate).isBefore(
                            moment(),
                          );
                          const status = items?.status;
                          if (status === "Broken" || status === "Unschedlist")
                            return "text-danger";
                          if (!isPast && status === "Scheduled")
                            return "fw-bold text-dark";
                          return "text_color";
                        })()}`}
                      >
                        {moment(items?.procDate).format("MM/DD/YYYY h:mm A")}
                      </Col>

                      {/* Right side: Fee */}
                      {/* <Col
  lg={6}
  md={6}
  sm={6}
  className={`d-flex justify-content-end mobile-text-sm ${(() => {
    const isPast = moment(items?.procDate).isBefore(moment());
    const status = items?.status;
    if (status === "Broken" || status === "Unschedlist") return "text-danger";
    if (!isPast && status === "Scheduled") return "fw-bold text-dark";
    return "text_color";
  })()}`}
>
  ${items?.totalProcedurefee ?? "0.00"}
</Col> */}
                      <Col
                        lg={6}
                        md={6}
                        sm={6}
                        className={`d-flex justify-content-end mobile-text-sm ${(() => {
                          const isPast = moment(items?.procDate).isBefore(
                            moment(),
                          );
                          const status = items?.status;
                          if (status === "Broken" || status === "Unschedlist")
                            return "text-danger";
                          if (!isPast && status === "Scheduled")
                            return "fw-bold text-dark";
                          return "text_color";
                        })()}`}
                      >
                        ${items?.totalProcedurefee ?? "0.00"}
                      </Col>
                    </Row>

                    <Row>
                      <Col lg={4} md={4} sm={4} className="mb-2">
                        <h6 className="text_color mobile-text-sm">Services</h6>
                      </Col>
                      <Col lg={8} md={8} sm={8} className="mb-2">
                        <h6
                          className="text_color mobile-text-sm"
                          style={{ wordWrap: "break-word" }}
                        >
                          {[...new Set(items?.procedureCode?.split(","))].join(
                            ",  ",
                          )}
                        </h6>
                      </Col>

                      <Col lg={4} md={4} sm={4} className="mb-2">
                        <h6 className="text_color mobile-text-sm">
                          Description
                        </h6>
                      </Col>
                      <Col lg={8} md={8} sm={8} className="mb-2">
                        <h6 className="text_color">...</h6>
                      </Col>

                      <Col lg={4} md={4} sm={4} className="mb-2">
                        <h6 className="text_color mobile-text-sm">Provider</h6>
                      </Col>
                      <Col lg={8} md={8} sm={8} className="mb-2">
                        <h6 className="text_color">
                          {items?.providerName ? items?.providerName : " ..."}
                        </h6>
                      </Col>

                      <Col lg={4} md={4} sm={4} className="mb-2">
                        <h6 className="text_color mobile-text-sm">Notes</h6>
                      </Col>
                      <Col lg={8} md={8} sm={8} className="mb-2">
                        <h6 className="text_color d-flex align-items-center gap-2">
                          {items?.notes ? (
                            <>
                              <span className="mobile-text-sm">
                                {items.notes}
                              </span>

                              {/* Custom styled tooltip wrapper */}
                              <span
                                style={{
                                  position: "relative",
                                  display: "inline-flex",
                                  flexShrink: 0,
                                }}
                                onMouseEnter={(e) => {
                                  const tip =
                                    e.currentTarget.querySelector(
                                      ".custom-tooltip",
                                    );
                                  if (tip) tip.style.opacity = "1";
                                  if (tip) tip.style.visibility = "visible";
                                }}
                                onMouseLeave={(e) => {
                                  const tip =
                                    e.currentTarget.querySelector(
                                      ".custom-tooltip",
                                    );
                                  if (tip) tip.style.opacity = "0";
                                  if (tip) tip.style.visibility = "hidden";
                                }}
                              >
                                {/* Tooltip bubble */}
                                <span
                                  className="custom-tooltip"
                                  style={{
                                    position: "absolute",
                                    bottom: "calc(100% + 6px)",
                                    // left: "50%",
                                    transform: "translateX(-50%)",
                                    backgroundColor: "#1e293b",
                                    color: "#fff",
                                    fontSize: "11px",
                                    fontWeight: 500,
                                    padding: "4px 10px",
                                    borderRadius: "6px",
                                    whiteSpace: "nowrap",
                                    pointerEvents: "none",
                                    opacity: 0,
                                    visibility: "hidden",
                                    transition:
                                      "opacity 0.18s ease, visibility 0.18s ease",
                                    boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
                                    letterSpacing: "0.2px",
                                    zIndex: 9999,
                                    right: "-35px",
                                  }}
                                >
                                  Edit Note
                                  {/* Arrow */}
                                  <span
                                    style={{
                                      position: "absolute",
                                      top: "100%",
                                      left: "50%",
                                      transform: "translateX(-50%)",
                                      borderWidth: "5px",
                                      borderStyle: "solid",
                                      borderColor:
                                        "#1e293b transparent transparent transparent",
                                    }}
                                  />
                                </span>

                                {/* Icon button */}
                                <span
                                  onClick={() => openNoteModal(items)}
                                  style={{
                                    cursor: "pointer",
                                    display: "inline-flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    width: "22px",
                                    height: "22px",
                                    borderRadius: "4px",
                                    transition: "background 0.15s",
                                    background: "transparent",
                                  }}
                                  onMouseEnter={(e) =>
                                    (e.currentTarget.style.background =
                                      "#dbeafe")
                                  }
                                  onMouseLeave={(e) =>
                                    (e.currentTarget.style.background =
                                      "transparent")
                                  }
                                >
                                  <FiEdit2 size={13} color="#3b82f6" />
                                </span>
                              </span>
                            </>
                          ) : (
                            <button
                              onClick={() => openNoteModal(items)}
                              style={{
                                background: "#eff6ff",
                                color: "#3b82f6",
                                border: "1px dashed #93c5fd",
                                borderRadius: "4px",
                                padding: "2px 10px",
                                fontSize: "11px",
                                fontWeight: 600,
                                cursor: "pointer",
                              }}
                            >
                              + Add Note
                            </button>
                          )}
                        </h6>
                      </Col>
                    </Row>
                  </Col>
                </Row>
              ))
            )}
          </div>
        </div>
      )}
      <ServiceHistoryModal
        show={showHelpModal}
        onClose={() => setShowHelpModal(false)}
      />
      <AppointmentHelpModal
        show={showHelpModalAppt}
        onClose={() => setShowHelpModalAppt(false)}
      />
      <AccountNoteModal
        visible={!!noteModalEvent}
        onClose={() => setNoteModalEvent(null)}
        event={noteModalEvent}
        currentDate={noteModalDate}
        onOpenPatient={(evt) => {
          // hook up to your patient overview open logic if needed
          setNoteModalEvent(null);
        }}
      />
    </>
  );
};

export default Accounts;
