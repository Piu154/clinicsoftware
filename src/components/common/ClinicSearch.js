import React, { useContext, useEffect, useRef } from "react";
import { Context } from "./AppCentralisedDataStore";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { AutoComplete } from "antd";
import { fetchClinics } from "../../redux/clinicsSlice/ClinicsSlice";
import { Form } from "react-bootstrap";
import "moment-timezone";

const ClinicSearch = () => {
  const dispatch = useDispatch();
  const inputRef = useRef(null);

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
    taxIDValue,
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
          .join("")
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

  useEffect(() => {
    dispatch(fetchClinics(true));
  }, [dispatch]);

  useEffect(() => {
    // if (role === "Basic User") {
    //   const firstClinic = clinics[0];
    //   setInputFieldsValue(firstClinic?.clinicName);
    //   setInputFields(firstClinic?.id);
    //   return;
    // }
    setInputFieldsValue("");
    setInputFields(66);
    if (clinics && clinics.length > 0) {
      if (!inputFields) {
        setInputFieldsValue(clinics[0].clinicName);
        setInputFields(clinics[0].id);
      } else {
        const selectedClinic = clinics.find((x) => x.id === inputFields);
        if (selectedClinic) {
          setInputFieldsValue(selectedClinic.clinicName);
          setInputFields(selectedClinic.id);
        }
      }
    }
  }, [clinics, inputFields, setInputFields, setInputFieldsValue]);

  const handleSearchFrom = async (searchText) => {
    if (searchText === "") {
      setInputFieldsValue("");
      setPatientInputFieldsValue("");
    }
  };

  const onChange = (e) => {
    setInputFieldsValue(e);
  };

  useEffect(() => {
    if (inputFields === 66) {
      setTaxIDValue(clinics?.[8]?.taxId || "");
    } else {
      setTaxIDValue("");
    }
  }, [inputFields, clinics, setTaxIDValue]);

  const options =
    clinics &&
    clinics?.map((item) => ({
      id: item.id,
      key: item.id,
      value: `${item.clinicName}`,
    }));

  const handleSelect = (value, option) => {
    setInputFields(option.id);
    setInputFieldsValue(value);
    setStartDate(
      moment(new Date()).tz("America/Menominee").format("MM-DD-YYYY")
    );
    setEndDate(moment(new Date()).tz("America/Menominee").format("MM-DD-YYYY"));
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
          dropdownClassName="FromClassDropdown"
          ref={inputRef}
          style={{ width: "113%" }}
          options={options}
          allowClear={true}
          className="FromClass"
          onFocus={() => {
            const inputEl = inputRef.current?.getInputElement?.();
            inputEl?.focus(); // Only focus, no click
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
    </div>
  );
};

export default ClinicSearch;
