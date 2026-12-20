import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: []
};

const buildCartItemId = (item) => `${item.id}_${item.memory}`;

const matchesCartItem = (item, targetId) =>
  item.cartItemId === targetId || item.id === targetId;

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const cartItemId = item.cartItemId || buildCartItemId(item);
      const existing = state.items.find((i) => i.cartItemId === cartItemId);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...item, cartItemId, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      const targetId = action.payload;
      state.items = state.items.filter((i) => !matchesCartItem(i, targetId));
    },
    increaseQuantity: (state, action) => {
      const targetId = action.payload;
      const existing = state.items.find((i) => matchesCartItem(i, targetId));
      if (existing) {
        existing.quantity += 1;
      }
    },
    decreaseQuantity: (state, action) => {
      const targetId = action.payload;
      const existing = state.items.find((i) => matchesCartItem(i, targetId));
      if (existing) {
        if (existing.quantity > 1) {
          existing.quantity -= 1;
        } else {
          state.items = state.items.filter((i) => !matchesCartItem(i, targetId));
        }
      }
    },
    clearCart: (state) => {
      state.items = [];
    }
  }
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;
