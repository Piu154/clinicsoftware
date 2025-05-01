import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  dataSyncData: [],
  dataSyncStatus: "",
  isDataSyncError: null,
  isLoadingDataSync: false,
  ////////////////////////////////////////
  dataSyncPopUpData: [],
  dataSyncPopUpStatus: "",
  isDataSyncPopUpError: null,
  isLoadingDataSyncPopUp: false,
  //////////////////////////////
  logsData: [],
  logsDataStatus: "",
  isLogsDataError: null,
  isLoadingLogsData: false,
};

export const fetchDataSync = createAsyncThunk(
  "dataSync/dataSyncData",
  async (params, { rejectWithValue }) => {
    //https://api.dentalbookingonline.com/api/clinic/getcronjobinfo
    try {
      const { data } = await axiosInstance.get(`/api/clinic/getcronjobinfo`);
      // console.log("data", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

export const fetchDataSyncPopup = createAsyncThunk(
  "dataSyncPopup/dataSyncdataSyncPopupData",
  async (clinicid, { rejectWithValue }) => {
    // console.log("clinicid", clinicid);
    //https://api.dentalbookingonline.com/api/clinic/checkApiStatus
    try {
      const { data } = await axiosInstance.get(
        `/api/clinic/checkApiStatus/${clinicid}`
      );
      // console.log("data", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

export const fetchLogsFile = createAsyncThunk(
  "logsData/logsDataList",
  async (startdate, { rejectWithValue }) => {
    // console.log("clinicid", clinicid);
    //https://api.dentalbookingonline.com/api/clinic/logs/download
    try {
      const { data } = await axiosInstance.get(
        `/api/clinic/logs/download?startdate=${startdate}`
      );
      // console.log("data->", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

const dataSyncSlice = createSlice({
  name: "dataSyncData",
  initialState,

  extraReducers: (builder) => {
    builder
      .addCase(fetchDataSync.fulfilled, (state, { payload }) => {
        // console.log("payload", payload);

        state.dataSyncData = payload;

        state.isLoadingDataSync = false;
        state.dataSyncStatus = "Success";
        state.isDataSyncError = false;
      })
      .addCase(fetchDataSync.pending, (state) => {
        state.dataSyncData = [];
        state.isLoadingDataSync = true;
        state.dataSyncStatus = "";
        state.isDataSyncError = false;
      })
      .addCase(fetchDataSync.rejected, (state) => {
        state.dataSyncData = [];
        state.isLoadingDataSync = false;
        state.isDataSyncError = true;
        state.dataSyncStatus = "Rejected";
      })
      .addCase(fetchDataSyncPopup.fulfilled, (state, { payload }) => {
        // console.log("popup payload", payload);
        state.dataSyncPopUpData = payload;
        state.isLoadingDataSyncPopUp = false;
        state.dataSyncPopUpStatus = "Success";
        state.isDataSyncPopUpError = false;
      })
      .addCase(fetchDataSyncPopup.pending, (state) => {
        state.dataSyncPopUpData = [];
        state.isLoadingDataSyncPopUp = true;
        state.dataSyncPopUpStatus = "";
        state.isDataSyncPopUpError = false;
      })
      .addCase(fetchDataSyncPopup.rejected, (state) => {
        state.dataSyncPopUpData = [];
        state.isLoadingDataSyncPopUp = false;
        state.isDataSyncPopUpError = true;
        state.dataSyncPopUpStatus = "Rejected";
      })
      .addCase(fetchLogsFile.fulfilled, (state, { payload }) => {
        // console.log(" payload----->", payload);
        state.logsData = payload;
        state.isLoadingLogsData = false;
        state.logsDataStatus = "Success";
        state.isLogsDataError = false;
      })
      .addCase(fetchLogsFile.pending, (state) => {
        state.logsData = [];
        state.isLoadingLogsData = true;
        state.logsDataStatus = "";
        state.isLogsDataError = false;
      })
      .addCase(fetchLogsFile.rejected, (state) => {
        state.logsData = [];
        state.isLoadingLogsData = false;
        state.isLogsDataError = true;
        state.logsDataStatus = "Rejected";
      });
  },
});

export default dataSyncSlice.reducer;
