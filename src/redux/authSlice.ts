import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface User {
  email: string;
  password: string;
}

interface AuthState {
  registeredUser: User | null;
  autoFill: User | null;
}

const initialState: AuthState = {
  registeredUser: null,
  autoFill: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    register: (state, action: PayloadAction<User>) => {
      state.registeredUser = action.payload;
      state.autoFill = action.payload;
    },
    clearAutoFill: (state) => {
      state.autoFill = null;
    },
  },
});

export const { register, clearAutoFill } = authSlice.actions;
export default authSlice.reducer;
