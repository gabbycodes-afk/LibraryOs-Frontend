// Example of your api.js interceptor
import axios from "axios";
import { ACCESS_TOKEN } from "./constants";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(ACCESS_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // This fixes the 401!
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;