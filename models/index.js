/**
 * Database Models Index
 * 
 * Re-exports all Mongoose models for easy importing
 * 
 * Usage:
 *   const { User, Restaurant, FoodItem, Order } = require('./models');
 *   OR
 *   const User = require('./models/User');
 */

module.exports = {
  User: require('./models/User'),
  Restaurant: require('./models/Restaurant'),
  FoodItem: require('./models/FoodItem'),
  Order: require('./models/Order'),
};
