export const ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  REFRESH: '/auth/refresh',

  // Users
  PROFILE: '/users/profile',
  UPDATE_PROFILE: '/users/profile',
  ADD_ADDRESS: '/address/add',
  DELETE_ADDRESS: '/address/remove',
  GET_ADDRESSES: '/address/my',

  // Food (backend mounted at /api/food)
  FOODS: '/food',
  FOOD_BY_ID: (id) => `/food/${id}`,
  FOODS_BY_CATEGORY: (category) => `/food/category/${category}`,
  FOODS_BY_RESTAURANT: (id) => `/food/restaurant/${id}`,
  FOOD_SEARCH: '/food/search',

  // Restaurants
  RESTAURANTS: '/restaurants',
  RESTAURANT_BY_ID: (id) => `/restaurants/${id}`,

  // Orders
  ORDERS: '/orders',
  CREATE_ORDER: '/orders',
  ORDER_BY_ID: (id) => `/orders/${id}`,

  // Payment
  PAYMENT: '/payments/create-order',
  VERIFY_PAYMENT: '/payments/verify',
};

export const STORAGE_KEYS = {
  TOKEN: 'auth_token',
  USER: 'user_data',
  CART: 'cart_items',
};

export const FOOD_CATEGORIES = [
  { id: 1, name: 'Tiffin', icon: 'lunch-dining' },
  { id: 2, name: 'Sweets', icon: 'cake' },
  { id: 3, name: 'Ice Cream', icon: 'snowflake' },
  { id: 4, name: 'Fast Food', icon: 'fastfood' },
  { id: 5, name: 'Beverages', icon: 'local-drink' },
];
