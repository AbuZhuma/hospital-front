import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { createHistoryNode } from "../helpers/order";

const initialState = {
  title: "Выберите вид услуги",
  tab: "service",
  history: createHistoryNode("service")
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    setTitle(state, action: PayloadAction<string>) {
      state.title = action.payload;
    },
    setTab(state, action: PayloadAction<string>) {
      state.history = createHistoryNode(action.payload, state.history);
      state.tab = action.payload;
    },
    goBack(state) {
      if (state.history?.prev) {
        state.history = state.history.prev;
        state.tab = state.history.val;
      }
    }
  }
});

export const { setTitle, setTab, goBack } = orderSlice.actions;
export default orderSlice.reducer;
