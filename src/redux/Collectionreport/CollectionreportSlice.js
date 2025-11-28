import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  collectionReportData: [],
  collectionReportStatus: "",
  collectionReportError: null,
  isLoadingcollectionReport: false,
  ////////////////////////////////////////
  collectionReportDetailsData: [],
  collectionReportDetailsStatus: "",
  collectionReportDetailsError: null,
  isLoadingcollectionReportDetails: false,
};

export const fetchcollectionReportData = createAsyncThunk(
  "CollectionReport/CollectionReportList",
  async (params, { rejectWithValue }) => {
    //https://api.dentalbookingonline.com/api/Report/GetPaymentCollectionsReport/2025-11-07/2025-11-12

    try {
      const { data } = await axiosInstance.get(
        `/api/Report/GetPaymentCollectionsReport/${params.startDate}/${params.endDate}`
      );
      // console.log("data", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

export const fetchcollectionReporDetailstData = createAsyncThunk(
  "CollectionReportDetails/CollectionReportDetailsList",
  async (params, { rejectWithValue }) => {
    // console.log("clinicid", clinicid);
    //https://api.dentalbookingonline.com/Api/Report/GetPaymentCollectionsData/{clinicid}/{start}/{end}
    try {
      const { data } = await axiosInstance.get(
        `/api/Report/GetPaymentCollectionsData/${params.clinicid}/${params.startDate}/${params.endDate}`
      );
      // console.log("data", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

const collectionreportSliceSlice = createSlice({
  name: "collectionreportData",
  initialState,

  extraReducers: (builder) => {
    builder
      .addCase(fetchcollectionReportData.fulfilled, (state, { payload }) => {
        // console.log("payload", payload);

        state.collectionReportData = payload;

        state.isLoadingcollectionReport = false;
        state.collectionReportStatus = "Success";
        state.collectionReportError = false;
      })
      .addCase(fetchcollectionReportData.pending, (state) => {
        state.collectionReportData = [];
        state.isLoadingcollectionReport = true;
        state.collectionReportStatus = "";
        state.collectionReportError = false;
      })
      .addCase(fetchcollectionReportData.rejected, (state) => {
        state.collectionReportData = [];
        state.isLoadingcollectionReport = false;
        state.collectionReportError = true;
        state.collectionReportStatus = "Rejected";
      })
      .addCase(
        fetchcollectionReporDetailstData.fulfilled,
        (state, { payload }) => {
          // console.log("popup payload", payload);
          state.collectionReportDetailsData = payload;
          state.isLoadingcollectionReportDetails = false;
          state.collectionReportDetailsStatus = "Success";
          state.collectionReportDetailsError = false;
        }
      )
      .addCase(fetchcollectionReporDetailstData.pending, (state) => {
        state.collectionReportDetailsData = [];
        state.isLoadingcollectionReportDetails = true;
        state.collectionReportDetailsStatus = "";
        state.collectionReportDetailsError = false;
      })
      .addCase(fetchcollectionReporDetailstData.rejected, (state) => {
        state.collectionReportDetailsData = [];
        state.isLoadingcollectionReportDetails = false;
        state.collectionReportDetailsError = true;
        state.collectionReportDetailsStatus = "Rejected";
      });
  },
});

export default collectionreportSliceSlice.reducer;
