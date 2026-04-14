import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isLoginOpen: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    openLogin: (state) => {
      state.isLoginOpen = true;
    },
    closeLogin: (state) => {
      state.isLoginOpen = false;
    },
  },
});

export const { openLogin, closeLogin } = authSlice.actions;
export default authSlice.reducer;