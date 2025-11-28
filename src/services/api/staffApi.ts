import axiosInstance from "./axiosInstance";
import {
  Staff,
  CreateStaffDto,
  UpdateStaffDto,
  LoginStaffDto,
  StaffLoginResponse,
  RefreshStaffDto,
  StaffRefhreshResponse
} from "../types/staff";

export const StaffApi = {
  createSuper: (data: Omit<CreateStaffDto, "role">) =>
    axiosInstance.post<Staff>("/staff/create-super", data),

  login: (data: LoginStaffDto) => axiosInstance.post<StaffLoginResponse>("/staff/login", data),

  refresh: (data: RefreshStaffDto) =>
    axiosInstance.post<StaffRefhreshResponse>("/staff/refresh", data),

  getMe: () => axiosInstance.get<Staff>("/staff/me"),

  getAll: () => axiosInstance.get<Staff[]>("/staff"),
  getOne: (staffId: number) => axiosInstance.get<Staff>(`/staff/${staffId}`),
  create: (data: FormData) =>
    axiosInstance.post<Staff>("/staff", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  update: (staffId: number, data: UpdateStaffDto) =>
    axiosInstance.patch<Staff>(`/staff/${staffId}`, data),
  delete: (staffId: number) => axiosInstance.delete<Staff>(`/staff/${staffId}`)
};
