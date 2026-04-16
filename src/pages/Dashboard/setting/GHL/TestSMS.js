import React, { useCallback, useEffect, useRef, useState } from "react";
import { Button, Form } from "react-bootstrap";
import { FaFileDownload } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import Grid from "../../../../components/common/ModalGrid";
import SelectedPatientOverview from "../../../../components/PatientOverviews/SelectedPatientOverview";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import { useContext } from "react";
import { audittrial } from "../../../../redux/AudittrailSlice/AudittrailSlice";
import { AutoComplete, Spin } from "antd";
import { fetchPatientsID } from "../../../../redux/patientsSlice/PatientsSlice";
import { LoadingOutlined } from "@ant-design/icons";
import { TestSMSList } from "../../../../redux/TestSmSSlice/TestSmsSlice";
import { toast } from "react-toastify";
const TestSMS = () => {
  const inputRef = useRef(null);
  const {
    setPatientInputFieldsValue,
    setIsOpdRecall,
    setPatientInputFields,
    patientInputFieldsValue,
    inputFields,
  } = useContext(Context);

  const { PatientsID, PatientsIDIsLoading } = useSelector(
    (state) => state.patientsList,
  );

  const dispatch = useDispatch();
  const [optionsPatients, setOptionsPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [smsMessage, setSmsMessage] = useState("");
  const [smsSending, setSmsSending] = useState(false);
  const [smsStatus, setSmsStatus] = useState(null); // { type: 'success'|'error', msg: '' }

  useEffect(() => {
    const newOptions = PatientsID?.map((item) => ({
      id: item?.id,
      value: item?.id,
      label: `${item?.name} ::  ${
        item?.phoneNumber ? item?.phoneNumber.replace(/\D/g, "") : "N/A"
      }`,
      name: item?.name,
      phoneNumber: item?.phoneNumber || "N/A",
      email: item?.email || "",
      ghlContactId: item?.ghlContactId || "",
    }));
    setOptionsPatients(newOptions);
  }, [PatientsID]);

  function debounce(func, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  }

  const debouncedHandleSearchPatient = useCallback(
    debounce((text) => {
      const searchText = text.trim();
      if (searchText.length >= 3 && inputFields) {
        dispatch(fetchPatientsID({ inputFields, text: searchText }));
      }
    }, 800),
    [inputFields],
  );

  const handleSearch = (value) => {
    const text = value?.trim() || "";
    if (text.length < 3) setPatientInputFields(0);
    debouncedHandleSearchPatient(text);
  };

  const onChangePatient = (e) => {
    setPatientInputFieldsValue(e);
    setIsOpdRecall(true);
    if (!e) {
      setPatientInputFields("");
      setPatientInputFieldsValue("");
      setSelectedPatient(null);
      setSmsStatus(null);
    }
  };

  const handlePaste = (e) => {
    const pastedText = e.clipboardData.getData("Text").trim();
    setPatientInputFieldsValue(pastedText);
    debouncedHandleSearchPatient(pastedText);
    e.preventDefault();
  };

  // ── When a patient is selected from the dropdown ──────────────────────────
  const handleSelectPatient = (value, option) => {
    setPatientInputFieldsValue(option.label);
    setPatientInputFields(value);
    setOptionsPatients([]);
    setSmsStatus(null);

    // Find full patient data from PatientsID
    const fullPatient = PatientsID?.find((p) => p.id === value);
    setSelectedPatient(fullPatient || null);
  };

  const handleSendSMS = async () => {
    if (!selectedPatient || !smsMessage.trim()) return;

    setSmsSending(true);
    setSmsStatus(null);

    try {
      const res = await dispatch(
        TestSMSList({
          clinicid: inputFields,
          PatientId: selectedPatient.id,
          contactId: selectedPatient.ghlContactId,
          message: smsMessage,
        }),
      ).unwrap();

      console.log("res", res);

      // ❗ Handle API-level failure
      if (!res?.status?.isSuccess) {
        let errorMessage = res?.status?.errorMessage || "Failed to send SMS";

        // 👇 Extract inner message (like DND case)
        try {
          const parsed = JSON.parse(errorMessage.split("response : ")[1]);
          if (parsed?.message) {
            errorMessage = parsed.message;
          }
        } catch (e) {
          // ignore parsing error, use original message
        }

        toast.error(errorMessage, {
          position: "top-right",
        });

        return;
      }

      toast.success("SMS sent successfully!", {
        position: "top-right",
      });

      setSmsMessage("");
    } catch (error) {
      console.log("API Error:", error);

      const errorMessage =
        error?.response?.data?.message ||
        error?.message ||
        "Failed to send SMS. Please try again.";

      toast.error(errorMessage, {
        position: "top-right",
      });
      setSmsMessage("");
    } finally {
      setSmsSending(false);
    }
  };
  const getPlaceholderText = () =>
    inputFields
      ? "Search Patient by Name or Phone"
      : "Please Select a Clinic First";
  const getDisabled = () => !inputFields;

  return (
    <>
      {/* ── Search Row ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 12,
        }}
      >
        <Form.Label
          className="mb-0"
          style={{ fontSize: "10px", width: "68px" }}
        >
          Search Patient
        </Form.Label>
        <div style={{ width: "178px" }}>
          <AutoComplete
            dropdownClassName="FromClassDropdown"
            ref={inputRef}
            style={{ width: "114%" }}
            options={patientInputFieldsValue?.length < 3 ? [] : optionsPatients}
            allowClear
            className="FromClass"
            backfill
            onFocus={() => inputRef.current?.getInputElement?.()?.focus()}
            onSelect={handleSelectPatient} // ← updated
            disabled={getDisabled()}
            onSearch={handleSearch}
            onChange={onChangePatient}
            placeholder={getPlaceholderText()}
            notFoundContent={
              PatientsIDIsLoading ? (
                <Spin indicator={<LoadingOutlined />} />
              ) : (
                "No Data Found"
              )
            }
            autoFocus
            value={patientInputFieldsValue}
            filterOption={(inputValue, option) => {
              const sv = inputValue.trim().toUpperCase();
              return (
                option.name.trim().toUpperCase().includes(sv) ||
                option.label.trim().toUpperCase().includes(sv) ||
                option.phoneNumber.replace(/\D/g, "").toUpperCase().includes(sv)
              );
            }}
            onPaste={handlePaste}
          />
        </div>
      </div>

      {/* ── Patient Detail Card + SMS ── */}
      {selectedPatient && (
        <div
          style={{
            background: "var(--white, #fff)",
            border: "1px solid #e5e7eb",
            borderRadius: 8,
            padding: "12px 16px",
            marginTop: 8,
            maxWidth: 2000,
          }}
        >
          {/* Detail table */}
          <table
            style={{
              width: "100%",
              fontSize: 13,
              borderCollapse: "collapse",
              marginBottom: 10,
            }}
          >
            <tbody>
              <tr>
                <td style={{ color: "#6b7280", paddingBottom: 4, width: 130 }}>
                  Name
                </td>
                <td style={{ fontWeight: 500 }}>{selectedPatient.name}</td>
              </tr>
              <tr>
                <td style={{ color: "#6b7280", paddingBottom: 4 }}>Email</td>
                <td>{selectedPatient.email || "—"}</td>
              </tr>
              <tr>
                <td style={{ color: "#6b7280", paddingBottom: 4 }}>Phone</td>
                <td>{selectedPatient.phoneNumber || "—"}</td>
              </tr>
              <tr>
                <td style={{ color: "#6b7280" }}>GHL Contact ID</td>
                <td>
                  <code
                    style={{
                      fontSize: 12,
                      background: "#f3f4f6",
                      padding: "1px 6px",
                      borderRadius: 4,
                    }}
                  >
                    {selectedPatient.ghlContactId || "—"}
                  </code>
                </td>
              </tr>
            </tbody>
          </table>

          <hr
            style={{
              border: "none",
              borderTop: "1px solid #e5e7eb",
              margin: "10px 0",
            }}
          />

          {/* SMS field */}
          <Form.Label
            style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}
          >
            Test SMS
          </Form.Label>
          <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
            <Form.Control
              as="textarea"
              rows={2}
              value={smsMessage}
              onChange={(e) => setSmsMessage(e.target.value)}
              style={{ fontSize: 13, resize: "vertical" }}
              placeholder="Type your message..."
            />
            <Button
              variant="outline-primary"
              size="sm"
              onClick={handleSendSMS}
              disabled={smsSending || !smsMessage.trim()}
              style={{ whiteSpace: "nowrap", padding: "14px" }}
            >
              {smsSending ? "Sending…" : "Send SMS"}
            </Button>
          </div>

          {smsStatus && (
            <div
              style={{
                marginTop: 6,
                fontSize: 12,
                padding: "4px 10px",
                borderRadius: 4,
                background:
                  smsStatus.type === "success" ? "#d1fae5" : "#fee2e2",
                color: smsStatus.type === "success" ? "#065f46" : "#991b1b",
                display: "inline-block",
              }}
            >
              {smsStatus.msg}
            </div>
          )}
        </div>
      )}
    </>
  );
};
export default TestSMS;
