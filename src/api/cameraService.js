import axios from "axios";
import { getAuthToken } from "../utils/auth";

const apiClient = axios.create({
  baseURL: "/api"
});

apiClient.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fetchCameras = async (params = {}) => {
  const response = await apiClient.get("/cameras", { params });
  return response.data;
};

export const fetchCameraById = async (id) => {
  const response = await apiClient.get(`/cameras/${encodeURIComponent(id)}`);
  return response.data;
};

export const submitOrder = async (orderData) => {
  const response = await apiClient.post("/orders", orderData);
  return response.data;
};
