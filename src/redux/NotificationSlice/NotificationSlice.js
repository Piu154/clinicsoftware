import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  NotificationSend: [],

  isLoadingNotificationSend: false,
};

//baseurl/api/Notification/forms/{id}/reminder
export const sendNotification = createAsyncThunk(
  "NotificationSend/NotificationSendList",
  async (params, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post(
        `/api/Notification/forms/${params.id}/reminder`,
      );
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  },
);

const NotificationtSlice = createSlice({
  name: "Notification",
  initialState,
  reducers: {
    resetData(state, action) {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendNotification.fulfilled, (state, { payload }) => {
        // console.log("payload", payload);
        if (payload.status.isSuccess === true) {
          state.NotificationSend = payload.data;
        } else {
          state.NotificationSend = [];
        }
        state.isLoadingNotificationSend = false;
      })
      .addCase(sendNotification.pending, (state) => {
        state.NotificationSend = [];
        state.isLoadingNotificationSend = true;
      })
      .addCase(sendNotification.rejected, (state) => {
        state.NotificationSend = [];
        state.isLoadingNotificationSend = false;
      });
  },
});

export default NotificationtSlice.reducer;
export const { resetData } = NotificationtSlice.actions;
