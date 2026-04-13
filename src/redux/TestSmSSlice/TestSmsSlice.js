import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  TestSMS: [],
  isLoadingTTestSMS: false,
  isErrorTestSMS: null,
  statusTestSMS: "",
};

export const TestSMSList = createAsyncThunk(
  "TestSMSList/TestSMSListListTCC",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(
        `api/clinic/SentSms/${params.clinicid}/${params.PatientId}`,
        {
          contactId: params.contactId,
          message: params.message,
        },
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
const TestSmSSlice = createSlice({
  name: "testsms",
  initialState,
  extraReducers: {
    [TestSMSList.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.TestSMS = payload.data;
      } else {
        state.TestSMS = [];
      }
      state.isLoadingTTestSMS = false;
      state.statusTestSMS = "Success";
      state.isErrorTestSMS = null;
    },
    [TestSMSList.pending]: (state, { payload }) => {
      state.isLoadingTTestSMS = true;
      state.statusTestSMS = "";
      state.isErrorTestSMS = null;
      state.TestSMS = [];
    },
    [TestSMSList.rejected]: (state, { payload }) => {
      state.isLoadingTTestSMS = false;
      state.isErrorTestSMS = payload;
      state.statusTestSMS = "Rejected";
      state.TestSMS = [];
    },
  },
});

export default TestSmSSlice.reducer;
