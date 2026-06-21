import axios from 'axios';
import * as Keychain from 'react-native-keychain';
import { API_URL } from './api';

const SERVICE_NAME = 'foodapp_auth';

// Create axios instance
const API = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
  },
});

// Request interceptor - add token
API.interceptors.request.use(
  async (config) => {
    try {
      const credentials = await Keychain.getGenericPassword({ service: SERVICE_NAME });
      if (credentials) {
        const data = JSON.parse(credentials.password);
        const token = data.token;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      }
    } catch (error) {
      console.error('Error reading token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors
API.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        // TODO: Implement token refresh logic if needed
      } catch (refreshError) {
        // Clear auth data and redirect to login
        await Keychain.resetGenericPassword({ service: SERVICE_NAME });
        // Emit logout event or redirect
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default API;
