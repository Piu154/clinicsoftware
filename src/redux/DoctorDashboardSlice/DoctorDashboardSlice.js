import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  doctorDashboardData: [],
  statusDocotrDashboard: "",
  isErrorDocotrDashboard: null,
  isLoadingDocotrDashboard: false,
  /////////////////////////
  PatientDetailsTxAcceptData: [],
  statusPatientDetailsTxAccept: "",
  isErrorPatientDetailsTxAccept: null,
  isLoadingPatientDetailsTxAccept: false,
  //////////////////////////
  PatientDetailsPtAcceptData: [],
  statusPatientDetailsPtAcceptData: "",
  isErrorPatientDetailsPtAcceptData: null,
  isLoadingPatientDetailsPtAcceptData: false,
  ///////////////////////////
  sameDayTreatmentData: [],
  statussameDayTreatmentData: "",
  isErrorsameDayTreatmentData: null,
  isLoadingsameDayTreatmentData: false,
  /////////////////////////
  NpTxAcceptData: [],
  statusNpTxAccept: "",
  isErrorNpTxAccept: null,
  isLoadingNpTxAccept: false,
  ///////////////////////
  PatientDetailsNpTxAcceptData: [],
  statusPatientDetailsNpTxAccept: "",
  isErrorPatientDetailsNpTxAccept: null,
  isLoadingPatientDetailsNpTxAccept: false,
  ////////////////////////
  PtAcceptanceData: [],
  statusPtAcceptance: "",
  isErrorPtAcceptance: null,
  isLoadingPtAcceptance: false,
  //////////////////////////
  RecallTxAcceptData: [],
  statusRecallTxAccept: "",
  isErrorRecallTxAccept: null,
  isLoadingRecallTxAccept: false,
  /////////////////////////
  PatientDetailsRecallTxAcceptData: [],
  statusPatientDetailsRecallTxAccep: "",
  isErrorPatientDetailsRecallTxAccep: null,
  isLoadingPatientDetailsRecallTxAccep: false,
  /////////////////////
  recallPtAcceptanceData: [],
  statusrecallPtAcceptance: "",
  isErrorrecallPtAcceptance: null,
  isLoadingrecallPtAcceptance: false,
  ////////////////////////////
  PatientDetailsRecallPtAcceptData: [],
  statusPatientDetailsRecallPtAccep: "",
  isErrorPatientDetailsRecallPtAccep: null,
  isLoadingPatientDetailsRecallPtAccep: false,
  ///////////////////////
  EmergencyTxAcceptData: [],
  statusEmergencyTxAccept: "",
  isErrorEmergencyTxAccept: null,
  isLoadingEmergencyTxAccept: false,
  ///////////////////////////
  PatientDetailsEmergencyTxAcceptData: [],
  statusPatientDetailsEmergencyTxAccep: "",
  isErrorPatientDetailsEmergencyTxAccep: null,
  isLoadingPatientDetailsEmergencyTxAccep: false,
  /////////////
  EmergencyPtAcceptanceData: [],
  statusEmergencyPtAcceptance: "",
  isErrorEmergencyPtAcceptance: null,
  isLoadingEmergencyPtAcceptance: false,
  //////////////////////
  PatientDetailsEmergencyPtAcceptData: [],
  statusPatientDetailsEmergencyPtAccep: "",
  isErrorPatientDetailsEmergencyptAccep: null,
  isLoadingPatientDetailsEmergencyPtAccep: false,
  ///////////////////////////////////
  PatientDetailsNPPtAcceptData: [],
  statusPatientDetailsNPPtAcceptData: "",
  isErrorPatientDetailsNPPtAcceptData: null,
  isLoadingPatientDetailsNPPtAcceptData: false,
  //////////////////////////////
  RestorationData: [],
  statusRestoration: "",
  isErrorRestoration: null,
  isLoadingRestoration: false,
};
///////////////////////////
export const fetchRestoration = createAsyncThunk(
  "Restoration/RestorationListt",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/GetSameDayTreatment/66/2025-12-01/2025-12-31

    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetSameDayTreatment/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log("data----->", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

//////////////////
export const fetchNPPtAcceptancee = createAsyncThunk(
  "NPPtAcceptancee/NPPtAcceptanceeListt",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/GetNpPtAcceptData/66/2025-11-05/2025-11-11

    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetNpPtAcceptData/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log("data----->", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
///////////////////////////////
export const fetchPatientDetailsEmergencyPtAccept = createAsyncThunk(
  "PatientDetailsEmergencyPtAccept/PatientDetailsEmergencyPtAcceptListt",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/GetEmergencyPtAcceptData/{clinicId}/{startDate}/{end…

    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetEmergencyPtAcceptData/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log("data----->", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

////////////////////////////////////
export const fetchEmergencyPtAcceptancee = createAsyncThunk(
  "EmergencyPtAcceptance/EmergencyPtAcceptanceListt",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/GetEmergencyPtAccept/{clinicId}/{startDate}/{endDate}

    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetEmergencyPtAccept/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log("data----->", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

///////////////////////////////////
export const fetchPatientDetailsEmergencyTxAccept = createAsyncThunk(
  "PatientDetailsEmergencyTxAccept/PatientDetailsEmergencyTxAcceptListt",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/GetEmergencyTreatmentAcceptanceData/{clinicId}/{star…

    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetEmergencyTreatmentAcceptanceData/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log("data----->", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

////////////////////////////
export const fetchEmergencyTxAccept = createAsyncThunk(
  "EmergencyTxAccept/EmergencyTxAcceptListt",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/GetEmergencyTreatmentAcceptanceBasic/{clinicId}/{sta…
    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetEmergencyTreatmentAcceptanceBasic/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log("data----->", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

////////////////////
export const fetchPatientDetailsRecallPtAccept = createAsyncThunk(
  "PatientDetailsRecallPtAccept/PatientDetailsRecallPtAcceptListt",
  async (params, { rejectWithValue }) => {
    //https://api.dentalbookingonline.com/api/Doctor/GetRecallPtAcceptData/{clinicId}/{startDate}/{endDat…
    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetRecallPtAcceptData/${params.inputFields}/${params.startDate}/${params.endDate}`
      );

      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

///////////////////////////////
export const fetchrecallPtAcceptance = createAsyncThunk(
  "recallPtAcceptance/recallPtAcceptanceListt",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/GetRecallPtAccept/{clinicId}/{startDate}/{endDate}…

    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetRecallPtAccept/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log("data----->", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

////////////////////////////////
export const fetchPatientDetailsRecallTxAccept = createAsyncThunk(
  "PatientDetailsRecallTxAccept/PatientDetailsRecallTxAcceptListt",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/GetRecallTreatmentAcceptanceData/{clinicId}/{startDa…

    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetRecallTreatmentAcceptanceData/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log("data----->", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
///////////////////////////////////
export const fetchRecallTxAccept = createAsyncThunk(
  "RecallTxAccept/RecallTxAcceptListt",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/GetRecallTreatmentAcceptanceBasic/{clinicId}/{startD…

    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetRecallTreatmentAcceptanceBasic/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log("data----->", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
//////////////////////

export const fetchNpPtAcceptance = createAsyncThunk(
  "PtAcceptancee/PtAcceptanceListt",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/GetNpPtAccept/66/2025-11-05/2025-11-11
    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetNpPtAccept/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log("data----->", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

////////////////////////////////////
export const fetchPatientDetailsNpTxAccept = createAsyncThunk(
  "PatientDetailsNpTxAccept/PatientDetailsNpTxAcceptList",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/GetNpTreatmentAcceptanceData/{clinicId}/{startDate}…

    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetNpTreatmentAcceptanceData/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log("data----->", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

///////////////////////
export const fetchNpTxAccept = createAsyncThunk(
  "NpTxAcceptt/NpTxAccepttListt",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/GetNpTreatmentAcceptanceBasic/{clinicId}/{startDate…

    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetNpTreatmentAcceptanceBasic/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log("data----->", data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
///////////////////////////
export const fetchsameDayTreatment = createAsyncThunk(
  "sameDayTreatment/sameDayTreatmentList",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/get-samedaytreatmentbyproviders/66?2025-11-05&2025-11-11
    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/get-samedaytreatmentbyproviders/${params.inputFields}?${params.startDate}&${params.endDate}`
      );
      // console.log('data----->', data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

///////////////////////////
export const fetchPatientDetailsPtAccept = createAsyncThunk(
  "PatientDetailsPtAccept/PatientDetailsPtAcceptList",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/GetAllPtAcceptData/{clinicId}/{startDate}/{endDate}

    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetAllPtAcceptData/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log('data----->', data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
////////////////////////
export const fetchPatientDetailsTxAccept = createAsyncThunk(
  "PatientDetailsTxAccept/PatientDetailsTxAcceptList",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //
    //api.dentalbookingonline.com/api/Doctor/GetAllTreatmentAcceptanceData/{clinicId}/{startDate}…
    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetAllTreatmentAcceptanceData/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log('data----->', data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

/////////////////////////////

export const fetchDoctorDashboard = createAsyncThunk(
  "doctorDashboard/doctorDashboardList",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    // https://api.dentalbookingonline.com/api/Practice/Get-ProvEnterPriseReports?startdate=2024-11-01&enddate=2024-12-20
    try {
      const { data } = await axiosInstance.get(
        `/api/Report/Get-ProvEnterPriseReports?startdate=${params.startDate}&enddate=${params.endDate}`
      );
      // console.log('data----->', data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

const doctorDashboardtSlice = createSlice({
  name: "doctorDashboardList",
  initialState,

  extraReducers: (builder) => {
    builder
      .addCase(fetchDoctorDashboard.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.doctorDashboardData = payload.data;
        } else {
          state.doctorDashboardData = [];
        }
        state.isLoadingDocotrDashboard = false;
        state.statusDocotrDashboard = "Success";
        state.isErrorDocotrDashboard = false;
      })
      .addCase(fetchDoctorDashboard.pending, (state) => {
        state.doctorDashboardData = [];
        state.isLoadingDocotrDashboard = true;
        state.statusDocotrDashboard = "";
        state.isErrorDocotrDashboard = false;
      })
      .addCase(fetchDoctorDashboard.rejected, (state) => {
        state.doctorDashboardData = [];
        state.isLoadingDocotrDashboard = false;
        state.isErrorDocotrDashboard = true;
        state.statusDocotrDashboard = "Rejected";
      });
    ////////////////////////////
    builder
      .addCase(fetchPatientDetailsTxAccept.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.PatientDetailsTxAcceptData = payload.data;
        } else {
          state.PatientDetailsTxAcceptData = [];
        }
        state.isLoadingPatientDetailsTxAccept = false;
        state.statusPatientDetailsTxAccept = "Success";
        state.isErrorPatientDetailsTxAccept = false;
      })
      .addCase(fetchPatientDetailsTxAccept.pending, (state) => {
        state.PatientDetailsTxAcceptData = [];
        state.isLoadingPatientDetailsTxAccept = true;
        state.statusPatientDetailsTxAccept = "";
        state.isErrorPatientDetailsTxAccept = false;
      })
      .addCase(fetchPatientDetailsTxAccept.rejected, (state) => {
        state.PatientDetailsTxAcceptData = [];
        state.isLoadingPatientDetailsTxAccept = false;
        state.isErrorPatientDetailsTxAccept = true;
        state.statusPatientDetailsTxAccept = "Rejected";
      });
    /////////////////////////////////
    builder
      .addCase(fetchPatientDetailsPtAccept.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.PatientDetailsPtAcceptData = payload.data;
        } else {
          state.PatientDetailsPtAcceptData = [];
        }
        state.isLoadingPatientDetailsPtAcceptData = false;
        state.statusPatientDetailsPtAcceptData = "Success";
        state.isErrorPatientDetailsPtAcceptData = false;
      })
      .addCase(fetchPatientDetailsPtAccept.pending, (state) => {
        state.PatientDetailsPtAcceptData = [];
        state.isLoadingPatientDetailsPtAcceptData = true;
        state.statusPatientDetailsPtAcceptData = "";
        state.isErrorPatientDetailsPtAcceptData = false;
      })
      .addCase(fetchPatientDetailsPtAccept.rejected, (state) => {
        state.PatientDetailsPtAcceptData = [];
        state.isLoadingPatientDetailsPtAcceptData = false;
        state.isErrorPatientDetailsPtAcceptData = true;
        state.statusPatientDetailsPtAcceptData = "Rejected";
      });
    ///////////////////////////////
    builder
      .addCase(fetchNpTxAccept.fulfilled, (state, { payload }) => {
        // console.log("payload----->", payload?.data);
        if (payload.status.isSuccess === true) {
          state.NpTxAcceptData = payload?.data;
        } else {
          state.NpTxAcceptData = [];
        }
        state.isLoadingNpTxAccept = false;
        state.statusNpTxAccept = "Success";
        state.isErrorNpTxAccept = false;
      })
      .addCase(fetchNpTxAccept.pending, (state) => {
        state.NpTxAcceptData = [];
        state.isLoadingNpTxAccept = true;
        state.statusNpTxAccept = "";
        state.isErrorNpTxAccept = false;
      })
      .addCase(fetchNpTxAccept.rejected, (state) => {
        state.NpTxAcceptData = [];
        state.isLoadingNpTxAccept = false;
        state.isErrorNpTxAccept = true;
        state.statusNpTxAccept = "Rejected";
      });
    ////////////////////////
    builder
      .addCase(
        fetchPatientDetailsNpTxAccept.fulfilled,
        (state, { payload }) => {
          // console.log("payload----->", payload?.data);
          if (payload.status.isSuccess === true) {
            state.PatientDetailsNpTxAcceptData = payload?.data;
          } else {
            state.PatientDetailsNpTxAcceptData = [];
          }
          state.isLoadingPatientDetailsNpTxAccept = false;
          state.statusPatientDetailsNpTxAccept = "Success";
          state.isErrorPatientDetailsNpTxAccept = false;
        }
      )
      .addCase(fetchPatientDetailsNpTxAccept.pending, (state) => {
        state.PatientDetailsNpTxAcceptData = [];
        state.isLoadingPatientDetailsNpTxAccept = true;
        state.statusPatientDetailsNpTxAccept = "";
        state.isErrorPatientDetailsNpTxAccept = false;
      })
      .addCase(fetchPatientDetailsNpTxAccept.rejected, (state) => {
        state.PatientDetailsNpTxAcceptData = [];
        state.isLoadingPatientDetailsNpTxAccept = false;
        state.isErrorPatientDetailsNpTxAccept = true;
        state.statusPatientDetailsNpTxAccept = "Rejected";
      });

    ////////////////////////////
    builder
      .addCase(fetchNpPtAcceptance.fulfilled, (state, { payload }) => {
        // console.log("payload----->", payload?.data);
        if (payload.status.isSuccess === true) {
          state.PtAcceptanceData = payload?.data;
        } else {
          state.PtAcceptanceData = [];
        }
        state.isLoadingPtAcceptance = false;
        state.statusPtAcceptance = "Success";
        state.isErrorPtAcceptance = false;
      })
      .addCase(fetchNpPtAcceptance.pending, (state) => {
        state.PtAcceptanceData = [];
        state.isLoadingPtAcceptance = true;
        state.statusPtAcceptance = "";
        state.isErrorPtAcceptance = false;
      })
      .addCase(fetchNpPtAcceptance.rejected, (state) => {
        state.PtAcceptanceData = [];
        state.isLoadingPtAcceptance = false;
        state.isErrorPtAcceptance = true;
        state.statusPtAcceptance = "Rejected";
      });
    ///////////////////////////////
    builder
      .addCase(fetchRecallTxAccept.fulfilled, (state, { payload }) => {
        // console.log("payload----->", payload?.data);
        if (payload.status.isSuccess === true) {
          state.RecallTxAcceptData = payload?.data;
        } else {
          state.RecallTxAcceptData = [];
        }
        state.isLoadingRecallTxAccept = false;
        state.statusRecallTxAccept = "Success";
        state.isErrorRecallTxAccept = false;
      })
      .addCase(fetchRecallTxAccept.pending, (state) => {
        state.RecallTxAcceptData = [];
        state.isLoadingRecallTxAccept = true;
        state.statusRecallTxAccept = "";
        state.isErrorRecallTxAccept = false;
      })
      .addCase(fetchRecallTxAccept.rejected, (state) => {
        state.RecallTxAcceptData = [];
        state.isLoadingRecallTxAccept = false;
        state.isErrorRecallTxAccept = true;
        state.statusRecallTxAccept = "Rejected";
      });
    //////////////////////////////
    builder
      .addCase(
        fetchPatientDetailsRecallTxAccept.fulfilled,
        (state, { payload }) => {
          // console.log("payload----->", payload?.data);
          if (payload.status.isSuccess === true) {
            state.PatientDetailsRecallTxAcceptData = payload?.data;
          } else {
            state.PatientDetailsRecallTxAcceptData = [];
          }
          state.isLoadingPatientDetailsRecallTxAccep = false;
          state.statusPatientDetailsRecallTxAccep = "Success";
          state.isLoadingPatientDetailsRecallTxAccep = false;
        }
      )
      .addCase(fetchPatientDetailsRecallTxAccept.pending, (state) => {
        state.PatientDetailsRecallTxAcceptData = [];
        state.isLoadingPatientDetailsRecallTxAccep = true;
        state.statusPatientDetailsRecallTxAccep = "";
        state.isLoadingPatientDetailsRecallTxAccep = false;
      })
      .addCase(fetchPatientDetailsRecallTxAccept.rejected, (state) => {
        state.PatientDetailsRecallTxAcceptData = [];
        state.isLoadingPatientDetailsRecallTxAccep = false;
        state.isLoadingPatientDetailsRecallTxAccep = true;
        state.statusPatientDetailsRecallTxAccep = "Rejected";
      });
    ////////////////////////
    builder
      .addCase(fetchrecallPtAcceptance.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.recallPtAcceptanceData = payload.data;
        } else {
          state.recallPtAcceptanceData = [];
        }
        state.isLoadingrecallPtAcceptance = false;
        state.statusrecallPtAcceptance = "Success";
        state.isErrorrecallPtAcceptance = false;
      })
      .addCase(fetchrecallPtAcceptance.pending, (state) => {
        state.recallPtAcceptanceData = [];
        state.isLoadingrecallPtAcceptance = true;
        state.statusrecallPtAcceptance = "";
        state.isErrorrecallPtAcceptance = false;
      })
      .addCase(fetchrecallPtAcceptance.rejected, (state) => {
        state.recallPtAcceptanceData = [];
        state.isLoadingrecallPtAcceptance = false;
        state.isErrorrecallPtAcceptance = true;
        state.statusrecallPtAcceptance = "Rejected";
      });
    /////////////////////////////
    builder
      .addCase(
        fetchPatientDetailsRecallPtAccept.fulfilled,
        (state, { payload }) => {
          if (payload.status.isSuccess === true) {
            state.PatientDetailsRecallPtAcceptData = payload.data;
          } else {
            state.PatientDetailsRecallPtAcceptData = [];
          }
          state.isLoadingPatientDetailsRecallPtAccep = false;
          state.statusPatientDetailsRecallPtAccep = "Success";
          state.isErrorPatientDetailsRecallPtAccep = false;
        }
      )
      .addCase(fetchPatientDetailsRecallPtAccept.pending, (state) => {
        state.PatientDetailsRecallPtAcceptData = [];
        state.isLoadingPatientDetailsRecallPtAccep = true;
        state.statusPatientDetailsRecallPtAccep = "";
        state.isErrorPatientDetailsRecallPtAccep = false;
      })
      .addCase(fetchPatientDetailsRecallPtAccept.rejected, (state) => {
        state.PatientDetailsRecallPtAcceptData = [];
        state.isLoadingPatientDetailsRecallPtAccep = false;
        state.isErrorPatientDetailsRecallPtAccep = true;
        state.statusPatientDetailsRecallPtAccep = "Rejected";
      });
    ///////////////////////////////
    builder
      .addCase(fetchEmergencyTxAccept.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.EmergencyTxAcceptData = payload.data;
        } else {
          state.EmergencyTxAcceptData = [];
        }
        state.isLoadingEmergencyTxAccept = false;
        state.statusEmergencyTxAccept = "Success";
        state.isErrorEmergencyTxAccept = false;
      })
      .addCase(fetchEmergencyTxAccept.pending, (state) => {
        state.EmergencyTxAcceptData = [];
        state.isLoadingEmergencyTxAccept = true;
        state.statusEmergencyTxAccept = "";
        state.isErrorEmergencyTxAccept = false;
      })
      .addCase(fetchEmergencyTxAccept.rejected, (state) => {
        state.EmergencyTxAcceptData = [];
        state.isLoadingEmergencyTxAccept = false;
        state.isErrorEmergencyTxAccept = true;
        state.statusEmergencyTxAccept = "Rejected";
      });
    ///////////////////////////
    builder
      .addCase(
        fetchPatientDetailsEmergencyTxAccept.fulfilled,
        (state, { payload }) => {
          if (payload.status.isSuccess === true) {
            state.PatientDetailsEmergencyTxAcceptData = payload.data;
          } else {
            state.PatientDetailsEmergencyTxAcceptData = [];
          }
          state.isLoadingPatientDetailsEmergencyTxAccep = false;
          state.statusPatientDetailsEmergencyTxAccep = "Success";
          state.isErrorPatientDetailsEmergencyTxAccep = false;
        }
      )
      .addCase(fetchPatientDetailsEmergencyTxAccept.pending, (state) => {
        state.PatientDetailsEmergencyTxAcceptData = [];
        state.isLoadingPatientDetailsEmergencyTxAccep = true;
        state.statusPatientDetailsEmergencyTxAccep = "";
        state.isErrorPatientDetailsEmergencyTxAccep = false;
      })
      .addCase(fetchPatientDetailsEmergencyTxAccept.rejected, (state) => {
        state.PatientDetailsEmergencyTxAcceptData = [];
        state.isLoadingPatientDetailsEmergencyTxAccep = false;
        state.isErrorPatientDetailsEmergencyTxAccep = true;
        state.statusPatientDetailsEmergencyTxAccep = "Rejected";
      });
    ////////////////////////////////
    builder
      .addCase(fetchEmergencyPtAcceptancee.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.EmergencyPtAcceptanceData = payload.data;
        } else {
          state.EmergencyPtAcceptanceData = [];
        }
        state.isLoadingEmergencyPtAcceptance = false;
        state.statusEmergencyPtAcceptance = "Success";
        state.isErrorEmergencyPtAcceptance = false;
      })
      .addCase(fetchEmergencyPtAcceptancee.pending, (state) => {
        state.EmergencyPtAcceptanceData = [];
        state.isLoadingEmergencyPtAcceptance = true;
        state.statusEmergencyPtAcceptance = "";
        state.isErrorEmergencyPtAcceptance = false;
      })
      .addCase(fetchEmergencyPtAcceptancee.rejected, (state) => {
        state.EmergencyPtAcceptanceData = [];
        state.isLoadingEmergencyPtAcceptance = false;
        state.isErrorEmergencyPtAcceptance = true;
        state.statusEmergencyPtAcceptance = "Rejected";
      });
    /////////////////////////////
    builder
      .addCase(
        fetchPatientDetailsEmergencyPtAccept.fulfilled,
        (state, { payload }) => {
          if (payload.status.isSuccess === true) {
            state.PatientDetailsEmergencyPtAcceptData = payload.data;
          } else {
            state.PatientDetailsEmergencyPtAcceptData = [];
          }
          state.isLoadingPatientDetailsEmergencyPtAccep = false;
          state.statusPatientDetailsEmergencyPtAccep = "Success";
          state.isErrorPatientDetailsEmergencyptAccep = false;
        }
      )
      .addCase(fetchPatientDetailsEmergencyPtAccept.pending, (state) => {
        state.PatientDetailsEmergencyPtAcceptData = [];
        state.isLoadingPatientDetailsEmergencyPtAccep = true;
        state.statusPatientDetailsEmergencyPtAccep = "";
        state.isErrorPatientDetailsEmergencyptAccep = false;
      })
      .addCase(fetchPatientDetailsEmergencyPtAccept.rejected, (state) => {
        state.PatientDetailsEmergencyPtAcceptData = [];
        state.isLoadingPatientDetailsEmergencyPtAccep = false;
        state.isErrorPatientDetailsEmergencyptAccep = true;
        state.statusPatientDetailsEmergencyPtAccep = "Rejected";
      });
    /////////////////////////////////////
    builder
      .addCase(fetchsameDayTreatment.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.sameDayTreatmentData = payload.data;
        } else {
          state.sameDayTreatmentData = [];
        }
        state.isLoadingsameDayTreatmentData = false;
        state.statussameDayTreatmentData = "Success";
        state.isErrorsameDayTreatmentData = false;
      })
      .addCase(fetchsameDayTreatment.pending, (state) => {
        state.sameDayTreatmentData = [];
        state.isLoadingsameDayTreatmentData = true;
        state.statussameDayTreatmentData = "";
        state.isErrorsameDayTreatmentData = false;
      })
      .addCase(fetchsameDayTreatment.rejected, (state) => {
        state.sameDayTreatmentData = [];
        state.isLoadingsameDayTreatmentData = false;
        state.isErrorsameDayTreatmentData = true;
        state.statussameDayTreatmentData = "Rejected";
      });
    ///////////////////////
    /////////////////////////////////////
    builder
      .addCase(fetchNPPtAcceptancee.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.PatientDetailsNPPtAcceptData = payload.data;
        } else {
          state.PatientDetailsNPPtAcceptData = [];
        }
        state.isLoadingPatientDetailsNPPtAcceptData = false;
        state.statusPatientDetailsNPPtAcceptData = "Success";
        state.isErrorPatientDetailsNPPtAcceptData = false;
      })
      .addCase(fetchNPPtAcceptancee.pending, (state) => {
        state.PatientDetailsNPPtAcceptData = [];
        state.isLoadingPatientDetailsNPPtAcceptData = true;
        state.statusPatientDetailsNPPtAcceptData = "";
        state.isErrorPatientDetailsNPPtAcceptData = false;
      })
      .addCase(fetchNPPtAcceptancee.rejected, (state) => {
        state.PatientDetailsNPPtAcceptData = [];
        state.isLoadingPatientDetailsNPPtAcceptData = false;
        state.isErrorPatientDetailsNPPtAcceptData = true;
        state.statusPatientDetailsNPPtAcceptData = "Rejected";
      });
    ////////////////////////////////
    builder
      .addCase(fetchRestoration.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.RestorationData = payload.data;
        } else {
          state.RestorationData = [];
        }
        state.isLoadingRestoration = false;
        state.statusRestoration = "Success";
        state.isErrorRestoration = false;
      })
      .addCase(fetchRestoration.pending, (state) => {
        state.RestorationData = [];
        state.isLoadingRestoration = true;
        state.statusRestoration = "";
        state.isErrorRestoration = false;
      })
      .addCase(fetchRestoration.rejected, (state) => {
        state.RestorationData = [];
        state.isLoadingRestoration = false;
        state.isErrorRestoration = true;
        state.statusRestoration = "Rejected";
      });
  },
});

export default doctorDashboardtSlice.reducer;
