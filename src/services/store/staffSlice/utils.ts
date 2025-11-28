import { createAsyncThunk } from "@reduxjs/toolkit";
import { StaffApi } from "@/services/api/staffApi";
import {
  Staff,
  CreateStaffDto,
  UpdateStaffDto,
  LoginStaffDto,
  StaffLoginResponse,
  RefreshStaffDto,
  StaffRefhreshResponse
} from "@/services/types/staff";

export const getAllStaff = createAsyncThunk<Staff[], void, { rejectValue: string }>(
  "staff/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await StaffApi.getAll();
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Ошибка при получении сотрудников");
    }
  }
);

export const getOneStaff = createAsyncThunk<Staff, number, { rejectValue: string }>(
  "staff/getOne",
  async (staffId, { rejectWithValue }) => {
    try {
      const res = await StaffApi.getOne(staffId);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Ошибка при получении сотрудника");
    }
  }
);

export const createStaff = createAsyncThunk<Staff, FormData, { rejectValue: string }>(
  "staff/create",
  async (formData, { rejectWithValue }) => {
    try {
      const res = await StaffApi.create(formData);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Ошибка при создании сотрудника"
      );
    }
  }
);

export const updateStaff = createAsyncThunk<
  Staff,
  { staffId: number; data: UpdateStaffDto },
  { rejectValue: string }
>("staff/update", async ({ staffId, data }, { rejectWithValue }) => {
  try {
    const res = await StaffApi.update(staffId, data);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка при обновлении сотрудника");
  }
});

export const deleteStaff = createAsyncThunk<Staff, number, { rejectValue: string }>(
  "staff/delete",
  async (staffId, { rejectWithValue }) => {
    try {
      const res = await StaffApi.delete(staffId);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Ошибка при удалении сотрудника");
    }
  }
);

export const loginStaff = createAsyncThunk<
  StaffLoginResponse,
  LoginStaffDto,
  { rejectValue: string }
>("staff/login", async (data, { rejectWithValue }) => {
  try {
    const res = await StaffApi.login(data);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка при входе");
  }
});

export const refreshStaffTokens = createAsyncThunk<
  StaffRefhreshResponse,
  RefreshStaffDto,
  { rejectValue: string }
>("staff/refreshTokens", async (data, { rejectWithValue }) => {
  try {
    const res = await StaffApi.refresh(data);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка при обновлении токенов");
  }
});

export const getMeStaff = createAsyncThunk<Staff, void, { rejectValue: string }>(
  "staff/getMe",
  async (_, { rejectWithValue }) => {
    try {
      const res = await StaffApi.getMe();
      return res.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Ошибка при получении данных сотрудника"
      );
    }
  }
);
