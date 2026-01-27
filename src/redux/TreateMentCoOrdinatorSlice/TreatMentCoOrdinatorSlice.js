import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  treatmentCoOrdinatorData: [],
  isLoadingtreatmentCoOrdinatorData: false,
  isError: null,
  status: "",
  ///////////////////

  TCCData: [],
  isLoadingTCCData: false,
  isErrorTCCData: null,
  statusTCCData: "",
  /////////////
  patientTreatmentCoordinators: [],
  isLoadingPatientTreatmentCoordinators: false,
  //////////////////////////
  patientTCC: [],
  isLoadingPatientTCC: false,

  submitTreatmentCoordinators: null,
  submitTreatmentCoordinatorsLoading: false,
  //////////////////////////////////////
  submitTCCData: null,
  submitTCCLoading: false,
};

export const fetchTreatmentCoOrdinator = createAsyncThunk(
  "treatmentcoOrdinator/treatmentcoOrdinatortList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `api/patient/get-patplansbydate/${params.id}/${params.startDate}/${params.endDate}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
export const TCC = createAsyncThunk(
  "treatmentcoOrdinatorTCC/treatmentcoOrdinatortListTCC",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `api/TreatmentCoordinator/get-patplansbydate/${params.id}/${params.startDate}/${params.endDate}`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

export const getPatientTreatmentCoordinators = createAsyncThunk(
  "treatmentcoOrdinator/PatientTreatmentCoordinators",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `api/patient/get-treatmentordinators/${params}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
export const getPatientTCC = createAsyncThunk(
  "treatmentcoOrdinatorTCC/PatientTreatmentCoordinatorsTCC",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `api/TreatmentCoordinator/get-treatmentordinators/${params}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

export const submitTreatmentCoordinators = createAsyncThunk(
  "treatmentcoOrdinator/upserttreatmentordinators",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(
        `api/patient/upserttreatmentordinators`,
        params,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
export const submitTCC = createAsyncThunk(
  "treatmentcoOrdinatorTCC/upserttreatmentordinatorsTCC",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(
        `api/TreatmentCoordinator/upserttreatmentordinators`,
        params,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

// export const submitUpsertemp = createAsyncThunk(
//   'treatmentcoOrdinator/upsertemp',
//   async (params, { rejectWithValue }) => {
//     try {
//       const { data } = await axiosInstance.post(
//         `api/Employee/upsertemp`,
//         params
//       );
//       return data;
//     } catch (error) {
//       return rejectWithValue('Data Not Found');
//     }
//   }
// );

const TreatMentCoOrdinatorSlice = createSlice({
  name: "treatmentcoOrdinator",
  initialState,
  extraReducers: {
    [fetchTreatmentCoOrdinator.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.treatmentCoOrdinatorData = payload.data;
      } else {
        state.treatmentCoOrdinatorData = [];
      }
      state.isLoadingtreatmentCoOrdinatorData = false;
      state.status = "Success";
      state.isError = null;
    },
    [fetchTreatmentCoOrdinator.pending]: (state, { payload }) => {
      state.isLoadingtreatmentCoOrdinatorData = true;
      state.status = "";
      state.isError = null;
      state.treatmentCoOrdinatorData = [];
    },
    [fetchTreatmentCoOrdinator.rejected]: (state, { payload }) => {
      state.isLoadingtreatmentCoOrdinatorData = false;
      state.isError = payload;
      state.status = "Rejected";
      state.treatmentCoOrdinatorData = [];
    },
    //////////////////////////////////

    [TCC.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.TCCData = payload.data;
      } else {
        state.TCCData = [];
      }
      state.isLoadingTCCData = false;
      state.statusTCCData = "Success";
      state.isErrorTCCData = null;
    },
    [TCC.pending]: (state, { payload }) => {
      state.isLoadingTCCData = true;
      state.statusTCCData = "";
      state.isErrorTCCData = null;
      state.TCCData = [];
    },
    [TCC.rejected]: (state, { payload }) => {
      state.isLoadingTCCData = false;
      state.isErrorTCCData = payload;
      state.statusTCCData = "Rejected";
      state.TCCData = [];
    },
    //////////////////////////////////////

    [getPatientTreatmentCoordinators.fulfilled]: (state, { payload }) => {
      if (payload?.status?.isSuccess && Array.isArray(payload?.data)) {
        state.patientTreatmentCoordinators = payload.data;
      } else {
        state.patientTreatmentCoordinators = [];
      }
      state.isLoadingPatientTreatmentCoordinators = false;
    },
    [getPatientTreatmentCoordinators.pending]: (state, { payload }) => {
      state.isLoadingPatientTreatmentCoordinators = true;
      state.patientTreatmentCoordinators = [];
    },
    [getPatientTreatmentCoordinators.rejected]: (state, { payload }) => {
      state.isLoadingPatientTreatmentCoordinators = false;
      state.patientTreatmentCoordinators = [];
    },
    /////////////////////////////////////////
    [getPatientTCC.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.patientTCC = payload.data;
      } else {
        state.patientTCC = [];
      }
      state.isLoadingPatientTCC = false;
    },
    [getPatientTCC.pending]: (state, { payload }) => {
      state.isLoadingPatientTCC = true;
      state.patientTCC = [];
    },
    [getPatientTCC.rejected]: (state, { payload }) => {
      state.isLoadingPatientTCC = false;
      state.patientTCC = [];
    },

    [submitTreatmentCoordinators.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.submitTreatmentCoordinators = payload.data;
      } else {
        state.submitTreatmentCoordinators = [];
      }
      state.submitTreatmentCoordinatorsLoading = false;
    },
    [submitTreatmentCoordinators.pending]: (state, { payload }) => {
      state.submitTreatmentCoordinatorsLoading = true;
      state.submitTreatmentCoordinators = [];
    },
    [submitTreatmentCoordinators.rejected]: (state, { payload }) => {
      state.submitTreatmentCoordinatorsLoading = false;
      state.submitTreatmentCoordinators = [];
    },
    ///////////////////////////////

    [submitTCC.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.submitTCCData = payload.data;
      } else {
        state.submitTCCData = [];
      }
      state.submitTCCLoading = false;
    },
    [submitTCC.pending]: (state, { payload }) => {
      state.submitTCCLoading = true;
      state.submitTCCData = [];
    },
    [submitTCC.rejected]: (state, { payload }) => {
      state.submitTCCLoading = false;
      state.submitTCCData = [];
    },
  },
});

export default TreatMentCoOrdinatorSlice.reducer;
