import orderReducer from "@/shared/store/orderSlice";
import modalReducer from "@/shared/store/modalSlice";
import navReducer from "@/shared/store/navigationSlice";
import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import { api } from "@/shared/api/api";

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    order: orderReducer,
    modal: modalReducer,
    nav: navReducer
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(api.middleware)
});
setupListeners(store.dispatch);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
