// import { createSlice } from "@reduxjs/toolkit";

/* ---------- Load from localStorage ---------- */
// const savedBookings = JSON.parse(localStorage.getItem("bookings")) || [];

// const bookingSlice = createSlice({
//   name: "booking",
//   initialState: {
//     bookings: savedBookings,
//   },
//   reducers: {
//     addBooking: (state, action) => {
//       state.bookings.push(action.payload);

//       /* save to localStorage */
//       localStorage.setItem(
//         "bookings",
//         JSON.stringify(state.bookings)
//       );
//     },

//     clearBookings: (state) => {
//       state.bookings = [];
//       localStorage.removeItem("bookings");
//     },
//   },
// });

// export const { addBooking, clearBookings } = bookingSlice.actions;
// export default bookingSlice.reducer;


import { createSlice } from "@reduxjs/toolkit";

const savedBookings = JSON.parse(localStorage.getItem("bookings")) || [];

const bookingSlice = createSlice({
  name: "booking",
  initialState: {
    bookings: savedBookings,
  },
  reducers: {
    addBooking: (state, action) => {
      state.bookings.push(action.payload);
      localStorage.setItem("bookings", JSON.stringify(state.bookings));
    },

    removeBooking: (state, action) => {
      state.bookings = state.bookings.filter(
        (item) => item.id !== action.payload
      );
      localStorage.setItem("bookings", JSON.stringify(state.bookings));
    },

    clearBookings: (state) => {
      state.bookings = [];
      localStorage.removeItem("bookings");
    },
  },
});

export const { addBooking, removeBooking, clearBookings } =
  bookingSlice.actions;

export default bookingSlice.reducer;
