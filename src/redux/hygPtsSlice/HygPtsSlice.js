import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  HygPtsSeenData: [],
  isLoadingHygPtsSeen: false,
  isErrorHygPtsSeen: null,
  statusHygPtsSeen: "",
};

//https://api.dentalbookingonline.com/api/Practice/get-hygpts/66?startDate=2025-06-03&endDate=2025-06-03

export const fetchHygPtsSeen = createAsyncThunk(
  "hygPtsSeen/hygPtsSeenList",
  async (params, { rejectWithValue }) => {
    // console.log("params------->", params);
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/get-hygpts/${params?.inputFields}?startDate=${params?.startDate}&endDate=${params?.endDate}`
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

const hygPtsSeenSlice = createSlice({
  name: "hygPtsSeen",
  initialState,
  extraReducers: {
    [fetchHygPtsSeen.fulfilled]: (state, { payload }) => {
      state.HygPtsSeenData = Array.isArray(payload)
        ? payload
        : payload && typeof payload === "object"
        ? [payload]
        : [];

      state.isLoadingHygPtsSeen = false;
      state.statusHygPtsSeen = "Success";
      state.isErrorHygPtsSeen = null;
    },

    [fetchHygPtsSeen.pending]: (state, { payload }) => {
      state.HygPtsSeenData = [];
      state.isLoadingHygPtsSeen = true;
      state.statusHygPtsSeen = "";
      state.isErrorHygPtsSeen = null;
    },
    [fetchHygPtsSeen.rejected]: (state, { payload }) => {
      state.HygPtsSeenData = [];
      state.isLoadingHygPtsSeen = false;
      state.isErrorHygPtsSeen = payload;
      state.statusHygPtsSeen = "bad req";
    },
  },
});

export default hygPtsSeenSlice.reducer;
