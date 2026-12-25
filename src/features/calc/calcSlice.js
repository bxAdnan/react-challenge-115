import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  value: 0,
};

const calcSlice = createSlice({
  name: "calc",
  initialState,
  reducers: {
    add: (state, action) => {
      state.value += Number(action.payload) || 0;
    },
    subtract: (state, action) => {
      state.value -= Number(action.payload) || 0;
    },
    multiply: (state, action) => {
      state.value *= Number(action.payload) || 0;
    },
    divide: (state, action) => {
      const divisor = Number(action.payload);
      if (divisor !== 0 && !Number.isNaN(divisor)) {
        state.value /= divisor;
      }
    },
    reset: (state) => {
      state.value = 0;
    },
  },
});

export const { add, subtract, multiply, divide, reset } = calcSlice.actions;
export default calcSlice.reducer;
