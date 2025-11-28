import axiosInstance from "./axiosInstance";
import {
  AvailabilityParams,
  BookAppointmentDto,
  AnamnezDto,
  RescheduleDto,
  DeleteBookingDto,
  Appointment,
  DayAvailability,
  EditAppointentDto
} from "../types/booking";

export const BookingApi = {
  getAvailability: (params: AvailabilityParams) =>
    axiosInstance.get<DayAvailability[]>("/booking/availability", { params }),

  book: (data: BookAppointmentDto) => axiosInstance.post<Appointment>("/booking/book", data),

  edit: (data: EditAppointentDto) =>
    axiosInstance.patch<Appointment>("/booking/update-details", data),
  addAnamnez: (data: AnamnezDto) => axiosInstance.patch<Appointment>("/booking/anamnez", data),

  reschedule: (data: RescheduleDto) =>
    axiosInstance.patch<Appointment>("/booking/reschedule", data),

  deleteBooking: (data: DeleteBookingDto) => axiosInstance.delete("/booking/delete", { data }),

  getByService: (params: { serviceId: number; isExtra?: boolean; date?: string }) =>
    axiosInstance.get<Appointment[]>("/booking/by-service", { params }),

  getById: (params: { appointmentId: number }) =>
    axiosInstance.get<Appointment>(`/booking/one/${params.appointmentId}`),

  search: (params: { appointmentId: number }) =>
    axiosInstance.get<Appointment>(`/booking/one/${params.appointmentId}`),
  searchAll: (params: { query: string }) =>
    axiosInstance.get<Appointment[]>("/booking/search", { params }),
};
