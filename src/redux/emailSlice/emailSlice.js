import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  email: [],
  isLoadingemail: false,
  isErroremail: null,
  statusemail: "",
  isLoadingEditemail: false,
  statusEditemail: "",
  isErrorEditemail: null,
};
//2. Get - Baseurl/api/Notification/GetEmailTemplate
export const fetchEmail = createAsyncThunk(
  "email/setEmail",
  async (id = null, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/api/Notification/GetEmailTemplate`,
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
//Post -- Baseurl/api/Notification/UpsertEmailTemplate
export const fetchEditEmailTemplate = createAsyncThunk(
  "emailtemplate/EditemailTemplate",
  async (values, { rejectWithValue }) => {
    try {
      const data = await axiosInstance.post(
        "/api/Notification/UpsertEmailTemplate",
        values,
      );
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);

const emailFormatSlice = createSlice({
  name: "email",
  initialState,
  extraReducers: {
    [fetchEmail.fulfilled]: (state, { payload }) => {
      state.email = payload;
      state.isLoadingemail = false;
      state.statusemail = "Success";
      state.isErroremail = null;
    },
    [fetchEmail.pending]: (state, { payload }) => {
      state.email = [];
      state.isLoadingemail = true;
      state.statusemail = "";
      state.isErroremail = null;
    },
    [fetchEmail.rejected]: (state, { payload }) => {
      state.email = [];
      state.isLoadingemail = false;
      state.isErroremail = payload;
      state.statusemail = "bad req";
    },
    [fetchEditEmailTemplate.fulfilled]: (state, action) => {
      state.isLoadingEditemail = false;
      state.statusEditemail = "Success";
      state.isErrorEditemail = null;
    },
    [fetchEditEmailTemplate.pending]: (state, action) => {
      state.isLoadingEditemail = true;
      state.statusEditemail = "";
      state.isErrorEditemail = null;
    },
    [fetchEditEmailTemplate.rejected]: (state, { payload }) => {
      state.isLoadingEditemail = false;
      state.isErrorEditemail = payload;
      state.statusEditemail = payload;
    },
  },
});

export default emailFormatSlice.reducer;
