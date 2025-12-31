import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  PatientSeenData: [],
  isLoadingPatientSeen: false,
  isErrorPatientSeen: null,
  statusPatientSeen: "",
};
//https://api.dentalbookingonline.com/api/Doctor/GetPatientSeenDetails/66/2025-12-01/2025-12-31

export const fetchPatientSeen = createAsyncThunk(
  "practiceIQPatientSeen/practiceIQPatientSeenList",
  async (params, { rejectWithValue }) => {
    // console.log('FinancialBasicparams', currentDate)
    try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetPatientSeenDetails/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

const PatientSeenSlice = createSlice({
  name: "practiceIQPatientSeen",
  initialState,
  extraReducers: {
    [fetchPatientSeen.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.PatientSeenData = [];
      } else {
        state.PatientSeenData = payload;
      }
      // state.PatientSeenData = payload;
      state.isLoadingPatientSeen = false;
      state.statusPatientSeen = "Success";
      state.isErrorPatientSeen = null;
    },
    [fetchPatientSeen.pending]: (state, { payload }) => {
      state.PatientSeenData = [];
      state.isLoadingPatientSeen = true;
      state.statusPatientSeen = "";
      state.isErrorPatientSeen = null;
    },
    [fetchPatientSeen.rejected]: (state, { payload }) => {
      state.PatientSeenData = [];
      state.isLoadingPatientSeen = false;
      state.isErrorPatientSeen = payload;
      state.statusPatientSeen = "bad req";
    },
  },
});

export default PatientSeenSlice.reducer;
