import api from '../config/axios';
import { ENDPOINTS } from '../utils/constants';

export const paymentService = {
  createPayment: async (orderId) => {
    try {
      const response = await api.post(ENDPOINTS.PAYMENT, {
        orderId,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  verifyPayment: async (paymentData) => {
    try {
      // paymentData contains razorpay_order_id, razorpay_payment_id, and razorpay_signature
      const response = await api.post(ENDPOINTS.VERIFY_PAYMENT, paymentData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  failPayment: async (paymentData) => {
    try {
      const response = await api.post('/payments/fail', paymentData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};
