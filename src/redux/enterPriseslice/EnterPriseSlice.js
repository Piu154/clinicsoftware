import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  enterPriseReportData: [],
  statusEnterPrise: "",
  isErrorEnterPrise: null,
  isLoadingEnterPrise: false,
  //////////////////////////////////
  enterPriseARReportData: [],
  statusEnterPriseAR: "",
  isErrorEnterPriseAR: null,
  isLoadingEnterPriseAR: false,
  ////////////////////////////////////
  InsurenceenterPriseARReportData: [],
  statusInsurenceenEnterPriseAR: "",
  isErrorInsurenceenEnterPriseAR: null,
  isLoadingInsurenceenEnterPriseAR: false,
};

// https://api.dentalbookingonline.com/api/Practice/Get-EnterPriseReports?startDate=2024-11-01&endDate=2024-11-28
export const fetchEnterPriseReport = createAsyncThunk(
  "enterPrise/enterPriseReport",
  async (params, { rejectWithValue }) => {
    // console.log('params', params)
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/Get-EnterPriseReports?startdate=${params.startDate}&enddate=${params.endDate}`
      );
      // console.log("data",data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
//https://api.dentalbookingonline.com/api/Practice/GetEnterpriseArReport
export const fetchEnterPriseReportAR = createAsyncThunk(
  "enterPriseAR/enterPriseReportAR",
  async (params, { rejectWithValue }) => {
    // console.log('params', params)
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetEnterpriseArReport`
      );
      // console.log("data", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
//https://api.dentalbookingonline.com/api/Practice/GetInsuranceEnterpriseArReport
export const fetchInsurenceEnterPriseReportAR = createAsyncThunk(
  "InsurenceenterPriseAR/InsurenceenterPriseReportAR",
  async (params, { rejectWithValue }) => {
    // console.log('params', params)
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetInsuranceEnterpriseArReport`
      );
      // console.log("data", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
const enterPriseReportSlice = createSlice({
  name: "enterPriseReport",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchEnterPriseReport.fulfilled, (state, { payload }) => {
        // console.log("payload",payload);
        if (payload.status.isSuccess === true) {
          state.enterPriseReportData = payload.data;
        } else {
          state.enterPriseReportData = [];
        }
        state.isLoadingEnterPrise = false;
        state.statusEnterPrise = "Success";
        state.isErrorEnterPrise = false;
      })
      .addCase(fetchEnterPriseReport.pending, (state) => {
        state.enterPriseReportData = [];
        state.isLoadingEnterPrise = true;
        state.statusEnterPrise = "";
        state.isErrorEnterPrise = false;
      })
      .addCase(fetchEnterPriseReport.rejected, (state) => {
        state.enterPriseReportData = [];
        state.isLoadingEnterPrise = false;
        state.isErrorEnterPrise = true;
        state.statusEnterPrise = "Rejected";
      });
    builder
      .addCase(fetchEnterPriseReportAR.fulfilled, (state, { payload }) => {
        // console.log("payload", payload);
        if (payload.status.isSuccess === true) {
          state.enterPriseARReportData = payload.data;
        } else {
          state.enterPriseARReportData = [];
        }
        state.isLoadingEnterPriseAR = false;
        state.statusEnterPriseAR = "Success";
        state.isErrorEnterPriseAR = false;
      })
      .addCase(fetchEnterPriseReportAR.pending, (state) => {
        state.enterPriseARReportData = [];
        state.isLoadingEnterPriseAR = true;
        state.statusEnterPriseAR = "";
        state.isErrorEnterPriseAR = false;
      })
      .addCase(fetchEnterPriseReportAR.rejected, (state) => {
        state.enterPriseARReportData = [];
        state.isLoadingEnterPriseAR = false;
        state.isErrorEnterPriseAR = true;
        state.statusEnterPriseAR = "Rejected";
      });
    builder
      .addCase(
        fetchInsurenceEnterPriseReportAR.fulfilled,
        (state, { payload }) => {
          // console.log("payload", payload);
          if (payload.status.isSuccess === true) {
            state.InsurenceenterPriseARReportData = payload.data;
          } else {
            state.InsurenceenterPriseARReportData = [];
          }
          state.isLoadingInsurenceenEnterPriseAR = false;
          state.statusInsurenceenEnterPriseAR = "Success";
          state.isErrorInsurenceenEnterPriseAR = false;
        }
      )
      .addCase(fetchInsurenceEnterPriseReportAR.pending, (state) => {
        state.InsurenceenterPriseARReportData = [];
        state.isLoadingInsurenceenEnterPriseAR = true;
        state.statusInsurenceenEnterPriseAR = "";
        state.isErrorInsurenceenEnterPriseAR = false;
      })
      .addCase(fetchInsurenceEnterPriseReportAR.rejected, (state) => {
        state.InsurenceenterPriseARReportData = [];
        state.isLoadingInsurenceenEnterPriseAR = false;
        state.isErrorInsurenceenEnterPriseAR = true;
        state.statusInsurenceenEnterPriseAR = "Rejected";
      });
  },
});

export default enterPriseReportSlice.reducer;
