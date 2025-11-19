// src/api.js
import axios from 'axios';

// Create a custom instance of Axios
const api = axios.create({
  baseURL: 'http://localhost:8080/', // Base URL for all backend calls
});

// Add a request interceptor
api.interceptors.request.use(
  (config) => {
    // Retrieve the token from local storage
    const token = localStorage.getItem('user_token');

    // If the token exists, attach it to the Authorization header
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