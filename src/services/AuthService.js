// src/services/AuthService.js
import axios from 'axios';

const API_URL = 'https://srithan-job-portal-backend.onrender.com/auth/';

const register = (name, email, password, role) => {
  return axios.post(API_URL + 'register', {
    name,
    email,
    password,
    role,
  });
};

const login = (email, password) => {
  return axios
    .post(API_URL + 'login', {
      email,
      password,
    })
    .then((response) => {
      const token = response.data;
      if (token && typeof token === 'string') {
        localStorage.setItem('user_token', token);
      }
      return token;
    });
};

const logout = () => {
  localStorage.removeItem('user_token');
};

const AuthService = {
  register,
  login,
  logout,
};

export default AuthService;
