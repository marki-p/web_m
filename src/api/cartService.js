import axios from "axios";
import { getAuthToken } from "../utils/auth";

const cartClient = axios.create({
  baseURL: "/api"
});

cartClient.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fetchCartApi = async () => {
  const response = await cartClient.get("/cart");
  return response.data.items;
};

export const addToCartApi = async (item) => {
  const response = await cartClient.post("/cart/items", item);
  return response.data.items;
};

export const updateCartItemQuantityApi = async (cartItemId, action) => {
  const response = await cartClient.patch(`/cart/items/${encodeURIComponent(cartItemId)}`, {
    action
  });
  return response.data.items;
};

export const removeFromCartApi = async (cartItemId) => {
  const response = await cartClient.delete(`/cart/items/${encodeURIComponent(cartItemId)}`);
  return response.data.items;
};

export const clearCartApi = async () => {
  const response = await cartClient.delete("/cart");
  return response.data.items;
};
