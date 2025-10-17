import { PatientsApi } from "@/services/api/patientsApi";
import {
  LoginPatientDto,
  Patient,
  PatientAuthResponse,
  RegisterPatientDto,
  UserState
} from "@/services/types/patients";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const registerUser = createAsyncThunk<
  PatientAuthResponse,
  RegisterPatientDto,
  { rejectValue: string }
>("user/register", async (payload, { rejectWithValue }) => {
  try {
    const res = await PatientsApi.register(payload);
    localStorage.setItem("accessToken", res.data.accessToken);
    localStorage.setItem("refreshToken", res.data.refreshToken);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка регистрации");
  }
});

export const loginUser = createAsyncThunk<
  PatientAuthResponse,
  LoginPatientDto,
  { rejectValue: string }
>("user/login", async (payload, { rejectWithValue }) => {
  try {
    const res = await PatientsApi.login(payload);
    localStorage.setItem("accessToken", res.data.accessToken);
    localStorage.setItem("refreshToken", res.data.refreshToken);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка входа");
  }
});

export const getMe = createAsyncThunk<
  Patient,
  void,
  { rejectValue: string; state: { user: UserState } }
>("user/me", async (_, { getState, rejectWithValue }) => {
  try {
    const res = await PatientsApi.getMe();
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка получения данных пользователя");
  }
});

export const refreshTokens = createAsyncThunk(
  "user/refresh",
  async (_, { getState, rejectWithValue }) => {
    try {
      const state = getState() as { user: UserState };
      const refreshToken = state.user.refreshToken || localStorage.getItem("refreshToken");
      if (!refreshToken) {
        return rejectWithValue("Нет refresh токена");
      }
      const res = await PatientsApi.refresh(refreshToken);
      localStorage.setItem("accessToken", res.data.accessToken);
      localStorage.setItem("refreshToken", res.data.refreshToken);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Ошибка обновления токенов");
    }
  }
);
