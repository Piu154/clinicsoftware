import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  ///////////////////
  MarketingData: [],
  MarketingIsLoading: false,
  MarketingIsError: null,
  MarketingStatus: "",
  ////////////////////

  MarketingPatientNotonRecallsData: [],
  MarketingPatientNotonRecallsLoading: false,
  MarketingPatientNotonRecallsIsError: null,
  MarketingPatientNotonRecallsStatus: "",

  ////////////////

  MarketingallpatientsData: [],
  MarketingallpatientsIsLoading: false,
  MarketingallpatientsIsError: null,
  MarketingallpatientsStatus: "",
};

///////////////////https://api.dentalbookingonline.com/api/Marketing/GetAllPts/{ClinicId}
export const fetchMarketingallpatients = createAsyncThunk(
  "Marketingallpatients/MarketingallpatientsList",
  async (params, { rejectWithValue }) => {
    // console.log("params", params);
    try {
      const { data } = await axiosInstance.get(
        `api/Marketing/GetAllPts/${params}`
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

///////////////////////////////////https://api.dentalbookingonline.com/api/Marketing/GetNoRecallPts/{ClinicId}

export const fetchMarketingPatientNotonRecalls = createAsyncThunk(
  " MarketingPatientNotonRecalls/ MarketingPatientNotonRecallsList",
  async (params, { rejectWithValue }) => {
    // console.log("params---------->", params);
    try {
      const { data } = await axiosInstance.get(
        `api/Marketing/GetNoRecallPts/${params}`
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

///////////////////https://api.dentalbookingonline.com/api/Marketing/GetNotScheduledTreatment/{clinicid}/{start}/{end}
export const fetchMarketing = createAsyncThunk(
  " Marketing/ MarketingList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `api/Marketing/GetNotScheduledTreatment/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

const marketingSlice = createSlice({
  name: "Marketing",
  initialState,
  extraReducers: {
    [fetchMarketing.fulfilled]: (state, { payload }) => {
      // console.log('payload', payload)
      if (payload.status.isSuccess === true) {
        state.MarketingData = payload.data;
      } else {
        state.MarketingData = [];
      }
      state.MarketingIsLoading = false;
      state.MarketingStatus = "Success";
      state.MarketingIsError = false;
    },
    [fetchMarketing.pending]: (state, { payload }) => {
      state.MarketingData = [];
      state.MarketingIsLoading = true;
      state.MarketingStatus = "";
      state.MarketingIsError = false;
    },
    [fetchMarketing.rejected]: (state, { payload }) => {
      state.MarketingData = [];
      state.MarketingIsLoading = false;
      state.MarketingIsError = true;
      state.MarketingStatus = "Rejected";
    },
    ///////////////////////////
    [fetchMarketingPatientNotonRecalls.fulfilled]: (state, { payload }) => {
      // console.log('payload', payload)
      if (payload.status.isSuccess === true) {
        state.MarketingPatientNotonRecallsData = payload.data;
      } else {
        state.MarketingPatientNotonRecallsData = [];
      }
      state.MarketingPatientNotonRecallsLoading = false;
      state.MarketingPatientNotonRecallsStatus = "Success";
      state.MarketingPatientNotonRecallsIsError = false;
    },
    [fetchMarketingPatientNotonRecalls.pending]: (state, { payload }) => {
      state.MarketingPatientNotonRecallsData = [];
      state.MarketingPatientNotonRecallsLoading = true;
      state.MarketingPatientNotonRecallsStatus = "";
      state.MarketingPatientNotonRecallsIsError = false;
    },
    [fetchMarketingPatientNotonRecalls.rejected]: (state, { payload }) => {
      state.MarketingPatientNotonRecallsData = [];
      state.MarketingPatientNotonRecallsLoading = false;
      state.MarketingPatientNotonRecallsIsError = true;
      state.MarketingPatientNotonRecallsStatus = "Rejected";
    },
    ////////////////////////
    [fetchMarketingallpatients.fulfilled]: (state, { payload }) => {
      // console.log('payload', payload)
      if (payload.status.isSuccess === true) {
        state.MarketingallpatientsData = payload.data;
      } else {
        state.MarketingallpatientsData = [];
      }
      state.MarketingallpatientsIsLoading = false;
      state.MarketingallpatientsStatus = "Success";
      state.MarketingallpatientsIsError = false;
    },
    [fetchMarketingallpatients.pending]: (state, { payload }) => {
      state.MarketingallpatientsData = [];
      state.MarketingallpatientsIsLoading = true;
      state.MarketingallpatientsStatus = "";
      state.MarketingallpatientsIsError = false;
    },
    [fetchMarketingallpatients.rejected]: (state, { payload }) => {
      state.MarketingallpatientsData = [];
      state.MarketingallpatientsIsLoading = false;
      state.MarketingallpatientsIsError = true;
      state.MarketingallpatientsStatus = "Rejected";
    },
  },
});

export default marketingSlice.reducer;
