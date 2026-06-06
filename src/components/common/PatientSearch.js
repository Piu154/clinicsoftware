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
    (state) => state.patientsList,
  );
  const [optionsPatients, setOptionsPatients] = useState([]);
  // console.log("PatientsID", PatientsID);
  useEffect(() => {
    const newOptions = PatientsID?.map((item) => ({
      id: item?.id,
      value: item?.id,
      label: `${item?.name} :: ${
        item?.phoneNumber ? item.phoneNumber.replace(/\D/g, "") : "N/A"
      } :: ${item?.birthdate || "N/A"}`,
      name: item?.name,
      phoneNumber: item?.phoneNumber || "N/A",
      birthdate: item?.birthdate || "N/A",
    }));

    setOptionsPatients(newOptions);
  }, [PatientsID]);
  // console.log("optionsPatients", optionsPatients);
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
      // console.log("searchText----?", searchText);
      if (searchText.length >= 3 && inputFields) {
        dispatch(fetchPatientsID({ inputFields, text: searchText }));
      }
    }, 800),
    [inputFields],
  );

  const handleSearch = (value) => {
    const text = value?.trim() || "";
    // console.log("text", text);
    if (text.length < 3) {
      setPatientInputFields(0);
    }

    debouncedHandleSearchPatient(text);
  };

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
          style={{ width: "125%" }}
          options={patientInputFieldsValue?.length < 3 ? [] : optionsPatients}
          allowClear={true}
          className="FromClass"
          backfill
          onFocus={() => {
            const inputEl = inputRef.current?.getInputElement?.();
            inputEl?.focus();
          }}
          onSelect={(value, option) => {
            setPatientInputFieldsValue(option.label);
            setPatientInputFields(value);
            setSearchPatientOverviewModal(true);
            setOptionsPatients([]);
          }}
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
          autoFocus={true}
          value={patientInputFieldsValue}
          filterOption={(inputValue, option) => {
            const searchValue = inputValue.trim().toUpperCase();
            // console.log("searchValue", searchValue);
            const nameValue = option.name.trim().toUpperCase();
            const labelValue = option.label.trim().toUpperCase();
            const phoneValue = option.phoneNumber
              .replace(/\D/g, "")
              .trim()
              .toUpperCase();

            return (
              nameValue.includes(searchValue) ||
              labelValue.includes(searchValue) ||
              phoneValue.includes(searchValue)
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
