import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  dataSyncData: [],
  dataSyncStatus: "",
  isDataSyncError: null,
  isLoadingDataSync: false,
};

export const fetchDataSync = createAsyncThunk(
  "dataSync/dataSyncData",
  async (params, { rejectWithValue }) => {
    //https://api.dentalbookingonline.com/api/clinic/getcronjobinfo
    try {
      const { data } = await axiosInstance.get(`/api/clinic/getcronjobinfo`);
      console.log("data", data);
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
        console.log("payload", payload);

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
      });
  },
});

export default dataSyncSlice.reducer;
