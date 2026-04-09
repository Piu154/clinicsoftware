import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  treatMentIQData: [],
  isLoadingTreatMentIQData: false,
  isErrorTreatMentIQData: null,
  statusTreatMentIQData: "",
  ////////////
  RecallIQData: [],
  isLoadingRecallIQData: false,
  isErrorRecallIQData: null,
  statusRecallIQData: "",
  ///////////
  ProcCodeData: [],
  isLoadingProcCodeData: false,
  isErrorProcCodeData: null,
  statusProcCodeData: "",
};
/////////////////  https://api.dentalbookingonline.com/api/Revenue/GetServiceCodes/{clinicId}
export const fetchProcCode = createAsyncThunk(
  "ProcCode/ProcCodeList",
  async (params, { rejectWithValue }) => {
    console.log("params", params);
    try {
      const { data } = await axiosInstance.get(
        `api/Revenue/GetServiceCodes/${params}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || "Data Not Found",
      );
    }
  },
);
////////////////////////////

export const RecallIQ = createAsyncThunk(
  "RecallIQ/RecallIQListsearch",
  async (params, { rejectWithValue }) => {
    try {
      const { ClinicId, patStatus, tpStatus, startDate, endDate, NotOnRecall } =
        params;
      const { data } = await axiosInstance.post(
        `api/Revenue/SearchRecallData/${ClinicId}`,
        {
          patStatus,
          tpStatus,
          startDate: startDate || "",
          endDate: endDate || "",
          NotOnRecall,
        },
      );
      return data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || "Data Not Found",
      );
    }
  },
);

export const treatMentRevenIQ = createAsyncThunk(
  "treatMentRevenIQSlices/search",
  async (params, { rejectWithValue }) => {
    try {
      const { ClinicId, patStatus, tpStatus, startDate, endDate, services } =
        params;
      const { data } = await axiosInstance.post(
        `api/Revenue/SearchTreatmentData/${ClinicId}`,
        {
          patStatus,
          tpStatus,
          startDate: startDate || "",
          endDate: endDate || "",
          services,
        },
      );
      return data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || "Data Not Found",
      );
    }
  },
);

const treatMentRevenIQSlice = createSlice({
  name: "treatMentRevenIQSlices",
  initialState,
  reducers: {
    resetTreatMentIQData: (state) => {
      state.treatMentIQData = [];
      state.isLoadingTreatMentIQData = false;
      state.isErrorTreatMentIQData = null;
      state.statusTreatMentIQData = "";
    },
  },
  // ✅ FIXED: Single extraReducers block handling BOTH thunks
  extraReducers: (builder) => {
    // ── treatMentRevenIQ ──────────────────────────────────────────
    builder
      .addCase(treatMentRevenIQ.pending, (state) => {
        state.isLoadingTreatMentIQData = true;
        state.statusTreatMentIQData = "";
        state.isErrorTreatMentIQData = null;
        state.treatMentIQData = [];
      })
      .addCase(treatMentRevenIQ.fulfilled, (state, { payload }) => {
        // console.log("treatMentRevenIQ payload ✅", payload);
        state.isLoadingTreatMentIQData = false;
        state.statusTreatMentIQData = "Success";
        state.isErrorTreatMentIQData = null;
        state.treatMentIQData =
          payload?.status?.isSuccess === true
            ? Array.isArray(payload.data)
              ? payload.data
              : []
            : [];
      })
      .addCase(treatMentRevenIQ.rejected, (state, { payload }) => {
        state.isLoadingTreatMentIQData = false;
        state.isErrorTreatMentIQData = payload || "Request failed";
        state.statusTreatMentIQData = "Rejected";
        state.treatMentIQData = [];
      })

      // ── RecallIQ ──────────────────────────────────────────────────
      .addCase(RecallIQ.pending, (state) => {
        state.isLoadingRecallIQData = true;
        state.statusRecallIQData = "";
        state.isErrorRecallIQData = null;
        state.RecallIQData = [];
      })
      .addCase(RecallIQ.fulfilled, (state, { payload }) => {
        // console.log("RecallIQ payload ✅", payload);
        state.isLoadingRecallIQData = false;
        state.statusRecallIQData = "Success";
        state.isErrorRecallIQData = null;
        state.RecallIQData =
          payload?.status?.isSuccess === true
            ? Array.isArray(payload.data)
              ? payload.data
              : []
            : [];
      })
      .addCase(RecallIQ.rejected, (state, { payload }) => {
        state.isLoadingRecallIQData = false;
        state.isErrorRecallIQData = payload || "Request failed";
        state.statusRecallIQData = "Rejected";
        state.RecallIQData = [];
      })
      /////////////////////
      .addCase(fetchProcCode.pending, (state) => {
        state.isLoadingProcCodeData = true;
        state.statusProcCodeData = "";
        state.isErrorProcCodeData = null;
        state.ProcCodeData = [];
      })
      .addCase(fetchProcCode.fulfilled, (state, { payload }) => {
        // console.log("fetchProcCode payload ✅", payload);

        state.isLoadingProcCodeData = false;
        state.statusProcCodeData = "Success";
        state.isErrorProcCodeData = null;

        state.ProcCodeData = Array.isArray(payload) ? payload : [];
      })
      .addCase(fetchProcCode.rejected, (state, { payload }) => {
        state.isLoadingProcCodeData = false;
        state.isErrorProcCodeData = payload || "Request failed";
        state.statusProcCodeData = "Rejected";
        state.ProcCodeData = [];
      });
  },
});

export const { resetTreatMentIQData } = treatMentRevenIQSlice.actions;
export default treatMentRevenIQSlice.reducer;
