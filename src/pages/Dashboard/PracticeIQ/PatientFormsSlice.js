import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../../helper/axiosInstance/axiosInstance";

const LOGIN_ROUTE = "/login"; // TODO: your login route

const summaryError = (msg) => {
  if (!msg) return "Something went wrong.";
  if (msg.startsWith("Please send a valid startDate"))
    return "Check the dates.";
  if (msg.startsWith("You do not have access"))
    return "You don't have access to this clinic.";
  if (msg.startsWith("Please send a valid clinicId"))
    return "Clinic not found.";
  return msg;
};

const handle401 = (e) => {
  if (e?.response?.status === 401) {
    window.location.href = LOGIN_ROUTE;
    return true;
  }
  return false;
};

// A. forms the clinic can send
export const fetchClinicForms = createAsyncThunk(
  "patientForms/fetchClinicForms",
  async (clinicId, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`/api/Clinic/show-forms/${clinicId}`);
      const { data, status } = res.data || {};
      if (!status?.isSuccess)
        return rejectWithValue(summaryError(status?.errorMessage));
      return data || [];
    } catch (e) {
      if (handle401(e)) return rejectWithValue("Session expired");
      return rejectWithValue("Network or server error");
    }
  },
);

// B. KPIs + patient list
export const fetchFormsSummary = createAsyncThunk(
  "patientForms/fetchFormsSummary",
  async ({ clinicId, startDate, endDate }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(
        "/api/Dashboard/AppointmentFormsSummary",
        {
          params: { clinicId, startDate, endDate },
        },
      );
      const { data, status } = res.data || {};
      if (!status?.isSuccess)
        return rejectWithValue(summaryError(status?.errorMessage));
      return data;
    } catch (e) {
      if (handle401(e)) return rejectWithValue("Session expired");
      return rejectWithValue("Network or server error");
    }
  },
);

// C. send forms, ONE patient per call. Never rejects; always resolves { ok, message?, unauthorized? }
export const sendFormsToPatient = createAsyncThunk(
  "patientForms/sendFormsToPatient",
  async ({ clinicId, formIds, patientId }) => {
    try {
      const res = await axiosInstance.post(
        `/api/Notification/postsendforms/${clinicId}`,
        {
          formIds,
          patientIds: [patientId],
        },
      );
      const status = res.data?.status;
      return status?.isSuccess
        ? { ok: true }
        : { ok: false, message: status?.errorMessage || "Unknown error" };
    } catch (e) {
      if (e?.response?.status === 401)
        return { ok: false, unauthorized: true, message: "Session expired" };
      return { ok: false, message: "Network or server error" };
    }
  },
);

const initialState = {
  forms: [],
  isLoadingForms: false,
  formsError: null,
  formsRequestId: null,
  summary: null,
  isLoadingSummary: false,
  summaryError: null,
  summaryRequestId: null,
  /////////////////////
  PatientsNoNtApp: [],
  statusPatientsNoNtApp: "",
  isErrorPatientsNoNtApp: null,
  isLoadingPatientsNoNtApp: false,
  /////////////////////
  CampaignResult: [],
  statusCampaignResult: "",
  isErrorCampaignResult: null,
  isLoadingCampaignResult: false,
  /////////////////////
  BusinessInsights: [],
  statusBusinessInsights: "",
  isErrorBusinessInsights: null,
  isLoadingBusinessInsights: false,
  /////////////////////
  ClinicComparision: [],
  statusClinicComparision: "",
  isErrorClinicComparision: null,
  isLoadingClinicComparision: false,
  /////////////////////
  AppointmentConfirmation: [],
  statusAppointmentConfirmation: "",
  isErrorAppointmentConfirmation: null,
  isLoadingAppointmentConfirmation: false,
  /////////////////////
  NoShowRisk: [],
  statusNoShowRisk: "",
  isErrorNoShowRisk: null,
  isLoadingNoShowRisk: false,
  /////////////////////
  AppointmentAnalysis: [],
  statusAppointmentAnalysis: "",
  isErrorAppointmentAnalysis: null,
  isLoadingAppointmentAnalysis: false,
  /////////////////////
  SmartRecommendations: [],
  statusSmartRecommendations: "",
  isErrorSmartRecommendations: null,
  isLoadingSmartRecommendations: false,
};

//GET {API_BASE_URL}/api/Dashboard/SmartRecommendations?clinicId=66
export const SmartRecommendationsData = createAsyncThunk(
  "SmartRecommendations/SmartRecommendationsList",
  async ({ clinicId, startDate, endDate }, { rejectWithValue }) => {
    // console.log("clinicId", clinicId);
    // Bseurl/api/clinic/GetTags/{clinicid]
    try {
      const { data } = await axiosInstance.get(
        `/api/Dashboard/SmartRecommendations?clinicId=${clinicId}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);

///GET {API_BASE_URL}/api/Dashboard/AppointmentAnalysis?clinicId=66&startDate=2026-11-01&endDate=2026-11-30&compareTo=PreviousPeriod&groupBy=Week
export const AppointmentAnalysisData = createAsyncThunk(
  "AppointmentAnalysis/AppointmentAnalysisList",
  async (
    {
      clinicId,
      startDate,
      endDate,
      compareTo = "PreviousPeriod",
      groupBy,
      providerId,
    },
    { rejectWithValue },
  ) => {
    try {
      const { data } = await axiosInstance.get(
        "/api/Dashboard/AppointmentAnalysis",
        {
          params: {
            clinicId,
            startDate,
            endDate,
            compareTo,
            groupBy,
            providerId,
          },
        },
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);

///GET {API_BASE_URL}/api/Dashboard/NoShowRisk?clinicId=66&startDate=2026-12-10&endDate=2026-12-16
export const NoShowRiskData = createAsyncThunk(
  "NoShowRisk/NoShowRiskList",
  async ({ clinicId, startDate, endDate }, { rejectWithValue }) => {
    // console.log("clinicId,Inactive", clinicId, Inactive);
    // Bseurl/api/clinic/GetTags/{clinicid]
    try {
      const { data } = await axiosInstance.get(
        `/api/Dashboard/NoShowRisk?clinicId=${clinicId}&startDate=${startDate}&endDate=${endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);

///GET {API_BASE_URL}/api/Dashboard/AppointmentConfirmation?clinicId=66&startDate=2026-12-01&endDate=2026-12-31

export const AppointmentConfirmationData = createAsyncThunk(
  "AppointmentConfirmation/AppointmentConfirmationList",
  async ({ clinicId, startDate, endDate }, { rejectWithValue }) => {
    // console.log("clinicId,Inactive", clinicId, Inactive);
    // Bseurl/api/clinic/GetTags/{clinicid]
    try {
      const { data } = await axiosInstance.get(
        `/api/Dashboard/AppointmentConfirmation?clinicId=${clinicId}&startDate=${startDate}&endDate=${endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);
/////////////////////

///GET {baseUrl}/api/Dashboard/ClinicComparison?startDate=2026-11-01&endDate=2026-11-30

export const ClinicComparisionData = createAsyncThunk(
  "ClinicComparision/ClinicComparisionList",
  async ({ clinicId, startDate, endDate }, { rejectWithValue }) => {
    // console.log("clinicId,Inactive", clinicId, Inactive);
    // Bseurl/api/clinic/GetTags/{clinicid]
    try {
      const { data } = await axiosInstance.get(
        `/api/Dashboard/ClinicComparison?startDate=${startDate}&endDate=${endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);
/////////////////////

///api/Dashboard/BusinessInsights?clinicId=66&startDate=2026-11-01&endDate=2026-11-30&compareTo=PreviousPeriod&groupBy=Day

export const BusinessInsightsData = createAsyncThunk(
  "BusinessInsights/BusinessInsightsList",
  async ({ clinicId, startDate, endDate }, { rejectWithValue }) => {
    // console.log("clinicId,Inactive", clinicId, Inactive);
    // Bseurl/api/clinic/GetTags/{clinicid]
    try {
      const { data } = await axiosInstance.get(
        `/api/Dashboard/BusinessInsights?clinicId=${clinicId}&startDate=${startDate}&endDate=${endDate}&compareTo=PreviousPeriod&groupBy=Day`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);
/////////////////////

//GET {API_BASE_URL}/api/Dashboard/CampaignResults?clinicId={id}&startDate={yyyy-MM-dd}&endDate={yyyy-MM-dd}

export const CampaignResultData = createAsyncThunk(
  "CampaignResult/CampaignResultList",
  async ({ inputFields, startDate, endDate }, { rejectWithValue }) => {
    // console.log("clinicId,Inactive", clinicId, Inactive);
    // Bseurl/api/clinic/GetTags/{clinicid]
    try {
      const { data } = await axiosInstance.get(
        `/api/Dashboard/CampaignResults?clinicId=${inputFields}&startDate=${startDate}&endDate=${endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);
/////////////////////

//GET {API_BASE_URL}/api/Dashboard/NoNextAppointment?clinicId={id}&startDate={yyyy-MM-dd}&endDate={yyyy-MM-dd}

export const PatientsNoNtAppData = createAsyncThunk(
  "PatientsNoNtApp/PatientsNoNtAppList",
  async ({ inputFields, startDate, endDate }, { rejectWithValue }) => {
    // console.log("clinicId,Inactive", clinicId, Inactive);
    // Bseurl/api/clinic/GetTags/{clinicid]
    try {
      const { data } = await axiosInstance.get(
        `/api/Dashboard/NoNextAppointment?clinicId=${inputFields}&startDate=${startDate}&endDate=${endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);

const patientFormsSlice = createSlice({
  name: "patientForms",
  initialState,
  reducers: {
    resetPatientForms: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchClinicForms.pending, (s, a) => {
        s.isLoadingForms = true;
        s.formsError = null;
        s.formsRequestId = a.meta.requestId;
      })
      .addCase(fetchClinicForms.fulfilled, (s, a) => {
        if (s.formsRequestId !== a.meta.requestId) return;
        s.isLoadingForms = false;
        s.forms = a.payload;
      })
      .addCase(fetchClinicForms.rejected, (s, a) => {
        if (s.formsRequestId !== a.meta.requestId) return;
        s.isLoadingForms = false;
        s.forms = [];
        s.formsError = a.payload || "Could not load forms.";
      })
      .addCase(fetchFormsSummary.pending, (s, a) => {
        s.isLoadingSummary = true;
        s.summaryError = null;
        s.summaryRequestId = a.meta.requestId;
      })
      .addCase(fetchFormsSummary.fulfilled, (s, a) => {
        if (s.summaryRequestId !== a.meta.requestId) return; // stale response
        s.isLoadingSummary = false;
        s.summary = a.payload;
      })
      .addCase(fetchFormsSummary.rejected, (s, a) => {
        if (s.summaryRequestId !== a.meta.requestId) return;
        s.isLoadingSummary = false;
        s.summary = null;
        s.summaryError = a.payload || "Something went wrong.";
      });
    ////////////////////////////////////
    builder
      .addCase(PatientsNoNtAppData.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.PatientsNoNtApp = payload.data;
        } else {
          state.PatientsNoNtApp = [];
        }
        state.isLoadingPatientsNoNtApp = false;
        state.statusPatientsNoNtApp = "Success";
        state.isErrorPatientsNoNtApp = false;
      })
      .addCase(PatientsNoNtAppData.pending, (state) => {
        state.PatientsNoNtApp = [];
        state.isLoadingPatientsNoNtApp = true;
        state.statusPatientsNoNtApp = "";
        state.isErrorPatientsNoNtApp = false;
      })
      .addCase(PatientsNoNtAppData.rejected, (state) => {
        state.PatientsNoNtApp = [];
        state.isLoadingPatientsNoNtApp = false;
        state.isErrorPatientsNoNtApp = true;
        state.statusPatientsNoNtApp = "Rejected";
      });
    ////////////////////////////////////
    builder
      .addCase(CampaignResultData.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.CampaignResult = payload.data;
        } else {
          state.CampaignResult = [];
        }
        state.isLoadingCampaignResult = false;
        state.statusCampaignResult = "Success";
        state.isErrorCampaignResult = false;
      })
      .addCase(CampaignResultData.pending, (state) => {
        state.CampaignResult = [];
        state.isLoadingCampaignResult = true;
        state.statusCampaignResult = "";
        state.isErrorCampaignResult = false;
      })
      .addCase(CampaignResultData.rejected, (state) => {
        state.CampaignResult = [];
        state.isLoadingCampaignResult = false;
        state.isErrorCampaignResult = true;
        state.statusCampaignResult = "Rejected";
      });

    ////////////////////////////////////
    builder
      .addCase(BusinessInsightsData.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.BusinessInsights = payload.data;
        } else {
          state.BusinessInsights = [];
        }
        state.isLoadingBusinessInsights = false;
        state.statusBusinessInsights = "Success";
        state.isErrorBusinessInsights = false;
      })
      .addCase(BusinessInsightsData.pending, (state) => {
        state.BusinessInsights = [];
        state.isLoadingBusinessInsights = true;
        state.statusBusinessInsights = "";
        state.isErrorBusinessInsights = false;
      })
      .addCase(BusinessInsightsData.rejected, (state) => {
        state.BusinessInsights = [];
        state.isLoadingBusinessInsights = false;
        state.isErrorBusinessInsights = true;
        state.statusBusinessInsights = "Rejected";
      });
    ////////////////////////////////////
    builder
      .addCase(ClinicComparisionData.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.ClinicComparision = payload.data;
        } else {
          state.ClinicComparision = [];
        }
        state.isLoadingClinicComparision = false;
        state.statusClinicComparision = "Success";
        state.isErrorClinicComparision = false;
      })
      .addCase(ClinicComparisionData.pending, (state) => {
        state.ClinicComparision = [];
        state.isLoadingClinicComparision = true;
        state.statusClinicComparision = "";
        state.isErrorClinicComparision = false;
      })
      .addCase(ClinicComparisionData.rejected, (state) => {
        state.ClinicComparision = [];
        state.isLoadingClinicComparision = false;
        state.isErrorClinicComparision = true;
        state.statusClinicComparision = "Rejected";
      });
    ////////////////////////////////////
    builder
      .addCase(AppointmentConfirmationData.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.AppointmentConfirmation = payload.data;
        } else {
          state.AppointmentConfirmation = [];
        }
        state.isLoadingAppointmentConfirmation = false;
        state.statusAppointmentConfirmation = "Success";
        state.isErrorAppointmentConfirmation = false;
      })
      .addCase(AppointmentConfirmationData.pending, (state) => {
        state.AppointmentConfirmation = [];
        state.isLoadingAppointmentConfirmation = true;
        state.statusAppointmentConfirmation = "";
        state.isErrorAppointmentConfirmation = false;
      })
      .addCase(AppointmentConfirmationData.rejected, (state) => {
        state.AppointmentConfirmation = [];
        state.isLoadingAppointmentConfirmation = false;
        state.isErrorAppointmentConfirmation = true;
        state.statusAppointmentConfirmation = "Rejected";
      });
    ////////////////////////////////////
    builder
      .addCase(NoShowRiskData.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.NoShowRisk = payload.data;
        } else {
          state.NoShowRisk = [];
        }
        state.isLoadingNoShowRisk = false;
        state.statusNoShowRisk = "Success";
        state.isErrorNoShowRisk = false;
      })
      .addCase(NoShowRiskData.pending, (state) => {
        state.NoShowRisk = [];
        state.isLoadingNoShowRisk = true;
        state.statusNoShowRisk = "";
        state.isErrorNoShowRisk = false;
      })
      .addCase(NoShowRiskData.rejected, (state) => {
        state.NoShowRisk = [];
        state.isLoadingNoShowRisk = false;
        state.isErrorNoShowRisk = true;
        state.statusNoShowRisk = "Rejected";
      });
    ////////////////////////////////////
    builder
      .addCase(AppointmentAnalysisData.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.AppointmentAnalysis = payload.data;
        } else {
          state.AppointmentAnalysis = [];
        }
        state.isLoadingAppointmentAnalysis = false;
        state.statusAppointmentAnalysis = "Success";
        state.isErrorAppointmentAnalysis = false;
      })
      .addCase(AppointmentAnalysisData.pending, (state) => {
        state.AppointmentAnalysis = [];
        state.isLoadingAppointmentAnalysis = true;
        state.statusAppointmentAnalysis = "";
        state.isErrorAppointmentAnalysis = false;
      })
      .addCase(AppointmentAnalysisData.rejected, (state) => {
        state.AppointmentAnalysis = [];
        state.isLoadingAppointmentAnalysis = false;
        state.isErrorAppointmentAnalysis = true;
        state.statusAppointmentAnalysis = "Rejected";
      });
    ////////////////////////////////////
    builder
      .addCase(SmartRecommendationsData.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.SmartRecommendations = payload.data;
        } else {
          state.SmartRecommendations = [];
        }
        state.isLoadingSmartRecommendations = false;
        state.statusSmartRecommendations = "Success";
        state.isErrorSmartRecommendations = false;
      })
      .addCase(SmartRecommendationsData.pending, (state) => {
        state.SmartRecommendations = [];
        state.isLoadingSmartRecommendations = true;
        state.statusSmartRecommendations = "";
        state.isErrorSmartRecommendations = false;
      })
      .addCase(SmartRecommendationsData.rejected, (state) => {
        state.SmartRecommendations = [];
        state.isLoadingSmartRecommendations = false;
        state.isErrorSmartRecommendations = true;
        state.statusSmartRecommendations = "Rejected";
      });
  },
});

export const { resetPatientForms } = patientFormsSlice.actions;
export default patientFormsSlice.reducer;
