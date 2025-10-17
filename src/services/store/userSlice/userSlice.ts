import { createSlice, PayloadAction, isPending, isRejected, isFulfilled } from "@reduxjs/toolkit";
import { PatientAuthResponse, Patient, UserState } from "@/services/types/patients";
import { setAuthToken } from "@/services/api/axiosInstance";
import { getMe, loginUser, refreshTokens, registerUser } from "./utils";

const initialState: UserState = {
  user: null,
  accessToken: typeof window !== "undefined" ? localStorage.getItem("accessToken") : null,
  refreshToken: typeof window !== "undefined" ? localStorage.getItem("refreshToken") : null,
  loading: false,
  error: null
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      setAuthToken(null);
    },
    setUserAppointments(state, action) {
      if (state.user) {
        state.user.appointments = action.payload;
      }
    }
  },
  extraReducers: (builder) => {
    const handleAuthSuccess = (
      state: UserState,
      action: PayloadAction<PatientAuthResponse | { accessToken: string; refreshToken: string }>
    ) => {
      if ("patient" in action.payload) {
        state.user = action.payload.patient;
      }
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.error = null;
      setAuthToken(action.payload.accessToken);
    };

    builder
      .addCase(registerUser.fulfilled, handleAuthSuccess)
      .addCase(loginUser.fulfilled, handleAuthSuccess)
      .addCase(refreshTokens.fulfilled, handleAuthSuccess)
      .addCase(getMe.fulfilled, (state, action: PayloadAction<Patient>) => {
        state.user = action.payload;
        state.error = null;
      })
      .addMatcher(isPending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addMatcher(isRejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || action.error.message || "Ошибка";
      })
      .addMatcher(isFulfilled, (state) => {
        state.loading = false;
      });
  }
});

export const { logout, setUserAppointments } = userSlice.actions;
export default userSlice.reducer;

export const selectIsSigned = (state: { user: UserState }) =>
  !!state.user.accessToken && !!state.user.user;
