import axios from "axios";

const apiClient = axios.create({
  baseURL: "/api"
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
