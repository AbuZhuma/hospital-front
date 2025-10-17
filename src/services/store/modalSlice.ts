import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ModalPropsMap, ModalState } from "../types/modal";

const initialState: ModalState = {
  isOpen: false,
  type: null,
  props: {}
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openModal<K extends keyof ModalPropsMap>(
      state: ModalState,
      action: PayloadAction<{ type: K; props?: ModalPropsMap[K] }>
    ) {
      state.isOpen = true;
      state.type = action.payload.type;
      state.props = action.payload.props;
    },
    closeModal(state: ModalState) {
      state.isOpen = false;
      state.type = null;
      state.props = {};
    }
  }
});

export const { openModal, closeModal } = modalSlice.actions;
export default modalSlice.reducer;
