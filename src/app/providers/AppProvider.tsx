"use client";

import { ReactNode } from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import CustomModalWindow from "@/shared/ui/dynamicUi/customModalWIndow/CustomModalWIndow";

export default function AppProvider({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      {children}
      <CustomModalWindow />
    </Provider>
  );
}
