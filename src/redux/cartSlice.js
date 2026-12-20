import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  fetchCartApi,
  addToCartApi,
  updateCartItemQuantityApi,
  removeFromCartApi,
  clearCartApi
} from "../api/cartService";

const initialState = {
  items: [],
  levelUpEvent: null
};

export const fetchCart = createAsyncThunk("cart/fetchCart", async () => {
  return await fetchCartApi();
});

export const addToCart = createAsyncThunk("cart/addToCart", async (item) => {
  return await addToCartApi(item);
});

export const removeFromCart = createAsyncThunk("cart/removeFromCart", async (targetId) => {
  return await removeFromCartApi(targetId);
});

export const increaseQuantity = createAsyncThunk("cart/increaseQuantity", async (targetId) => {
  return await updateCartItemQuantityApi(targetId, "increase");
});

export const decreaseQuantity = createAsyncThunk("cart/decreaseQuantity", async (targetId) => {
  return await updateCartItemQuantityApi(targetId, "decrease");
});

export const clearCart = createAsyncThunk("cart/clearCart", async () => {
  return await clearCartApi();
});

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    resetCartState: (state) => {
      state.items = [];
      state.levelUpEvent = null;
    },
    dismissLevelUp: (state) => {
      state.levelUpEvent = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.items = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items = Array.isArray(action.payload) ? action.payload : [];
        state.levelUpEvent = {
          id: Date.now(),
          item: action.meta.arg || null
        };
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.items = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(increaseQuantity.fulfilled, (state, action) => {
        state.items = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(decreaseQuantity.fulfilled, (state, action) => {
        state.items = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(clearCart.fulfilled, (state, action) => {
        state.items = Array.isArray(action.payload) ? action.payload : [];
      });
  }
});

export const { resetCartState, dismissLevelUp } = cartSlice.actions;

export default cartSlice.reducer;
