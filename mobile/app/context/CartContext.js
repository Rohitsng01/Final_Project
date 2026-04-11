import React, { createContext } from 'react';

export const CartContext = createContext({
  cart: [],
  setCart: () => null,
  addToCart: () => null,
  removeFromCart: () => null,
  updateQuantity: () => null,
  clearCart: () => null,
});
