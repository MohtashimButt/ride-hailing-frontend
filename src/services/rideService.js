import axios from 'axios';
import { API_CONFIG } from '../config/api';

const rideAPI = axios.create({
  baseURL: API_CONFIG.RIDE_SERVICE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const getAuthHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
});

export const rideService = {
  // Customer endpoints
  requestRide: async (token, src, dest) => {
    console.log("REQUESTING RIDE")
    console.log("API_CONFIG", API_CONFIG);
    
    const response = await rideAPI.post(
      '/customer/request',
      { src, dest },
      { headers: getAuthHeaders(token) }
    );
    console.log("RESPONSE", response.data);
    return response.data;
  },

  getCustomerRides: async (token) => {
    const response = await rideAPI.get('/customer/rides', {
      headers: getAuthHeaders(token),
    });
    return response.data;
  },

  // Captain endpoints
  getAvailableRides: async (token) => {
    const response = await rideAPI.get('/captain/available', {
      headers: getAuthHeaders(token),
    });
    return response.data;
  },

  acceptRide: async (token, rideId) => {
    const response = await rideAPI.post(
      `/captain/${rideId}/accept`,
      {},
      { headers: getAuthHeaders(token) }
    );
    return response.data;
  },
};

export default rideService;

