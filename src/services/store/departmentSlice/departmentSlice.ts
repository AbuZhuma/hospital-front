import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  Department,
  SubDepartment,
  DepartmentState,
} from "@/services/types/departments";

import {
  getAllDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
  createSubDepartment,
  getSubDepartmentById,
  updateSubDepartment,
  deleteSubDepartment,
} from "./utils";

const initialState: DepartmentState = {
  departments: null,
  selectedSubDepartment: null,
  loading: false,
  error: null,
};

const departmentSlice = createSlice({
  name: "department",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllDepartments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        getAllDepartments.fulfilled,
        (state, action: PayloadAction<Department[]>) => {
          state.loading = false;
          state.departments = action.payload;
        }
      )
      .addCase(getAllDepartments.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Ошибка при загрузке отделений";
      });

    builder
      .addCase(createDepartment.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        createDepartment.fulfilled,
        (state, action: PayloadAction<Department>) => {
          state.loading = false;
          if (state.departments) {
            state.departments.push(action.payload);
          } else {
            state.departments = [action.payload];
          }
        }
      )
      .addCase(createDepartment.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Ошибка при создании отделения";
      });

    builder
      .addCase(updateDepartment.fulfilled, (state, action) => {
        if (state.departments) {
          const index = state.departments.findIndex(
            (d) => d.id === action.payload.id
          );
          if (index !== -1) state.departments[index] = action.payload;
        }
      });

    builder
      .addCase(deleteDepartment.fulfilled, (state, action) => {
        if (state.departments) {
          state.departments = state.departments.filter(
            (d) => d.id !== action.payload.id
          );
        }
      });

    builder
      .addCase(getSubDepartmentById.fulfilled, (state, action) => {
        state.selectedSubDepartment = action.payload;
      });

    builder
      .addCase(createSubDepartment.fulfilled, (state, action) => {
        const sub = action.payload;
        const dep = state.departments?.find(
          (d) => d.id === sub.department_id
        );
        if (dep) {
          dep.subDepartments = dep.subDepartments
            ? [...dep.subDepartments, sub]
            : [sub];
        }
      });

    builder
      .addCase(updateSubDepartment.fulfilled, (state, action) => {
        const updated = action.payload;
        const dep = state.departments?.find(
          (d) => d.id === updated.department_id
        );
        if (dep && dep.subDepartments) {
          const index = dep.subDepartments.findIndex(
            (s) => s.id === updated.id
          );
          if (index !== -1) dep.subDepartments[index] = updated;
        }
      });

    builder
      .addCase(deleteSubDepartment.fulfilled, (state, action) => {
        const deleted = action.payload;
        const dep = state.departments?.find(
          (d) => d.id === deleted.department_id
        );
        if (dep && dep.subDepartments) {
          dep.subDepartments = dep.subDepartments.filter(
            (s) => s.id !== deleted.id
          );
        }
      });
  },
});

export default departmentSlice.reducer;
