import { Formik, Form } from "formik";
import moment from "moment";
import React, { useState } from "react";
import { Button, Col, Modal, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";

const Auditcompare = ({
  show,
  setShow,
  usersAudit,
  viewCompareJsonModal,
  setCompareViewJsonModal,
  selectedRow, // 👈 pass the clicked row here
}) => {
  const handleClose = () => setCompareViewJsonModal(false);
  const [highlightChanges, setHighlightChanges] = useState(true);

  // Parse JSON safely
  const parsedNew = React.useMemo(() => {
    try {
      return selectedRow?.jsonData ? JSON.parse(selectedRow.jsonData) : {};
    } catch (e) {
      return {};
    }
  }, [selectedRow]);

  const parsedOld = React.useMemo(() => {
    try {
      return selectedRow?.compareJsonData
        ? JSON.parse(selectedRow.compareJsonData)
        : {};
    } catch (e) {
      return {};
    }
  }, [selectedRow]);
  // console.log("selectedRow", selectedRow);
  return (
    <Modal centered size="xl" show={viewCompareJsonModal} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Compare Data</Modal.Title>
        <div
          className="d-flex justify-content-end mb-3"
          style={{ width: "75%" }}
        >
          {Object.keys(parsedNew).length > 0 &&
            Object.keys(parsedOld).length > 0 && (
              <Button
                variant="outline-primary"
                size="sm"
                onClick={() => setHighlightChanges(!highlightChanges)}
              >
                {highlightChanges ? "Unhighlight" : "Highlight"}
              </Button>
            )}
        </div>
      </Modal.Header>

      <Modal.Body className="compare-modal-body">
        {Object.keys(parsedNew).length === 0 &&
        Object.keys(parsedOld).length === 0 ? (
          <p className="text-center text-muted">
            No compare data available for this record.
          </p>
        ) : (
          <div
            style={{
              maxHeight: "500px",
              overflowY: "auto",
              overflowX: "hidden",
            }}
          >
            <div className="row">
              {/* Left (New Data) */}
              <div
                className="col-md-6 pr-3"
                style={{
                  borderRight: "1px solid #ddd", // 👈 separation line
                }}
              >
                <h6
                  className="text-center mb-3 sticky-header"
                  style={{
                    fontSize: "18px",
                    fontWeight: "700",
                  }}
                >
                  New Data{" "}
                  {selectedRow?.recordedDate && (
                    <span
                      className="ml-2 text-muted"
                      style={{ fontSize: "14px", fontWeight: "400" }}
                    >
                      (
                      {moment(selectedRow.recordedDate).format(
                        "DD-MM-YYYY hh:mm a"
                      )}
                      )
                    </span>
                  )}
                </h6>

                {Object.entries(parsedNew).map(([key, value]) => {
                  const oldValue = parsedOld[key];
                  const isChanged =
                    highlightChanges &&
                    JSON.stringify(value) !== JSON.stringify(oldValue);
                  return (
                    <div
                      key={key}
                      style={{
                        backgroundColor: isChanged ? "#AEEA94" : "transparent",
                        padding: "4px 6px",
                        borderRadius: "4px",
                        marginBottom: "4px",
                      }}
                    >
                      <strong>{key === "clinicId" ? "ClinicIds" : key}:</strong>{" "}
                      {JSON.stringify(value)}
                    </div>
                  );
                })}
              </div>

              {/* Right (Old Data) */}
              <div className="col-md-6 pl-3">
                <h6
                  className="text-center mb-3 sticky-header"
                  style={{
                    fontSize: "18px",
                    fontWeight: "700",
                  }}
                >
                  Old Data{" "}
                  {selectedRow?.compareInsertedOn && (
                    <span
                      className="ml-2 text-muted"
                      style={{ fontSize: "16px", fontWeight: "600" }}
                    >
                      (
                      {moment(selectedRow.compareInsertedOn).format(
                        "MM-DD-YYYY hh:mm a"
                      )}
                      )
                    </span>
                  )}
                </h6>

                {Object.entries(parsedOld).map(([key, value]) => {
                  const newValue = parsedNew[key];
                  const isChanged =
                    highlightChanges &&
                    JSON.stringify(value) !== JSON.stringify(newValue);
                  return (
                    <div
                      key={key}
                      style={{
                        backgroundColor: isChanged ? "#AEEA94" : "transparent",
                        padding: "4px 6px",
                        borderRadius: "4px",
                        marginBottom: "4px",
                      }}
                    >
                      <strong>{key === "clinicId" ? "ClinicIds" : key}:</strong>{" "}
                      {JSON.stringify(value)}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </Modal.Body>
    </Modal>
  );
};

export default Auditcompare;
