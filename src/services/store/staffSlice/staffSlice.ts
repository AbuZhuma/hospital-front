import { createSlice, PayloadAction, isPending, isRejected, isFulfilled } from "@reduxjs/toolkit";
import {
  getAllStaff,
  getOneStaff,
  createStaff,
  updateStaff,
  deleteStaff,
  loginStaff,
  getMeStaff,
  refreshStaffTokens
} from "./utils";
import { Staff, StaffLoginResponse, StaffState } from "@/services/types/staff";
import { setAuthToken } from "@/services/api/axiosInstance";

const initialState: StaffState = {
  staff: null,
  selectedStaff: null,
  user: null,
  accessToken: typeof window !== "undefined" ? localStorage.getItem("staffAccessToken") : null,
  refreshToken: typeof window !== "undefined" ? localStorage.getItem("staffRefreshToken") : null,
  loading: false,
  error: null
};

const staffSlice = createSlice({
  name: "staff",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      localStorage.removeItem("staffAccessToken");
      localStorage.removeItem("staffRefreshToken");
      setAuthToken(null);
    }
  },
  extraReducers: (builder) => {
    const handleAuthSuccess = (
      state: StaffState,
      action: PayloadAction<StaffLoginResponse | { accessToken: string; refreshToken: string }>
    ) => {
      if ("staff" in action.payload) {
        state.user = action.payload.staff;
      }
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;

      localStorage.setItem("staffAccessToken", action.payload.accessToken);
      localStorage.setItem("staffRefreshToken", action.payload.refreshToken);

      setAuthToken(action.payload.accessToken);
      state.error = null;
    };

    builder
      .addCase(loginStaff.fulfilled, handleAuthSuccess)
      .addCase(refreshStaffTokens.fulfilled, handleAuthSuccess)

      .addCase(refreshStaffTokens.rejected, (state) => {
        state.loading = false;
        state.error = "no access";
        state.user = null;
        state.accessToken = null;
        state.refreshToken = null;
        localStorage.removeItem("staffAccessToken");
        localStorage.removeItem("staffRefreshToken");
        setAuthToken(null);
      })

      .addCase(getMeStaff.fulfilled, (state, action: PayloadAction<Staff>) => {
        state.user = action.payload;
        state.error = null;
      })
      .addCase(getAllStaff.fulfilled, (state, action: PayloadAction<Staff[]>) => {
        state.loading = false;
        state.staff = action.payload;
      })
      .addCase(getOneStaff.fulfilled, (state, action: PayloadAction<Staff>) => {
        state.loading = false;
        state.selectedStaff = action.payload;
      })
      .addCase(createStaff.fulfilled, (state, action: PayloadAction<Staff>) => {
        state.loading = false;
        if (state.staff) {
          state.staff.push(action.payload);
        } else {
          state.staff = [action.payload];
        }
      })
      .addCase(updateStaff.fulfilled, (state, action: PayloadAction<Staff>) => {
        state.loading = false;
        if (state.staff) {
          const index = state.staff.findIndex((s) => s.staff_id === action.payload.staff_id);
          if (index !== -1) state.staff[index] = action.payload;
        }
      })
      .addCase(deleteStaff.fulfilled, (state, action: PayloadAction<Staff>) => {
        state.loading = false;
        if (state.staff) {
          state.staff = state.staff.filter((s) => s.staff_id !== action.payload.staff_id);
        }
      })

      .addMatcher(isPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(isRejected, (state, action) => {
        state.loading = false;
        const errorMessage = (action.payload as string) || action.error?.message || "Ошибка";
        state.error = errorMessage;
      })
      .addMatcher(isFulfilled, (state) => {
        state.loading = false;
      });
  }
});

export const { logout } = staffSlice.actions;
export default staffSlice.reducer;

export const selectIsStaffSigned = (state: { staff: StaffState }) =>
  !!state.staff.accessToken && !!state.staff.user;
