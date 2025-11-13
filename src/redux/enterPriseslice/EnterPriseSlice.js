import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  enterPriseReportData: [],
  statusEnterPrise: "",
  isErrorEnterPrise: null,
  isLoadingEnterPrise: false,
  //////////////////////////////////
  enterPriseARReportData: [],
  statusEnterPriseAR: "",
  isErrorEnterPriseAR: null,
  isLoadingEnterPriseAR: false,
  ////////////////////////////////////
  InsurenceenterPriseARReportData: [],
  statusInsurenceenEnterPriseAR: "",
  isErrorInsurenceenEnterPriseAR: null,
  isLoadingInsurenceenEnterPriseAR: false,
  ////////////////////////////////
  tagDetailsData: [],
  statustagDetails: "",
  isErrortagDetails: null,
  isLoadingtagDetails: false,
  ///////////////////
  PatientDetailstagData: [],
  statusPatientDetailstag: "",
  isErrorPatientDetailstag: null,
  isLoadingPatientDetailstag: false,
  ////////////////
  UserlevelPatientDetailstagData: [],
  statusUserlevelPatientDetailstag: "",
  isErrorUserlevelPatientDetailstag: null,
  isLoadingUserlevelPatientDetailstag: false,
};
/////////////////////////////////https://api.dentalbookingonline.com/api/Report/GetTagsSummaryDetailsByUser/{userId}/2025-11-01/2025…

export const fetchPatientDetailstagUser = createAsyncThunk(
  "PatientDetailstagUser/PatientDetailstagUserList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Report/GetTagsSummaryDetailsByUser/${params.userId}/${params.startDate}/${params.endDate}`
      );
      // console.log("data",data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
//////////////////////////////   https://api.dentalbookingonline.com/api/Report/GetTagsSummaryDetails/{clinicid}/2025-11-01/2025-11-…

export const fetchPatientDetailstag = createAsyncThunk(
  "PatientDetailstag/PatientDetailstagList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Report/GetTagsSummaryDetails/${params.clinicData}/${params.startDate}/${params.endDate}`
      );
      // console.log("data",data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
// https://api.dentalbookingonline.com/api/Practice/Get-EnterPriseReports?startDate=2024-11-01&endDate=2024-11-28
export const fetchEnterPriseReport = createAsyncThunk(
  "enterPrise/enterPriseReport",
  async (params, { rejectWithValue }) => {
    // console.log('params', params)
    try {
      const { data } = await axiosInstance.get(
        `/api/Report/Get-EnterPriseReports?startdate=${params.startDate}&enddate=${params.endDate}`
      );
      // console.log("data",data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
//https://api.dentalbookingonline.com/api/Practice/GetEnterpriseArReport
export const fetchEnterPriseReportAR = createAsyncThunk(
  "enterPriseAR/enterPriseReportAR",
  async (params, { rejectWithValue }) => {
    // console.log('params', params)
    try {
      const { data } = await axiosInstance.get(
        `/api/Report/GetEnterpriseArReport`
      );
      // console.log("data", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
//https://api.dentalbookingonline.com/api/Practice/GetInsuranceEnterpriseArReport
export const fetchInsurenceEnterPriseReportAR = createAsyncThunk(
  "InsurenceenterPriseAR/InsurenceenterPriseReportAR",
  async (params, { rejectWithValue }) => {
    // console.log('params', params)
    try {
      const { data } = await axiosInstance.get(
        `/api/Report/GetInsuranceEnterpriseArReport`
      );
      // console.log("data", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
///https://api.dentalbookingonline.com/api/Report/GetTagEnterpriseReport/2025-10-14/2025-10-15
export const fetchtagDetails = createAsyncThunk(
  "tagDetails/tagDetailsList",
  async (params, { rejectWithValue }) => {
    // console.log('params', params)
    try {
      const { data } = await axiosInstance.get(
        `/api/Report/GetTagEnterpriseReport/${params.startDate}/${params.endDate}`
      );
      // console.log("data", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

const enterPriseReportSlice = createSlice({
  name: "enterPriseReport",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchEnterPriseReport.fulfilled, (state, { payload }) => {
        // console.log("payload",payload);
        if (payload.status.isSuccess === true) {
          state.enterPriseReportData = payload.data;
        } else {
          state.enterPriseReportData = [];
        }
        state.isLoadingEnterPrise = false;
        state.statusEnterPrise = "Success";
        state.isErrorEnterPrise = false;
      })
      .addCase(fetchEnterPriseReport.pending, (state) => {
        state.enterPriseReportData = [];
        state.isLoadingEnterPrise = true;
        state.statusEnterPrise = "";
        state.isErrorEnterPrise = false;
      })
      .addCase(fetchEnterPriseReport.rejected, (state) => {
        state.enterPriseReportData = [];
        state.isLoadingEnterPrise = false;
        state.isErrorEnterPrise = true;
        state.statusEnterPrise = "Rejected";
      });
    builder
      .addCase(fetchEnterPriseReportAR.fulfilled, (state, { payload }) => {
        // console.log("payload", payload);
        if (payload.status.isSuccess === true) {
          state.enterPriseARReportData = payload.data;
        } else {
          state.enterPriseARReportData = [];
        }
        state.isLoadingEnterPriseAR = false;
        state.statusEnterPriseAR = "Success";
        state.isErrorEnterPriseAR = false;
      })
      .addCase(fetchEnterPriseReportAR.pending, (state) => {
        state.enterPriseARReportData = [];
        state.isLoadingEnterPriseAR = true;
        state.statusEnterPriseAR = "";
        state.isErrorEnterPriseAR = false;
      })
      .addCase(fetchEnterPriseReportAR.rejected, (state) => {
        state.enterPriseARReportData = [];
        state.isLoadingEnterPriseAR = false;
        state.isErrorEnterPriseAR = true;
        state.statusEnterPriseAR = "Rejected";
      });
    builder
      .addCase(
        fetchInsurenceEnterPriseReportAR.fulfilled,
        (state, { payload }) => {
          // console.log("payload", payload);
          if (payload.status.isSuccess === true) {
            state.InsurenceenterPriseARReportData = payload.data;
          } else {
            state.InsurenceenterPriseARReportData = [];
          }
          state.isLoadingInsurenceenEnterPriseAR = false;
          state.statusInsurenceenEnterPriseAR = "Success";
          state.isErrorInsurenceenEnterPriseAR = false;
        }
      )
      .addCase(fetchInsurenceEnterPriseReportAR.pending, (state) => {
        state.InsurenceenterPriseARReportData = [];
        state.isLoadingInsurenceenEnterPriseAR = true;
        state.statusInsurenceenEnterPriseAR = "";
        state.isErrorInsurenceenEnterPriseAR = false;
      })
      .addCase(fetchInsurenceEnterPriseReportAR.rejected, (state) => {
        state.InsurenceenterPriseARReportData = [];
        state.isLoadingInsurenceenEnterPriseAR = false;
        state.isErrorInsurenceenEnterPriseAR = true;
        state.statusInsurenceenEnterPriseAR = "Rejected";
      });
    ///////////////////
    builder
      .addCase(fetchtagDetails.fulfilled, (state, { payload }) => {
        // console.log("payload", payload);
        if (payload.status.isSuccess === true) {
          state.tagDetailsData = payload.data;
        } else {
          state.tagDetailsData = [];
        }
        state.isLoadingtagDetails = false;
        state.statustagDetails = "Success";
        state.isErrortagDetails = false;
      })
      .addCase(fetchtagDetails.pending, (state) => {
        state.tagDetailsData = [];
        state.isLoadingtagDetails = true;
        state.statustagDetails = "";
        state.isErrortagDetails = false;
      })
      .addCase(fetchtagDetails.rejected, (state) => {
        state.tagDetailsData = [];
        state.isLoadingtagDetails = false;
        state.isErrortagDetails = true;
        state.statustagDetails = "Rejected";
      });
    ///////////////////////////////////////
    builder
      .addCase(fetchPatientDetailstag.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.PatientDetailstagData = payload.data;
        } else {
          state.PatientDetailstagData = [];
        }
        state.isLoadingPatientDetailstag = false;
        state.statusPatientDetailstag = "Success";
        state.isErrorPatientDetailstag = false;
      })
      .addCase(fetchPatientDetailstag.pending, (state) => {
        state.PatientDetailstagData = [];
        state.isLoadingPatientDetailstag = true;
        state.statusPatientDetailstag = "";
        state.isErrorPatientDetailstag = false;
      })
      .addCase(fetchPatientDetailstag.rejected, (state) => {
        state.PatientDetailstagData = [];
        state.isLoadingPatientDetailstag = false;
        state.isErrorPatientDetailstag = true;
        state.statusPatientDetailstag = "Rejected";
      });
    ///////////////////////////
    builder
      .addCase(fetchPatientDetailstagUser.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.UserlevelPatientDetailstagData = payload.data;
        } else {
          state.UserlevelPatientDetailstagData = [];
        }
        state.isLoadingUserlevelPatientDetailstag = false;
        state.statusUserlevelPatientDetailstag = "Success";
        state.isErrorUserlevelPatientDetailstag = false;
      })
      .addCase(fetchPatientDetailstagUser.pending, (state) => {
        state.UserlevelPatientDetailstagData = [];
        state.isLoadingUserlevelPatientDetailstag = true;
        state.statusUserlevelPatientDetailstag = "";
        state.isErrorUserlevelPatientDetailstag = false;
      })
      .addCase(fetchPatientDetailstagUser.rejected, (state) => {
        state.UserlevelPatientDetailstagData = [];
        state.isLoadingUserlevelPatientDetailstag = false;
        state.isErrorUserlevelPatientDetailstag = true;
        state.statusUserlevelPatientDetailstag = "Rejected";
      });
  },
});

export default enterPriseReportSlice.reducer;
