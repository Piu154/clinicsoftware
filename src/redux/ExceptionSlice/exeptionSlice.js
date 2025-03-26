import { createAction, createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axiosInstance from '../../helper/axiosInstance/axiosInstance';

const initialState = {
  exceptionData: [],
  exceptionStatus: '',
  exceptionError: null,
  isLoadingException: false,
};

// https://api.dentalbookingonline.com/api/User/post-Feexceptionlogs?ex={exception}

export const fetchException = createAsyncThunk(
  'exception/exceptionList',
  async (values, { rejectWithValue }) => {
    try {
      const data = await axiosInstance.post(
        '/api/User/post-Feexceptionlogs',
        values
      );
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const exceptionSlice = createSlice({
  name: 'exceptionList',
  initialState,

  extraReducers: (builder) => {
    builder
      .addCase(fetchException.fulfilled, (state, { payload }) => {
        console.log('payload', payload);
        //   if (payload.status.isSuccess === true) {
        //     state.exceptionData = payload.data;
        //   } else {
        //     state.exceptionData = [];
        //   }
        state.isLoadingException = false;
        state.exceptionStatus = 'Success';
        state.exceptionError = false;
      })
      .addCase(fetchException.pending, (state) => {
        state.exceptionData = [];
        state.isLoadingException = true;
        state.exceptionStatus = '';
        state.exceptionError = false;
      })
      .addCase(fetchException.rejected, (state) => {
        state.exceptionData = [];
        state.isLoadingException = false;
        state.exceptionError = true;
        state.exceptionStatus = 'Rejected';
      });
  },
});

export default exceptionSlice.reducer;
