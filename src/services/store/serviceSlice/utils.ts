import { createAsyncThunk } from "@reduxjs/toolkit";
import { ServicesApi } from "@/services/api/servicesApi";
import {
  Service,
  SubService,
  CreateServiceDto,
  UpdateServiceDto,
  CreateSubServiceDto,
  UpdateSubServiceDto
} from "@/services/types/services";

export const getAllServices = createAsyncThunk<Service[], void, { rejectValue: string }>(
  "services/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await ServicesApi.getAll();
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Ошибка при получении списка услуг");
    }
  }
);

export const createService = createAsyncThunk<Service, CreateServiceDto, { rejectValue: string }>(
  "services/create",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await ServicesApi.create(payload);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Ошибка при создании услуги");
    }
  }
);

export const updateService = createAsyncThunk<
  Service,
  { serviceId: number; data: UpdateServiceDto },
  { rejectValue: string }
>("services/update", async ({ serviceId, data }, { rejectWithValue }) => {
  try {
    const res = await ServicesApi.update(serviceId, data);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка при обновлении услуги");
  }
});

export const deleteService = createAsyncThunk<Service, number, { rejectValue: string }>(
  "services/delete",
  async (serviceId, { rejectWithValue }) => {
    try {
      const res = await ServicesApi.delete(serviceId);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Ошибка при удалении услуги");
    }
  }
);

export const createSubservice = createAsyncThunk<
  SubService,
  { serviceId: number; data: CreateSubServiceDto },
  { rejectValue: string }
>("subservices/create", async ({ serviceId, data }, { rejectWithValue }) => {
  try {
    const res = await ServicesApi.createSubservice(serviceId, data);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка при создании подуслуги");
  }
});

export const updateSubservice = createAsyncThunk<
  SubService,
  { subId: number; data: UpdateSubServiceDto },
  { rejectValue: string }
>("subservices/update", async ({ subId, data }, { rejectWithValue }) => {
  try {
    const res = await ServicesApi.updateSubservice(subId, data);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка при обновлении подуслуги");
  }
});

export const deleteSubservice = createAsyncThunk<SubService, number, { rejectValue: string }>(
  "subservices/delete",
  async (subId, { rejectWithValue }) => {
    try {
      const res = await ServicesApi.deleteSubservice(subId);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Ошибка при удалении подуслуги");
    }
  }
);
