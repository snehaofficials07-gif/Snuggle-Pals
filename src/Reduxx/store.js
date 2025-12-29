import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlicee";
import serviceReducer from "./serviceSlice";
import bookingReducer from "./bookingSlice";
import wishlistReducer from "./wishlistSlice"



export const store = configureStore({
  reducer: {
    cart: cartReducer,
    service: serviceReducer,
    booking: bookingReducer,
    wishlist: wishlistReducer

   
  }
});


