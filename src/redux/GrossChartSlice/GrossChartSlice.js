// import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
// import axiosInstance from '../../helper/axiosInstance/axiosInstance';

// const initialState = {
//   grossChartData: [],
//   isLoadingGrossChartData: false,
//   isError: null,
//   status: '',
// };

// export const fetchGrossChart = createAsyncThunk(
//   'GrossChart/GrossChartList',
//   async (params, { rejectWithValue }) => {
//     console.log('GrosschartParams :>> ', params);
//     try {
//       const { data } = await axiosInstance.get(
//         `api/Dashboard/providers/66/grossgraph/2024-08-05/2024-08-05`
//       );
//       console.log('GrossChartdata :>> ', data);
//       return data;
//     } catch (error) {
//       return rejectWithValue('Data Not Found');
//     }
//   }
// );

// const GrossChartSlice = createSlice({
//   name: 'GrossChartList',
//   initialState,
//   extraReducers: {
//     [fetchGrossChart.fulfilled]: (state, { payload }) => {
//       console.log('GrossChartPayload :>> ', payload);
//       // if (payload.status.isSuccess === true) {
//       //   state.productionLeaderData = payload.data;
//       // } else {
//       //   state.productionLeaderData = [];
//       // }
//       state.isLoadingGrossChartData = false;
//       state.status = 'Success';
//       state.isError = null;
//     },
//     [fetchGrossChart.pending]: (state, { payload }) => {
//       state.isLoadingGrossChartData = true;
//       state.status = '';
//       state.isError = null;
//       state.grossChartData = [];
//     },
//     [fetchGrossChart.rejected]: (state, { payload }) => {
//       state.isLoadingGrossChartData = false;
//       state.isError = payload;
//       state.status = 'Rejected';
//       state.grossChartData = [];
//     },
//   },
// });

// export default GrossChartSlice.reducer;
