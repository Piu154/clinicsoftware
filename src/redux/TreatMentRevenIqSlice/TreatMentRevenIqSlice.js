import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  treatMentIQData: [],
  isLoadingTreatMentIQData: false,
  isErrorTreatMentIQData: null,
  statusTreatMentIQData: "",
};

// ── Thunk name prefix must be UNIQUE across all slices ───────────────────────
export const treatMentRevenIQ = createAsyncThunk(
  "treatMentRevenIQSlices/search", // ← unique, won't clash with any other slice
  async (params, { rejectWithValue }) => {
    try {
      const { ClinicId, patStatus, tpStatus, startDate, endDate } = params;
      const { data } = await axiosInstance.post(
        `api/Revenue/SearchTreatmentData/${ClinicId}`,
        {
          patStatus,
          tpStatus,
          startDate: startDate || "",
          endDate: endDate || "",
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
  name: "treatMentRevenIQSlices", // ← MUST match rootReducer key exactly
  initialState,
  reducers: {
    // ★ FIX: reset isLoadingTreatMentIQData too so stale `true` never persists
    resetTreatMentIQData: (state) => {
      state.treatMentIQData = [];
      state.isLoadingTreatMentIQData = false; // ← this was missing before
      state.isErrorTreatMentIQData = null;
      state.statusTreatMentIQData = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(treatMentRevenIQ.pending, (state) => {
        state.isLoadingTreatMentIQData = true;
        state.statusTreatMentIQData = "";
        state.isErrorTreatMentIQData = null;
        state.treatMentIQData = [];
      })
      .addCase(treatMentRevenIQ.fulfilled, (state, { payload }) => {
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
      });
  },
});

export const { resetTreatMentIQData } = treatMentRevenIQSlice.actions;
export default treatMentRevenIQSlice.reducer;

// ── rootReducer already has (confirmed from your store): ─────────────────────
// treatMentRevenIQSlices: treatMentRevenIQSlice  ✓
