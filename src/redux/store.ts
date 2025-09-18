import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import counterReducer from "./counterSlice";
import randomReducer from "./randomSlice";


export const store = configureStore({
  reducer: {
    user: userReducer,counter: counterReducer,random: randomReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
