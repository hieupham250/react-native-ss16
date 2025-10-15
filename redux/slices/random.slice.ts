import { createSlice } from "@reduxjs/toolkit";

const initialState: { numbers: number[] } = {
  numbers: [],
};

const randomSlice = createSlice({
  name: "random",
  initialState,
  reducers: {
    random(state, action) {
      state.numbers.push(action.payload);
    },
  },
  extraReducers(builder) {},
});

export default randomSlice.reducer;

export const { random } = randomSlice.actions;
