import api from '../config/axios';
import { ENDPOINTS } from '../utils/constants';

export const foodService = {
  getAllFoods: async () => {
    try {
      const response = await api.get(ENDPOINTS.FOODS);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getFoodById: async (id) => {
    try {
      const response = await api.get(ENDPOINTS.FOOD_BY_ID(id));
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getRecommendedFoods: async () => {
    try {
      const response = await api.get('/food/recommended');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getFoodsByCategory: async (category) => {
    try {
      const response = await api.get(ENDPOINTS.FOODS_BY_CATEGORY(category));
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getFoodsByRestaurant: async (restaurantId) => {
    try {
      const response = await api.get(ENDPOINTS.FOODS_BY_RESTAURANT(restaurantId));
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  searchFoods: async (query) => {
    try {
      const response = await api.get(ENDPOINTS.FOOD_SEARCH, { params: { query } });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};
