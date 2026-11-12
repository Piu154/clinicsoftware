import React, { useContext, useEffect, useRef, useState } from "react";
import { Context } from "./AppCentralisedDataStore";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { AutoComplete } from "antd";
import { fetchClinics } from "../../redux/clinicsSlice/ClinicsSlice";
import { Form } from "react-bootstrap";
import "moment-timezone";
import connection from "../../services/signalrService";
import * as signalR from "@microsoft/signalr";
import { toast } from "react-toastify";
const ClinicSearch = () => {
  const dispatch = useDispatch();
  const inputRef = useRef(null);
  const [syncStatus, setSyncStatus] = useState(null);

  const {
    setInputFields,
    inputFieldsValue,
    setInputFieldsValue,
    setStartDate,
    setEndDate,
    setDefaultDate,
    setPatientInputFieldsValue,
    setTaxIDValue,
    inputFields,
  } = useContext(Context);

  const { clinics } = useSelector((state) => state.clinics);
  const { token } = useSelector((state) => state.OtpSlices);

  function parseJwt(token) {
    try {
      if (!token) return null;
      const base64Url = token.split(".")[1];
      if (!base64Url) return null;
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join(""),
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error("Invalid token:", error);
      return null;
    }
  }

  const decoded = parseJwt(token);
  const role =
    decoded?.["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

  // ── SignalR: Connect + Join Clinic Group ────────────────────────────────────
  useEffect(() => {
    // Guard: if import failed for any reason, bail out safely
    // if (!connection) {
    //   console.error(
    //     "SignalR connection object is undefined. Check signalrService.js export.",
    //   );
    //   return;
    // }

    async function connectSignalR() {
      try {
        if (connection.state === signalR.HubConnectionState.Disconnected) {
          await connection.start();
          // console.log("SignalR Connected");
        }

        if (inputFields) {
          await connection.invoke("JoinClinicGroup", inputFields);
          // console.log(`Joined Clinic Group: ${inputFields}`);
        }
      } catch (err) {
        console.error("SignalR connection error:", err);
      }
    }

    connectSignalR();

    connection.on("NotificationReceived", (data) => {
      // console.log("NotificationReceived:", data);
      // toast.success(data.message, {
      //   position: "top-right",
      //   autoClose: 3000,
      // });
    });
  }, []);
  // ───────────────────────────────────────────────────────────────────────────

  // ── SignalR: Switch Clinic Group when clinic changes ────────────────────────
  const prevClinicRef = useRef(null);

  useEffect(() => {
    // if (!connection || !inputFields) return;

    async function switchClinicGroup() {
      try {
        if (connection.state === signalR.HubConnectionState.Connected) {
          if (prevClinicRef.current && prevClinicRef.current !== inputFields) {
            // Only invoke SwitchClinic if the clinic actually changed
            await connection.invoke(
              "SwitchClinic",
              prevClinicRef.current, // old clinic id (leave)
              inputFields, // new clinic id (join)
            );
            // console.log(`Switched: ${prevClinicRef.current} → ${inputFields}`);
          }
          prevClinicRef.current = inputFields;
        }
      } catch (err) {
        console.error("SwitchClinic error:", err);
      }
    }

    switchClinicGroup();
  }, [inputFields]);
  // ───────────────────────────────────────────────────────────────────────────

  useEffect(() => {
    dispatch(fetchClinics(true));
  }, [dispatch]);

  useEffect(() => {
    if (!clinics || clinics.length === 0) return;

    // Only set default if no clinic is already selected
    if (!inputFields) {
      const defaultClinic =
        clinics.find((clinic) => clinic.id === 66) || clinics[0];

      setInputFields(defaultClinic.id);
      setInputFieldsValue(defaultClinic.clinicName);
    } else {
      const selectedClinic = clinics.find(
        (clinic) => clinic.id === inputFields,
      );

      if (selectedClinic) {
        setInputFieldsValue(selectedClinic.clinicName);
      }
    }
  }, [clinics]);

  useEffect(() => {
    if (inputFields === 66) {
      setTaxIDValue(clinics?.[8]?.taxId || "");
    } else {
      setTaxIDValue("");
    }
  }, [inputFields, clinics, setTaxIDValue]);

  const handleSearchFrom = async (searchText) => {
    if (searchText === "") {
      setInputFieldsValue("");
      setPatientInputFieldsValue("");
    }
  };

  const onChange = (e) => setInputFieldsValue(e);

  const options =
    clinics?.map((item) => ({
      id: item.id,
      key: item.id,
      value: item.clinicName,
    })) ?? [];

  const handleSelect = (value, option) => {
    setInputFields(option.id);
    setInputFieldsValue(value);
    const today = moment(new Date())
      .tz("America/Menominee")
      .format("MM-DD-YYYY");
    setStartDate(today);
    setEndDate(today);
    setDefaultDate([
      moment(new Date()).tz("America/Menominee"),
      moment(new Date()).tz("America/Menominee"),
    ]);
  };

  return (
    <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center gap-0">
      <Form.Label
        className="mb-0 mr-1"
        style={{ width: "61px", fontSize: "10px" }}
      >
        Select Clinics
      </Form.Label>

      <div style={{ width: "200px" }}>
        <AutoComplete
          popupClassName="FromClassDropdown"
          ref={inputRef}
          style={{ width: "113%" }}
          options={options}
          allowClear={true}
          className="FromClass"
          onFocus={() => {
            const inputEl = inputRef.current?.getInputElement?.();
            inputEl?.focus();
          }}
          onSelect={handleSelect}
          onSearch={handleSearchFrom}
          onChange={onChange}
          placeholder="Search Clinic"
          autoFocus={true}
          value={inputFieldsValue}
          filterOption={(inputValue, option) =>
            option.value.toUpperCase().indexOf(inputValue.toUpperCase()) !== -1
          }
          onClear={() => {
            setInputFieldsValue("");
            setPatientInputFieldsValue("");
          }}
        />
      </div>

      {/* {syncStatus && (
        <span style={{ fontSize: "10px", marginLeft: "8px", color: "#52c41a" }}>
          ●{" "}
          {typeof syncStatus === "string"
            ? syncStatus
            : JSON.stringify(syncStatus)}
        </span>
      )} */}
    </div>
  );
};

export default ClinicSearch;
