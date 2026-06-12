import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  huddleBirthdayData: [],
  statushuddleBirthday: "",
  isErrorhuddleBirthday: null,
  isLoadinghuddleBirthday: false,
};
///api/Huddle/{clinicid}/GetPatientsInfo/{startDate}/{endDate}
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
  },
});

export default huddleSlice.reducer;
