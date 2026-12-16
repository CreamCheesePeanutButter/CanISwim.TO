import axios from "axios";

const axiosClient = axios.create({
  // Replace with your backend API URL (or use import.meta.env.VITE_API_URL)
  baseURL: import.meta.env.VITE_BACKEND_API_URL || "http://localhost:8000/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Optional: Automatically attach auth tokens to every request
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export default axiosClient;
