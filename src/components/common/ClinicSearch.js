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

  useEffect(() => {
    dispatch(fetchClinics(true));
  }, [dispatch]);

  useEffect(() => {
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
    <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center gap-1 gap-sm-2">
      <Form.Label className="mb-0 mr-1">Select Clinics</Form.Label>

      <div style={{ width: "300px" }}>
        <AutoComplete
          ref={inputRef}
          style={{ width: "100%" }}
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
