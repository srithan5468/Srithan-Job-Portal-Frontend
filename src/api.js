// src/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://srithan-job-portal-backend.onrender.com', 
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('user_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
