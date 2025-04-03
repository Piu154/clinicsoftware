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
  async ({ clinicId, Inactive }, { rejectWithValue }) => {
    // console.log("clinicId,Inactive", clinicId, Inactive);
    // Bseurl/api/clinic/GetTags/{clinicid]
    try {
      const { data } = await axiosInstance.get(
        `/api/clinic/GetTags/${clinicId}/${Inactive}`
      );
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
