// API Configuration
export const API_CONFIG = {
  USER_SERVICE_URL: import.meta.env.VITE_USER_SERVICE_URL || 'http://localhost:3000',
  RIDE_SERVICE_URL: import.meta.env.VITE_RIDE_SERVICE_URL || 'http://localhost:4002',
};

export default API_CONFIG;

