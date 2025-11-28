import orderReducer from "@/services/store/orderSlice";
import modalReducer from "@/services/store/modalSlice";
import userReducer from "@/services/store/userSlice/userSlice";
import navReducer from "@/services/store/navigationSlice";
import appointmentsReducer from "@/services/store/appointmentSlice/appointmentSlice";
import staffReducer from "@/services/store/staffSlice/staffSlice";
import serviceReducer from "@/services/store/serviceSlice/serviceSlice";
import patientsReducer from "@/services/store/patientSlice/patientSlice";
import newsReducer from "@/services/store/newSlice/newsSlice";
import departmentReducer from "@/services/store/departmentSlice/departmentSlice";

import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";

export const store = configureStore({
  reducer: {
    order: orderReducer,
    modal: modalReducer,
    nav: navReducer,
    user: userReducer,
    service: serviceReducer,
    appointments: appointmentsReducer,
    staff: staffReducer,
    patients: patientsReducer,
    news: newsReducer,
    department: departmentReducer
  }
});

setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
