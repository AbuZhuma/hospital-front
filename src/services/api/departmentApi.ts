import axiosInstance from "./axiosInstance";
import {
  Department,
  CreateDepartmentDto,
  UpdateDepartmentDto,
  SubDepartment,
  CreateSubDepartmentDto,
  UpdateSubDepartmentDto,
} from "../types/departments";

export const DepartmentApi = {
  getAll: () => axiosInstance.get<Department[]>("/department"),

  create: (data: CreateDepartmentDto) =>
    axiosInstance.post<Department>("/department", data),

  update: (id: number, data: UpdateDepartmentDto) =>
    axiosInstance.patch<Department>(`/department/${id}`, data),

  delete: (id: number) => axiosInstance.delete(`/department/${id}`),
};

export const SubDepartmentApi = {
  getOne: (id: number) =>
    axiosInstance.get<SubDepartment>(`/department/subdepartment/${id}`),

  create: (data: FormData) =>
    axiosInstance.post<SubDepartment>("/department/subdepartment", data, {
      headers: { "Content-Type": "multipart/form-data" }
    }),

  update: (id: number, data: UpdateSubDepartmentDto) =>     
    axiosInstance.patch<SubDepartment>(`/department/subdepartment/${id}`, data),

  delete: (id: number) => axiosInstance.delete(`/department/subdepartment/${id}`),
};
