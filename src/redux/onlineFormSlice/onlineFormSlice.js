import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  formDwnld: null,
  formDwnldLoading: false,
  formDwnldmessage: "",
  formDwnldisError: null,
};

// GET: /api/clinic/DownloadFile/{id}
export const fetchFormDwnld = createAsyncThunk(
  "formDwnld/fetchFormDwnld",
  async (id, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `/api/clinic/DownloadFile/${id}`,
        { responseType: "blob" }
      );

      // pull filename from Content-Disposition if the API sends one
      const disposition = response.headers?.["content-disposition"];
      const filenameMatch = disposition?.match(/filename="?([^"]+)"?/);

      return {
        blob: response.data,
        filename: filenameMatch?.[1] || null,
        contentType: response.headers?.["content-type"] || "application/octet-stream",
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data || error.message || "Something went wrong",
      );
    }
  },
);
const formDwnldSlice = createSlice({
  name: "formDwnld",
  initialState,

  reducers: {
    clearFormDwnld: (state) => {
      state.formDwnld = null;
      state.formDwnldLoading = false;
      state.formDwnldmessage = "";
      state.formDwnldisError = null;
    },
  },

  extraReducers: (builder) => {
    builder

      // Pending
      .addCase(fetchFormDwnld.pending, (state) => {
        state.formDwnldLoading = true;
        state.formDwnldmessage = "";
        state.formDwnldisError = null;
      })

      // Success
      .addCase(fetchFormDwnld.fulfilled, (state, action) => {
        state.formDwnldLoading = false;
        state.formDwnld = action.payload;
        state.formDwnldmessage = "Success";
        state.formDwnldisError = null;
      })

      // Error
      .addCase(fetchFormDwnld.rejected, (state, action) => {
        state.formDwnldLoading = false;
        state.formDwnld = null;
        state.formDwnldmessage = "";
        state.formDwnldisError = action.payload || "Failed to download file";
      });
  },
});

export const { clearFormDwnld } = formDwnldSlice.actions;

export default formDwnldSlice.reducer;
