/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useContext, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button, Form } from "react-bootstrap";
import { AutoComplete, Spin } from "antd";
import { LoadingOutlined } from "@ant-design/icons";
import {
  fetchDuplicatecontact,
  fetchGHLPatient,
  resetData,
} from "../../../../redux/GHLSlice/GHLSlice";
import { Context } from "../../../../components/common/AppCentralisedDataStore";
import GHLPatientList from "./GHLPatientList";
import GHLDuplicateContact from "./GHLDuplicateContact";

const GHLContact = () => {
  const dispatch = useDispatch();
  const { inputFields } = useContext(Context);
  const [value, setValue] = useState("");
  const [activeView, setActiveView] = useState(""); // "" | "patientList" | "duplicateContact"

  const { isLoading, GetDuplicatecontactdata, GetDuplicatecontactisLoading } =
    useSelector((state) => state.GHLPatientData);

  const onChange = (e) => {
    setValue(e);
    if (e === "") {
      dispatch(resetData());
      setActiveView(""); // reset view on clear
    }
  };

  function debounce(func, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => func.apply(this, args), delay);
    };
  }

  const debouncedHandleSearchPatient = useCallback(
    debounce(async (text) => {
      const searchText = text?.trim() || "";
      if (searchText.length >= 15 && inputFields !== 0 && inputFields !== "") {
        dispatch(fetchGHLPatient({ clinicid: inputFields, id: searchText }));
        setActiveView("patientList"); // show GHLPatientList on search
        // dispatch(resetData());
      }
    }, 800),
    [inputFields],
  );

  const handlePaste = (e) => {
    const pastedText = e.clipboardData.getData("Text").trim();
    setValue(pastedText);
    debouncedHandleSearchPatient(pastedText);
    e.preventDefault();
  };

  const handleContact = () => {
    dispatch(fetchDuplicatecontact({ id: inputFields }));
    setActiveView("duplicateContact");
    setValue("");
  };

  const getPlaceholderText = () =>
    inputFields ? "Search GHL Contact ID" : "Please Select a Clinic First";
  const getDisabled = () => !inputFields;

  return (
    <div className="mt-3">
      <div
        className="mt-3"
        style={{ display: "flex", gap: "12px", alignItems: "flex-end" }}
      >
        <div>
          <Form.Label className="mr-1">Search GHL Contact ID</Form.Label>
          <AutoComplete
            style={{ width: "300px" }}
            allowClear={true}
            className="FromClass"
            backfill
            disabled={getDisabled()}
            onSearch={debouncedHandleSearchPatient}
            onChange={onChange}
            placeholder={getPlaceholderText()}
            notFoundContent={
              isLoading ? (
                <Spin indicator={<LoadingOutlined />} />
              ) : (
                "No Data Found"
              )
            }
            autoFocus={true}
            value={value}
            filterOption={(inputValue, option) =>
              option.value.toUpperCase().indexOf(inputValue.toUpperCase()) !==
              -1
            }
            onPaste={handlePaste}
          />
        </div>

        <div>
          <Button onClick={handleContact}>Search duplicate GHL contacts</Button>
        </div>
      </div>

      {/* Show GHLPatientList only when searching by Contact ID */}
      {activeView === "patientList" && <GHLPatientList inputValue={value} />}

      {/* Show GHLDuplicateContact only when button is clicked */}
      {activeView === "duplicateContact" && (
        <GHLDuplicateContact
          GetDuplicatecontactdata={GetDuplicatecontactdata}
          GetDuplicatecontactisLoading={GetDuplicatecontactisLoading}
          inputValue={value}
        />
      )}
    </div>
  );
};

export default GHLContact;
