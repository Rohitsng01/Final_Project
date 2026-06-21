import api from '../config/axios';
import { ENDPOINTS } from '../utils/constants';

export const userService = {
  getProfile: async () => {
    try {
      const response = await api.get(ENDPOINTS.PROFILE);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  updateProfile: async (userData) => {
    try {
      const response = await api.put(ENDPOINTS.UPDATE_PROFILE, userData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};
