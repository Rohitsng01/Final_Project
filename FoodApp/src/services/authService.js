import api from '../config/axios';
import { ENDPOINTS } from '../utils/constants';

export const authService = {
  login: async (email, password) => {
    try {
      const response = await api.post(ENDPOINTS.LOGIN, { email, password });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  register: async (name, email, password, phone) => {
    try {
      const response = await api.post(ENDPOINTS.REGISTER, {
        name,
        email,
        password,
        phone,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  logout: async () => {
    // Clear local data
    return Promise.resolve();
  },
};
