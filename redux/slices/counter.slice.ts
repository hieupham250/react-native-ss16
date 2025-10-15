import { createSlice } from "@reduxjs/toolkit";

const initialState: { value: number } = {
  value: 0,
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increase(state) {
      state.value += 1;
    },

    decrease(state) {
      state.value -= 1;
    },
  },
  extraReducers(builder) {},
});

export default counterSlice.reducer;

export const { decrease, increase } = counterSlice.actions;
