import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  operatories: [],
  isLoadingOperatories: false,
  statusOperatories: "",
  isErrorOperatories: null,
  ////////////////////
  operatoriesClinic: [],
  isLoadingOperatoriesClinic: false,
  statusOperatoriesClinic: "",
  isErrorOperatoriesClinic: null,
  ////////////////////////
  operatoriesSchedular: [],
  isLoadingOperatoriesSchedular: false,
  statusOperatoriesSchedular: "",
  isErrorOperatoriesSchedular: null,
  ////////////////////
  providers: [],
  isLoadingProvider: false,
  statusProvider: "",
  isErrorProvider: null,
  ////////////////////
  providersClinic: [],
  isLoadingProviderClinic: false,
  statusProviderClinic: "",
  isErrorProviderClinic: null,
  /////////////////////
  providersSchedular: [],
  isLoadingProviderSchedular: false,
  statusProviderSchedular: "",
  isErrorProviderSchedular: null,
  /////////////////////
  appointmentSlots: [],
  isLoading: false,
  isError: null,
  status: "",
  operatoriesDefaultTrue: false,
  // operatoriesDefaultFalse: false,
  providersDefaultTrue: false,
  // providersDefaultFalse: false,
  /////////////////
  PostApptNote: [],
  isLoadingPostApptNote: false,
  statusPostApptNote: "",
  isErrorPostApptNote: null,
};
// http Post -  Baseurl/api/Scheduler/PostApptNote/{Id}   -- id = Appointment Id
// Body :
// {
// "Note":"Note on appointment."
// }
export const sendPostApptNote = createAsyncThunk(
  "PostApptNote/PostApptNoteList",
  async (id, { rejectWithValue }) => {
    // console.log('id', id)
    try {
      const { data } = await axiosInstance.get(
        `api/Scheduler/PostApptNote/${id}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
////////////////////
export const fetchOperatories = createAsyncThunk(
  "operatories/operatoriesList",
  async (id, { rejectWithValue }) => {
    // console.log('id', id)
    try {
      const { data } = await axiosInstance.get(
        `api/Clinic/get-operatories?id=${id}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
export const fetchOperatoriesforClinic = createAsyncThunk(
  "operatoriesClinic/operatoriesListClinic",
  async (id, { rejectWithValue }) => {
    // console.log('id', id)
    try {
      const { data } = await axiosInstance.get(
        `api/Appointment/get-operatories?id=${id}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
export const fetchOperatoriesSchedular = createAsyncThunk(
  "operatoriesSchedular/operatoriesListSchedular",
  async (id, { rejectWithValue }) => {
    // console.log('id', id)
    try {
      const { data } = await axiosInstance.get(
        `api/Scheduler/get-operatories?id=${id}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
export const fetchProviders = createAsyncThunk(
  "providers/providersList",
  async (id, { rejectWithValue }) => {
    // console.log('id', id);
    try {
      const { data } = await axiosInstance.get(
        `api/Clinic/get-providers?id=${id}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
export const fetchProvidersClinic = createAsyncThunk(
  "providersClinic/providersListClinic",
  async (id, { rejectWithValue }) => {
    // console.log('id', id);
    try {
      const { data } = await axiosInstance.get(
        `api/Appointment/get-providers?id=${id}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
export const fetchProvidersSchedular = createAsyncThunk(
  "providersSchedular/providersListSchedular",
  async (id, { rejectWithValue }) => {
    // console.log('id', id);
    try {
      const { data } = await axiosInstance.get(
        `api/Scheduler/get-providers?id=${id}`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
export const fetchDefaultOperatorTrue = createAsyncThunk(
  "providers/DefaultOperatorTrue",
  async (items, { rejectWithValue }) => {
    // console.log("items", items)
    try {
      const { data } = await axiosInstance.post(
        `api/Clinic/update-operatories?operatoryId=${items.dentalOperatoryId}&ClinicId=${items.clinicId}&Default=true`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
export const fetchDefaultOperatorFalse = createAsyncThunk(
  "providers/DefaultOperatorFalse",
  async (items, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(
        `api/Clinic/update-operatories?operatoryId=${items.dentalOperatoryId}&ClinicId=${items.clinicId}&Default=false`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

export const fetchDefaultProviderTrue = createAsyncThunk(
  "providers/DefaultProviderTrue",
  async (items, { rejectWithValue }) => {
    // console.log("items", items)
    try {
      const { data } = await axiosInstance.post(
        `api/Clinic/update-providers?providerId=${items.dentalProviderId}&ClinicId=${items.clinicId}&Default=true`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);
export const fetchDefaultProviderFalse = createAsyncThunk(
  "providers/DefaultProviderFalse",
  async (items, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(
        `api/Clinic/update-providers?providerId=${items.dentalProviderId}&ClinicId=${items.clinicId}&Default=false`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("Data Not Found");
    }
  },
);

const operatoriesSlice = createSlice({
  name: "operatoriesList",
  initialState,
  extraReducers: {
    [fetchOperatories.fulfilled]: (state, { payload }) => {
      // console.log("payload", payload);
      if (Array.isArray(payload)) {
        state.operatories = payload;
      } else {
        state.operatories = [];
      }
      state.isLoadingOperatories = false;
      state.statusOperatories = "Success";
      state.isErrorOperatories = null;
    },
    [fetchOperatories.pending]: (state, { payload }) => {
      state.operatories = [];
      state.isLoadingOperatories = true;
      state.statusOperatories = "";
      state.isErrorOperatories = null;
    },
    [fetchOperatories.rejected]: (state, { payload }) => {
      state.operatories = [];
      state.isLoadingOperatories = false;
      state.isErrorOperatories = payload;
      state.statusOperatories = "failed";
    },
    /////////////////////////////////////
    [fetchOperatoriesforClinic.fulfilled]: (state, { payload }) => {
      if (Array.isArray(payload)) {
        state.operatoriesClinic = payload;
      } else {
        state.operatoriesClinic = [];
      }
      state.isLoadingOperatoriesClinic = false;
      state.statusOperatoriesClinic = "Success";
      state.isErrorOperatoriesClinic = null;
    },
    [fetchOperatoriesforClinic.pending]: (state, { payload }) => {
      state.operatoriesClinic = [];
      state.isLoadingOperatoriesClinic = true;
      state.statusOperatoriesClinic = "";
      state.isErrorOperatoriesClinic = null;
    },
    [fetchOperatoriesforClinic.rejected]: (state, { payload }) => {
      state.operatoriesClinic = [];
      state.isLoadingOperatoriesClinic = false;
      state.isErrorOperatoriesClinic = payload;
      state.statusOperatoriesClinic = "failed";
    },
    ///////////////////////////////////////////
    [fetchOperatoriesSchedular.fulfilled]: (state, { payload }) => {
      if (Array.isArray(payload)) {
        state.operatoriesSchedular = payload;
      } else {
        state.operatoriesSchedular = [];
      }
      state.isLoadingOperatoriesSchedular = false;
      state.statusOperatoriesSchedular = "Success";
      state.isErrorOperatoriesSchedular = null;
    },
    [fetchOperatoriesSchedular.pending]: (state, { payload }) => {
      state.operatoriesSchedular = [];
      state.isLoadingOperatoriesSchedular = true;
      state.statusOperatoriesSchedular = "";
      state.isErrorOperatoriesSchedular = null;
    },
    [fetchOperatoriesSchedular.rejected]: (state, { payload }) => {
      state.operatoriesSchedular = [];
      state.isLoadingOperatoriesSchedular = false;
      state.isErrorOperatoriesSchedular = payload;
      state.statusOperatoriesSchedular = "failed";
    },

    //////////////////////////////////////
    [fetchProviders.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.providers = [];
      } else {
        state.providers = payload;
      }
      state.isLoadingProvider = false;
      state.statusProvider = "Success";
      state.isErrorProvider = null;
    },
    [fetchProviders.pending]: (state, { payload }) => {
      state.providers = [];
      state.isLoadingProvider = true;
      state.statusProvider = "";
      state.isErrorProvider = null;
    },
    [fetchProviders.rejected]: (state, { payload }) => {
      state.providers = [];
      state.isLoadingProvider = false;
      state.isErrorProvider = payload;
      state.statusProvider = "failed";
    },
    ///////////////////////////////////////////
    [fetchProvidersClinic.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.providersClinic = [];
      } else {
        state.providersClinic = payload;
      }
      state.isLoadingProviderClinic = false;
      state.statusProviderClinic = "Success";
      state.isErrorProviderClinic = null;
    },
    [fetchProvidersClinic.pending]: (state, { payload }) => {
      state.providersClinic = [];
      state.isLoadingProviderClinic = true;
      state.statusProviderClinic = "";
      state.isErrorProviderClinic = null;
    },
    [fetchProvidersClinic.rejected]: (state, { payload }) => {
      state.providersClinic = [];
      state.isLoadingProviderClinic = false;
      state.isErrorProviderClinic = payload;
      state.statusProviderClinic = "failed";
    },
    ////////////////////////////////////////
    [fetchProvidersSchedular.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.providersSchedular = [];
      } else {
        state.providersSchedular = payload;
      }
      state.isLoadingProviderSchedular = false;
      state.statusProviderSchedular = "Success";
      state.isErrorProviderSchedular = null;
    },
    [fetchProvidersSchedular.pending]: (state, { payload }) => {
      state.providersSchedular = [];
      state.isLoadingProviderSchedular = true;
      state.statusProviderSchedular = "";
      state.isErrorProviderSchedular = null;
    },
    [fetchProvidersSchedular.rejected]: (state, { payload }) => {
      state.providersSchedular = [];
      state.isLoadingProviderSchedular = false;
      state.isErrorProviderSchedular = payload;
      state.statusProviderSchedular = "failed";
    },

    ///////////////////////////////
    // fetchDefaultOperatorTrue
    [fetchDefaultOperatorTrue.fulfilled]: (state, { payload }) => {
      state.operatoriesDefaultTrue = true;
    },
    [fetchDefaultOperatorTrue.pending]: (state, { payload }) => {
      state.operatoriesDefaultTrue = false;
    },
    [fetchDefaultOperatorTrue.rejected]: (state, { payload }) => {
      state.operatoriesDefaultTrue = false;
    },

    [fetchDefaultOperatorFalse.fulfilled]: (state, { payload }) => {
      state.operatoriesDefaultTrue = false;
    },
    [fetchDefaultOperatorFalse.pending]: (state, { payload }) => {
      state.operatoriesDefaultTrue = false;
    },
    [fetchDefaultOperatorFalse.rejected]: (state, { payload }) => {
      state.operatoriesDefaultTrue = false;
    },
    // fetchDefaultProviderTrue
    [fetchDefaultProviderTrue.fulfilled]: (state, { payload }) => {
      state.providersDefaultTrue = true;
    },
    [fetchDefaultProviderTrue.pending]: (state, { payload }) => {
      state.providersDefaultTrue = false;
    },
    [fetchDefaultProviderTrue.rejected]: (state, { payload }) => {
      state.providersDefaultTrue = false;
    },

    [fetchDefaultProviderFalse.fulfilled]: (state, { payload }) => {
      state.providersDefaultFalse = true;
    },
    [fetchDefaultProviderFalse.pending]: (state, { payload }) => {
      state.providersDefaultFalse = false;
    },
    [fetchDefaultProviderFalse.rejected]: (state, { payload }) => {
      state.providersDefaultFalse = false;
    },
    ///////////////////////////
    [sendPostApptNote.fulfilled]: (state, { payload }) => {
      if (payload.isSuccess === false) {
        state.PostApptNote = [];
      } else {
        state.PostApptNote = payload;
      }
      state.isLoadingPostApptNote = false;
      state.statusPostApptNote = "Success";
      state.isErrorPostApptNote = null;
    },
    [sendPostApptNote.pending]: (state, { payload }) => {
      state.PostApptNote = [];
      state.isLoadingPostApptNote = true;
      state.statusPostApptNote = "";
      state.isErrorPostApptNote = null;
    },
    [sendPostApptNote.rejected]: (state, { payload }) => {
      state.PostApptNote = [];
      state.isLoadingPostApptNote = false;
      state.isErrorPostApptNote = payload;
      state.statusPostApptNote = "failed";
    },
  },
});

// export const { updateUser } = usersSlice.actions;

export default operatoriesSlice.reducer;
