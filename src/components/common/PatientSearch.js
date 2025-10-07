/* eslint-disable react-hooks/exhaustive-deps */
import { AutoComplete, Spin } from "antd";
import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Context } from "./AppCentralisedDataStore";
import { useDispatch, useSelector } from "react-redux";
import { LoadingOutlined } from "@ant-design/icons";
import { fetchPatientsID } from "../../redux/patientsSlice/PatientsSlice";
import SearchPatientOverview from "../PatientOverviews/SearchPatientOverview";
import { Form } from "react-bootstrap";
const PatientSearch = () => {
  const dispatch = useDispatch();
  const inputRef = useRef(null);

  const [searchPatientOverviewModal, setSearchPatientOverviewModal] =
    useState(false);
  const {
    inputFields,
    setPatientInputFields,
    // setIsOpd,
    patientInputFieldsValue,
    setPatientInputFieldsValue,
    setIsOpdRecall,
  } = useContext(Context);
  const { PatientsID, PatientsIDIsLoading } = useSelector(
    (state) => state.patientsList
  );
  const [optionsPatients, setOptionsPatients] = useState([]);
  // console.log("PatientsID", PatientsID);
  useEffect(() => {
    const newOptions = PatientsID?.map((item) => ({
      id: item?.id,
      value: item?.id, // Use unique id as the value
      label: `${item?.name} ::  ${
        item?.phoneNumber ? item?.phoneNumber.replace(/\D/g, "") : "N/A"
      }`,
      name: item?.name,
      phoneNumber: item?.phoneNumber || "N/A",
      // opdPatNum: item?.opdPatNum ? String(item?.opdPatNum) : "N/A",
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
    debounce(async (text) => {
      // console.log("text", text);
      const searchText = text?.trim() || "";
      if (searchText?.length >= 3 && inputFields !== 0 && inputFields !== "") {
        dispatch(
          fetchPatientsID({ inputFields: inputFields, text: searchText })
        );
      } else {
        setPatientInputFields(0);
      }
    }, 800),
    [inputFields]
  );

  const onChangePatient = (e) => {
    // console.log("e",e)
    setPatientInputFieldsValue(e);
    // setPatientInputFields('');
    // setIsOpd(false);
    setIsOpdRecall(true);
    if (!e) {
      setPatientInputFields("");
      setPatientInputFieldsValue("");
    }
  };

  const handlePaste = (e) => {
    const pastedText = e.clipboardData.getData("Text").trim();
    setPatientInputFieldsValue(pastedText);
    debouncedHandleSearchPatient(pastedText);
    e.preventDefault();
  };

  const getPlaceholderText = () =>
    inputFields
      ? "Search Patient by Name or Phone"
      : "Please Select a Clinic First";
  const getDisabled = () => !inputFields;

  return (
    <div className="d-flex flex-column flex-sm-row align-items-start align-items-sm-center gap-0 ">
      <Form.Label
        className="mb-0 mr-1"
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
          allowClear={true}
          className="FromClass"
          backfill
          onFocus={() => {
            const inputEl = inputRef.current?.getInputElement?.();
            inputEl?.focus(); // Only focus, don't call click
          }}
          onSelect={(value, option) => {
            setPatientInputFieldsValue(option.label);
            setPatientInputFields(value);
            setSearchPatientOverviewModal(true);
            setOptionsPatients([]);
          }}
          disabled={getDisabled()}
          onSearch={debouncedHandleSearchPatient}
          onChange={onChangePatient}
          placeholder={getPlaceholderText()}
          notFoundContent={
            PatientsIDIsLoading ? (
              <Spin indicator={<LoadingOutlined />} />
            ) : (
              "No Data Found"
            )
          }
          autoFocus={true}
          value={patientInputFieldsValue}
          filterOption={(inputValue, option) => {
            const searchValue = inputValue.toUpperCase();
            const labelValue = option.label.toUpperCase();
            const nameValue = option.name.toUpperCase();
            // const opdPatNumValue = option.opdPatNum.toUpperCase();
            const phoneNumberValue = option.phoneNumber
              .replace(/\D/g, "")
              .toUpperCase();
            return (
              labelValue.includes(searchValue) ||
              nameValue.includes(searchValue) ||
              phoneNumberValue.includes(searchValue)
              // opdPatNumValue.includes(searchValue)
            );
          }}
          onPaste={handlePaste}
        />
      </div>

      <SearchPatientOverview
        searchPatientOverviewModal={searchPatientOverviewModal}
        setSearchPatientOverviewModal={setSearchPatientOverviewModal}
        setOptionsPatients={setOptionsPatients}
        isOpd={false}
      />
    </div>
  );
};

export default PatientSearch;
