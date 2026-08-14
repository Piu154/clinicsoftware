import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  huddleBirthdayData: [],
  statushuddleBirthday: "",
  isErrorhuddleBirthday: null,
  isLoadinghuddleBirthday: false,
  //////////////////////////
  newPatientScheduledData: [],
  statusnewPatientScheduled: "",
  isErrornewPatientScheduled: null,
  isLoadingnewPatientScheduled: false,
  /////////////////////
  huddleBasicData: [],
  statushuddleBasic: "",
  isErrorhuddleBasic: null,
  isLoadinghuddleBasic: false,
  ////////////////////
  huddleGetAppointmentsData: [],
  statushuddleGetAppointment: "",
  isErrorhuddleGetAppointment: null,
  isLoadinghuddleGetAppointment: false,
};

//https://api.dentalbookingonline.com/api/Huddle/66/GetAppointments/2026-08-14/2026-08-14
export const fetchhuddleGetAppointment = createAsyncThunk(
  "HuddleGetAppointment/HuddleGetAppointmentList",
  async (params, { rejectWithValue }) => {
    // console.log("params", params);
    try {
      const { data } = await axiosInstance.get(
        `/api/Huddle/${params.clinicid}/GetAppointments/${params.startDate}/${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);

//https://api.dentalbookingonline.com/api/Huddle/66/Basic/2026-08-14/2026-08-14
export const fetchHuddleBasic = createAsyncThunk(
  "HuddleBasic/HuddleBasicList",
  async (params, { rejectWithValue }) => {
    // console.log("params", params);
    try {
      const { data } = await axiosInstance.get(
        `/api/Huddle/${params.clinicid}/Basic/${params.startDate}/${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);

//////////////////////////////////////
export const fetchHuddleBirthday = createAsyncThunk(
  "huddle/huddleReport",
  async (params, { rejectWithValue }) => {
    // console.log("params", params);
    try {
      const { data } = await axiosInstance.get(
        `/api/Huddle/${params.clinicid}/GetPatientsInfo/${params.startDate}/${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);

// Baseurl/api/Huddle/{clinicid}/GetNewPatientsScheduled/{startDate}/{endDate}
export const fetchnewPatientScheduled = createAsyncThunk(
  "newPatientScheduled/newPatientScheduledList",
  async (params, { rejectWithValue }) => {
    // console.log("params", params);
    try {
      const { data } = await axiosInstance.get(
        `/api/Huddle/${params.clinicid}/GetNewPatientsScheduled/${params.startDate}/${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);

const huddleSlice = createSlice({
  name: "huddletList",
  initialState,

  extraReducers: (builder) => {
    builder
      .addCase(fetchHuddleBirthday.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.huddleBirthdayData = payload.data;
        } else {
          state.huddleBirthdayData = [];
        }
        state.isLoadinghuddleBirthday = false;
        state.statushuddleBirthday = "Success";
        state.isErrorhuddleBirthday = false;
      })
      .addCase(fetchHuddleBirthday.pending, (state) => {
        state.huddleBirthdayData = [];
        state.isLoadinghuddleBirthday = true;
        state.statushuddleBirthday = "";
        state.isErrorhuddleBirthday = false;
      })
      .addCase(fetchHuddleBirthday.rejected, (state) => {
        state.huddleBirthdayData = [];
        state.isLoadinghuddleBirthday = false;
        state.isErrorhuddleBirthday = true;
        state.statushuddleBirthday = "Rejected";
      });
    ////////////////////////////////
    builder
      .addCase(fetchnewPatientScheduled.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.newPatientScheduledData = payload.data;
        } else {
          state.newPatientScheduledData = [];
        }
        state.isLoadingnewPatientScheduled = false;
        state.statusnewPatientScheduled = "Success";
        state.isErrornewPatientScheduled = false;
      })
      .addCase(fetchnewPatientScheduled.pending, (state) => {
        state.newPatientScheduledData = [];
        state.isLoadingnewPatientScheduled = true;
        state.statusnewPatientScheduled = "";
        state.isErrornewPatientScheduled = false;
      })
      .addCase(fetchnewPatientScheduled.rejected, (state) => {
        state.newPatientScheduledData = [];
        state.isLoadingnewPatientScheduled = false;
        state.isErrornewPatientScheduled = true;
        state.statusnewPatientScheduled = "Rejected";
      });
    //////////////////
    builder
      .addCase(fetchHuddleBasic.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.huddleBasicData = payload.data;
        } else {
          state.huddleBasicData = [];
        }
        state.isLoadinghuddleBasic = false;
        state.statushuddleBasic = "Success";
        state.isErrorhuddleBasic = false;
      })
      .addCase(fetchHuddleBasic.pending, (state) => {
        state.huddleBasicData = [];
        state.isLoadinghuddleBasic = true;
        state.statushuddleBasic = "";
        state.isErrorhuddleBasic = false;
      })
      .addCase(fetchHuddleBasic.rejected, (state) => {
        state.huddleBasicData = [];
        state.isLoadinghuddleBasic = false;
        state.isErrorhuddleBasic = true;
        state.statushuddleBasic = "Rejected";
      });
    //////////////////
    builder
      .addCase(fetchhuddleGetAppointment.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.huddleGetAppointmentsData = payload.data;
        } else {
          state.huddleGetAppointmentsData = [];
        }
        state.isLoadinghuddleGetAppointment = false;
        state.statushuddleGetAppointment = "Success";
        state.isErrorhuddleGetAppointment = false;
      })
      .addCase(fetchhuddleGetAppointment.pending, (state) => {
        state.huddleGetAppointmentsData = [];
        state.isLoadinghuddleGetAppointment = true;
        state.statushuddleGetAppointment = "";
        state.isErrorhuddleGetAppointment = false;
      })
      .addCase(fetchhuddleGetAppointment.rejected, (state) => {
        state.huddleGetAppointmentsData = [];
        state.isLoadinghuddleGetAppointment = false;
        state.isErrorhuddleGetAppointment = true;
        state.statushuddleGetAppointment = "Rejected";
      });
  },
});

export default huddleSlice.reducer;
