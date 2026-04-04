import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  schedulars: [],
  isLoading: false,
  isError: null,
  status: "",
  //////////////////////
  schedularData: [],
  isLoadingSchedularData: false,
  isErrorSchedularData: null,
  statusSchedularData: "",
  /////////////////////////
  isLoadingBookAppmtSchedular: false,
  statusBookAppmtSchedular: "",
  isErrorBookAppmtSchedular: "",

  ////////////////////
  appoitmentSchedularData: [],
  isLoadingAppoitmentSchedular: false,
  statusAppoitmentSchedular: "",
  isErrorAppoitmentSchedular: "",
  /////////////////////////////////
  isLoadingblockappmnt: false,
  statusblockappmnt: "",
  isErrorblockappmnt: "",
};
export const fetchSchedular = createAsyncThunk(
  "schedulars/schedule",
  async (newParams, { rejectWithValue }) => {
    // console.log('newParams', newParams);
    try {
      const { data } = await axiosInstance.get(
        `api/Appointment/get-scheduler?ClinicId=${newParams.inputFields}&currentDate=${newParams.currentDate}`,
      );
      // console.log('data :>> ', data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);
export const fetchSchedularData = createAsyncThunk(
  "schedularsData/scheduleDataList",
  async (newParams, { rejectWithValue }) => {
    // console.log('newParams', newParams);
    try {
      const { data } = await axiosInstance.get(
        `api/Scheduler/get-scheduler?ClinicId=${newParams.inputFields}&currentDate=${newParams.currentDate}`,
      );
      // console.log('data :>> ', data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);
export const fetchBookAppmtSchedular = createAsyncThunk(
  "BookAppmtSchedular/BookAppmtSchedularList",
  async (values, { rejectWithValue }) => {
    try {
      const data = await axiosInstance.post(
        "/api/Front/book-appointmentscheduler",
        values,
      );
      // console.log('data2 :>> ', data);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

export const fetchAppoitmnetchedular = createAsyncThunk(
  "appoitmnetSchedulars/appoitmnetSchedularsList",
  async (newParams, { rejectWithValue }) => {
    // console.log('newParams', newParams);
    try {
      const { data } = await axiosInstance.get(
        // https://api.dentalbookingonline.com/api/Appointment/get-ApptSchedulerByOp?ClinicId=66&currentDate=2024-11-12
        `api/Scheduler/get-ApptSchedulerByOp?ClinicId=${newParams.inputFields}&currentDate=${newParams.currentDate}`,
      );
      // console.log('data :>> ', data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);

//https://api.dentalbookingonline.com/api/Appointment/get-scheduler?ClinicId=66&currentDate=2025-07-24
export const blockappmnt = createAsyncThunk(
  "blockappmnt/listblockappmnt",
  async (values, { rejectWithValue }) => {
    // console.log("values", values);
    try {
      const data = await axiosInstance.post(
        `/api/Scheduler/Post/${values.clinicId}/Schedule/${values.patientId}`,
      );
      // console.log('data2 :>> ', data);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

const schedularSlice = createSlice({
  name: "schedule",
  initialState,
  reducers: {
    updateAppointmentConfirmStatus: (state, action) => {
      const { id, confirmStatus } = action.payload;

      // Find and update the appointment in schedularData array
      const appointmentIndex = state.schedularData.findIndex(
        (apt) => apt.id === id,
      );

      if (appointmentIndex !== -1) {
        // Update the specific appointment
        state.schedularData[appointmentIndex] = {
          ...state.schedularData[appointmentIndex],
          confirmStatus: confirmStatus === 21 ? "Confirmed" : "Unconfirm",
          confirmed: confirmStatus,
        };
      }
    },
  },
  extraReducers: {
    [fetchSchedular.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.schedulars = payload.data;
      } else {
        state.schedulars = [];
      }
      state.isLoading = false;
      state.status = "Success";
      state.isError = null;
    },
    [fetchSchedular.pending]: (state, { payload }) => {
      state.schedulars = [];
      state.isLoading = true;
      state.status = "request";
      state.isError = null;
    },
    [fetchSchedular.rejected]: (state, { payload }) => {
      state.schedulars = [];
      state.isLoading = false;
      state.isError = payload;
      state.status = "bad req";
    },
    ////////////////////////////////////////////
    [fetchSchedularData.fulfilled]: (state, { payload }) => {
      if (payload?.status?.isSuccess) {
        state.schedularData = Array.isArray(payload.data) ? payload.data : [];
      } else {
        state.schedularData = [];
      }
      state.isLoadingSchedularData = false;
      state.statusSchedularData = "Success";
      state.isErrorSchedularData = null;
    },
    [fetchSchedularData.pending]: (state, { payload }) => {
      state.schedularData = [];
      state.isLoadingSchedularData = true;
      state.statusSchedularData = "request";
      state.isErrorSchedularData = null;
    },
    [fetchSchedularData.rejected]: (state, { payload }) => {
      state.schedularData = [];
      state.isLoadingSchedularData = false;
      state.statusSchedularData = payload;
      state.isErrorSchedularData = "bad req";
    },
    [fetchBookAppmtSchedular.fulfilled]: (state, action) => {
      state.isLoadingBookAppmtSchedular = false;
      state.statusBookAppmtSchedular = "Success";
      state.isErrorBookAppmtSchedular = "";
    },
    [fetchBookAppmtSchedular.pending]: (state, action) => {
      state.isLoadingBookAppmtSchedular = true;
      state.statusBookAppmtSchedular = "pending";
      state.isErrorBookAppmtSchedular = "";
    },
    [fetchBookAppmtSchedular.rejected]: (state, { payload }) => {
      state.isLoadingBookAppmtSchedular = false;
      state.isErrorBookAppmtSchedular = "Rejected";
      state.statusBookAppmtSchedular = "Rejected";
    },
    ///////////////////
    [fetchAppoitmnetchedular.fulfilled]: (state, { payload }) => {
      // console.log("payload->",payload);
      if (payload.status.isSuccess === true) {
        state.appoitmentSchedularData = payload.data;
      } else {
        state.appoitmentSchedularData = [];
      }
      state.isLoadingAppoitmentSchedular = false;
      state.statusAppoitmentSchedular = "Success";
      state.isErrorAppoitmentSchedular = null;
    },
    [fetchAppoitmnetchedular.pending]: (state, { payload }) => {
      state.appoitmentSchedularData = [];
      state.isLoadingAppoitmentSchedular = true;
      state.statusAppoitmentSchedular = "request";
      state.isErrorAppoitmentSchedular = null;
    },
    [fetchAppoitmnetchedular.rejected]: (state, { payload }) => {
      state.appoitmentSchedularData = [];
      state.isLoadingAppoitmentSchedular = false;
      state.isErrorAppoitmentSchedular = payload;
      state.statusAppoitmentSchedular = "bad req";
    },
    /////////////////////////////
    [blockappmnt.fulfilled]: (state, action) => {
      state.isLoadingblockappmnt = false;
      state.statusblockappmnt = "Success";
      state.isErrorblockappmnt = "";
    },
    [blockappmnt.pending]: (state, action) => {
      state.isLoadingblockappmnt = true;
      state.statusblockappmnt = "pending";
      state.isErrorblockappmnt = "";
    },
    [blockappmnt.rejected]: (state, { payload }) => {
      state.isLoadingblockappmnt = false;
      state.isErrorblockappmnt = "Rejected";
      state.statusblockappmnt = "Rejected";
    },
  },
});

export default schedularSlice.reducer;
