import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../helper/axiosInstance/axiosInstance";

const initialState = {
  arDetailData: [],
  isLoadingarDetailData: false,
  isErrorarDetailData: null,
  statusarDetailData: "",

  ///////////
  arClaimData: [],
  isLoadingarClaimData: false,
  isErrorarClaimData: null,
  statusarClaimData: "",
  ///////////////////////
  arClaimDataDashboard: [],
  isLoadingarClaimDataDashboard: false,
  isErrorarClaimDataDashboard: null,
  statusarClaimDataDashboard: "",
};
////////////////////////////////////////////
export const fetchARClaimDataDashboard = createAsyncThunk(
  "ARClaimDataDashboard/ARClaimDataDashboardList",
  async (params, { rejectWithValue }) => {
    // console.log("params-------- :>> ", params);
    try {
      const { data } = await axiosInstance.get(
        //https://api.dentalbookingonline.com/api/Practice/GetArClaimsData/66
        `api/Practice/GetArClaimsData/${params.inputFields}`
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);
////////////////////////////////////////

export const fetchARDetail = createAsyncThunk(
  "ARDetail/ARDetailList",
  async (params, { rejectWithValue }) => {
    // console.log("params-------- :>> ", params);
    try {
      const { data } = await axiosInstance.get(
        //https://api.dentalbookingonline.com/api/Financial/GetArDetailsData/66
        `api/Financial/GetArDetailsData/${params.inputFields}`
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

export const fetchArClaimData = createAsyncThunk(
  "ArClaimData/ArClaimDataList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        // https://api.dentalbookingonline.com/api/Financial/GetArClaimsData/66
        `api/Financial/GetArClaimsData/${params.inputFields}`
      );

      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  }
);

const financialArSlice = createSlice({
  name: "financialArList",
  initialState,
  extraReducers: {
    [fetchARDetail.fulfilled]: (state, { payload }) => {
      // console.log("payload", payload);
      if (payload.status.isSuccess === true) {
        state.arDetailData = payload.data;
      } else {
        state.arDetailData = [];
      }
      state.isLoadingarDetailData = false;
      state.statusarDetailData = "Success";
      state.isErrorarDetailData = null;
    },
    [fetchARDetail.pending]: (state, { payload }) => {
      state.isLoadingarDetailData = true;
      state.statusarDetailData = "";
      state.isErrorarDetailData = null;
      state.arDetailData = [];
    },
    [fetchARDetail.rejected]: (state, { payload }) => {
      state.isLoadingarDetailData = false;
      state.isErrorarDetailData = payload;
      state.statusarDetailData = "Rejected";
      state.arDetailData = [];
    },
    /////////////////////////////////////////////////

    [fetchArClaimData.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.arClaimData = payload.data;
      } else {
        state.arClaimData = [];
      }
      state.isLoadingarClaimData = false;
      state.statusarClaimData = "Success";
      state.isErrorarClaimData = null;
    },
    [fetchArClaimData.pending]: (state, { payload }) => {
      state.isLoadingarClaimData = true;
      state.statusarClaimData = "";
      state.isErrorarClaimData = null;
      state.arClaimData = [];
    },
    [fetchArClaimData.rejected]: (state, { payload }) => {
      state.isLoadingarClaimData = false;
      state.isErrorarClaimData = payload;
      state.statusarClaimData = "Rejected";
      state.arClaimData = [];
    },
    //////////////////////////
    [fetchARClaimDataDashboard.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.arClaimDataDashboard = payload.data;
      } else {
        state.arClaimDataDashboard = [];
      }
      state.isLoadingarClaimDataDashboard = false;
      state.statusarClaimDataDashboard = "Success";
      state.isErrorarClaimDataDashboard = null;
    },
    [fetchARClaimDataDashboard.pending]: (state, { payload }) => {
      state.isLoadingarClaimDataDashboard = true;
      state.statusarClaimDataDashboard = "";
      state.isErrorarClaimDataDashboard = null;
      state.arClaimDataDashboard = [];
    },
    [fetchARClaimDataDashboard.rejected]: (state, { payload }) => {
      state.isLoadingarClaimDataDashboard = false;
      state.isErrorarClaimDataDashboard = payload;
      state.statusarClaimDataDashboard = "Rejected";
      state.arClaimDataDashboard = [];
    },
  },
});

export default financialArSlice.reducer;
