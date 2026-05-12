import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  PatientFinder: [],
  isLoadingPatientFinder: false,
  statusPatientFinder: "",
  isErrorPatientFinder: null,
  //////////////////////////////////
  SearchRecallData: [],
  isLoadingSearchRecallData: false,
  statusSearchRecallData: "",
  isErrorSearchRecallData: null,
  //////////////
  SearchTreatmentData: [],
  isLoadingSearchTreatmentData: false,
  statusSearchTreatmentData: "",
  isErrorSearchTreatmentData: null,
  /////////////////////
  SearchReactivationData: [],
  isLoadingSearchReactivationData: false,
  statusSearchReactivationData: "",
  isErrorSearchReactivationData: null,
  /////////////////////
  SearchCancelledApptData: [],
  isLoadingSearchCancelledApptData: false,
  statusSearchCancelledApptData: "",
  isErrorSearchCancelledApptData: null,
  /////////////////////
  SearchPreApptsData: [],
  isLoadingSearchPreApptsData: false,
  statusSearchPreApptsData: "",
  isErrorSearchPreApptsData: null,
};
// ─── Recall ───────────────────────────────────────────────────────────────────
export const fetchSearchRecallData = createAsyncThunk(
  "SearchRecallData/SearchRecallDataList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(
        `/api/Revenue/SearchRecallData/${params.ClinicId}?insId=${params.insurance}&lastvisit=${params.lastVisit}&Gender=${params.gender}&MinAge=${params.minAge}&MaxAge=${params.maxAge}&tag=${params.tags}&insuranc=${params.insurenceName}`,
        {
          patStatus: params.patStatus,
          startDate: params.startDate,
          endDate: params.endDate,
          NotOnRecall: params.NotOnRecall,
        },
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

// ─── Treatment ────────────────────────────────────────────────────────────────
export const fetchSearchTreatmentData = createAsyncThunk(
  "SearchTreatmentData/SearchTreatmentDataList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(
        `/api/Revenue/SearchTreatmentData/${params.ClinicId}?insId=${params.insurance}&lastvisit=${params.lastVisit}&Gender=${params.gender}&MinAge=${params.minAge}&MaxAge=${params.maxAge}&tag=${params.tags}&insuranc=${params.insurenceName}`,
        {
          patStatus: params.patStatus,
          tpStatus: params.tpStatus,
          startDate: params.startDate,
          endDate: params.endDate,
          services: params.services,
        },
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

// ─── Reactivation ─────────────────────────────────────────────────────────────
export const fetchSearchReactivationData = createAsyncThunk(
  "SearchReactivationData/SearchReactivationDataList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(
        `/api/Revenue/SearchReactivationData/${params.ClinicId}?insId=${params.insurance}&lastvisit=${params.lastVisit}&Gender=${params.gender}&MinAge=${params.minAge}&MaxAge=${params.maxAge}&tag=${params.tags}&insuranc=${params.insurenceName}`,
        {
          patStatus: params.patStatus,
          startDate: params.startDate,
          endDate: params.endDate,
        },
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

// ─── Cancelled ────────────────────────────────────────────────────────────────
export const fetchSearchCancelledApptData = createAsyncThunk(
  "SearchCancelledApptData/SearchCancelledApptDataList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(
        `/api/Revenue/SearchCancelledApptData/${params.ClinicId}?insId=${params.insurance}&lastvisit=${params.lastVisit}&Gender=${params.gender}&MinAge=${params.minAge}&MaxAge=${params.maxAge}&tag=${params.tags}&insuranc=${params.insurenceName}`,
        {
          patStatus: params.patStatus,
          startDate: params.startDate,
          endDate: params.endDate,
          notReappointed: params.notReappointed,
          cancelledAppointmentStatus: params.cancelledAppointmentStatus,
        },
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

// ─── PreAppts ─────────────────────────────────────────────────────────────────
export const fetchSearchPreApptsData = createAsyncThunk(
  "SearchPreApptsData/SearchPreApptsDataList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(
        `/api/Revenue/SearchPreApptsData/${params.ClinicId}?insId=${params.insurance}&lastvisit=${params.lastVisit}&Gender=${params.gender}&MinAge=${params.minAge}&MaxAge=${params.maxAge}&tag=${params.tags}&insuranc=${params.insurenceName}`,
        {
          patStatus: params.patStatus,
          startDate: params.startDate,
          endDate: params.endDate,
        },
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
//https://api.dentalbookingonline.com/api/Revenue/patient-finder?clinicId=66&status=Active&insId=0&lastvisit=&Gender=&MinAge=0&MaxAge=100&tag=&insuranc=NoInsurance
export const fetchPatientFinder = createAsyncThunk(
  "PatientFinder/PatientFinderList",
  async (params, { rejectWithValue }) => {
    console.log("params", params);
    try {
      const { data } = await axiosInstance.get(
        `/api/Revenue/patient-finder?clinicid=${params.inputFields}&status=${params.status}&insId=${params.insurance}&lastvisit=${params.lastVisit}&Gender=${params.gender}&MinAge=${params.minAge}&MaxAge=${params.maxAge}&tag=${params.tags}&insuranc=${params.insurenceName}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

export const clearPatientFinder = createAction("facebook/clearPatientFinder");

const PatientFinderSlice = createSlice({
  name: "PatientFinderList",
  initialState,
  reducers: {
    resetData(state, action) {
      return initialState;
    },
  },
  extraReducers: {
    [fetchPatientFinder.fulfilled]: (state, { payload }) => {
      state.PatientFinder = payload;
      state.isLoadingPatientFinder = false;
      state.statusPatientFinder = "Success";
      state.isErrorPatientFinder = null;
    },
    [fetchPatientFinder.pending]: (state, { payload }) => {
      state.PatientFinder = [];
      state.isLoadingPatientFinder = true;
      state.statusPatientFinder = "";
      state.isErrorPatientFinder = null;
    },
    [fetchPatientFinder.rejected]: (state, { payload }) => {
      state.PatientFinder = [];
      state.isLoadingPatientFinder = false;
      state.isErrorPatientFinder = payload;
      state.statusPatientFinder = "bad req";
    },
    //////////////////////////////
    [fetchSearchRecallData.fulfilled]: (state, { payload }) => {
      state.SearchRecallData = payload;
      state.isLoadingSearchRecallData = false;
      state.statusSearchRecallData = "Success";
      state.isErrorSearchRecallData = null;
    },
    [fetchSearchRecallData.pending]: (state, { payload }) => {
      state.SearchRecallData = [];
      state.isLoadingSearchRecallData = true;
      state.statusSearchRecallData = "";
      state.isErrorSearchRecallData = null;
    },
    [fetchSearchRecallData.rejected]: (state, { payload }) => {
      state.SearchRecallData = [];
      state.isLoadingSearchRecallData = false;
      state.isErrorSearchRecallData = payload;
      state.statusSearchRecallData = "bad req";
    },
    /////////////////////
    [fetchSearchTreatmentData.fulfilled]: (state, { payload }) => {
      state.SearchTreatmentData = payload;
      state.isLoadingSearchTreatmentData = false;
      state.statusSearchTreatmentData = "Success";
      state.isErrorSearchTreatmentData = null;
    },
    [fetchSearchTreatmentData.pending]: (state, { payload }) => {
      state.SearchTreatmentData = [];
      state.isLoadingSearchTreatmentData = true;
      state.statusSearchTreatmentData = "";
      state.isErrorSearchTreatmentData = null;
    },
    [fetchSearchTreatmentData.rejected]: (state, { payload }) => {
      state.SearchTreatmentData = [];
      state.isLoadingSearchTreatmentData = false;
      state.isErrorSearchTreatmentData = payload;
      state.statusSearchTreatmentData = "bad req";
    },
    /////////////////////
    [fetchSearchReactivationData.fulfilled]: (state, { payload }) => {
      state.SearchReactivationData = payload;
      state.isLoadingSearchReactivationData = false;
      state.statusSearchReactivationData = "Success";
      state.isErrorSearchReactivationData = null;
    },
    [fetchSearchReactivationData.pending]: (state, { payload }) => {
      state.SearchReactivationData = [];
      state.isLoadingSearchReactivationData = true;
      state.statusSearchReactivationData = "";
      state.isErrorSearchReactivationData = null;
    },
    [fetchSearchReactivationData.rejected]: (state, { payload }) => {
      state.SearchReactivationData = [];
      state.isLoadingSearchReactivationData = false;
      state.isErrorSearchReactivationData = payload;
      state.statusSearchReactivationData = "bad req";
    },
    /////////////////////
    [fetchSearchCancelledApptData.fulfilled]: (state, { payload }) => {
      state.SearchCancelledApptData = payload;
      state.isLoadingSearchCancelledApptData = false;
      state.statusSearchCancelledApptData = "Success";
      state.isErrorSearchCancelledApptData = null;
    },
    [fetchSearchCancelledApptData.pending]: (state, { payload }) => {
      state.SearchCancelledApptData = [];
      state.isLoadingSearchCancelledApptData = true;
      state.statusSearchCancelledApptData = "";
      state.isErrorSearchCancelledApptData = null;
    },
    [fetchSearchCancelledApptData.rejected]: (state, { payload }) => {
      state.SearchCancelledApptData = [];
      state.isLoadingSearchCancelledApptData = false;
      state.isErrorSearchCancelledApptData = payload;
      state.statusSearchCancelledApptData = "bad req";
    },
    /////////////////////
    [fetchSearchPreApptsData.fulfilled]: (state, { payload }) => {
      state.SearchPreApptsData = payload;
      state.isLoadingSearchPreApptsData = false;
      state.statusSearchPreApptsData = "Success";
      state.isErrorSearchPreApptsData = null;
    },
    [fetchSearchPreApptsData.pending]: (state, { payload }) => {
      state.SearchPreApptsData = [];
      state.isLoadingSearchPreApptsData = true;
      state.statusSearchPreApptsData = "";
      state.isErrorSearchPreApptsData = null;
    },
    [fetchSearchPreApptsData.rejected]: (state, { payload }) => {
      state.SearchPreApptsData = [];
      state.isLoadingSearchPreApptsData = false;
      state.isErrorSearchPreApptsData = payload;
      state.statusSearchPreApptsData = "bad req";
    },
  },
});

export default PatientFinderSlice.reducer;
export const { resetData } = PatientFinderSlice.actions;
