import axios from 'axios';

export const TOKEN_KEY = 'crm_token';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 15000,
});

// Attach the login token to every request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// AuthContext registers what should happen when the token is rejected.
let handleUnauthorised = () => {};
export const setUnauthorisedHandler = (handler) => {
  handleUnauthorised = handler;
};

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // A 401 from login just means wrong credentials, so the form handles it.
    const isLogin = error.config?.url === '/users/login';
    if (error.response?.status === 401 && !isLogin) {
      handleUnauthorised(error.response.data?.message);
    }
    return Promise.reject(error);
  }
);

export const getErrorMessage = (error) =>
  error.response?.data?.message ||
  'Cannot reach the server. Check that the backend is running, then try again.';

export const getFieldErrors = (error) => error.response?.data?.errors || {};

export default api;
