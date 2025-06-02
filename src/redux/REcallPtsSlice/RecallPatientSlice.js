import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  reCallPtsData: [],
  isLoadingRecallPts: false,
  isErrorRecallPts: null,
  statusReacllPts: "",
};

export const fetchRecallPts = createAsyncThunk(
  "reCallPts/reCallPtsList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Patient/get-patientview?Id=${params.patientOverViewData}&isopd=${params.isOpd}&clinicid=${params.clinicid}`
        // `/api/Patient/get-patientview?Id=${params.patientOverViewData}&startdate=${params.startDate}&enddate=${params.endDate}`
      );
      // console.log("data",data);
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

const reCallSlice = createSlice({
  name: "reCallPts",
  initialState,
  extraReducers: {
    [fetchRecallPts.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.reCallPtsData = payload.data;
      } else {
        state.reCallPtsData = [];
      }
      // state.practiceIQTxPatientOverview = payload;
      state.isLoadingRecallPts = false;
      state.statusReacllPts = "Success";
      state.isErrorRecallPts = null;
    },
    [fetchRecallPts.pending]: (state, { payload }) => {
      state.reCallPtsData = [];
      state.isLoadingRecallPts = true;
      state.statusReacllPts = "";
      state.isErrorRecallPts = null;
    },
    [fetchRecallPts.rejected]: (state, { payload }) => {
      state.reCallPtsData = [];
      state.isLoadingRecallPts = false;
      state.isErrorRecallPts = payload;
      state.statusReacllPts = "bad req";
    },
  },
});

export default reCallSlice.reducer;
