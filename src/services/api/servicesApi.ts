import axiosInstance from "./axiosInstance";
import {
  Service,
  SubService,
  CreateServiceDto,
  UpdateServiceDto,
  CreateSubServiceDto,
  UpdateSubServiceDto
} from "../types/services";

export const ServicesApi = {
  getAll: () => axiosInstance.get<Service[]>("/services"),
  create: (data: CreateServiceDto) => axiosInstance.post<Service>("/services", data),
  update: (serviceId: number, data: UpdateServiceDto) =>
    axiosInstance.patch<Service>(`/services/${serviceId}`, data),
  delete: (serviceId: number) => axiosInstance.delete<Service>(`/services/${serviceId}`),

  createSubservice: (serviceId: number, data: CreateSubServiceDto) =>
    axiosInstance.post<SubService>(`/services/${serviceId}/subservices`, data),

  updateSubservice: (subId: number, data: UpdateSubServiceDto) =>
    axiosInstance.patch<SubService>(`/services/subservices/${subId}`, data),

  deleteSubservice: (subId: number) =>
    axiosInstance.delete<SubService>(`/services/subservices/${subId}`)
};
