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
};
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
      console.log("data----->", data);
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
    //https://api.dentalbookingonline.com/api/Doctor/GetNpPtAcceptBasic/{clinicId}/{startDate}/{endDate}
    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetNPPtAcceptBasic/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      console.log("data----->", data);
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
    //https://api.dentalbookingonline.com/api/Doctor/get-samedaytreatment/66?2025-10-01&2025-10-31

    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/get-samedaytreatment/${params.inputFields}?${params.startDate}&${params.endDate}`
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
        console.log("payload----->", payload?.data);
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
        console.log("payload----->", payload?.data);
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
  },
});

export default doctorDashboardtSlice.reducer;
