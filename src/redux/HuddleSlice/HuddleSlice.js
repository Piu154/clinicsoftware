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
};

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
  },
});

export default huddleSlice.reducer;
