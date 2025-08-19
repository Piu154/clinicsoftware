import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  audittrialilabilityList: [],
  isLoadingaudittrial: false,
  isErroraudittrial: null,
  statusaudittrial: "",
};

//https://api.dentalbookingonline.com/api/User/Postaudit/{clinicid}?comment=""
export const audittrial = createAsyncThunk(
  "audittrial/audittrialList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(
        `/api/User/Postaudit/${params.clinicId}?comment=${params.comment}`
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

const audittrailSlice = createSlice({
  name: "audittrialList",
  initialState,
  extraReducers: {
    [audittrial.fulfilled]: (state, { payload }) => {
      state.audittrialilabilityList = payload;
      state.isLoadingaudittrial = false;
      state.statusaudittrial = "Success";
      state.isErroraudittrial = null;
    },
    [audittrial.pending]: (state, { payload }) => {
      state.audittrialilabilityList = [];
      state.isLoadingaudittrial = true;
      state.statusaudittrial = "";
      state.isErroraudittrial = null;
    },
    [audittrial.rejected]: (state, { payload }) => {
      state.audittrialilabilityList = [];
      state.isLoadingaudittrial = false;
      state.isErroraudittrial = payload;
      state.statusaudittrial = "bad req";
    },
  },
});

export default audittrailSlice.reducer;
