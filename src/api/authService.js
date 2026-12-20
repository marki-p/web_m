import axios from "axios";

const authClient = axios.create({
  baseURL: "/api/auth"
});

export const loginUser = async ({ email, password }) => {
  const response = await authClient.post("/login", {
    email: String(email).trim(),
    password: String(password)
  });
  return response.data;
};

export const registerUser = async ({ name, email, password }) => {
  const response = await authClient.post("/register", {
    name: String(name).trim(),
    email: String(email).trim(),
    password: String(password)
  });
  return response.data;
};

export const fetchCurrentUser = async (token) => {
  const response = await authClient.get("/me", {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return response.data;
};

export const logoutUser = async () => {
  const response = await authClient.post("/logout");
  return response.data;
};
