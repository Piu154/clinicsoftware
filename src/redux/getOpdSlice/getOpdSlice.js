// import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
// import axiosInstance from '../../helper/axiosInstance/axiosInstance';

// const initialState = {
//   getOpd: [],
//   isOpdLoading: false,
//   isError: null,
//   status: '',
// };
// export const fetchOpd = createAsyncThunk(
//   'schedulars/schedule',
//   async (newParams, { rejectWithValue }) => {
//     console.log('newParams1111', newParams);
//     try {
//       const { data } = await axiosInstance.get(
//         //   https://api.dentalbookingonline.com/api/Appointment/get-opdsched?id=66&startDate=2024-10-16
//         `/api/Appointment/get-opdsched?ClinicId=${newParams.inputFields}&startDate=${newParams.currentDate}`
//       );
//       console.log('data1111 :>> ', data);
//       return data;
//     } catch (error) {
//       return rejectWithValue('data Not Found');
//     }
//   }
// );

// const opdSlice = createSlice({
//   name: 'getOpd',
//   initialState,
//   extraReducers: {
//     [fetchOpd.fulfilled]: (state, { payload }) => {
//       console.log('payload111-------:>> ', payload);
//       // if (payload.status.isSuccess === true) {
//       //   state.getOpd = payload.data;
//       // } else {
//       //   state.getOpd = [];
//       // }
//       state.isOpdLoading = false;
//       state.status = 'Success';
//       state.isError = null;
//     },
//     [fetchOpd.pending]: (state, { payload }) => {
//       state.getOpd = [];
//       state.isOpdLoading = true;
//       state.status = 'request';
//       state.isError = null;
//     },
//   },
// });

// export default opdSlice.reducer;
