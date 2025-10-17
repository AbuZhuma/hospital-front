import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createHistoryNode } from "../../shared/helpers/order";

const initialState = {
  title: "Выберите вид услуги",
  tab: "service",
  history: createHistoryNode("service")
};

export const orderTitles: { [key: string]: string } = {
  service: "Выберите вид услуги",
  date: "Выберите дату и время"
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    setTab(state, action: PayloadAction<string>) {
      state.history = createHistoryNode(action.payload, state.history);
      state.tab = action.payload;
      state.title = orderTitles[action.payload];
    },
    goBack(state) {
      if (state.history?.prev) {
        state.history = state.history.prev;
        state.tab = state.history.val;
        state.title = orderTitles[state.history.val];
      }
    }
  }
});

export const { setTab, goBack } = orderSlice.actions;
export default orderSlice.reducer;
