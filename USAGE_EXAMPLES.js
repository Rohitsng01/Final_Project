/**
 * USAGE EXAMPLES
 * 
 * This file shows real-world examples of how to use the models in your backend code.
 * These are the types of queries you'll likely use when building your Express API.
 * 
 * Copy and adapt these examples for your route handlers and controllers.
 */

// ============================================
// IMPORTING MODELS (2 Ways)
// ============================================

// Method 1: Import everything at once
const { User, Restaurant, FoodItem, Order } = require('./models');

// Method 2: Import individually
const User = require('./models/User');
const Order = require('./models/Order');

// ============================================
// USER EXAMPLES
// ============================================

// CREATE: Register new user
async function registerUser() {
  const newUser = new User({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'SecurePassword123', // Will be auto-hashed by bcrypt
    role: 'user', // or 'admin'
    phone: '9876543210',
    address: '123 Main Street, City'
  });
  
  await newUser.save();
  console.log('User created:', newUser._id);
}

// READ: Login user (password verification)
async function loginUser(email, password) {
  // .select('+password') because password is hidden by default
  const user = await User.findOne({ email }).select('+password');
  
  if (!user) {
    return { success: false, message: 'User not found' };
  }
  
  // comparePassword is a custom method we created
  const isPasswordValid = await user.comparePassword(password);
  
  if (isPasswordValid) {
    return { success: true, user: user._id };
  } else {
    return { success: false, message: 'Invalid password' };
  }
}

// READ: Find user by email
async function findUser(email) {
  const user = await User.findOne({ email });
  return user;
}

// READ: Get all admin users
async function getAllAdmins() {
  const admins = await User.find({ role: 'admin' });
  return admins;
}

// UPDATE: Update user profile
async function updateUserProfile(userId, updates) {
  const user = await User.findByIdAndUpdate(userId, updates, { new: true });
  return user;
}

// ============================================
// RESTAURANT EXAMPLES
// ============================================

// CREATE: Add new restaurant
async function createRestaurant() {
  const restaurant = new Restaurant({
    name: 'Pizza Palace',
    description: 'Authentic Italian pizzas and pasta',
    location: 'Downtown, Market Street',
    image: 'https://example.com/pizza.jpg',
    rating: 4.5
  });
  
  await restaurant.save();
  console.log('Restaurant created:', restaurant._id);
}

// READ: Get all restaurants
async function getAllRestaurants() {
  const restaurants = await Restaurant.find();
  return restaurants;
}

// READ: Get restaurants by location
async function getRestaurantsByLocation(location) {
  // Search using regex (case-insensitive)
  const restaurants = await Restaurant.find({
    location: { $regex: location, $options: 'i' }
  });
  return restaurants;
}

// READ: Get highest rated restaurants
async function getTopRatedRestaurants() {
  const restaurants = await Restaurant.find()
    .sort({ rating: -1 }) // -1 for descending
    .limit(5);
  return restaurants;
}

// UPDATE: Update restaurant rating
async function updateRestaurantRating(restaurantId, newRating) {
  const restaurant = await Restaurant.findByIdAndUpdate(
    restaurantId,
    { rating: newRating },
    { new: true }
  );
  return restaurant;
}

// ============================================
// FOOD ITEM EXAMPLES
// ============================================

// CREATE: Add food item to restaurant
async function addFoodItem(restaurantId) {
  const foodItem = new FoodItem({
    name: 'Margherita Pizza',
    description: 'Classic pizza with tomato, mozzarella, and basil',
    price: 350,
    category: 'fast food',
    image: 'https://example.com/margherita.jpg',
    restaurant: restaurantId, // ObjectId reference
    isAvailable: true
  });
  
  await foodItem.save();
  console.log('Food item created:', foodItem._id);
}

// READ: Get all food items for a restaurant
async function getFoodItemsByRestaurant(restaurantId) {
  const items = await FoodItem.find({
    restaurant: restaurantId,
    isAvailable: true
  });
  return items;
}

// READ: Get food items with restaurant info (populate)
async function getFoodItemsWithRestaurant(restaurantId) {
  const items = await FoodItem.find({
    restaurant: restaurantId
  }).populate('restaurant'); // This loads the restaurant data
  
  return items;
}

// READ: Get all items by category
async function getFoodByCategory(category) {
  const items = await FoodItem.find({
    category: category,
    isAvailable: true
  });
  return items;
}

// READ: Search food items by name
async function searchFoodItems(searchTerm) {
  const items = await FoodItem.find({
    name: { $regex: searchTerm, $options: 'i' },
    isAvailable: true
  });
  return items;
}

// UPDATE: Toggle food availability
async function toggleAvailability(foodItemId) {
  const item = await FoodItem.findById(foodItemId);
  item.isAvailable = !item.isAvailable;
  await item.save();
  return item;
}

// UPDATE: Update food item price
async function updateFoodPrice(foodItemId, newPrice) {
  const item = await FoodItem.findByIdAndUpdate(
    foodItemId,
    { price: newPrice },
    { new: true }
  );
  return item;
}

// DELETE: Remove food item
async function removeFoodItem(foodItemId) {
  await FoodItem.findByIdAndDelete(foodItemId);
  console.log('Food item deleted');
}

// ============================================
// ORDER EXAMPLES
// ============================================

// CREATE: Place new order
async function createOrder(userId, orderData) {
  const order = new Order({
    user: userId,
    items: [
      {
        food: '60d5ec49c1234567890abcd1', // FoodItem ObjectId
        quantity: 2,
        price: 350 // Price per item
      },
      {
        food: '60d5ec49c1234567890abcd2',
        quantity: 1,
        price: 250
      }
    ],
    totalPrice: 950, // Sum of (quantity × price)
    status: 'pending',
    deliveryAddress: '456 Oak Avenue, City'
  });
  
  await order.save();
  console.log('Order created:', order._id);
}

// READ: Get all orders for a user
async function getUserOrders(userId) {
  const orders = await Order.find({ user: userId })
    .sort({ createdAt: -1 }); // Newest first
  
  return orders;
}

// READ: Get user orders with populated details
async function getUserOrdersWithDetails(userId) {
  const orders = await Order.find({ user: userId })
    .populate('user') // Load user details
    .populate('items.food') // Load food item details
    .sort({ createdAt: -1 });
  
  return orders;
}

// READ: Get pending orders
async function getPendingOrders() {
  const orders = await Order.find({ status: 'pending' })
    .populate('user')
    .populate('items.food');
  
  return orders;
}

// READ: Get orders by status
async function getOrdersByStatus(status) {
  const orders = await Order.find({ status: status })
    .sort({ createdAt: -1 });
  
  return orders;
}

// READ: Get order details by ID
async function getOrderDetails(orderId) {
  const order = await Order.findById(orderId)
    .populate('user', 'name email phone') // Get specific user fields
    .populate('items.food', 'name price'); // Get specific food fields
  
  return order;
}

// UPDATE: Change order status
async function updateOrderStatus(orderId, newStatus) {
  // newStatus should be 'pending', 'confirmed', or 'delivered'
  const order = await Order.findByIdAndUpdate(
    orderId,
    { status: newStatus },
    { new: true }
  );
  return order;
}

// UPDATE: Cancel order (change to delivered or delete)
async function cancelOrder(orderId) {
  const order = await Order.findByIdAndDelete(orderId);
  console.log('Order cancelled');
}

// READ: Get orders for a restaurant (via food items)
async function getRestaurantOrders(restaurantId) {
  // Get all food items for this restaurant
  const foodItems = await FoodItem.find({ restaurant: restaurantId });
  const foodIds = foodItems.map(item => item._id);
  
  // Find orders containing these food items
  const orders = await Order.find({
    'items.food': { $in: foodIds },
    status: 'pending'
  }).populate('user').populate('items.food');
  
  return orders;
}

// ============================================
// ADVANCED QUERIES
// ============================================

// Get total food sales count
async function getTotalFoodSales() {
  const result = await Order.aggregate([
    { $unwind: '$items' }, // Unwind items array
    { $group: {
        _id: '$items.food',
        totalQuantity: { $sum: '$items.quantity' },
        totalRevenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } }
      }
    },
    { $sort: { totalRevenue: -1 } }
  ]);
  
  return result;
}

// Get per-restaurant revenue
async function getRestaurantRevenue(restaurantId) {
  const foodItems = await FoodItem.find({ restaurant: restaurantId });
  const foodIds = foodItems.map(item => item._id);
  
  const result = await Order.aggregate([
    { $match: { 'items.food': { $in: foodIds } } },
    { $unwind: '$items' },
    { $group: {
        _id: null,
        totalRevenue: { $sum: { $multiply: ['$items.quantity', '$items.price'] } },
        totalOrders: { $sum: 1 }
      }
    }
  ]);
  
  return result[0] || { totalRevenue: 0, totalOrders: 0 };
}

// Get most popular food items
async function getMostPopularFoods(limit = 10) {
  const result = await Order.aggregate([
    { $unwind: '$items' },
    { $group: {
        _id: '$items.food',
        totalOrders: { $sum: 1 },
        avgPrice: { $avg: '$items.price' }
      }
    },
    { $sort: { totalOrders: -1 } },
    { $limit: limit },
    { $lookup: {
        from: 'fooditems',
        localField: '_id',
        foreignField: '_id',
        as: 'foodDetails'
      }
    }
  ]);
  
  return result;
}

// ============================================
// ERROR HANDLING PATTERNS
// ============================================

// Safe query with error handling
async function safeGetUser(email) {
  try {
    const user = await User.findOne({ email });
    return { success: true, data: user };
  } catch (error) {
    console.error('Database error:', error);
    return { success: false, error: error.message };
  }
}

// ============================================
// BULK OPERATIONS
// ============================================

// Create multiple orders at once
async function createMultipleOrders(ordersData) {
  const orders = await Order.insertMany(ordersData);
  return orders;
}

// Update multiple items
async function updateMultipleFoodItems(updates) {
  // updates = [{ id, name, price }, ...]
  for (const item of updates) {
    await FoodItem.findByIdAndUpdate(item.id, {
      name: item.name,
      price: item.price
    });
  }
}

// ============================================
// COUNTING & STATISTICS
// ============================================

// Count total users
async function getTotalUsers() {
  const count = await User.countDocuments();
  return count;
}

// Count orders for a user
async function getUserOrderCount(userId) {
  const count = await Order.countDocuments({ user: userId });
  return count;
}

// Count average order value by user
async function getAverageOrderValue(userId) {
  const result = await Order.aggregate([
    { $match: { user: userId } },
    { $group: {
        _id: null,
        avgValue: { $avg: '$totalPrice' },
        count: { $sum: 1 }
      }
    }
  ]);
  
  return result[0];
}

// ============================================
// VALIDATION CHECKS
// ============================================

// Check if email exists
async function emailExists(email) {
  const user = await User.findOne({ email });
  return user !== null;
}

// Check if restaurant exists
async function restaurantExists(restaurantId) {
  const restaurant = await Restaurant.findById(restaurantId);
  return restaurant !== null;
}

// Verify food item availability
async function isFoodAvailable(foodItemId) {
  const item = await FoodItem.findById(foodItemId);
  return item && item.isAvailable;
}

// ============================================
// EXPORT EXAMPLES (For use in your code)
// ============================================

module.exports = {
  // User functions
  registerUser,
  loginUser,
  findUser,
  getAllAdmins,
  updateUserProfile,
  
  // Restaurant functions
  createRestaurant,
  getAllRestaurants,
  getRestaurantsByLocation,
  getTopRatedRestaurants,
  updateRestaurantRating,
  
  // Food item functions
  addFoodItem,
  getFoodItemsByRestaurant,
  getFoodItemsWithRestaurant,
  getFoodByCategory,
  searchFoodItems,
  toggleAvailability,
  updateFoodPrice,
  removeFoodItem,
  
  // Order functions
  createOrder,
  getUserOrders,
  getUserOrdersWithDetails,
  getPendingOrders,
  getOrdersByStatus,
  getOrderDetails,
  updateOrderStatus,
  cancelOrder,
  getRestaurantOrders,
  
  // Advanced functions
  getTotalFoodSales,
  getRestaurantRevenue,
  getMostPopularFoods,
  getTotalUsers,
  getUserOrderCount,
  getAverageOrderValue,
  
  // Validation functions
  emailExists,
  restaurantExists,
  isFoodAvailable
};
