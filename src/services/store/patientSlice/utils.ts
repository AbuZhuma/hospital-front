import { PatientsApi } from "@/services/api/patientsApi";
import { Patient, UpdatePatientDto } from "@/services/types/patients";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getAllPatients = createAsyncThunk<Patient[], void, { rejectValue: string }>(
  "patient/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await PatientsApi.getAll();
      return res.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Ошибка при получении списка пациентов"
      );
    }
  }
);
export const getOnePatient = createAsyncThunk<Patient, { id: number }, { rejectValue: string }>(
  "patient/getOne",
  async ({ id }, { rejectWithValue }) => {
    try {
      const res = await PatientsApi.getOne(id);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Ошибка при получении списка пациентов"
      );
    }
  }
);

export const updateOnePatient = createAsyncThunk<
  Patient,
  { id: number; updates: UpdatePatientDto },
  { rejectValue: string }
>("patients/updateOne", async ({ id, updates }, { rejectWithValue }) => {
  try {
    const res = await PatientsApi.updateOne(updates, id);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка при обновлении пациента");
  }
});
