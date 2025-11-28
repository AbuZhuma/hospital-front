import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AppointmentState, Appointment, DayAvailability } from "@/services/types/booking";
import {
  addAnamnez,
  bookAppointment,
  deleteAppointment,
  editAppointment,
  getAppointmentsById,
  getAppointmentsByService,
  getAvailability,
  rescheduleAppointment,
  searchAllAppointments,
  searchAppointments
} from "./utils";
import { SubService } from "@/services/types/services";

const initialState: AppointmentState = {
  appointments: null,
  availability: null,
  searchResult: null,
  selected: null,
  service_id: null,
  sub_services: null,
  choosed_sub_services: [],
  loading: false,
  error: null
};

const appointmentSlice = createSlice({
  name: "appointment",
  initialState,
  reducers: {
    setServiceId(state, action: PayloadAction<{ service_id: number; sub_services: SubService[] }>) {
      state.service_id = action.payload.service_id;
      state.sub_services = action.payload.sub_services;
    },
    setChoosed(state, action: PayloadAction<SubService[]>) {
      state.choosed_sub_services = action.payload;
    },
    clear(state) {
      state.appointments = null;
      state.availability = null;
      state.service_id = null;
      state.error = null;
    },
    setResults(state, action: PayloadAction<Appointment[] | null>) {
      state.searchResult = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAppointmentsByService.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        getAppointmentsByService.fulfilled,
        (state, action: PayloadAction<Appointment[]>) => {
          state.appointments = action.payload;
          state.loading = false;
        }
      )
      .addCase(getAppointmentsByService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка";
      })
      .addCase(bookAppointment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(bookAppointment.fulfilled, (state, action: PayloadAction<Appointment>) => {
        if (!state.appointments) state.appointments = [];
        state.appointments.push(action.payload);
        state.choosed_sub_services = [];
        state.service_id = null;
        state.availability = null;
        state.loading = false;
      })
      .addCase(bookAppointment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка";
      })

      .addCase(addAnamnez.fulfilled, (state, action: PayloadAction<Appointment>) => {
        if (!state.appointments) return;
        const index = state.appointments.findIndex(
          (a) => a.appointment_id === action.payload.appointment_id
        );
        if (index !== -1) state.appointments[index] = action.payload;
      })

      .addCase(rescheduleAppointment.fulfilled, (state, action: PayloadAction<Appointment>) => {
        if (!state.appointments) return;
        const index = state.appointments.findIndex(
          (a) => a.appointment_id === action.payload.appointment_id
        );
        if (index !== -1) state.appointments[index] = action.payload;
      })

      .addCase(deleteAppointment.fulfilled, (state, action: PayloadAction<number>) => {
        if (!state.appointments) return;
        state.appointments = state.appointments.filter((a) => a.appointment_id !== action.payload);
      })

      .addCase(getAvailability.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAvailability.fulfilled, (state, action: PayloadAction<DayAvailability[]>) => {
        state.availability = action.payload;
        state.loading = false;
      })
      .addCase(getAvailability.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка";
      })

      .addCase(editAppointment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editAppointment.fulfilled, (state, action: PayloadAction<Appointment>) => {
        state.loading = false;
        if (!state.appointments) return;
        const index = state.appointments.findIndex(
          (a) => a.appointment_id === action.payload.appointment_id
        );
        if (index !== -1) state.appointments[index] = action.payload;
      })
      .addCase(editAppointment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при редактировании";
      })

      .addCase(getAppointmentsById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAppointmentsById.fulfilled, (state, action: PayloadAction<Appointment>) => {
        state.loading = false;
        state.selected = action.payload;
      })
      .addCase(getAppointmentsById.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Ошибка при получении записи";
      })

      .addCase(searchAppointments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchAppointments.fulfilled, (state, action: PayloadAction<Appointment[]>) => {
        state.loading = false;
        state.searchResult = action.payload;
      })
      .addCase(searchAppointments.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Ошибка при поиске";
      })
      .addCase(searchAllAppointments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchAllAppointments.fulfilled, (state, action: PayloadAction<Appointment[]>) => {
        state.loading = false;
        state.searchResult = action.payload;
      })
      .addCase(searchAllAppointments.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Ошибка при поиске";
      });
  }
});

export const { setServiceId, clear, setChoosed, setResults } = appointmentSlice.actions;
export default appointmentSlice.reducer;
