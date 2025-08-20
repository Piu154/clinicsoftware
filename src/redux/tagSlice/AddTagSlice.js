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
    // Bseurl/api/clinic/GetTags/{clinicid]
    try {
      const { data } = await axiosInstance.get(
        `/api/Practice/GetTags/${clinicId}/${Inactive}`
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
        console.log("payload", payload);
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
  extraReducers: (builder) => {
    builder
      .addCase(fetchAddTagPatentFinder.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.addTagDataPatentFinder = payload.data;
        } else {
          state.addTagDataPatentFinder = [];
        }
        state.isLoadingAddTagPatentFinder = false;
        state.statusAddTagPatentFinder = "Success";
        state.isErrorAddTagPatentFinder = false;
      })
      .addCase(fetchAddTagPatentFinder.pending, (state) => {
        state.addTagDataPatentFinder = [];
        state.isLoadingAddTagPatentFinder = true;
        state.statusAddTagPatentFinder = "";
        state.isErrorAddTagPatentFinder = false;
      })
      .addCase(fetchAddTagPatentFinder.rejected, (state) => {
        state.addTagDataPatentFinder = [];
        state.isLoadingAddTagPatentFinder = false;
        state.isErrorAddTagPatentFinder = true;
        state.statusAddTagPatentFinder = "Rejected";
      });
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAddTagPracticeIQ.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.addTagDataPracticeIq = payload.data;
        } else {
          state.addTagDataPracticeIq = [];
        }
        state.isLoadingAddTagPracticeIq = false;
        state.statusAddTagPracticeIq = "Success";
        state.isErrorAddTagPracticeIq = false;
      })
      .addCase(fetchAddTagPracticeIQ.pending, (state) => {
        state.addTagDataPracticeIq = [];
        state.isLoadingAddTagPracticeIq = true;
        state.statusAddTagPracticeIq = "";
        state.isErrorAddTagPracticeIq = false;
      })
      .addCase(fetchAddTagPracticeIQ.rejected, (state) => {
        state.addTagDataPracticeIq = [];
        state.isLoadingAddTagPracticeIq = false;
        state.isErrorAddTagPracticeIq = true;
        state.statusAddTagPracticeIq = "Rejected";
      });
  },
});

export default addTagSlice.reducer;
