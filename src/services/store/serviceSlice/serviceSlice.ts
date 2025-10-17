import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  getAllServices,
  createService,
  updateService,
  deleteService,
  createSubservice,
  updateSubservice,
  deleteSubservice
} from "./utils";
import { Service, ServiceState } from "@/services/types/services";

const initialState: ServiceState = {
  services: null,
  loading: false,
  error: null
};

const serviceSlice = createSlice({
  name: "service",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllServices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllServices.fulfilled, (state, action: PayloadAction<Service[]>) => {
        state.loading = false;
        state.services = action.payload;
        state.error = null;
      })
      .addCase(getAllServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при загрузке услуг";
      });

    builder
      .addCase(createService.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createService.fulfilled, (state, action: PayloadAction<Service>) => {
        state.loading = false;
        if (state.services) {
          state.services.push(action.payload);
        } else {
          state.services = [action.payload];
        }
        state.error = null;
      })
      .addCase(createService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при создании услуги";
      });

    builder
      .addCase(updateService.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateService.fulfilled, (state, action: PayloadAction<Service>) => {
        state.loading = false;
        if (state.services) {
          const index = state.services.findIndex((s) => s.service_id === action.payload.service_id);
          if (index !== -1) {
            state.services[index] = action.payload;
          }
        }
        state.error = null;
      })
      .addCase(updateService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при обновлении услуги";
      });

    builder
      .addCase(deleteService.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteService.fulfilled, (state, action: PayloadAction<Service>) => {
        state.loading = false;
        if (state.services) {
          state.services = state.services.filter((s) => s.service_id !== action.payload.service_id);
        }
        state.error = null;
      })
      .addCase(deleteService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при удалении услуги";
      });

    builder
      .addCase(createSubservice.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createSubservice.fulfilled, (state, action) => {
        state.loading = false;
        const sub = action.payload;
        const parent = state.services?.find((s) => s.service_id === sub.service_id);
        if (parent) {
          parent.subServices.push(sub);
        }
        state.error = null;
      })
      .addCase(createSubservice.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при создании подуслуги";
      });

    builder
      .addCase(updateSubservice.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSubservice.fulfilled, (state, action) => {
        state.loading = false;
        const sub = action.payload;
        const parent = state.services?.find((s) => s.service_id === sub.service_id);
        if (parent) {
          const subIndex = parent.subServices.findIndex((ss) => ss.sub_id === sub.sub_id);
          if (subIndex !== -1) {
            parent.subServices[subIndex] = sub;
          }
        }
        state.error = null;
      })
      .addCase(updateSubservice.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при обновлении подуслуги";
      });

    builder
      .addCase(deleteSubservice.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteSubservice.fulfilled, (state, action) => {
        state.loading = false;
        const deletedSub = action.payload;
        const parent = state.services?.find((s) => s.service_id === deletedSub.service_id);
        if (parent) {
          parent.subServices = parent.subServices.filter((ss) => ss.sub_id !== deletedSub.sub_id);
        }
        state.error = null;
      })
      .addCase(deleteSubservice.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Ошибка при удалении подуслуги";
      });
  }
});

export default serviceSlice.reducer;
