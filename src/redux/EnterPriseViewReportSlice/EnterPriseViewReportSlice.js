import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  enterpriseViewData: [],
  statusenterpriseView: "",
  isErrorenterpriseView: null,
  isLoadingenterpriseView: false,

};
//baseurl/api/Report/GetAppointmentsSummaryReport/{start}/{end}
export const fetchenterpriseView = createAsyncThunk(
  "enterpriseView/enterpriseViewList",
  async (params, { rejectWithValue }) => {
    // console.log('params', params)
    try {
      const { data } = await axiosInstance.get(
        `/api/Report/GetAppointmentsSummaryReport/${params.startDate}/${params.endDate}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);



const enterpriseViewSlice = createSlice({
  name: "enterpriseViewSliceList",
  initialState,

  extraReducers: (builder) => {
    builder
      .addCase(fetchenterpriseView.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.enterpriseViewData = payload.data;
        } else {
          state.enterpriseViewData = [];
        }
        state.isLoadingenterpriseView = false;
        state.statusenterpriseView = "Success";
        state.isErrorenterpriseView = false;
      })
      .addCase(fetchenterpriseView.pending, (state) => {
        state.enterpriseViewData = [];
        state.isLoadingenterpriseView = true;
        state.statusenterpriseView = "";
        state.isErrorenterpriseView = false;
      })
      .addCase(fetchenterpriseView.rejected, (state) => {
        state.enterpriseViewData = [];
        state.isLoadingenterpriseView = false;
        state.isErrorenterpriseView = true;
        state.statusenterpriseView = "Rejected";
      })
   
   
  
  },
});

export default enterpriseViewSlice.reducer;
// export const { resetData } = enterpriseViewSlice.actions;
