import api from '../config/axios';
import { ENDPOINTS } from '../utils/constants';

export const restaurantService = {
  getAllRestaurants: async () => {
    try {
      const response = await api.get(ENDPOINTS.RESTAURANTS);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getRestaurantById: async (id) => {
    try {
      const response = await api.get(ENDPOINTS.RESTAURANT_BY_ID(id));
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  searchRestaurants: async (query) => {
    try {
      const response = await api.get(ENDPOINTS.RESTAURANTS, { params: { search: query } });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};
