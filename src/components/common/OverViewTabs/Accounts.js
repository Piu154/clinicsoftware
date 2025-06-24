import moment from "moment";
import React, { useState } from "react";
import { Button, Col, Row } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Loader } from "../../../UI/Loader/Loader";
import { IoLockOpenOutline } from "react-icons/io5";
import { FaClipboardCheck } from "react-icons/fa";
import { MdHelp, MdOutlineCancel } from "react-icons/md";
import ServiceHistoryModal from "../../../pages/Dashboard/RevenueIQ/ServiceHistoryHelpModal";
import AppointmentHelpModal from "../../../pages/Dashboard/RevenueIQ/AppitmentsHelpModal";
const Accounts = () => {
  const { practiceIQTxPatientServices, isLoadingPatientServices } = useSelector(
    (state) => state.practiceIQList
  );
  // console.log("practiceIQTxPatientServices", practiceIQTxPatientServices);
  const [activeFilter, setActiveFilter] = useState("");
  const [activeServiceFilter, setActiveServiceFilter] = useState("");
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [showHelpModalAppt, setShowHelpModalAppt] = useState(false);
  const handleFilter = (filter) => {
    setActiveFilter(filter === activeFilter ? "" : filter);
  };
  const handleServiceFilter = (filter) => {
    setActiveServiceFilter(filter === activeServiceFilter ? "" : filter);
  };
  const getStatusByFilter = (filter) => {
    switch (filter) {
      case "COMPLETED":
        return "Complete";
      case "OPEN":
        return "Scheduled";
      case "CANCELLED":
        return "Broken";
      default:
        return null;
    }
  };

  const getServiceStatusByFilter = (filter) => {
    switch (filter) {
      case "SERVICES":
        return "Services";
      case "$$":
        return "Collection";
      case "Adjs":
        return "Adj";
      default:
        return null;
    }
  };
  const filteredAppointments = !activeFilter
    ? practiceIQTxPatientServices?.appointmentsHistory || []
    : practiceIQTxPatientServices?.appointmentsHistory?.filter(
        (item) => item?.status === getStatusByFilter(activeFilter)
      ) || [];

  const filterServiceHistory = !activeServiceFilter
    ? practiceIQTxPatientServices?.serviceHistory || []
    : practiceIQTxPatientServices?.serviceHistory?.filter(
        (item) => item?.source === getServiceStatusByFilter(activeServiceFilter)
      );

  // console.log("filteredAppointments", filteredAppointments);

  return (
    <>
      {isLoadingPatientServices ? (
        <Loader />
      ) : (
        <div className="d-flex justify-content-between m-2">
          <div style={{ width: "48%" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <h4>Service History</h4>
              </div>
              <div className="d-flex align-items-center gap-2 mb-3">
                <span
                  className="fw-semibold text-muted"
                  style={{ fontSize: "17px" }}
                >
                  Filters:
                </span>
                <Button
                  variant={
                    activeServiceFilter === "SERVICES" ? "secondary" : "primary"
                  }
                  size="sm"
                  onClick={() => handleServiceFilter("SERVICES")}
                >
                  Services
                </Button>
                <Button
                  variant={
                    activeServiceFilter === "$$" ? "secondary" : "success"
                  }
                  size="sm"
                  onClick={() => handleServiceFilter("$$")}
                >
                  $$
                </Button>
                <Button
                  variant={
                    activeServiceFilter === "Adjs" ? "secondary" : undefined
                  }
                  size="sm"
                  onClick={() => handleServiceFilter("Adjs")}
                  className={
                    activeServiceFilter === "Adjs"
                      ? ""
                      : "btn-custom-light-pink"
                  }
                >
                  Adjs
                </Button>

                <MdHelp
                  size={24}
                  style={{
                    cursor: "pointer",
                    marginLeft: "auto",
                  }}
                  onClick={() => setShowHelpModal(true)}
                  title="Service History Help"
                />
              </div>
            </div>

            {filterServiceHistory?.length === 0 ? (
              <h6 className="text_color">No Service History</h6>
            ) : (
              filterServiceHistory?.map((items, id) => {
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
                          className="text_color mb-0"
                          style={{
                            borderLeft: `5px solid ${borderColor}`,
                            paddingLeft: "1rem",
                          }}
                        >
                          {moment(items?.procdate).format("MM-DD-YYYY")}
                        </Col>
                        <Col lg={4} md={4} sm={4} className="text_color mb-0">
                          {items?.proccode}
                        </Col>
                        <Col
                          lg={4}
                          md={4}
                          sm={4}
                          className="text_color mb-0 d-flex justify-content-end"
                        >
                          ${items?.procfee ?? "0.00"}
                        </Col>
                      </Row>

                      <Row>
                        <Col lg={4} md={4} sm={4} className="mb-2">
                          <h6 className="text_color">Description</h6>
                        </Col>
                        <Col lg={8} md={8} sm={8} className="mb-2">
                          <h6 className="text_color">{items?.descript}</h6>
                        </Col>

                        <Col lg={4} md={4} sm={4}>
                          <h6 className="text_color">Provider</h6>
                        </Col>
                        <Col lg={8} md={8} sm={8} className="mb-2 text_color">
                          {items?.providerName || " ..."}
                        </Col>
                      </Row>
                    </Col>
                  </Row>
                );
              })
            )}
          </div>
          <div style={{ width: "48%" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <h4 className="mb-2">Appointments</h4>
              </div>

              {/* Filter Pills */}
              <div className="d-flex align-items-center gap-2 mb-3">
                <span
                  className="fw-semibold text-muted"
                  style={{ fontSize: "17px" }}
                >
                  Filters:
                </span>
                <Button
                  variant={
                    activeFilter === "COMPLETED" ? "secondary" : "primary"
                  }
                  size="sm"
                  onClick={() => handleFilter("COMPLETED")}
                >
                  Completed
                </Button>
                <Button
                  variant={activeFilter === "OPEN" ? "secondary" : "success"}
                  size="sm"
                  onClick={() => handleFilter("OPEN")}
                >
                  Open
                </Button>
                <Button
                  variant={
                    activeFilter === "CANCELLED" ? "secondary" : undefined
                  }
                  size="sm"
                  onClick={() => handleFilter("CANCELLED")}
                  className={
                    activeFilter === "CANCELLED" ? "" : "btn-custom-light-pink"
                  }
                >
                  Cancelled
                </Button>

                <MdHelp
                  size={24}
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
                      className="p-2 mb-2 align-items-center justify-content-between"
                      style={{
                        borderRadius: "6px",
                        backgroundColor: moment(items?.procDate).isBefore(
                          moment()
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
                        className={`d-flex align-items-center gap-2  ${
                          items?.status === "Broken"
                            ? "text-danger fw-semibold"
                            : items?.status === "Scheduled"
                            ? " fw-bold text-dark text-dark"
                            : "text_color fw-semibold"
                        }`}
                      >
                        {moment(items?.procDate).format("MM/DD/YYYY h:mm A")}
                      </Col>

                      {/* Right side: Fee */}
                      <Col
                        lg={6}
                        md={6}
                        sm={6}
                        className={`z d-flex justify-content-end ${
                          items?.status === "Scheduled"
                            ? "fw-bold text-dark"
                            : "fw-semibold text_color"
                        }`}
                      >
                        ${items?.totalProcedurefee ?? "0.00"}
                      </Col>
                    </Row>

                    <Row>
                      <Col lg={4} md={4} sm={4} className="mb-2">
                        <h6 className="text_color">Services</h6>
                      </Col>
                      <Col lg={8} md={8} sm={8} className="mb-2">
                        <h6
                          className="text_color"
                          style={{ wordWrap: "break-word" }}
                        >
                          {[...new Set(items?.procedureCode?.split(","))].join(
                            ",  "
                          )}
                        </h6>
                      </Col>

                      <Col lg={4} md={4} sm={4} className="mb-2">
                        <h6 className="text_color">Description</h6>
                      </Col>
                      <Col lg={8} md={8} sm={8} className="mb-2">
                        <h6 className="text_color">...</h6>
                      </Col>

                      <Col lg={4} md={4} sm={4} className="mb-2">
                        <h6 className="text_color">Provider</h6>
                      </Col>
                      <Col lg={8} md={8} sm={8} className="mb-2">
                        <h6 className="text_color">
                          {items?.providerName ? items?.providerName : " ..."}
                        </h6>
                      </Col>

                      <Col lg={4} md={4} sm={4} className="mb-2">
                        <h6 className="text_color">Notes</h6>
                      </Col>
                      <Col lg={8} md={8} sm={8} className="mb-2">
                        <h6 className="text_color">{items?.notes}</h6>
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
    </>
  );
};

export default Accounts;
