import api from '../config/axios';
import { ENDPOINTS } from '../utils/constants';

export const orderService = {
  createOrder: async (orderData) => {
    try {
      const response = await api.post(ENDPOINTS.CREATE_ORDER, orderData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getOrders: async () => {
    try {
      const response = await api.get(ENDPOINTS.ORDERS);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  getOrderById: async (id) => {
    try {
      const response = await api.get(ENDPOINTS.ORDER_BY_ID(id));
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  cancelOrder: async (id) => {
    try {
      const response = await api.put(ENDPOINTS.ORDER_BY_ID(id), { status: 'cancelled' });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};
