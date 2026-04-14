import { createSlice } from "@reduxjs/toolkit";

// 🔥 LocalStorage se load
const loadCart = () => {
  try {
    const data = localStorage.getItem("cartItems");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

// 🔥 Save to LocalStorage
const saveCart = (cartItems) => {
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
};

const initialState = {
  cartItems: loadCart(),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;

      const exist = state.cartItems.find(
        (x) => x.id === item.id
      );

      if (exist) {
        exist.quantity += 1;
      } else {
        state.cartItems.push({ ...item, quantity: 1 });
      }

      saveCart(state.cartItems);
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (x) => x.id !== action.payload
      );

      saveCart(state.cartItems);
    },

    increaseQty: (state, action) => {
      const item = state.cartItems.find(
        (x) => x.id === action.payload
      );
      if (item) item.quantity += 1;

      saveCart(state.cartItems);
    },

    decreaseQty: (state, action) => {
      const item = state.cartItems.find(
        (x) => x.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }

      saveCart(state.cartItems);
    },

    clearCart: (state) => {
      state.cartItems = [];
      saveCart(state.cartItems);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQty,
  decreaseQty,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;