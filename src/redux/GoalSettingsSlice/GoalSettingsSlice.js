import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  status: "",
  isLoading: false,
  message: "",
  isError: null,
  ////////////////////
  goalShowData: [],
  isLoadingGoal: false,
  isErrorGoal: null,
  goalStatus: "",
};

//https://api.dentalbookingonline.com/api/clinic/upsert-goal

export const addGoal = createAsyncThunk(
  "Goal/goalList",
  async (values, { rejectWithValue }) => {
    console.log("values", values);
    try {
      const data = await axiosInstance.post("/api/clinic/upsert-goal", values);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchGoal = createAsyncThunk(
  "GoalShow/GoalShowList",
  async (params, { rejectWithValue }) => {
    console.log("params", params);
    try {
      const { data } = await axiosInstance.get(
        //https://api.dentalbookingonline.com/api/clinic/goal/66/2025
        `api/clinic/goal/${params.inputFields}/${params.selectedYear}`
      );
      console.log("data-------->", data);
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

const goalSettingsSlice = createSlice({
  name: "Goal",
  initialState,
  extraReducers: {
    [addGoal.fulfilled]: (state, { payload }) => {
      state.isLoading = false;
      state.status = "Success";
      state.isError = null;
    },
    [addGoal.pending]: (state, { payload }) => {
      state.isLoading = true;
      state.status = "";
      state.isError = null;
    },
    [addGoal.rejected]: (state, { payload }) => {
      state.isLoading = false;
      state.isError = payload;
      state.status = payload;
    },
    [fetchGoal.fulfilled]: (state, { payload }) => {
      console.log("payload", payload);
      if (payload.status.isSuccess === true) {
        state.goalShowData = payload.data;
      } else {
        state.goalShowData = [];
      }
      state.isLoadingGoal = false;
      state.goalStatus = "Success";
      state.isErrorGoal = null;
    },
    [fetchGoal.pending]: (state, { payload }) => {
      state.isLoadingGoal = true;
      state.goalStatus = "";
      state.isErrorGoal = null;
      state.goalShowData = [];
    },
    [fetchGoal.rejected]: (state, { payload }) => {
      state.isLoadingGoal = false;
      state.isErrorGoal = payload;
      state.goalStatus = "Rejected";
      state.goalShowData = [];
    },
  },
});

export default goalSettingsSlice.reducer;
