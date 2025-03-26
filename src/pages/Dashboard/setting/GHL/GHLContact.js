/* eslint-disable react-hooks/exhaustive-deps */
import React, { useCallback, useContext, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Form } from 'react-bootstrap';
import { AutoComplete, Spin } from 'antd';
import { LoadingOutlined } from "@ant-design/icons";
import { fetchGHLPatient, resetData } from '../../../../redux/GHLSlice/GHLSlice';
import { Context } from '../../../../components/common/AppCentralisedDataStore';
import GHLPatientList from './GHLPatientList';

const GHLContact = () => {
   const dispatch = useDispatch();
   const { inputFields } = useContext(Context);
   const [value, setValue] = useState("");
   const { isLoading } = useSelector((state) => state.GHLPatientData);

   // console.log('data', data);

   const onChange = (e) => {
      setValue(e);
      if (e === "") {
         dispatch(resetData())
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
         const searchText = (text?.trim() || "");
         if (searchText.length >= 15 && inputFields !== 0 && inputFields !== "") {
            dispatch(
               fetchGHLPatient({ clinicid: inputFields, id: searchText })
            );
         }
      }, 800),
      [inputFields]
   );

   const handlePaste = (e) => {
      const pastedText = e.clipboardData.getData("Text").trim();
      setValue(pastedText); // Update the value state directly
      debouncedHandleSearchPatient(pastedText); // Call the debounced function
      e.preventDefault();
   };

   const getPlaceholderText = () =>
      inputFields ? "Search GHL Contact ID" : "Please Select a Clinic First";
   const getDisabled = () => !inputFields;

   return (
      <div className='mt-3'>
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
               option.value
                  .toUpperCase()
                  .indexOf(inputValue.toUpperCase()) !== -1
            }
            onPaste={handlePaste}
         />
         < GHLPatientList inputValue={value} />

      </div>
   );
}

export default GHLContact;
