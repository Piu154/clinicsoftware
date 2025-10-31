import { createAction, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../helper/axiosInstance/axiosInstance";

const initialState = {
  doctorDashboardData: [],
  statusDocotrDashboard: "",
  isErrorDocotrDashboard: null,
  isLoadingDocotrDashboard: false,
  /////////////////////////
  PatientDetailsTxAcceptData: [],
  statusPatientDetailsTxAccept: "",
  isErrorPatientDetailsTxAccept: null,
  isLoadingPatientDetailsTxAccept: false,
  //////////////////////////
  PatientDetailsPtAcceptData: [],
  statusPatientDetailsPtAcceptData: "",
  isErrorPatientDetailsPtAcceptData: null,
  isLoadingPatientDetailsPtAcceptData: false,
  ///////////////////////////
  sameDayTreatmentData: [],
  statussameDayTreatmentData: "",
  isErrorsameDayTreatmentData: null,
  isLoadingsameDayTreatmentData: false,
};
///////////////////////////
export const fetchsameDayTreatment = createAsyncThunk(
  "sameDayTreatment/sameDayTreatmentList",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/get-samedaytreatment/66?2025-10-01&2025-10-31

    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/get-samedaytreatment/${params.inputFields}?${params.startDate}&${params.endDate}`
      );
      // console.log('data----->', data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

///////////////////////////
export const fetchPatientDetailsPtAccept = createAsyncThunk(
  "PatientDetailsPtAccept/PatientDetailsPtAcceptList",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //https://api.dentalbookingonline.com/api/Doctor/GetAllPtAcceptData/{clinicId}/{startDate}/{endDate}

    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetAllPtAcceptData/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log('data----->', data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);
////////////////////////
export const fetchPatientDetailsTxAccept = createAsyncThunk(
  "PatientDetailsTxAccept/PatientDetailsTxAcceptList",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    //
    //api.dentalbookingonline.com/api/Doctor/GetAllTreatmentAcceptanceData/{clinicId}/{startDate}…
    https: try {
      const { data } = await axiosInstance.get(
        `/api/Doctor/GetAllTreatmentAcceptanceData/${params.inputFields}/${params.startDate}/${params.endDate}`
      );
      // console.log('data----->', data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

/////////////////////////////

export const fetchDoctorDashboard = createAsyncThunk(
  "doctorDashboard/doctorDashboardList",
  async (params, { rejectWithValue }) => {
    // console.log('params-------->', params);
    // https://api.dentalbookingonline.com/api/Practice/Get-ProvEnterPriseReports?startdate=2024-11-01&enddate=2024-12-20
    try {
      const { data } = await axiosInstance.get(
        `/api/Report/Get-ProvEnterPriseReports?startdate=${params.startDate}&enddate=${params.endDate}`
      );
      // console.log('data----->', data);
      return data;
    } catch (error) {
      return rejectWithValue("data Not Found");
    }
  }
);

const doctorDashboardtSlice = createSlice({
  name: "doctorDashboardList",
  initialState,

  extraReducers: (builder) => {
    builder
      .addCase(fetchDoctorDashboard.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.doctorDashboardData = payload.data;
        } else {
          state.doctorDashboardData = [];
        }
        state.isLoadingDocotrDashboard = false;
        state.statusDocotrDashboard = "Success";
        state.isErrorDocotrDashboard = false;
      })
      .addCase(fetchDoctorDashboard.pending, (state) => {
        state.doctorDashboardData = [];
        state.isLoadingDocotrDashboard = true;
        state.statusDocotrDashboard = "";
        state.isErrorDocotrDashboard = false;
      })
      .addCase(fetchDoctorDashboard.rejected, (state) => {
        state.doctorDashboardData = [];
        state.isLoadingDocotrDashboard = false;
        state.isErrorDocotrDashboard = true;
        state.statusDocotrDashboard = "Rejected";
      });
    ////////////////////////////
    builder
      .addCase(fetchPatientDetailsTxAccept.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.PatientDetailsTxAcceptData = payload.data;
        } else {
          state.PatientDetailsTxAcceptData = [];
        }
        state.isLoadingPatientDetailsTxAccept = false;
        state.statusPatientDetailsTxAccept = "Success";
        state.isErrorPatientDetailsTxAccept = false;
      })
      .addCase(fetchPatientDetailsTxAccept.pending, (state) => {
        state.PatientDetailsTxAcceptData = [];
        state.isLoadingPatientDetailsTxAccept = true;
        state.statusPatientDetailsTxAccept = "";
        state.isErrorPatientDetailsTxAccept = false;
      })
      .addCase(fetchPatientDetailsTxAccept.rejected, (state) => {
        state.PatientDetailsTxAcceptData = [];
        state.isLoadingPatientDetailsTxAccept = false;
        state.isErrorPatientDetailsTxAccept = true;
        state.statusPatientDetailsTxAccept = "Rejected";
      });
    /////////////////////////////////
    builder
      .addCase(fetchPatientDetailsPtAccept.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.PatientDetailsPtAcceptData = payload.data;
        } else {
          state.PatientDetailsPtAcceptData = [];
        }
        state.isLoadingPatientDetailsPtAcceptData = false;
        state.statusPatientDetailsPtAcceptData = "Success";
        state.isErrorPatientDetailsPtAcceptData = false;
      })
      .addCase(fetchPatientDetailsPtAccept.pending, (state) => {
        state.PatientDetailsPtAcceptData = [];
        state.isLoadingPatientDetailsPtAcceptData = true;
        state.statusPatientDetailsPtAcceptData = "";
        state.isErrorPatientDetailsPtAcceptData = false;
      })
      .addCase(fetchPatientDetailsPtAccept.rejected, (state) => {
        state.PatientDetailsPtAcceptData = [];
        state.isLoadingPatientDetailsPtAcceptData = false;
        state.isErrorPatientDetailsPtAcceptData = true;
        state.statusPatientDetailsPtAcceptData = "Rejected";
      });
    ///////////////////////////////
    builder
      .addCase(fetchsameDayTreatment.fulfilled, (state, { payload }) => {
        if (payload.status.isSuccess === true) {
          state.sameDayTreatmentData = payload.data;
        } else {
          state.sameDayTreatmentData = [];
        }
        state.isLoadingsameDayTreatmentData = false;
        state.statussameDayTreatmentData = "Success";
        state.isErrorsameDayTreatmentData = false;
      })
      .addCase(fetchsameDayTreatment.pending, (state) => {
        state.sameDayTreatmentData = [];
        state.isLoadingsameDayTreatmentData = true;
        state.statussameDayTreatmentData = "";
        state.isErrorsameDayTreatmentData = false;
      })
      .addCase(fetchsameDayTreatment.rejected, (state) => {
        state.sameDayTreatmentData = [];
        state.isLoadingsameDayTreatmentData = false;
        state.isErrorsameDayTreatmentData = true;
        state.statussameDayTreatmentData = "Rejected";
      });
  },
});

export default doctorDashboardtSlice.reducer;
