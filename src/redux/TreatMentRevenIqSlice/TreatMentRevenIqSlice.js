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
  /////////////////////
  CancelledIQData: [],
  isLoadingCancelledIQData: false,
  isErrorCancelledIQData: null,
  statusCancelledIQData: "",
  ////////////
  ReactivationData: [],
  isLoadingReactivationData: false,
  isErrorReactivationData: null,
  statusReactivationData: "",
  ////////////
  preappointmentsData: [],
  isLoadingPreappointmentsData: false,
  isErrorPreappointmentsData: null,
  statusPreappointmentsData: "",
};

////////https://api.dentalbookingonline.com/api/Revenue/SearchPreApptsData/66

export const PreappointmentsIQ = createAsyncThunk(
  "PreappointmentsIQ/PreappointmentsIQListsearch",
  async (params, { rejectWithValue }) => {
    try {
      const { ClinicId, patStatus, tpStatus, startDate, endDate, NotOnRecall } =
        params;
      const { data } = await axiosInstance.post(
        `api/Revenue/SearchPreApptsData/${ClinicId}`,
        {
          patStatus,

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
////////////////////////////

export const ReactivationIQ = createAsyncThunk(
  "ReactivationIQ/ReactivationIQListsearch",
  async (params, { rejectWithValue }) => {
    try {
      const { ClinicId, patStatus, tpStatus, startDate, endDate, NotOnRecall } =
        params;
      const { data } = await axiosInstance.post(
        `api/Revenue/SearchReactivationData/${ClinicId}`,
        {
          patStatus,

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

/////https://api.dentalbookingonline.com/api/Revenue/SearchCancelledApptData/66
export const CancelledIQ = createAsyncThunk(
  "CancelledIQ/CancelledIQListsearch",
  async (params, { rejectWithValue }) => {
    try {
      const {
        ClinicId,
        patStatus,
        startDate,
        endDate,
        notReappointed,
        cancelledAppointmentStatus,
      } = params; // ← destructure the correct fields

      const { data } = await axiosInstance.post(
        `api/Revenue/SearchCancelledApptData/${ClinicId}`,
        {
          patStatus,
          startDate: startDate || "",
          endDate: endDate || "",
          notReappointed,
          cancelledAppointmentStatus,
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
/////////////////  https://api.dentalbookingonline.com/api/Revenue/GetServiceCodes/{clinicId}
export const fetchProcCode = createAsyncThunk(
  "ProcCode/ProcCodeList",
  async (params, { rejectWithValue }) => {
    // console.log("params", params);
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
      })
      ///////////////////////////////
      .addCase(CancelledIQ.pending, (state) => {
        state.isLoadingCancelledIQData = true;
        state.statusCancelledIQData = "";
        state.isErrorCancelledIQData = null;
        state.CancelledIQData = [];
      })
      .addCase(CancelledIQ.fulfilled, (state, { payload }) => {
        // console.log("CancelledIQ payload ✅", payload);
        state.isLoadingCancelledIQData = false;
        state.statusCancelledIQData = "Success";
        state.isErrorCancelledIQData = null;
        state.CancelledIQData =
          payload?.status?.isSuccess === true
            ? Array.isArray(payload.data)
              ? payload.data
              : []
            : [];
      })
      .addCase(CancelledIQ.rejected, (state, { payload }) => {
        state.isLoadingCancelledIQData = false;
        state.isErrorCancelledIQData = payload || "Request failed";
        state.statusCancelledIQData = "Rejected";
        state.CancelledIQData = [];
      })
      // ── RecallIQ ──────────────────────────────────────────────────
      .addCase(ReactivationIQ.pending, (state) => {
        state.isLoadingReactivationData = true;
        state.statusReactivationData = "";
        state.isErrorReactivationData = null;
        state.ReactivationData = [];
      })
      .addCase(ReactivationIQ.fulfilled, (state, { payload }) => {
        // console.log("RecallIQ payload ✅", payload);
        state.isLoadingReactivationData = false;
        state.statusReactivationData = "Success";
        state.isErrorReactivationData = null;
        state.ReactivationData =
          payload?.status?.isSuccess === true
            ? Array.isArray(payload.data)
              ? payload.data
              : []
            : [];
      })
      .addCase(ReactivationIQ.rejected, (state, { payload }) => {
        state.isLoadingReactivationData = false;
        state.isErrorReactivationData = payload || "Request failed";
        state.statusReactivationData = "Rejected";
        state.ReactivationData = [];
      })
      // ── RecallIQ ──────────────────────────────────────────────────
      .addCase(PreappointmentsIQ.pending, (state) => {
        state.isLoadingPreappointmentsData = true;
        state.statusPreappointmentsData = "";
        state.isErrorPreappointmentsData = null;
        state.preappointmentsData = [];
      })
      .addCase(PreappointmentsIQ.fulfilled, (state, { payload }) => {
        // console.log("RecallIQ payload ✅", payload);
        state.isLoadingPreappointmentsData = false;
        state.statusPreappointmentsData = "Success";
        state.isErrorPreappointmentsData = null;
        state.preappointmentsData =
          payload?.status?.isSuccess === true
            ? Array.isArray(payload.data)
              ? payload.data
              : []
            : [];
      })
      .addCase(PreappointmentsIQ.rejected, (state, { payload }) => {
        state.isLoadingPreappointmentsData = false;
        state.isErrorPreappointmentsData = payload || "Request failed";
        state.statusPreappointmentsData = "Rejected";
        state.preappointmentsData = [];
      });
  },
});

export const { resetTreatMentIQData } = treatMentRevenIQSlice.actions;
export default treatMentRevenIQSlice.reducer;
