import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * API Service - Handles all communication with the backend
 * Configure your IP address in BASE_URL
 */

// Change this to your backend IP address
const BASE_URL = 'http://192.168.1.100:5000/api';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to every request
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error getting token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle responses and errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      AsyncStorage.removeItem('userToken');
      AsyncStorage.removeItem('userData');
    }
    return Promise.reject(error);
  }
);

// Authentication APIs
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getCurrentUser: () => apiClient.get('/auth/me'),
};

// User APIs
export const userAPI = {
  getProfile: () => apiClient.get('/users/profile'),
  updateProfile: (data) => apiClient.put('/users/profile', data),
  addAddress: (data) => apiClient.post('/users/address', data),
  getAddresses: () => apiClient.get('/users/addresses'),
  deleteAddress: (id) => apiClient.delete(`/users/address/${id}`),
  getOrderHistory: () => apiClient.get('/users/orders'),
};

// Restaurant APIs
export const restaurantAPI = {
  getAllRestaurants: () => apiClient.get('/restaurants'),
  getRestaurantById: (id) => apiClient.get(`/restaurants/${id}`),
  searchRestaurants: (query) => apiClient.get(`/restaurants/search?query=${query}`),
};

// Food APIs
export const foodAPI = {
  getAllFood: () => apiClient.get('/food'),
  getFoodById: (id) => apiClient.get(`/food/${id}`),
  getFoodByCategory: (category) => apiClient.get(`/food/category/${category}`),
  getFoodByRestaurant: (restaurantId) => apiClient.get(`/food/restaurant/${restaurantId}`),
  searchFood: (query) => apiClient.get(`/food/search?query=${query}`),
};

// Order APIs
export const orderAPI = {
  createOrder: (data) => apiClient.post('/orders', data),
  getUserOrders: () => apiClient.get('/orders'),
  getOrderById: (id) => apiClient.get(`/orders/${id}`),
  cancelOrder: (id) => apiClient.put(`/orders/${id}/cancel`),
};

// Payment APIs
export const paymentAPI = {
  createPaymentOrder: (data) => apiClient.post('/payments/create-order', data),
  verifyPayment: (data) => apiClient.post('/payments/verify', data),
  getPaymentDetails: (orderId) => apiClient.get(`/payments/details/${orderId}`),
};

export default apiClient;
