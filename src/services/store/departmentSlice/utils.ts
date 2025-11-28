import { createAsyncThunk } from "@reduxjs/toolkit";
import { DepartmentApi, SubDepartmentApi } from "@/services/api/departmentApi";
import {
  Department,
  CreateDepartmentDto,
  UpdateDepartmentDto,
  SubDepartment,
  CreateSubDepartmentDto,
  UpdateSubDepartmentDto,
} from "@/services/types/departments";

export const getAllDepartments = createAsyncThunk<
  Department[],
  void,
  { rejectValue: string }
>("department/getAll", async (_, { rejectWithValue }) => {
  try {
    const res = await DepartmentApi.getAll();
    console.log(res);
    
    return res.data;
  } catch (err: any) {
    return rejectWithValue(
      err.response?.data?.message || "Ошибка при получении отделений"
    );
  }
});

export const createDepartment = createAsyncThunk<
  Department,
  CreateDepartmentDto,
  { rejectValue: string }
>("department/create", async (data, { rejectWithValue }) => {
  try {
    const res = await DepartmentApi.create(data);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(
      err.response?.data?.message || "Ошибка при создании отделения"
    );
  }
});

export const updateDepartment = createAsyncThunk<
  Department,
  { id: number; data: UpdateDepartmentDto },
  { rejectValue: string }
>("department/update", async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await DepartmentApi.update(id, data);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(
      err.response?.data?.message || "Ошибка при обновлении отделения"
    );
  }
});

export const deleteDepartment = createAsyncThunk<
  Department,
  number,
  { rejectValue: string }
>("department/delete", async (id, { rejectWithValue }) => {
  try {
    const res = await DepartmentApi.delete(id);
    console.log(res);
    
    return res.data;
  } catch (err: any) {
    return rejectWithValue(
      err.response?.data?.message || "Ошибка при удалении отделения"
    );
  }
});


export const getSubDepartmentById = createAsyncThunk<
  SubDepartment,
  { id: number },
  { rejectValue: string }
>("subDepartment/getOne", async ({ id }, { rejectWithValue }) => {
  try {
    const res = await SubDepartmentApi.getOne(id);
    console.log(res);
    
    return res.data;
  } catch (err: any) {
    return rejectWithValue(
      err.response?.data?.message || "Ошибка при получении под отделения"
    );
  }
});

export const createSubDepartment = createAsyncThunk<
  SubDepartment,
  FormData,
  { rejectValue: string }
>("subDepartment/create", async (formData, { rejectWithValue }) => {
  try {
    const res = await SubDepartmentApi.create(formData); 
    console.log(formData);          
    
    return res.data;
  } catch (err: any) {
      console.log(formData);
      
    return rejectWithValue(
      err.response?.data?.message || "Ошибка при создании под отделения"
    );
  }
});


export const updateSubDepartment = createAsyncThunk<
  SubDepartment,
  { id: number; data: UpdateSubDepartmentDto },
  { rejectValue: string }
>("subDepartment/update", async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await SubDepartmentApi.update(id, data);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка при обновлении под отделения");
  }
});


export const deleteSubDepartment = createAsyncThunk<
  SubDepartment,
  number,
  { rejectValue: string }
>("subDepartment/delete", async (id, { rejectWithValue }) => {
  try {
    const res = await SubDepartmentApi.delete(id);
    return res.data;
  } catch (err: any) {
    return rejectWithValue(
      err.response?.data?.message || "Ошибка при удалении под отделения"
    );
  }
});
