// src/api.js
import axios from 'axios';

// Create a custom instance of Axios for your deployed backend
const api = axios.create({
  baseURL: 'https://srithan-job-portal-backend.onrender.com/', // ✅ Updated Render backend URL
});

// Add a request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('user_token');

    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
