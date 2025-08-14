import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  practiceIQBasic: [],
  isLoadingPracticeIQBasic: false,
  isErrorPracticeIQBasic: null,
  statusPracticeIQBasic: "",
  ////////////////
  practiceIQTxPatientOverview: [],
  isLoadingPatientOverview: false,
  isErrorPatientOverview: null,
  statusPatientOverview: "",
  ////////////////
  practiceIQTxPatientServices: [],
  isLoadingPatientServices: false,
  isErrorPatientServices: null,
  statusPatientServices: "",
  ///////////////////////////////
  practiceIQTxPatientOverviewCollection: [],
  isLoadingPatientOverviewCollection: false,
  isErrorPatientOverviewCollection: null,
  statusPatientOverviewCollection: "",
  /////////////
  practiceIQTxTratementPlan: [],
  isLoadingTratementPlan: false,
  isErrorTratementPlan: null,
  statusTratementPlan: "",
  ///////////////////////////
  practiceIQBasiconSchedule: [],
  isLoadingPracticeIQBasiconSchedule: false,
  isErrorPracticeIQBasiconSchedule: null,
  statusPracticeIQBasiconSchedule: "",
  ////////////////////////////////////////////
  appmtData: [],
  isLoadingAppmt: false,
  isErrorAppmt: null,
  statusAppmt: "",
  /////////
  audittrailData: [],
  isLoadingaudittrail: false,
  isErroraudittrail: null,
  statusaudittrail: "",
};

export const fetchPracticeIQBasic = createAsyncThunk(
  "practiceIQBasic/practiceIQBasicList",
  async (params, { rejectWithValue }) => {
    // console.log('params', params)
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/get-dashboard?ClinicId=${params.inputFields}&startdate=${params.startDate}&enddate=${params.endDate}`
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

export const fetchPracticePatientOverview = createAsyncThunk(
  "practiceIQPatientOverview/practiceIQTxPatientOverview",
  async (params, { rejectWithValue }) => {
    // console.log('params', params)
    try {
      const { data } = await axiosInstance.get(
        `/api/Patient/get-patientview?Id=${params.patientOverViewData}&isopd=${params.isOpd}&clinicid=${params.clinicid}`
        // `/api/Patient/get-patientview?Id=${params.patientOverViewData}&startdate=${params.startDate}&enddate=${params.endDate}`
      );
      // console.log("data",data);
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

export const fetchPracticePatientServices = createAsyncThunk(
  "practiceIQPatientServices/practiceIQTxPatientServices",
  async (params, { rejectWithValue }) => {
    // console.log('params', params)
    try {
      const { data } = await axiosInstance.get(
        //  https://api.dentalbookingonline.com/api/Patient/get-patientservices/{Patnum}?isopd=true&clinicid=66

        `/api/Patient/get-patientservices/${params.patientOverViewData}?isopd=${params.isopd}&clinicid=${params.clinicid}`
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

export const fetchPracticePatientOverviewCollection = createAsyncThunk(
  "practiceIQPatientOverviewCollection/practiceIQTxPatientOverviewCollection",
  async (params, { rejectWithValue }) => {
    // console.log("params", params);
    try {
      const { data } = await axiosInstance.get(
        // https://api.dentalbookingonline.com/api/Patient/get-patientcollection?Id=409381&isopd=false&clinicid=66&startdate=2025-06-25&enddate=2025-06-30
        `/api/Patient/get-patientcollection?Id=${params.patientOverViewData}&isopd=${params.isopd}&clinicid=${params.clinicid}&startdate=${params.startDate}&enddate=${params.endDate}`
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

//https://api.dentalbookingonline.com/api/Patient/get-patientplans/{Id}

export const fetchTreatmentPlan = createAsyncThunk(
  "practiceIQTTratementPlan/practiceIQTxTratementPlan",
  async (params, { rejectWithValue }) => {
    // console.log('params------------------------------------------' , params)
    try {
      const { data } = await axiosInstance.get(
        // // https://api.dentalbookingonline.com/api/Patient/get-patientplans/{Patnum}?isopd=true&clinicid=66
        `/api/Patient/get-patientplans/${params.patientOverViewData}?isopd=${params.isopd}&clinicid=${params.clinicid}`
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

//https://api.dentalbookingonline.com/api/practice/get-dashboardbasic/66?startDate=2025-04-02&endDate=2025-05-05
export const fetchpracticeIQSchedule = createAsyncThunk(
  "practiceIQSchedule/practiceIQScheduleList",
  async (params, { rejectWithValue }) => {
    // console.log("params------------------------------------------", params);
    try {
      const { data } = await axiosInstance.get(
        `/api/practice/get-dashboardbasic/${params.inputFields}?startDate=${params.startDate}&endDate=${params.endDate}`
      );
      // console.log("data-------------->", data);
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);
//https://api.dentalbookingonline.com/api/Practice/GetProductionData{ClinicId}?Date=2025-07-01
export const fetchAppmt = createAsyncThunk(
  "AppmtData/AppmtDataList",
  async (params, { rejectWithValue }) => {
    // console.log("params------------------------------------------", params);
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetProductionData/${params.inputFields}?Date=${params.currentDate}`
      );
      // console.log("data-------------->", data);
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);
//https://api.dentalbookingonline.com/api/Patient/get-audittrailbypatient/{Id}
export const fetchAudittrailData = createAsyncThunk(
  " audittrailData/A audittrailDataList",
  async (params, { rejectWithValue }) => {
    // console.log("params------------------------------------------", params);
    try {
      const { data } = await axiosInstance.get(
        `/api/Patient/get-audittrailbypatient/${params.patientOverViewData}`
      );
      // console.log("data-------------->", data);
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

const productionSlice = createSlice({
  name: "practiceIQList",
  initialState,
  extraReducers: {
    [fetchPracticeIQBasic.fulfilled]: (state, { payload }) => {
      // console.log("payload----->", payload);
      if (
        payload?.status?.isSuccess === true &&
        typeof payload.data === "object" &&
        payload.data !== null
      ) {
        state.practiceIQBasic = payload.data;
      } else {
        state.practiceIQBasic = [];
      }
      // state.practiceIQBasic = payload;
      state.isLoadingPracticeIQBasic = false;
      state.statusPracticeIQBasic = "Success";
      state.isErrorPracticeIQBasic = null;
    },
    [fetchPracticeIQBasic.pending]: (state, { payload }) => {
      state.practiceIQBasic = [];
      state.isLoadingPracticeIQBasic = true;
      state.statusPracticeIQBasic = "";
      state.isErrorPracticeIQBasic = null;
    },
    [fetchPracticeIQBasic.rejected]: (state, { payload }) => {
      state.practiceIQBasic = [];
      state.isLoadingPracticeIQBasic = false;
      state.isErrorPracticeIQBasic = payload;
      state.statusPracticeIQBasic = "bad req";
    },
    [fetchPracticePatientOverview.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.practiceIQTxPatientOverview = payload.data;
      } else {
        state.practiceIQTxPatientOverview = [];
      }
      // state.practiceIQTxPatientOverview = payload;
      state.isLoadingPatientOverview = false;
      state.statusPatientOverview = "Success";
      state.isErrorPatientOverview = null;
    },
    [fetchPracticePatientOverview.pending]: (state, { payload }) => {
      state.practiceIQTxPatientOverview = [];
      state.isLoadingPatientOverview = true;
      state.statusPatientOverview = "";
      state.isErrorPatientOverview = null;
    },
    [fetchPracticePatientOverview.rejected]: (state, { payload }) => {
      state.practiceIQTxPatientOverview = [];
      state.isLoadingPatientOverview = false;
      state.isErrorPatientOverview = payload;
      state.statusPatientOverview = "bad req";
    },
    [fetchPracticePatientServices.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.practiceIQTxPatientServices = payload.data;
      } else {
        state.practiceIQTxPatientServices = [];
      }
      // state.practiceIQTxPatientServices = payload;
      state.isLoadingPatientServices = false;
      state.statusPatientServices = "Success";
      state.isErrorPatientServices = null;
    },
    [fetchPracticePatientServices.pending]: (state, { payload }) => {
      state.practiceIQTxPatientServices = [];
      state.isLoadingPatientServices = true;
      state.statusPatientServices = "";
      state.isErrorPatientServices = null;
    },
    [fetchPracticePatientServices.rejected]: (state, { payload }) => {
      state.practiceIQTxPatientServices = [];
      state.isLoadingPatientServices = false;
      state.isErrorPatientServices = payload;
      state.statusPatientServices = "bad req";
    },
    [fetchPracticePatientOverviewCollection.fulfilled]: (
      state,
      { payload }
    ) => {
      // console.log("payload", payload);

      const data = Array.isArray(payload?.data) ? payload?.data : [];
      const isSuccess = data.length > 0;

      state.practiceIQTxPatientOverviewCollection = isSuccess ? data : [];
      state.isLoadingPatientOverviewCollection = false;
      state.statusPatientOverviewCollection = isSuccess ? "Success" : "No Data";
      state.isErrorPatientOverviewCommunication = null;
    },

    [fetchPracticePatientOverviewCollection.pending]: (state, { payload }) => {
      state.practiceIQTxPatientOverviewCollection = [];
      state.isLoadingPatientOverviewCollection = true;
      state.statusPatientOverviewCollection = "";
      state.isErrorPatientOverviewCommunication = null;
    },
    [fetchPracticePatientOverviewCollection.rejected]: (state, { payload }) => {
      state.practiceIQTxPatientOverviewCollection = [];
      state.isLoadingPatientOverviewCollection = false;
      state.isErrorPatientOverviewCommunication = payload;
      state.statusPatientOverviewCollection = "bad req";
    },
    /////////////////
    [fetchTreatmentPlan.fulfilled]: (state, { payload }) => {
      // console.log("payload", payload);
      if (payload?.status?.isSuccess) {
        state.practiceIQTxTratementPlan = payload.data;
      } else {
        state.practiceIQTxTratementPlan = [];
      }
      state.isLoadingTratementPlan = false;
      state.statusTratementPlan = "Success";
      state.isErrorTratementPlan = null;
    },

    [fetchTreatmentPlan.pending]: (state, { payload }) => {
      state.practiceIQTxTratementPlan = [];
      state.isLoadingTratementPlan = true;
      state.statusTratementPlan = "";
      state.isErrorTratementPlan = null;
    },
    [fetchTreatmentPlan.rejected]: (state, { payload, error }) => {
      state.practiceIQTxTratementPlan = [];
      state.isLoadingTratementPlan = false;
      state.isErrorTratementPlan =
        payload || error.message || "An error occurred";
      state.statusTratementPlan = "bad req";
    },
    ///////////////////////////
    [fetchpracticeIQSchedule.fulfilled]: (state, { payload }) => {
      // console.log("payload--->", payload);
      if (Array.isArray(payload?.data) && payload.data.length > 0) {
        state.practiceIQBasiconSchedule = payload.data;
      } else {
        state.practiceIQBasiconSchedule = [];
      }
      state.isLoadingPracticeIQBasiconSchedule = false;
      state.statusPracticeIQBasiconSchedule = "Success";
      state.isErrorPracticeIQBasiconSchedule = null;
    },

    [fetchpracticeIQSchedule.pending]: (state, { payload }) => {
      state.practiceIQBasiconSchedule = [];
      state.isLoadingPracticeIQBasiconSchedule = true;
      state.statusPracticeIQBasiconSchedule = "";
      state.isErrorPracticeIQBasiconSchedule = null;
    },
    [fetchpracticeIQSchedule.rejected]: (state, { payload, error }) => {
      state.practiceIQBasiconSchedule = [];
      state.isLoadingPracticeIQBasiconSchedule = false;
      state.isErrorPracticeIQBasiconSchedule =
        payload || error.message || "An error occurred";
      state.statusPracticeIQBasiconSchedule = "bad req";
    },
    ///////////////////////////
    [fetchAppmt.fulfilled]: (state, { payload }) => {
      // console.log("payload", payload);
      if (Array.isArray(payload?.data) && payload.data.length > 0) {
        state.appmtData = payload.data;
      } else {
        state.appmtData = [];
      }

      state.isLoadingAppmt = false;
      state.statusAppmt = "Success";
      state.isErrorAppmt = null;
    },

    [fetchAppmt.pending]: (state, { payload }) => {
      state.appmtData = [];
      state.isLoadingAppmt = true;
      state.statusAppmt = "";
      state.isErrorAppmt = null;
    },
    [fetchAppmt.rejected]: (state, { payload, error }) => {
      state.appmtData = [];
      state.isLoadingAppmt = false;
      state.isErrorAppmt = error.message;
      state.statusAppmt = "bad req";
    },
    /////////////////////////////////////
    [fetchAudittrailData.fulfilled]: (state, { payload }) => {
      // console.log("payload", payload);
      if (Array.isArray(payload?.data) && payload.data.length > 0) {
        state.audittrailData = payload.data;
      } else {
        state.audittrailData = [];
      }

      state.isLoadingaudittrail = false;
      state.statusaudittrail = "Success";
      state.isErroraudittrail = null;
    },

    [fetchAudittrailData.pending]: (state, { payload }) => {
      state.audittrailData = [];
      state.isLoadingaudittrail = true;
      state.statusaudittrail = "";
      state.isErroraudittrail = null;
    },
    [fetchAudittrailData.rejected]: (state, { payload, error }) => {
      state.audittrailData = [];
      state.isLoadingaudittrail = false;
      state.isErroraudittrail = error.message;
      state.statusaudittrail = "bad req";
    },
  },
});

export default productionSlice.reducer;
