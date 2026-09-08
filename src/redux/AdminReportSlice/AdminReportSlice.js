import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  adminReportData: [],
  statusAdminReport: "",
  isErrorAdminReport: null,
  isLoadingAdminReport: false,
  //////////////////
  adminListReportData: [],
  statusadminListReport: "",
  isErroradminListReport: null,
  isLoadingadminListReport: false,
  /////////////////
  OnlineFormData: [],
  OnlineFormstatus: "",
  OnlineFormisError: null,
  isLoadingOnlineForm: false,
  //////////////////
  adminListReportDetailsData: [],
  statusadminListReportDetails: "",
  isErroradminListReportDetails: null,
  isLoadingadminListReportDetails: false,
};
//baseurl/api/Clinic/{clinicid}/GetFormsInfo/{startdate}/{enddate}
export const fetchOnlineFormData = createAsyncThunk(
  "OnlineForm/OnlineFormReport",
  async (params, { rejectWithValue }) => {
    // console.log("params", params);
    try {
      const { data } = await axiosInstance.get(
        `/api/Clinic/${params.inputFields}/GetFormsInfo/${params.startDate}/${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);

//baseurl/api/Appointment/{clinicid}/GetAppointmentsSummary/{startdate}/{enddate}
export const fetchAdminListReportDetail = createAsyncThunk(
  "AdminList/AdminListReportDetail",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Appointment/${params.inputFields}/GetAppointmentsSummaryDetails/${params.type}/${params.status}/${params.startDate}/${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);

//baseurl/api/Appointment/{clinicid}/GetAppointmentsSummary/{startdate}/{enddate}
export const fetchAdminListReport = createAsyncThunk(
  "AdminList/AdminListReport",
  async (params, { rejectWithValue }) => {
    // console.log("params", params);
    try {
      const { data } = await axiosInstance.get(
        `/api/Appointment/${params.inputFields}/GetAppointmentsSummary/${params.startDate}/${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);

export const fetchAdminReport = createAsyncThunk(
  "admin/adminReport",
  async (params, { rejectWithValue }) => {
    // console.log('params', params)
    try {
      const { data } = await axiosInstance.get(
        `/api/Report/get-adminreport?startdate=${params.startDate}&enddate=${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);

export const clearadminReport = createAction("admin/clearadminReport");

const adminReportSlice = createSlice({
  name: "adminReportList",
  initialState,
  reducers: {
    resetData(state, action) {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAdminReport.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.adminReportData = payload.data;
        } else {
          state.adminReportData = [];
        }
        state.isLoadingAdminReport = false;
        state.statusAdminReport = "Success";
        state.isErrorAdminReport = false;
      })
      .addCase(fetchAdminReport.pending, (state) => {
        state.adminReportData = [];
        state.isLoadingAdminReport = true;
        state.statusAdminReport = "";
        state.isErrorAdminReport = false;
      })
      .addCase(fetchAdminReport.rejected, (state) => {
        state.adminReportData = [];
        state.isLoadingAdminReport = false;
        state.isErrorAdminReport = true;
        state.statusAdminReport = "Rejected";
      })
      .addCase(clearadminReport, (state) => {
        // Reset the state when clearadminReport action is dispatched
        return initialState;
      });
    builder
      .addCase(fetchAdminListReport.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.adminListReportData = payload.data;
        } else {
          state.adminListReportData = [];
        }
        state.isLoadingadminListReport = false;
        state.statusadminListReport = "Success";
        state.isErroradminListReport = false;
      })
      .addCase(fetchAdminListReport.pending, (state) => {
        state.adminListReportData = [];
        state.isLoadingadminListReport = true;
        state.statusadminListReport = "";
        state.isErroradminListReport = false;
      })
      .addCase(fetchAdminListReport.rejected, (state) => {
        state.adminListReportData = [];
        state.isLoadingadminListReport = false;
        state.isErroradminListReport = true;
        state.statusadminListReport = "Rejected";
      });
    /////////////////////
    builder
      .addCase(fetchOnlineFormData.fulfilled, (state, { payload }) => {
        // console.log("payload", payload);
        if (payload.status.isSuccess === true) {
          state.OnlineFormData = payload.data;
        } else {
          state.OnlineFormData = [];
        }
        state.isLoadingOnlineForm = false;
        state.OnlineFormstatus = "Success";
        state.OnlineFormisError = false;
      })
      .addCase(fetchOnlineFormData.pending, (state) => {
        state.OnlineFormData = [];
        state.isLoadingOnlineForm = true;
        state.OnlineFormstatus = "";
        state.OnlineFormisError = false;
      })
      .addCase(fetchOnlineFormData.rejected, (state) => {
        state.OnlineFormData = [];
        state.isLoadingOnlineForm = false;
        state.OnlineFormisError = true;
        state.OnlineFormstatus = "Rejected";
      });
    /////////////////////
    builder
      .addCase(fetchAdminListReportDetail.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.adminListReportDetailsData = payload.data;
        } else {
          state.adminListReportDetailsData = [];
        }
        state.isLoadingadminListReportDetails = false;
        state.statusadminListReportDetails = "Success";
        state.isErroradminListReportDetails = false;
      })
      .addCase(fetchAdminListReportDetail.pending, (state) => {
        state.adminListReportDetailsData = [];
        state.isLoadingadminListReportDetails = true;
        state.statusadminListReportDetails = "";
        state.isErroradminListReportDetails = false;
      })
      .addCase(fetchAdminListReportDetail.rejected, (state) => {
        state.adminListReportDetailsData = [];
        state.isLoadingadminListReportDetails = false;
        state.isErroradminListReportDetails = true;
        state.statusadminListReportDetails = "Rejected";
      });
    /////////////////////
  },
});

export default adminReportSlice.reducer;
export const { resetData } = adminReportSlice.actions;
