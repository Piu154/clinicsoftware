import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  data: [],
  status: "",
  isError: null,
  isLoading: false,
  //////////////////////
  GetDuplicatecontactdata: [],
  GetDuplicatecontactstatus: "",
  GetDuplicatecontactisError: null,
  GetDuplicatecontactisLoading: false,
  ///////////////////////
  GetPatientByContactData: [],
  GetPatientByContactstatus: "",
  GetPatientByContactisError: null,
  GetPatientByContactisLoading: false,
};

//////////https://api.dentalbookingonline.com/Api/Patient/GetPatient/65/ByContact/abc123xyz
export const fetchGetPatientByContact = createAsyncThunk(
  "GetPatientByContactData/fetchPatientByContact",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/Api/Patient/GetPatient/${params.id}/ByContact/${params.contactId}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
//https://api.dentalbookingonline.com/Api/Patient/GetDuplicatecontact/66
export const fetchDuplicatecontact = createAsyncThunk(
  "GetDuplicatecontactdata/fetchDuplicatecontact",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/Api/Patient/GetDuplicatecontact/${params.id}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

///////////////////////////////////////

export const fetchGHLPatient = createAsyncThunk(
  "GHL/fetchGHLPatient",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(
        `/Api/Patient/searchpatient/${params.clinicid}/contactid/${params.id}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

export const clearGHLData = createAction("GHL/clearGHLData");

const GHLSlice = createSlice({
  name: "GHLList",
  initialState,
  reducers: {
    resetData(state) {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    // ── fetchGHLPatient ──────────────────────────────────────
    builder
      .addCase(fetchGHLPatient.fulfilled, (state, { payload }) => {
        state.data = payload.status.isSuccess ? payload.data : [];
        state.isLoading = false;
        state.status = "Success";
        state.isError = false;
      })
      .addCase(fetchGHLPatient.pending, (state) => {
        state.data = [];
        state.isLoading = true;
        state.status = "";
        state.isError = false;
      })
      .addCase(fetchGHLPatient.rejected, (state) => {
        state.data = [];
        state.isLoading = false;
        state.isError = true;
        state.status = "Rejected";
      })

      // ── fetchDuplicatecontact ────────────────────────────────
      .addCase(fetchDuplicatecontact.fulfilled, (state, { payload }) => {
        state.GetDuplicatecontactdata = payload.status.isSuccess
          ? payload.data
          : [];
        state.GetDuplicatecontactisLoading = false;
        state.GetDuplicatecontactstatus = "Success";
        state.GetDuplicatecontactisError = false;
      })
      .addCase(fetchDuplicatecontact.pending, (state) => {
        state.GetDuplicatecontactdata = [];
        state.GetDuplicatecontactisLoading = true;
        state.GetDuplicatecontactstatus = "";
        state.GetDuplicatecontactisError = false;
      })
      .addCase(fetchDuplicatecontact.rejected, (state) => {
        state.GetDuplicatecontactdata = [];
        state.GetDuplicatecontactisLoading = false;
        state.GetDuplicatecontactisError = true;
        state.GetDuplicatecontactstatus = "Rejected";
      })

      // ── fetchGetPatientByContact ─────────────────────────────
      .addCase(fetchGetPatientByContact.fulfilled, (state, { payload }) => {
        state.GetPatientByContactData = payload.status.isSuccess
          ? payload.data
          : [];
        state.GetPatientByContactisLoading = false;
        state.GetPatientByContactstatus = "Success";
        state.GetPatientByContactisError = false;
      })
      .addCase(fetchGetPatientByContact.pending, (state) => {
        state.GetPatientByContactData = [];
        state.GetPatientByContactisLoading = true;
        state.GetPatientByContactstatus = "";
        state.GetPatientByContactisError = false;
      })
      .addCase(fetchGetPatientByContact.rejected, (state) => {
        state.GetPatientByContactData = [];
        state.GetPatientByContactisLoading = false;
        state.GetPatientByContactisError = true;
        state.GetPatientByContactstatus = "Rejected";
      })

      // ── shared reset ─────────────────────────────────────────
      .addCase(clearGHLData, () => initialState);
  },
});

export default GHLSlice.reducer;
export const { resetData } = GHLSlice.actions;
