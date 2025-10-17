import axiosInstance from "./axiosInstance";
import {
  RegisterPatientDto,
  LoginPatientDto,
  Patient,
  PatientAuthResponse,
  UpdatePatientDto
} from "../types/patients";

export const PatientsApi = {
  register: (data: RegisterPatientDto) =>
    axiosInstance.post<PatientAuthResponse>("/patients/register", data),

  login: (data: LoginPatientDto) =>
    axiosInstance.post<PatientAuthResponse>("/patients/login", data),

  refresh: (refreshToken: string) =>
    axiosInstance.post<{ accessToken: string; refreshToken: string }>("/patients/refresh", {
      refreshToken
    }),

  getMe: () => axiosInstance.get<Patient>("/patients/me"),

  updateMe: (data: UpdatePatientDto) => axiosInstance.patch<Patient>("/patients/me", data),

  getAll: () => axiosInstance.get<Patient[]>("/patients"),

  updateOne: (data: UpdatePatientDto, id: number) =>
    axiosInstance.patch<Patient>(`/patients/${id}`, data),

  getOne: (id: number) => axiosInstance.get<Patient>(`/patients/${id}`)
};
