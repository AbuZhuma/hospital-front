import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PatientsApi } from "@/services/api/patientsApi";
import { Patient, PatientState } from "@/services/types/patients";
import { getAllPatients, updateOnePatient } from "./utils";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getOnePatient = createAsyncThunk<Patient, { id: number }, { rejectValue: string }>(
  "patient/getOne",
  async ({ id }, { rejectWithValue }) => {
    try {
      const res = await PatientsApi.getOne(id);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Ошибка при получении пациента");
    }
  }
);

const initialState: PatientState = {
  patients: [],
  loading: false,
  error: null
};

const patientSlice = createSlice({
  name: "patient",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllPatients.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllPatients.fulfilled, (state, action: PayloadAction<Patient[]>) => {
        state.loading = false;
        state.patients = action.payload;
        state.error = null;
      })
      .addCase(getAllPatients.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при загрузке пациентов";
      });

    builder
      .addCase(getOnePatient.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOnePatient.fulfilled, (state, action: PayloadAction<Patient>) => {
        state.loading = false;
        state.error = null;

        const index = state.patients.findIndex((p) => p.patient_id === action.payload.patient_id);
        if (index !== -1) {
          state.patients[index] = action.payload;
        } else {
          state.patients.push(action.payload);
        }
      })
      .addCase(getOnePatient.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при получении пациента";
      });

    builder
      .addCase(updateOnePatient.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOnePatient.fulfilled, (state, action: PayloadAction<Patient>) => {
        state.loading = false;
        state.error = null;

        const index = state.patients.findIndex((p) => p.patient_id === action.payload.patient_id);
        if (index !== -1) {
          state.patients[index] = action.payload;
        }
      })
      .addCase(updateOnePatient.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при обновлении пациента";
      });
  }
});

export default patientSlice.reducer;
