import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  PatientAdded: [],
  isLoadingPatientAdded: false,
  isErrorPatientAdded: null,
  statusPatientAdded: "",
  ////////////////////////
  NPSeenList: [],
  isLoadingNPSeen: false,
  isErrorNPSeen: null,
  statusNPSeen: "",
  /////////////////
  AppmtAdded: [],
  isLoadingAppmtAdded: false,
  isErrorAppmtAdded: null,
  statusAppmtAdded: "",
  TxAccept: [],
  isLoadingTxAccept: false,
  isErrorTxAccept: null,
  statusTxAccept: "",
  PtAccept: [],
  isLoadingPtAccept: false,
  isErrorPtAccept: null,
  statusPtAccept: "",
  AppmtBroken: [],
  isLoadingAppmtBroken: false,
  statusAppmtBroken: "",
  isErrorAppmtBroken: null,
  ///////////////////////////////
  sameDayPlanData: [],
  isLoadingSameDayPlan: false,
  statusSameDayPlan: "",
  isErrorSameDayPlan: null,
  /////////////////////////
  recallData: [],
  isLoadingRecall: false,
  statusRecall: "",
  isErrorRecall: null,
  ////////////////////
  recallOverduePtsData: [],
  isLoadingrecallOverduePtsData: false,
  statusrecallOverduePtsData: "",
  isErrorrecallOverduePtsData: null,
  /////////////////////////
  currentRecallPtsData: [],
  isLoadingcurrentRecallPtsData: false,
  statuscurrentRecallPtsData: "",
  isErrorcurrentRecallPtsData: null,
  //////////////////////////////
  accountsReceivablesData: [],
  isLoadingaccountsReceivablesData: false,
  statusaccountsReceivablesData: "",
  isErroraccountsReceivablesData: null,

  //////////////////
  accountsReceivablesDataFinancial: [],
  isLoadingaccountsReceivablesDataFinancial: false,
  statusaccountsReceivablesDataFinancial: "",
  isErroraccountsReceivablesDataFinancial: null,
  ///////////////////////
  notOnRecalldata: [],
  isLoadingnotOnRecall: false,
  statusnotOnRecall: "",
  isErrornotOnRecall: null,
  /////////////////////////
  ARReportdata: [],
  isLoadingARReport: false,
  statusARReport: "",
  isErrorARReport: null,
  ////////////////
  ARReportdataFinancial: [],
  isLoadingARReportFinancial: false,
  statusARReportFinancial: "",
  isErrorARReportFinancial: null,
  ///////////////////////////////
  revenueLostData: [],
  isLoadingRevenueLost: false,
  revenueLostStatus: "",
  revenueLostError: null,
  /////////////////

  InsurenceArReportData: [],
  isLoadingInsurenceArReportData: false,
  InsurenceArReportDataStatus: "",
  InsurenceArReportDataError: null,
  ///////////////////

  InsurenceArReportEnterpriseData: [],
  isLoadingInsurenceArReportEnterprise: false,
  InsurenceArReportEnterpriseStatus: "",
  InsurenceArReportEnterpriseError: null,
  //////////////
  InsurenceArReportEnterpriseDataFinancial: [],
  isLoadingInsurenceArReportEnterpriseFinancial: false,
  InsurenceArReportEnterpriseStatusFinancial: "",
  InsurenceArReportEnterpriseErrorFinancial: null,

  /////////////

  ArReportDataFinancila: [],
  isLoadingArReportDataFinancila: false,
  statusArReportDataFinancila: "",
  isErrorArReportDataFinancila: null,
  ///////////
  patientArData: [],
  isLoadingpatientArData: false,
  statuspatientArData: "",
  isErrorpatientArData: null,
  ////////////
  patientcraeditdata: [],
  isLoadingpatientcraeditdata: false,
  statuspatientcraeditdata: "",
  isErrorpatientcraeditdata: null,
  /////////////////
  HygNotReappntdData: [],
  isLoadingHygNotReappntdData: false,
  statusHygNotReappntdData: "",
  isErrorHygNotReappntdData: null,
  ///////////////////
  HygPtsSeenModalData: [],
  isLoadingHygPtsSeenModalData: false,
  statusHygPtsSeenModalData: "",
  isErrorHygPtsSeenModalData: null,
  ///////////////////
  HygPtsReAppmtData: [],
  isLoadingHygPtsReAppmtData: false,
  statusHygPtsReAppmtData: "",
  isErrorHygPtsReAppmtData: null,
  //////////
  ProcedureSummariesData: [],
  isLoadingProcedureSummariesData: false,
  statusProcedureSummariesData: "",
  isErrorProcedureSummariesData: null,
  //////////
  PatientRetentionBasicData: [],
  isLoadingPatientRetentionBasicData: false,
  statusPatientRetentionBasicData: "",
  isErrorPatientRetentionBasicData: null,
};

////https://api.dentalbookingonline.com/api/Practice/GetPatientRetentionBasic/66/2026-02-09/2026-02-09
export const fetcPatientRetentionBasic = createAsyncThunk(
  "PatientRetentionBasic/PatientRetentionBasicList",
  async (params, { rejectWithValue }) => {
    // console.log('PatientAddedparams', currentDate)
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetPatientRetentionBasic/${params.inputFields}/${params.startDate}/${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

//////https://api.dentalbookingonline.com/api/Doctor/GetProcedureSummaryByCategories/66/2026-01-01/2026-01-31
export const fetcProcedureSummaries = createAsyncThunk(
  "ProcedureSummaries/ProcedureSummariesList",
  async (params, { rejectWithValue }) => {
    // console.log('PatientAddedparams', currentDate)
    try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetProcedureSummaryByCategories/${params.inputFields}/${params.startDate}/${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
///////https://api.dentalbookingonline.com/api/Practice/GetHygPtsReAppmt/{Clinicid}/{start}/{end}
export const fetchHygPtsReAppmt = createAsyncThunk(
  "HygPtsReAppmt/HygPtsReAppmtList",
  async (params, { rejectWithValue }) => {
    // console.log('PatientAddedparams', currentDate)
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetHygPtsReAppmt/${params.inputFields}/${params.startDate}/${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
/////////https://api.dentalbookingonline.com/api/Practice/GetHygPtsSeen/{Clinicid}/{start}/{end}
export const fetchHygPtsSeenModal = createAsyncThunk(
  "fetchHygPtsSeen/HygPtsSeenList",
  async (params, { rejectWithValue }) => {
    // console.log("params", params);
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetHygPtsSeen/${params.inputFields}/${params.startDate}/${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
//////////https://api.dentalbookingonline.com/api/Practice/GetHygienePatientsBasic/{Clinicid}/{start}/{end}
export const fetchHygNotReappntd = createAsyncThunk(
  "HygNotReappntd/HygNotReappntdList",
  async (params, { rejectWithValue }) => {
    // console.log('PatientAddedparams', currentDate)
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetHygienePatientsBasic/${params.inputFields}/${params.startDate}/${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
//https://api.dentalbookingonline.com/api/Financial/GetPatientCreditsData/66
export const fetchpatientcraeditdata = createAsyncThunk(
  "patientcraeditdata/patientcraeditdataList",
  async (params, { rejectWithValue }) => {
    // console.log('PatientAddedparams', currentDate)
    try {
      const { data } = await axiosInstance.get(
        `/api/Financial/GetPatientCreditsData/${params.inputFields}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
//https://api.dentalbookingonline.com/api/Financial/GetPatientArData/66
export const fetchPatientArData = createAsyncThunk(
  "patientArData/patientArDataList",
  async (params, { rejectWithValue }) => {
    // console.log('PatientAddedparams', currentDate)
    try {
      const { data } = await axiosInstance.get(
        `/api/Financial/GetPatientArData/${params.inputFields}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
//////////////////
export const fetchPatientAdded = createAsyncThunk(
  "practiceIQData/practiceIQDataList",
  async (params, { rejectWithValue }) => {
    // console.log('PatientAddedparams', currentDate)
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/get-NewPatientsAdded?ClinicId=${params.inputFields}&startdate=${params.startDate}&enddate=${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

export const fetchNPSeen = createAsyncThunk(
  "practiceIQNPSeen/practiceIQNPSeen",
  async (params, { rejectWithValue }) => {
    // console.log('NPSeenparams', params)
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/get-NPSEEN?ClinicId=${params.inputFields}&startdate=${params.startDate}&enddate=${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

export const fetchAppmtAdded = createAsyncThunk(
  "practiceIQAppmtAdded/practiceIQAppmtAdded",
  async (params, { rejectWithValue }) => {
    // console.log('AppmtAddedparams', currentDate)
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/get-APPMTADDED?ClinicId=${params.inputFields}&startdate=${params.startDate}&enddate=${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

export const fetchTxAccept = createAsyncThunk(
  "practiceIQTxAccept/practiceIQTxAccept",
  async (params, { rejectWithValue }) => {
    // console.log('AppmtAddedparams', currentDate)
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/get-TreatmentAcceptancebasic?ClinicId=${params.inputFields}&startdate=${params.startDate}&enddate=${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

export const fetchPtAccept = createAsyncThunk(
  "practiceIQPtAccept/practiceIQPtAccept",
  async (params, { rejectWithValue }) => {
    // console.log('AppmtAddedparams', currentDate)
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/get-ptacceptbasic?ClinicId=${params.inputFields}&startdate=${params.startDate}&enddate=${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

export const fetchAppmtBroken = createAsyncThunk(
  "practiceIQAppmtBroken/practiceIQAppmtBroken",
  async (params, { rejectWithValue }) => {
    // console.log('AppmtBrokenparams', currentDate)
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/get-BrokenAPPMTADDED?ClinicId=${params.inputFields}&startdate=${params.startDate}&enddate=${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

//https://api.dentalbookingonline.com/api/Practice/get-samedaytreatment/{Clinicid}?startDate=2025-05-22&endDate=2025-05-23

export const fechsameDayTreatment = createAsyncThunk(
  "practieIqSameDayTrearment/practiceIqSameDayTreatmentList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/get-samedaytreatment/${params.inputFields}?startDate=${params.startDate}&endDate=${params.endDate}`,
      );
      // console.log("data", data);
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

//https://api.dentalbookingonline.com/api/Practice/GetRecallBasic/66

export const fechRecall = createAsyncThunk(
  "RecallNpseen/recallNpseenlList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetRecallBasic/${params.inputFields}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
/////////////////////////////////////////////////////////
//https://api.dentalbookingonline.com/api/Practice/GetRecallOverduePts/66
export const fetchRecallOverduePts = createAsyncThunk(
  "RecallOverDuePts/RecallOverDuePtsList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetRecallOverduePts/${params.inputFields}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
/////////////////////////////////////////////////////
//https://api.dentalbookingonline.com/api/Practice/GetCurrentRecallPts/66
export const fetchCurrentRecallPtsModalData = createAsyncThunk(
  "CurrentRecallPtsModal/CurrentRecallPtsModalList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetCurrentRecallPts/${params.inputFields}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
/////////////////////////////////////////
//https://api.dentalbookingonline.com/api/Practice/GetArReport/66

export const fetchARData = createAsyncThunk(
  "AccountsReceivables/AccountsReceivablesList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetArReport/${params.inputFields}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
/////////////////////////
//   https://api.dentalbookingonline.com/api/Financial/GetArReportData/66
export const fetchARDataFinanciall = createAsyncThunk(
  "AccountsReceivablesss/AccountsReceivablesListtt",
  async (params, { rejectWithValue }) => {
    try {
      // console.log("-----------")
      const { data } = await axiosInstance.get(
        `/api/Financial/GetArReport/${params.inputFields}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
//////////////////
// export const fetchARDataFinancial = createAsyncThunk(
//   "AccountsReceivablesss/AccountsReceivablesListtt",
//   async (params, { rejectWithValue }) => {
//     try {
//       console.log("-----------")
//       const { data } = await axiosInstance.get(
//         `/api/Financial/GetArReport/${params.inputFields}`
//       );

//       return data;
//     } catch (error) {
//       return rejectWithValue("Data Not Found");
//     }
//   }

////////////////////////////////////////////////////
//https://api.dentalbookingonline.com/api/Practice/GetNoRecallPts/66
export const fetchNotOnRecallData = createAsyncThunk(
  "NotOnRecall/NotOnRecallList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetNoRecallPts/${params.inputFields}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

export const fetchARReportData = createAsyncThunk(
  "ARReportData/ARReportDataList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetArReportData/${params.inputFields}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
//////////////////////https://api.dentalbookingonline.com/api/Financial/GetArReportData/66
export const fetchARReportDataFinancial = createAsyncThunk(
  "ARReportDataaa/ARReportDataListtt",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Financial/GetArReportData/${params.inputFields}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
//https://api.dentalbookingonline.com/api/Report/GetInsuranceArReportData/61/{slab}
export const fetchARReportDataforEnterPrise = createAsyncThunk(
  "ARReportDataa/ARReportDataListt",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Report/GetInsuranceArReportData/${params.clinicId}/${params.slab}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
//https://api.dentalbookingonline.com/api/Practice/GetFailedAppointmentData/66?startDate=2025-07-01&endDate=2025-07-09

export const fetchRevenueLostData = createAsyncThunk(
  "revenueLostData/revenueLostDataList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetFailedAppointmentData/${params.inputFields}?startDate=${params.startDate}&endDate=${params.endDate}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
//https://api.dentalbookingonline.com/api/Practice/GetInsuranceArReportData/66

export const fetchInsurenceArReportData = createAsyncThunk(
  "InsurenceArRepor/InsurenceArReporList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetInsuranceArReportData/${params.inputFields}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
////https://api.dentalbookingonline.com/api/Financial/GetInsuranceArReportData/66
export const fetchInsurenceArReportDataFinancial = createAsyncThunk(
  "InsurenceArReporr/InsurenceArReporListt",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Financial/GetInsuranceArReportData/${params.inputFields}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
const practiceIQDashboardSlice = createSlice({
  name: "practiceIQDataList",
  initialState,
  extraReducers: {
    [fetchpatientcraeditdata.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.patientcraeditdata = [];
      } else {
        state.patientcraeditdata = payload;
      }
      // state.PatientAdded = payload;
      state.isLoadingpatientcraeditdata = false;
      state.statuspatientcraeditdata = "Success";
      state.isErrorpatientcraeditdata = null;
    },
    [fetchpatientcraeditdata.pending]: (state, { payload }) => {
      state.patientcraeditdata = [];
      state.isLoadingpatientcraeditdata = true;
      state.statuspatientcraeditdata = "";
      state.isErrorpatientcraeditdata = null;
    },
    [fetchpatientcraeditdata.rejected]: (state, { payload }) => {
      state.patientcraeditdata = [];
      state.isLoadingpatientcraeditdata = false;
      state.isErrorpatientcraeditdata = payload;
      state.statuspatientcraeditdata = "bad req";
    },
    ///////////////////
    [fetchPatientArData.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.patientArData = [];
      } else {
        state.patientArData = payload;
      }
      // state.PatientAdded = payload;
      state.isLoadingpatientArData = false;
      state.statuspatientArData = "Success";
      state.isErrorpatientArData = null;
    },
    [fetchPatientArData.pending]: (state, { payload }) => {
      state.patientArData = [];
      state.isLoadingpatientArData = true;
      state.statuspatientArData = "";
      state.isErrorpatientArData = null;
    },
    [fetchPatientArData.rejected]: (state, { payload }) => {
      state.patientArData = [];
      state.isLoadingpatientArData = false;
      state.isErrorpatientArData = payload;
      state.statuspatientArData = "bad req";
    },
    /////////////////////
    [fetchPatientAdded.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.PatientAdded = [];
      } else {
        state.PatientAdded = payload;
      }
      // state.PatientAdded = payload;
      state.isLoadingPatientAdded = false;
      state.statusPatientAdded = "Success";
      state.isErrorPatientAdded = null;
    },
    [fetchPatientAdded.pending]: (state, { payload }) => {
      state.PatientAdded = [];
      state.isLoadingPatientAdded = true;
      state.statusPatientAdded = "";
      state.isErrorPatientAdded = null;
    },
    [fetchPatientAdded.rejected]: (state, { payload }) => {
      state.PatientAdded = [];
      state.isLoadingPatientAdded = false;
      state.isErrorPatientAdded = payload;
      state.statusPatientAdded = "bad req";
    },
    [fetchNPSeen.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.NPSeenList = payload.data;
      } else {
        state.NPSeenList = [];
      }
      // state.NPSeen = payload;
      state.isLoadingNPSeen = false;
      state.statusNPSeen = "Success";
      state.isErrorNPSeen = null;
    },
    [fetchNPSeen.pending]: (state, { payload }) => {
      state.NPSeenList = [];
      state.isLoadingNPSeen = true;
      state.statusNPSeen = "";
      state.isErrorNPSeen = null;
    },
    [fetchNPSeen.rejected]: (state, { payload }) => {
      state.NPSeenList = [];
      state.isLoadingNPSeen = false;
      state.isErrorNPSeen = payload;
      state.statusNPSeen = "bad req";
    },
    [fetchAppmtAdded.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.AppmtAdded = [];
      } else {
        state.AppmtAdded = payload;
      }
      // state.AppmtAdded = payload;
      state.isLoadingAppmtAdded = false;
      state.statusAppmtAdded = "Success";
      state.isErrorAppmtAdded = null;
    },
    [fetchAppmtAdded.pending]: (state, { payload }) => {
      state.AppmtAdded = [];
      state.isLoadingAppmtAdded = true;
      state.statusAppmtAdded = "";
      state.isErrorAppmtAdded = null;
    },
    [fetchAppmtAdded.rejected]: (state, { payload }) => {
      state.AppmtAdded = [];
      state.isLoadingAppmtAdded = false;
      state.isErrorAppmtAdded = payload;
      state.statusAppmtAdded = "bad req";
    },
    [fetchTxAccept.fulfilled]: (state, { payload }) => {
      state.TxAccept = payload;
      state.isLoadingTxAccept = false;
      state.statusTxAccept = "Success";
      state.isErrorTxAccept = null;
    },
    [fetchTxAccept.pending]: (state, { payload }) => {
      state.TxAccept = [];
      state.isLoadingTxAccept = true;
      state.statusTxAccept = "";
      state.isErrorTxAccept = null;
    },
    [fetchTxAccept.rejected]: (state, { payload }) => {
      state.TxAccept = [];
      state.isLoadingTxAccept = false;
      state.isErrorTxAccept = payload;
      state.statusTxAccept = "bad req";
    },
    [fetchPtAccept.fulfilled]: (state, { payload }) => {
      state.PtAccept = payload;
      state.isLoadingPtAccept = false;
      state.statusPtAccept = "Success";
      state.isErrorPtAccept = null;
    },
    [fetchPtAccept.pending]: (state, { payload }) => {
      state.PtAccept = [];
      state.isLoadingPtAccept = true;
      state.statusPtAccept = "";
      state.isErrorPtAccept = null;
    },
    [fetchPtAccept.rejected]: (state, { payload }) => {
      state.PtAccept = [];
      state.isLoadingPtAccept = false;
      state.isErrorPtAccept = payload;
      state.statusPtAccept = "bad req";
    },
    [fetchAppmtBroken.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.AppmtBroken = [];
      } else {
        state.AppmtBroken = payload;
      }
      // state.AppmtBroken = payload;
      state.isLoadingAppmtBroken = false;
      state.statusAppmtBroken = "Success";
      state.isErrorAppmtBroken = null;
    },
    [fetchAppmtBroken.pending]: (state, { payload }) => {
      state.AppmtBroken = [];
      state.isLoadingAppmtBroken = true;
      state.statusAppmtBroken = "";
      state.isErrorAppmtBroken = null;
    },
    [fetchAppmtBroken.rejected]: (state, { payload }) => {
      state.AppmtBroken = [];
      state.isLoadingAppmtBroken = false;
      state.isErrorAppmtBroken = payload;
      state.statusAppmtBroken = "bad req";
    },
    //////////////////////////////
    [fechsameDayTreatment.fulfilled]: (state, { payload }) => {
      // console.log("payload------------->", payload);
      if (payload?.status?.isSuccess === true && Array.isArray(payload?.data)) {
        state.sameDayPlanData = payload;
      } else {
        state.sameDayPlanData = [];
      }
      // state.AppmtBroken = payload;
      state.isLoadingSameDayPlan = false;
      state.statusSameDayPlan = "Success";
      state.isErrorSameDayPlan = null;
    },
    [fechsameDayTreatment.pending]: (state, { payload }) => {
      state.sameDayPlanData = [];
      state.isLoadingSameDayPlan = true;
      state.statusSameDayPlan = "";
      state.isErrorSameDayPlan = null;
    },
    [fechsameDayTreatment.rejected]: (state, { payload }) => {
      state.sameDayPlanData = [];
      state.isLoadingSameDayPlan = false;
      state.isErrorSameDayPlan = payload;
      state.statusSameDayPlan = "bad req";
    },
    ///////////////////////////////////
    [fechRecall.fulfilled]: (state, { payload }) => {
      // console.log("payload", payload)
      if (payload.isSuccess === false) {
        state.recallData = [];
      } else {
        state.recallData = payload;
      }
      // state.AppmtBroken = payload;
      state.isLoadingRecall = false;
      state.statusRecall = "Success";
      state.isErrorRecall = null;
    },
    [fechRecall.pending]: (state, { payload }) => {
      state.recallData = [];
      state.isLoadingRecall = true;
      state.statusRecall = "";
      state.isErrorRecall = null;
    },
    [fechRecall.rejected]: (state, { payload }) => {
      state.recallData = [];
      state.isLoadingRecall = false;
      state.isErrorRecall = payload;
      state.statusRecall = "bad req";
    },
    /////////////////////////////
    [fetchRecallOverduePts.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.recallOverduePtsData = [];
      } else {
        state.recallOverduePtsData = payload;
      }
      // state.AppmtBroken = payload;
      state.isLoadingrecallOverduePtsData = false;
      state.statusrecallOverduePtsData = "Success";
      state.isErrorrecallOverduePtsData = null;
    },
    [fetchRecallOverduePts.pending]: (state, { payload }) => {
      state.recallOverduePtsData = [];
      state.isLoadingrecallOverduePtsData = true;
      state.statusrecallOverduePtsData = "";
      state.isErrorrecallOverduePtsData = null;
    },
    [fetchRecallOverduePts.rejected]: (state, { payload }) => {
      state.recallOverduePtsData = [];
      state.isLoadingrecallOverduePtsData = false;
      state.isErrorrecallOverduePtsData = payload;
      state.statusrecallOverduePtsData = "bad req";
    },
    ////////////////////////////////////////////
    [fetchCurrentRecallPtsModalData.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.currentRecallPtsData = [];
      } else {
        state.currentRecallPtsData = payload;
      }
      // state.AppmtBroken = payload;
      state.isLoadingcurrentRecallPtsData = false;
      state.statuscurrentRecallPtsData = "Success";
      state.isErrorcurrentRecallPtsData = null;
    },
    [fetchCurrentRecallPtsModalData.pending]: (state, { payload }) => {
      state.currentRecallPtsData = [];
      state.isLoadingcurrentRecallPtsData = true;
      state.statuscurrentRecallPtsData = "";
      state.isErrorcurrentRecallPtsData = null;
    },
    [fetchCurrentRecallPtsModalData.rejected]: (state, { payload }) => {
      state.currentRecallPtsData = [];
      state.isLoadingcurrentRecallPtsData = false;
      state.isErrorcurrentRecallPtsData = payload;
      state.statuscurrentRecallPtsData = "bad req";
    },
    ////////////////////////////////////////
    [fetchARDataFinanciall.fulfilled]: (state, { payload }) => {
      // console.log("payload", payload);
      if (payload?.status?.isSuccess === true && payload?.data) {
        state.accountsReceivablesDataFinancial = payload?.data;
      } else {
        state.accountsReceivablesDataFinancial = [];
      }
      // state.AppmtBroken = payload;
      state.isLoadingaccountsReceivablesDataFinancial = false;
      state.statusaccountsReceivablesDataFinancial = "Success";
      state.isErroraccountsReceivablesDataFinancial = null;
    },
    [fetchARDataFinanciall.pending]: (state, { payload }) => {
      state.accountsReceivablesDataFinancial = [];
      state.isLoadingaccountsReceivablesDataFinancial = true;
      state.statusaccountsReceivablesDataFinancial = "";
      state.isErroraccountsReceivablesDataFinancial = null;
    },
    [fetchARDataFinanciall.rejected]: (state, { payload }) => {
      state.accountsReceivablesDataFinancial = [];
      state.isLoadingaccountsReceivablesDataFinancial = false;
      state.isErroraccountsReceivablesDataFinancial = payload;
      state.statusaccountsReceivablesDataFinancial = "bad req";
    },
    ////////////////////
    [fetchARData.fulfilled]: (state, { payload }) => {
      // console.log("payload", payload);
      if (payload?.status?.isSuccess === true && payload?.data) {
        state.accountsReceivablesData = payload.data;
      } else {
        state.accountsReceivablesData = {};
      }
      state.isLoadingaccountsReceivablesData = false;
      state.statusaccountsReceivablesData = "Success";
      state.isErroraccountsReceivablesData = null;
    },
    [fetchARData.pending]: (state, { payload }) => {
      state.accountsReceivablesData = [];
      state.isLoadingaccountsReceivablesData = true;
      state.statusaccountsReceivablesData = "";
      state.isErroraccountsReceivablesData = null;
    },
    [fetchARData.rejected]: (state, { payload }) => {
      state.accountsReceivablesData = [];
      state.isLoadingaccountsReceivablesData = false;
      state.isErroraccountsReceivablesData = payload?.data;
      state.statusaccountsReceivablesData = "bad req";
    },
    //////////////////////////////////////////////
    [fetchNotOnRecallData.fulfilled]: (state, { payload }) => {
      // console.log("payload", payload);
      if (payload?.status?.isSuccess === true && Array.isArray(payload?.data)) {
        state.notOnRecalldata = payload.data;
      } else {
        state.notOnRecalldata = [];
      }

      // state.AppmtBroken = payload;
      state.isLoadingnotOnRecall = false;
      state.statusnotOnRecall = "Success";
      state.isErrornotOnRecall = null;
    },
    [fetchNotOnRecallData.pending]: (state, { payload }) => {
      state.notOnRecalldata = [];
      state.isLoadingnotOnRecall = true;
      state.statusnotOnRecall = "";
      state.isErrornotOnRecall = null;
    },
    [fetchNotOnRecallData.rejected]: (state, { payload }) => {
      state.notOnRecalldata = [];
      state.isLoadingnotOnRecall = false;
      state.isErrornotOnRecall = payload;
      state.statusnotOnRecall = "bad req";
    },
    //////////////////////////////////////////////////
    [fetchARReportData.fulfilled]: (state, { payload, error }) => {
      if (payload.status?.isSuccess === false) {
        state.ARReportdata = [];
      } else {
        state.ARReportdata = payload.data; // store the array, not whole object
      }

      state.isLoadingARReport = false;
      state.statusARReport = "Success";
      state.isErrorARReport = null;
    },

    [fetchARReportData.pending]: (state, { payload }) => {
      state.ARReportdata = [];
      state.isLoadingARReport = true;
      state.statusARReport = "";
      state.isErrorARReport = null;
    },
    [fetchARReportData.rejected]: (state, { payload }) => {
      state.ARReportdata = [];
      state.isLoadingARReport = false;
      state.isErrorARReport = payload;
      state.statusARReport = "bad req";
    },
    ///////////////////////
    // [fetchARDataFinancial.fulfilled]: (state, { payload, error }) => {
    //   if (payload.status?.isSuccess === false) {
    //     state.ARReportdataFinancial = [];
    //   } else {
    //     state.ARReportdataFinancial = payload.data; // store the array, not whole object
    //   }

    //   state.isLoadingInsurenceArReportData = false;
    //   state.InsurenceArReportDataStatus = "Success";
    //   state.InsurenceArReportDataError = null;
    // },

    // [fetchARDataFinancial.pending]: (state, { payload }) => {
    //   state.ARReportdataFinancial = [];
    //   state.isLoadingInsurenceArReportData = true;
    //   state.InsurenceArReportDataStatus = "";
    //   state.InsurenceArReportDataError = null;
    // },
    // [fetchARDataFinancial.rejected]: (state, { payload }) => {
    //   state.ARReportdataFinancial = [];
    //   state.isLoadingInsurenceArReportData = false;
    //   state.InsurenceArReportDataError = payload;
    //   state.InsurenceArReportDataStatus = "bad req";
    // },
    ///////////////////////////////////////
    [fetchRevenueLostData.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.revenueLostData = [];
      } else {
        state.revenueLostData = payload;
      }
      // state.AppmtBroken = payload;
      state.isLoadingRevenueLost = false;
      state.revenueLostStatus = "Success";
      state.revenueLostError = null;
    },
    [fetchRevenueLostData.pending]: (state, { payload }) => {
      state.revenueLostData = [];
      state.isLoadingRevenueLost = true;
      state.revenueLostStatus = "";
      state.revenueLostError = null;
    },
    [fetchRevenueLostData.rejected]: (state, { payload }) => {
      state.revenueLostData = [];
      state.isLoadingRevenueLost = false;
      state.revenueLostError = payload;
      state.revenueLostStatus = "bad req";
    },
    ////////////////////////////
    [fetchInsurenceArReportData.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.InsurenceArReportData = [];
      } else {
        state.InsurenceArReportData = payload;
      }
      // state.AppmtBroken = payload;
      state.isLoadingInsurenceArReportData = false;
      state.InsurenceArReportDataStatus = "Success";
      state.InsurenceArReportDataError = null;
    },
    [fetchInsurenceArReportData.pending]: (state, { payload }) => {
      state.InsurenceArReportData = [];
      state.isLoadingInsurenceArReportData = true;
      state.InsurenceArReportDataStatus = "";
      state.InsurenceArReportDataError = null;
    },
    [fetchInsurenceArReportData.rejected]: (state, { payload }) => {
      state.InsurenceArReportData = [];
      state.isLoadingInsurenceArReportData = false;
      state.InsurenceArReportDataError = payload;
      state.InsurenceArReportDataStatus = "bad req";
    },
    //////////////////////////////////////
    [fetchARReportDataforEnterPrise.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.InsurenceArReportEnterpriseData = [];
      } else {
        state.InsurenceArReportEnterpriseData = payload;
      }
      // state.AppmtBroken = payload;
      state.isLoadingInsurenceArReportEnterprise = false;
      state.InsurenceArReportEnterpriseStatus = "Success";
      state.InsurenceArReportEnterpriseError = null;
    },
    [fetchARReportDataforEnterPrise.pending]: (state, { payload }) => {
      state.InsurenceArReportEnterpriseData = [];
      state.isLoadingInsurenceArReportEnterprise = true;
      state.InsurenceArReportEnterpriseStatus = "";
      state.InsurenceArReportEnterpriseError = null;
    },
    [fetchARReportDataforEnterPrise.rejected]: (state, { payload }) => {
      state.InsurenceArReportEnterpriseData = [];
      state.isLoadingInsurenceArReportEnterprise = false;
      state.InsurenceArReportEnterpriseError = payload;
      state.InsurenceArReportEnterpriseStatus = "bad req";
    },
    ///////////////////////////////////
    [fetchInsurenceArReportDataFinancial.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.InsurenceArReportEnterpriseDataFinancial = [];
      } else {
        state.InsurenceArReportEnterpriseDataFinancial = payload;
      }
      // state.AppmtBroken = payload;
      state.isLoadingInsurenceArReportEnterpriseFinancial = false;
      state.InsurenceArReportEnterpriseStatusFinancial = "Success";
      state.InsurenceArReportEnterpriseErrorFinancial = null;
    },
    [fetchInsurenceArReportDataFinancial.pending]: (state, { payload }) => {
      state.InsurenceArReportEnterpriseDataFinancial = [];
      state.isLoadingInsurenceArReportEnterpriseFinancial = true;
      state.InsurenceArReportEnterpriseStatusFinancial = "";
      state.InsurenceArReportEnterpriseErrorFinancial = null;
    },
    [fetchInsurenceArReportDataFinancial.rejected]: (state, { payload }) => {
      state.InsurenceArReportEnterpriseDataFinancial = [];
      state.isLoadingInsurenceArReportEnterpriseFinancial = false;
      state.InsurenceArReportEnterpriseErrorFinancial = payload;
      state.InsurenceArReportEnterpriseStatusFinancial = "bad req";
    },

    [fetchARReportDataFinancial.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.InsurenceArReportEnterpriseData = [];
      } else {
        state.InsurenceArReportEnterpriseData = payload;
      }
      // state.AppmtBroken = payload;
      state.isLoadingInsurenceArReportEnterprise = false;
      state.InsurenceArReportEnterpriseStatus = "Success";
      state.InsurenceArReportEnterpriseError = null;
    },
    [fetchARReportDataFinancial.pending]: (state, { payload }) => {
      state.InsurenceArReportEnterpriseData = [];
      state.isLoadingInsurenceArReportEnterprise = true;
      state.InsurenceArReportEnterpriseStatus = "";
      state.InsurenceArReportEnterpriseError = null;
    },
    [fetchARReportDataFinancial.rejected]: (state, { payload }) => {
      state.ArReportDataFinancila = [];
      state.ArReportDataFinancila = false;
      state.ArReportDataFinancila = payload;
      state.ArReportDataFinancila = "bad req";
    },
    ////////////////////
    [fetchHygNotReappntd.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.HygNotReappntdData = [];
      } else {
        state.HygNotReappntdData = payload;
      }
      // state.AppmtBroken = payload;
      state.isLoadingHygNotReappntdData = false;
      state.statusHygNotReappntdData = "Success";
      state.isErrorHygNotReappntdData = null;
    },
    [fetchHygNotReappntd.pending]: (state, { payload }) => {
      state.HygNotReappntdData = [];
      state.isLoadingHygNotReappntdData = true;
      state.statusHygNotReappntdData = "";
      state.isErrorHygNotReappntdData = null;
    },
    [fetchHygNotReappntd.rejected]: (state, { payload }) => {
      state.HygNotReappntdData = [];
      state.isLoadingHygNotReappntdData = false;
      state.isErrorHygNotReappntdData = payload;
      state.statusHygNotReappntdData = "bad req";
    },
    /////////////////
    [fetchHygPtsSeenModal.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.HygPtsSeenModalData = [];
      } else {
        state.HygPtsSeenModalData = payload;
      }
      // state.AppmtBroken = payload;
      state.isLoadingHygPtsSeenModalData = false;
      state.statusHygPtsSeenModalData = "Success";
      state.isErrorHygPtsSeenModalData = null;
    },
    [fetchHygPtsSeenModal.pending]: (state, { payload }) => {
      state.HygPtsSeenModalData = [];
      state.isLoadingHygPtsSeenModalData = true;
      state.statusHygPtsSeenModalData = "";
      state.isErrorHygPtsSeenModalData = null;
    },
    [fetchHygPtsSeenModal.rejected]: (state, { payload }) => {
      state.HygPtsSeenModalData = [];
      state.isLoadingHygPtsSeenModalData = false;
      state.isErrorHygPtsSeenModalData = payload;
      state.statusHygPtsSeenModalData = "bad req";
    },
    /////////////////
    [fetchHygPtsReAppmt.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.HygPtsReAppmtData = [];
      } else {
        state.HygPtsReAppmtData = payload;
      }
      // state.AppmtBroken = payload;
      state.isLoadingHygPtsReAppmtData = false;
      state.statusHygPtsReAppmtData = "Success";
      state.isErrorHygPtsReAppmtData = null;
    },
    [fetchHygPtsReAppmt.pending]: (state, { payload }) => {
      state.HygPtsReAppmtData = [];
      state.isLoadingHygPtsReAppmtData = true;
      state.statusHygPtsReAppmtData = "";
      state.isErrorHygPtsReAppmtData = null;
    },
    [fetchHygPtsReAppmt.rejected]: (state, { payload }) => {
      state.HygPtsReAppmtData = [];
      state.isLoadingHygPtsReAppmtData = false;
      state.isErrorHygPtsReAppmtData = payload;
      state.statusHygPtsReAppmtData = "bad req";
    },
    /////
    [fetcProcedureSummaries.fulfilled]: (state, { payload }) => {
      // console.log("ProcedureSummariesData payload", payload);

      if (payload?.status?.isSuccess === false) {
        state.ProcedureSummariesData = [];
      } else {
        state.ProcedureSummariesData = payload;
      }

      state.isLoadingProcedureSummariesData = false;
      state.isErrorProcedureSummariesData = null;
    },

    [fetcProcedureSummaries.pending]: (state) => {
      state.isLoadingProcedureSummariesData = true;
    },

    [fetcProcedureSummaries.rejected]: (state, action) => {
      // console.error("ProcedureSummaries rejected:", action.payload);
      state.isLoadingProcedureSummariesData = false;
      state.isErrorProcedureSummariesData = action.payload;
    },

    ///////////////////
    [fetcPatientRetentionBasic.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.PatientRetentionBasicData = [];
      } else {
        state.PatientRetentionBasicData = payload;
      }
      // state.PatientAdded = payload;
      state.isLoadingPatientRetentionBasicData = false;
      state.statusPatientRetentionBasicData = "Success";
      state.isErrorPatientRetentionBasicData = null;
    },
    [fetcPatientRetentionBasic.pending]: (state, { payload }) => {
      state.PatientRetentionBasicData = [];
      state.isLoadingPatientRetentionBasicData = true;
      state.statusPatientRetentionBasicData = "";
      state.isErrorPatientRetentionBasicData = null;
    },
    [fetcPatientRetentionBasic.rejected]: (state, { payload }) => {
      state.PatientRetentionBasicData = [];
      state.isLoadingPatientRetentionBasicData = false;
      state.isErrorPatientRetentionBasicData = payload;
      state.statusPatientRetentionBasicData = "bad req";
    },
  },
});

export default practiceIQDashboardSlice.reducer;
