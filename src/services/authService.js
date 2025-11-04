import axios from 'axios';
import { API_CONFIG } from '../config/api';

const authAPI = axios.create({
  baseURL: API_CONFIG.USER_SERVICE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authService = {
  register: async (userData) => {
    const response = await authAPI.post('/api/auth/register', userData);
    return response.data;
  },

  login: async (email, password) => {
    const response = await authAPI.post('/api/auth/login', { email, password });
    return response.data;
  },

  refreshToken: async (refreshToken) => {
    const response = await authAPI.post('/api/auth/refresh', { refreshToken });
    return response.data;
  },

  getProfile: async (token) => {
    const response = await authAPI.get('/api/users/profile', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },

  updateProfile: async (token, profileData) => {
    const response = await authAPI.put('/api/users/profile', profileData, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  },
};

export default authService;

