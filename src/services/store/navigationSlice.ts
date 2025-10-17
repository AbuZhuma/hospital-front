import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isOpen: false,
  active: 0
};

const navigationSlice = createSlice({
  name: "nav",
  initialState,
  reducers: {
    setOpen: (state, action) => {
      state.isOpen = action.payload;
    },
    setActive: (state, action) => {
      state.active = action.payload;
    }
  }
});

export const { setOpen, setActive } = navigationSlice.actions;
export default navigationSlice.reducer;
