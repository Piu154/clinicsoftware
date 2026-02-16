import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  bookingReportData: [],
  isLoadingbookingReportData: false,
  isError: null,
  status: "",

  ///////////
  totalBookingReportData: [],
  isLoadingtotalBookingReportData: false,
  isErrortotalBookingReportData: null,
  totalBookingReportDatastatus: "",
  ///////////////
  bookingReportDetailsData: [],
  isLoadingbookingReportDetails: false,
  isErrorbookingReportDetails: null,
  statusbookingReportDetails: "",
};
///https://api.dentalbookingonline.com/api/Report/66/GetbookingreportsDetails/2026-02-10/2026-02-16/e870f5d7-a3cd-4246-9a96-4fde73bdc1d4/Appts%20Booked/null/0
export const fetchBookingReportDetails = createAsyncThunk(
  "bookingReportDetails/bookingReportDetailsList",
  async (params, { rejectWithValue }) => {
    // console.log("params", params);
    try {
      const {
        clinicId,
        startDate,
        endDate,
        userId,
        source,
        RowClinicId,
        date,
        groupByDate,
      } = params;

      let url = `api/Report/${clinicId}/GetbookingreportsDetails/${startDate}/${endDate}/${userId}/${source}/${RowClinicId}`;

      if (!groupByDate) {
        url += `/${date}`;
      }

      const { data } = await axiosInstance.get(url);
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

////////////////////
export const fetchBookingReport = createAsyncThunk(
  "bookingReport/bookingeportList",
  async (params, { rejectWithValue }) => {
    // console.log('params-------- :>> ', params);
    try {
      const { data } = await axiosInstance.get(
        //https://api.dentalbookingonline.com/api/Dashboard/bookingreports/0/2024-09-02/2024-09-27
        `api/Report/bookingreports/${params.id}/${params.userId}/${params.startDate}/${params.endDate}/${params.groupByDate}/${params.groupByClinic}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

export const fetchTotalBookiReportData = createAsyncThunk(
  "totalBookingReportData/totalBookingReportDataList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        // baseurl/api/Dashboard/totalbookingreports/{start}/{end
        `api/Dashboard/totalbookingreports/${params.startDate}/${params.endDate}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

const bookingReportSlice = createSlice({
  name: "bookingeportList",
  initialState,
  extraReducers: {
    [fetchBookingReport.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.bookingReportData = payload.data;
      } else {
        state.bookingReportData = [];
      }
      state.isLoadingbookingReportData = false;
      state.status = "Success";
      state.isError = null;
    },
    [fetchBookingReport.pending]: (state, { payload }) => {
      state.isLoadingbookingReportData = true;
      state.status = "";
      state.isError = null;
      state.bookingReportData = [];
    },
    [fetchBookingReport.rejected]: (state, { payload }) => {
      state.isLoadingbookingReportData = false;
      state.isError = payload;
      state.status = "Rejected";
      state.bookingReportData = [];
    },
    [fetchTotalBookiReportData.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.totalBookingReportData = payload.data;
      } else {
        state.totalBookingReportData = [];
      }
      state.isLoadingtotalBookingReportData = false;
      state.totalBookingReportDatastatus = "Success";
      state.isErrortotalBookingReportData = null;
    },
    [fetchTotalBookiReportData.pending]: (state, { payload }) => {
      state.isLoadingtotalBookingReportData = true;
      state.totalBookingReportDatastatus = "";
      state.isErrortotalBookingReportData = null;
      state.totalBookingReportData = [];
    },
    [fetchTotalBookiReportData.rejected]: (state, { payload }) => {
      state.isLoadingtotalBookingReportData = false;
      state.isErrortotalBookingReportData = payload;
      state.totalBookingReportDatastatus = "Rejected";
      state.totalBookingReportData = [];
    },
    ////////////////////////////////////
    [fetchBookingReportDetails.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.bookingReportDetailsData = payload.data;
      } else {
        state.bookingReportDetailsData = [];
      }
      state.isLoadingbookingReportDetails = false;
      state.statusbookingReportDetails = "Success";
      state.isErrorbookingReportDetails = null;
    },
    [fetchBookingReportDetails.pending]: (state, { payload }) => {
      state.isLoadingbookingReportDetails = true;
      state.statusbookingReportDetails = "";
      state.isErrorbookingReportDetails = null;
      state.bookingReportDetailsData = [];
    },
    [fetchBookingReportDetails.rejected]: (state, { payload }) => {
      state.isLoadingbookingReportDetails = false;
      state.isErrorbookingReportDetails = payload;
      state.statusbookingReportDetails = "Rejected";
      state.bookingReportDetailsData = [];
    },
  },
});

export default bookingReportSlice.reducer;
