


// src/Reduxx/serviceSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedService: null,
};

const serviceSlice = createSlice({
  name: "service",
  initialState,
  reducers: {
    selectService: (state, action) => {
      state.selectedService = action.payload;
    },
    clearService: (state) => {
      state.selectedService = null;
    },
  },
});

export const { selectService, clearService } = serviceSlice.actions;
export default serviceSlice.reducer;
