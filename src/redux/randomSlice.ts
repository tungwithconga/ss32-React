import { createSlice } from "@reduxjs/toolkit";

export interface RandomState {
  numbers: number[];
}

const initialState: RandomState = {
  numbers: [],
};

const randomSlice = createSlice({
  name: "random",
  initialState,
  reducers: {
    generateRandom: (state) => {
      const newNumber = Math.floor(Math.random() * 100); 
      state.numbers.push(newNumber);
    },
  },
});

export const { generateRandom } = randomSlice.actions;
export default randomSlice.reducer;
