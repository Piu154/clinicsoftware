import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  enterPrisePaymentReporData: [],
  isenterPrisePaymentReporLoading: false,
  isErrorenterPrisePaymentRepor: null,
  statusenterPrisePaymentRepor: "",
};

export const fetchenterPrisePaymentRepor = createAsyncThunk(
  "enterPrisePaymentRepor/enterPrisePaymentReporList",
  async (params, { rejectWithValue }) => {
    // console.log("params",params);
    try {
      const { data } = await axiosInstance.get(
        // https://api.dentalbookingonline.com/api/Report/GetPaymentReportData/2025-12-10/2025-12-10
        `api/Report/GetPaymentReportData/${params.startDate}/${params.endDate}/${params.groupByClinic}`
      );
      // console.log("data",data);
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

const enterPrisePaymentReporSlice = createSlice({
  name: "enterPrisePaymentRepor",
  initialState,
  extraReducers: {
    [fetchenterPrisePaymentRepor.fulfilled]: (state, { payload }) => {
      // console.log("payload",payload);
      if (payload.status.isSuccess === true) {
        state.enterPrisePaymentReporData = payload?.data;
      } else {
        state.enterPrisePaymentReporData = [];
      }
      state.isenterPrisePaymentReporLoading = false;
      state.statusenterPrisePaymentRepor = "Success";
      state.isErrorenterPrisePaymentRepor = null;
    },
    [fetchenterPrisePaymentRepor.pending]: (state, { payload }) => {
      state.isenterPrisePaymentReporLoading = true;
      state.statusenterPrisePaymentRepor = "";
      state.isErrorenterPrisePaymentRepor = null;
      state.enterPrisePaymentReporData = [];
    },
    [fetchenterPrisePaymentRepor.rejected]: (state, { payload }) => {
      state.isenterPrisePaymentReporLoading = false;
      state.isErrorenterPrisePaymentRepor = payload;
      state.statusenterPrisePaymentRepor = "Rejected";
      state.enterPrisePaymentReporData = [];
    },
  },
});

export default enterPrisePaymentReporSlice.reducer;
