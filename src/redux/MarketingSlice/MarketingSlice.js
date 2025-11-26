import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  ///////////////////
  MarketingData: [],
  MarketingIsLoading: false,
  MarketingIsError: null,
  MarketingStatus: "",
};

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
  },
});

export default marketingSlice.reducer;
