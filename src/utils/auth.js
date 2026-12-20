const AUTH_STORAGE_KEY = "userEmail";
const AUTH_TOKEN_KEY = "authToken";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const getAuthUserEmail = () => {
  try {
    const value = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!value) {
      return null;
    }
    const trimmed = value.trim();
    if (!EMAIL_REGEX.test(trimmed)) {
      return null;
    }
    return trimmed;
  } catch {
    return null;
  }
};

export const getAuthToken = () => {
  try {
    return localStorage.getItem(AUTH_TOKEN_KEY) || null;
  } catch {
    return null;
  }
};

export const isAuthenticated = () => Boolean(getAuthUserEmail() && getAuthToken());

export const saveAuthUser = (email, token) => {
  localStorage.setItem(AUTH_STORAGE_KEY, String(email).trim());
  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, String(token));
  }
};

export const clearAuthUser = () => {
  localStorage.removeItem(AUTH_STORAGE_KEY);
  localStorage.removeItem(AUTH_TOKEN_KEY);
};
