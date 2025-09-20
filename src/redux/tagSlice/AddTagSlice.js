import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  addTagData: [],
  statusAddTag: "",
  isErrorAddTag: null,
  isLoadingAddTag: false,
  ///////////////////////////////
  addTagDataPatentFinder: [],
  statusAddTagPatentFinder: "",
  isErrorAddTagPatentFinder: null,
  isLoadingAddTagPatentFinder: false,
  ////////////////////////////////////////
  addTagDataPracticeIq: [],
  statusAddTagPracticeIq: "",
  isErrorAddTagPracticeIq: null,
  isLoadingAddTagPracticeIq: false,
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
////////////////////////////////
export const fetchAddTagPatentFinder = createAsyncThunk(
  "tagPatentFinder/addTagPatentFinder",
  async ({ clinicId, Inactive }, { rejectWithValue }) => {
    // console.log("clinicId,Inactive", clinicId, Inactive);
    // Bseurl/api/clinic/GetTags/{clinicid]
    try {
      const { data } = await axiosInstance.get(
        `/api/Revenue/GetTags/${clinicId}/${Inactive}`
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
export const fetchAddTagPracticeIQ = createAsyncThunk(
  "tagPracticeIQ/addTagPracticeIQ",
  async ({ clinicId, Inactive }, { rejectWithValue }) => {
    // console.log("clinicId,Inactive", clinicId, Inactive);
    // https://api.dentalbookingonline.com/api/clinic/GetTags/{clinicid}
    try {
      const { data } = await axiosInstance.get(
        `/api/clinic/GetTags/${clinicId}`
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
    resetData: () => initialState,
  },
  extraReducers: {
    //////////////////////////////////
    // fetchAddTag
    [fetchAddTag.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.addTagData = payload.data;
      } else {
        state.addTagData = [];
      }
      state.isLoadingAddTag = false;
      state.statusAddTag = "Success";
      state.isErrorAddTag = null;
    },
    [fetchAddTag.pending]: (state) => {
      state.isLoadingAddTag = true;
      state.statusAddTag = "";
      state.isErrorAddTag = null;
      state.addTagData = [];
    },
    [fetchAddTag.rejected]: (state, { payload }) => {
      state.isLoadingAddTag = false;
      state.isErrorAddTag = payload;
      state.statusAddTag = "Rejected";
      state.addTagData = [];
    },

    //////////////////////////////////
    // fetchAddTagPatentFinder
    [fetchAddTagPatentFinder.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.addTagDataPatentFinder = payload.data;
      } else {
        state.addTagDataPatentFinder = [];
      }
      state.isLoadingAddTagPatentFinder = false;
      state.statusAddTagPatentFinder = "Success";
      state.isErrorAddTagPatentFinder = null;
    },
    [fetchAddTagPatentFinder.pending]: (state) => {
      state.isLoadingAddTagPatentFinder = true;
      state.statusAddTagPatentFinder = "";
      state.isErrorAddTagPatentFinder = null;
      state.addTagDataPatentFinder = [];
    },
    [fetchAddTagPatentFinder.rejected]: (state, { payload }) => {
      state.isLoadingAddTagPatentFinder = false;
      state.isErrorAddTagPatentFinder = payload;
      state.statusAddTagPatentFinder = "Rejected";
      state.addTagDataPatentFinder = [];
    },

    //////////////////////////////////
    // fetchAddTagPracticeIQ
    [fetchAddTagPracticeIQ.fulfilled]: (state, { payload }) => {
      if (payload.status.isSuccess === true) {
        state.addTagDataPracticeIq = payload.data;
      } else {
        state.addTagDataPracticeIq = [];
      }
      state.isLoadingAddTagPracticeIq = false;
      state.statusAddTagPracticeIq = "Success";
      state.isErrorAddTagPracticeIq = null;
    },
    [fetchAddTagPracticeIQ.pending]: (state) => {
      state.isLoadingAddTagPracticeIq = true;
      state.statusAddTagPracticeIq = "";
      state.isErrorAddTagPracticeIq = null;
      state.addTagDataPracticeIq = [];
    },
    [fetchAddTagPracticeIQ.rejected]: (state, { payload }) => {
      state.isLoadingAddTagPracticeIq = false;
      state.isErrorAddTagPracticeIq = payload;
      state.statusAddTagPracticeIq = "Rejected";
      state.addTagDataPracticeIq = [];
    },
  },
});

export default addTagSlice.reducer;
