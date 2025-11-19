import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  claimData: [],
  isLoadingclaimData: false,
  statusclaimData: "Success",
  isErrorclaimData: null,
  //////////////////////////
  claimDetailsData: [],
  isLoadingclaimDetailsData: false,
  statusclaimDetailsData: "Success",
  isErrorclaimDetailsData: null,
};
//https://api.dentalbookingonline.com/api/Report/GetClaimsSummary/{clinicid}

export const fetchClaims = createAsyncThunk(
  "claim/claimList",
  async (params, { rejectWithValue }) => {
    // console.log("params", params);
    try {
      const { data } = await axiosInstance.get(
        `/api/Report/GetClaimsSummary/${params.inputFields}`
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);
//https://api.dentalbookingonline.com/api/Report/GetClaimsSummaryByPatient/{clinicid}/{pid}
export const fetchClaimsDetails = createAsyncThunk(
  "claimDetails/claimDetailsList",
  async (params, { rejectWithValue }) => {
    // console.log("params", params);
    try {
      const { data } = await axiosInstance.get(
        `/api/Report/GetClaimsSummaryByPatient/${params.inputFields}/${params.pid}`
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);
const claimDataSlice = createSlice({
  name: "claimList",
  initialState,
  extraReducers: (builder) => {
    // CLAIM LIST
    builder
      .addCase(fetchClaims.pending, (state) => {
        state.isLoadingclaimData = true;
        state.statusclaimData = "";
        state.isErrorclaimData = null;
        state.claimData = [];
      })
      .addCase(fetchClaims.fulfilled, (state, { payload }) => {
        // console.log("payload fetchClaims >>>", payload);
        if (payload.status?.isSuccess) {
          state.claimData = payload.data;
        } else {
          state.claimData = [];
        }
        state.isLoadingclaimData = false;
        state.statusclaimData = "Success";
      })
      .addCase(fetchClaims.rejected, (state, { payload }) => {
        state.isLoadingclaimData = false;
        state.isErrorclaimData = payload;
        state.statusclaimData = "Rejected";
        state.claimData = [];
      });

    // CLAIM DETAILS
    builder
      .addCase(fetchClaimsDetails.pending, (state) => {
        state.isLoadingclaimDetailsData = true;
        state.statusclaimDetailsData = "";
        state.isErrorclaimDetailsData = null;
        state.claimDetailsData = [];
      })
      .addCase(fetchClaimsDetails.fulfilled, (state, { payload }) => {
        // console.log("payload fetchClaimsDetails >>>", payload);
        if (payload.status?.isSuccess) {
          // console.log("---------------");
          state.claimDetailsData = payload.data;
        } else {
          state.claimDetailsData = [];
        }
        state.isLoadingclaimDetailsData = false;
        state.statusclaimDetailsData = "Success";
      })
      .addCase(fetchClaimsDetails.rejected, (state, { payload }) => {
        state.isLoadingclaimDetailsData = false;
        state.isErrorclaimDetailsData = payload;
        state.statusclaimDetailsData = "Rejected";
        state.claimDetailsData = [];
      });
  },
});

// export const { updateUser } = GrossSlice.actions;

export default claimDataSlice.reducer;
