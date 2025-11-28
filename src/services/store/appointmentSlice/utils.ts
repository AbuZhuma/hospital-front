import { BookingApi } from "@/services/api/bookingApi";
import {
  Appointment,
  BookAppointmentDto,
  AnamnezDto,
  RescheduleDto,
  DeleteBookingDto,
  AvailabilityParams,
  DayAvailability,
  EditAppointentDto
} from "@/services/types/booking";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getAppointmentsByService = createAsyncThunk<
  Appointment[],
  { serviceId: number; isExtra?: boolean; fromDate?: string; toDate?: string },
  { rejectValue: string }
>(
  "appointment/getByService",
  async (params, { rejectWithValue }) => {
    try {
      const res = await BookingApi.getByService(params);
      return res.data;
    } catch (err: any) {
      return rejectWithValue(
        err.response?.data?.message || "Ошибка загрузки записей"
      );
    }
  }
);

export const getAppointmentsById = createAsyncThunk<
  Appointment,
  { appointmentId: number },
  { rejectValue: string }
>("appointment/getById", async (params, { rejectWithValue }) => {
  try {
    const res = await BookingApi.getById(params);
    console.log(res, params);

    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка загрузки записей");
  }
});

export const searchAppointments = createAsyncThunk<
  Appointment[],
  { appointmentId: number },
  { rejectValue: string }
>("appointment/searchAppointment", async (params, { rejectWithValue }) => {
  try {
    const res = await BookingApi.getById(params);
    console.log(res, params);

    return [res.data];
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка загрузки записей");
  }
});

export const bookAppointment = createAsyncThunk<
  Appointment,
  BookAppointmentDto,
  { rejectValue: string }
>("appointment/book", async (data, { rejectWithValue }) => {
  try {
    const res = await BookingApi.book(data);
    console.log(res);

    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка бронирования");
  }
});

export const editAppointment = createAsyncThunk<
  Appointment,
  EditAppointentDto,
  { rejectValue: string }
>("appointment/edit", async (data, { rejectWithValue }) => {
  try {
    const res = await BookingApi.edit(data);
    console.log(res);

    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка при изменении записи");
  }
});

export const addAnamnez = createAsyncThunk<Appointment, AnamnezDto, { rejectValue: string }>(
  "appointment/addAnamnez",
  async (data, { rejectWithValue }) => {
    try {
      const res = await BookingApi.addAnamnez(data);
      console.log(res);

      return res.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data?.message || "Ошибка добавления анамнеза");
    }
  }
);

export const rescheduleAppointment = createAsyncThunk<
  Appointment,
  RescheduleDto,
  { rejectValue: string }
>("appointment/reschedule", async (data, { rejectWithValue }) => {
  try {
    const res = await BookingApi.reschedule(data);
    console.log(res);

    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка переноса записи");
  }
});

export const deleteAppointment = createAsyncThunk<
  number,
  DeleteBookingDto,
  { rejectValue: string }
>("appointment/delete", async (data, { rejectWithValue }) => {
  try {
    await BookingApi.deleteBooking(data);
    return data.appointmentId;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка удаления записи");
  }
});

export const getAvailability = createAsyncThunk<
  DayAvailability[],
  AvailabilityParams,
  { rejectValue: string }
>("appointment/getAvailability", async (params, { rejectWithValue }) => {
  try {
    const res = await BookingApi.getAvailability(params);
    console.log(res);
    
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка получения доступных слотов");
  }
});

export const searchAllAppointments = createAsyncThunk<
  Appointment[],
  { query: string },
  { rejectValue: string }
>("appointment/searchAllAppointments", async (params, { rejectWithValue }) => {
  try {
    const res = await BookingApi.searchAll(params);
    console.log(res);
    
    return res.data;
  } catch (err: any) {
    return rejectWithValue(err.response?.data?.message || "Ошибка поиска записей");
  }
});
