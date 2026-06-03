import React, { useContext, useRef, useEffect, useState } from "react";
import { fetchPatientDetails } from "../../../../redux/patientsSlice/PatientsSlice";
import { useDispatch, useSelector } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { AgGridReact } from "ag-grid-react";
import moment from "moment";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { Button, Form, Modal } from "react-bootstrap";
import { TestSMSList } from "../../../../redux/TestSmSSlice/TestSmsSlice";
import { toast } from "react-toastify";

const SentSMS = ({ state }) => {
  const dispatch = useDispatch();
  const gridRef = useRef();
  const [rowData, setRowData] = useState([]);
  const { inputFields } = useContext(Context);

  // ── SMS Modal state ──────────────────────────────────────────────────────
  const [showSmsModal, setShowSmsModal] = useState(false);
  const [smsMessage, setSmsMessage] = useState("");
  const [smsSending, setSmsSending] = useState(false);

  const { patientDetailsList, patientDetailsIsLoading } = useSelector(
    (state) => state.patientDetailsList,
  );

  useEffect(() => {
    dispatch(fetchPatientDetails({ id: state, clinicId: inputFields }));
  }, [state, inputFields, dispatch]);
  const { practiceIQTxPatientOverview } = useSelector(
    (state) => state.practiceIQList,
  );
  // console.log("patientDetailsList", patientDetailsList);
  const [columnDefs] = useState([
    {
      headerName: "Location",
      field: "clinicName",
      width: 400,
      maxWidth: 400,
      cellRenderer: function (params) {
        return <p className="cursors">{params.value}</p>;
      },
    },

    {
      headerName: "Message",
      field: "message",
      width: 750,
      maxWidth: 750,
      wrapText: true,
      autoHeight: true,
      cellRenderer: (params) => (
        <div
          className="sms-message"
          style={{
            whiteSpace: "normal",
            wordBreak: "break-word",
            userSelect: "text",
            cursor: "text",
            lineHeight: "1.6",
            padding: "8px 12px",
            margin: "4px 0",
            background: "#f8fafc",
            border: "1px solid #e5e7eb",
            borderRadius: "10px",
            color: "#374151",
            fontSize: "13px",
            fontWeight: "400",
          }}
        >
          {params.value}
        </div>
      ),
    },
    {
      headerName: "Sent On",
      field: "createdOn",
      width: 120,
      maxWidth: 190,
      cellRenderer: function (params) {
        return (
          <p className="cursors">
            {moment(params.value).format("MM-DD-YYYY hh:mm A")}
          </p>
        );
      },
    },
    {
      headerName: "Sent by",
      field: "createdBy",
      width: 120,
      maxWidth: 190,
      cellRenderer: function (params) {
        return <p className="ag_grid_caps cursors head_td">{params.value}</p>;
      },
    },
  ]);

  const gridOptions = {
    columnDefs: columnDefs,
    defaultColDef: {
      filter: true,
      flex: 1,
      minWidth: 150,
      resizable: true,
      sortable: true,
      floatingFilter: true,
    },
  };
  // console.log("patientDetailsList", patientDetailsList);
  useEffect(() => {
    if (Array.isArray(patientDetailsList)) {
      setRowData(patientDetailsList);
    } else {
      setRowData([]);
    }
  }, [patientDetailsList]);

  const handleSendSMS = async () => {
    if (!smsMessage.trim()) return;

    const contactId = practiceIQTxPatientOverview?.phoneNumber; // ✅ FIX
    if (!contactId) {
      toast.error("Phone number does not exist. Unable to send SMS.", {
        position: "top-right",
        autoClose: 4000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        // theme: "colored",
      });
      return;
    }
    setSmsSending(true);

    try {
      const res = await dispatch(
        TestSMSList({
          clinicid: inputFields,
          PatientId: state, // patient id
          contactId: contactId, // ✅ correct mapping
          message: smsMessage,
        }),
      ).unwrap();
      dispatch(fetchPatientDetails({ id: state, clinicId: inputFields }));
      if (!res?.status?.isSuccess) {
        let errorMessage = res?.status?.errorMessage || "Failed to send SMS";

        try {
          const parsed = JSON.parse(errorMessage.split("response : ")[1]);
          if (parsed?.message) errorMessage = parsed.message;
        } catch {}

        toast.error(errorMessage, { position: "top-right" });
        return;
      }

      toast.success("SMS sent successfully!", { position: "top-right" });

      setSmsMessage("");
      setShowSmsModal(false);
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to send SMS. Please try again.";

      toast.error(errorMessage, { position: "top-right" });
    } finally {
      setSmsSending(false);
    }
  };

  const handleCloseModal = () => {
    setShowSmsModal(false);
    setSmsMessage("");
  };
  const getRowStyle = () => ({
    top: "-9px",
    height: "60px",
  });
  return (
    <div>
      {/* ── Sent SMS Button ── */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: 10,
        }}
      >
        <Button
          variant="primary"
          size="sm"
          onClick={() => setShowSmsModal(true)}
          disabled={!inputFields}
        >
          Sent SMS
        </Button>
      </div>

      {/* ── Sent SMS Modal ── */}
      <Modal show={showSmsModal} onHide={handleCloseModal} centered size="md">
        <Modal.Header closeButton>
          <Modal.Title style={{ fontSize: 16 }}>Sent SMS</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Label
            style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}
          >
            Message
          </Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            value={smsMessage}
            onChange={(e) => setSmsMessage(e.target.value)}
            style={{ fontSize: 13, resize: "vertical" }}
            placeholder="Type your message..."
            autoFocus
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" size="sm" onClick={handleCloseModal}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleSendSMS}
            disabled={smsSending || !smsMessage.trim()}
          >
            {smsSending ? "Sending…" : "Sent SMS"}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* ── Grid ── */}
      {patientDetailsIsLoading ? (
        <div className="mt-2" style={{ height: "80vh", width: "100%" }}>
          <Skeleton
            count={15}
            style={{ height: "2rem" }}
            baseColor="#f7f7f7"
            highlightColor="#D4D4D8"
            width="100%"
          />
        </div>
      ) : (
        <div
          className="ag-theme-alpine"
          style={{ height: "100vh", width: "100%" }}
        >
          <AgGridReact
            ref={gridRef}
            rowData={rowData}
            columnDefs={columnDefs}
            animateRows={true}
            rowSelection="multiple"
            enableBrowserTooltips={true}
            pagination={true}
            paginationPageSize={50}
            debounceVerticalScrollbar={true}
            gridOptions={gridOptions}
            rowHeight={60}
            getRowStyle={getRowStyle}
          />
        </div>
      )}
    </div>
  );
};

export default SentSMS;
