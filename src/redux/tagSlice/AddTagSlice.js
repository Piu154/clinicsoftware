import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  addTagData: [],
  statusAddTag: "",
  isErrorAddTag: null,
  isLoadingAddTag: false,
};

export const fetchAddTag = createAsyncThunk(
  "tag/addTag",
  async (params, { rejectWithValue }) => {
    // console.log("params", params);
    // Bseurl/api/clinic/GetTags/{clinicid]
    try {
      const { data } = await axiosInstance.get(`/api/clinic/GetTags/${params}`);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

const addTagSlice = createSlice({
  name: "addTag",
  initialState,
  reducers: {
    resetData(state, action) {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAddTag.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.addTagData = payload.data;
        } else {
          state.addTagData = [];
        }
        state.isLoadingAddTag = false;
        state.statusAddTag = "Success";
        state.isErrorAddTag = false;
      })
      .addCase(fetchAddTag.pending, (state) => {
        state.addTagData = [];
        state.isLoadingAddTag = true;
        state.statusAddTag = "";
        state.isErrorAddTag = false;
      })
      .addCase(fetchAddTag.rejected, (state) => {
        state.addTagData = [];
        state.isLoadingAddTag = false;
        state.isErrorAddTag = true;
        state.statusAddTag = "Rejected";
      });
  },
});

export default addTagSlice.reducer;
