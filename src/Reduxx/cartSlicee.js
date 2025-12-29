// import { createSlice } from "@reduxjs/toolkit";

// const cartSlice = createSlice({
//   name: "cart",
//   initialState: {
//     items: []
//   },
//   reducers: {
//     addToCart: (state, action) => {
//       const item = state.items.find(
//         i => i.id === action.payload.id
//       );

//       if (item) {
//         item.quantity += 1;
//       } else {
//         state.items.push({
//           ...action.payload,
//           quantity: 1
//         });
//       }
//     },

//     increaseQty: (state, action) => {
//       const item = state.items.find(i => i.id === action.payload);
//       if (item) item.quantity += 1;
//     },

//     decreaseQty: (state, action) => {
//       const item = state.items.find(i => i.id === action.payload);
//       if (item && item.quantity > 1) item.quantity -= 1;
//     },

//     removeItem: (state, action) => {
//       state.items = state.items.filter(
//         i => i.id !== action.payload
//       );
//     }
//   }
// });

// export const {
//   addToCart,
//   increaseQty,
//   decreaseQty,
//   removeItem
// } = cartSlice.actions;

// export default cartSlice.reducer;



import { createSlice } from "@reduxjs/toolkit";

// GET FROM LOCAL STORAGE (SAFE WAY)

const savedItems = localStorage.getItem("cart")
  ? JSON.parse(localStorage.getItem("cart"))
  : [];

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: savedItems
  },
  reducers: {

    addToCart: (state, action) => {

      //action.paload={prod}
      const item = state.items.find(
        i => i.id === action.payload.id
      );

      if (item) {
        item.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1
        });
      }

      // UPDATE LOCAL STORAGE
      localStorage.setItem("cart", JSON.stringify(state.items));
    },

    increaseQty: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        item.quantity += 1;
      }

      localStorage.setItem("cart", JSON.stringify(state.items));
    },

    decreaseQty: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }

      localStorage.setItem("cart", JSON.stringify(state.items));
    },

    removeItem: (state, action) => {
      state.items = state.items.filter(
        i => i.id !== action.payload
      );

      localStorage.setItem("cart", JSON.stringify(state.items));
    },

    clearCart: (state) => {
      state.items = [];
    }


  }
});

export const {
  addToCart,
  increaseQty,
  decreaseQty,
  removeItem,
   clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
