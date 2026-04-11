const Restaurant = require('../models/Restaurant');
const FoodItem = require('../models/FoodItem');
const Order = require('../models/Order');
const User = require('../models/User');

/**
 * Admin Controller - CRUD for restaurants, food items, orders
 */

// ============================================
// RESTAURANT MANAGEMENT
// ============================================

// Create Restaurant
exports.createRestaurant = async (req, res) => {
  try {
    const { name, description, location } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;

    if (!name || !description || !location) {
      return res.status(400).json({
        success: false,
        message: 'Name, description, and location are required'
      });
    }

    const restaurant = new Restaurant({
      name,
      description,
      location,
      image
    });

    await restaurant.save();

    res.status(201).json({
      success: true,
      message: 'Restaurant created',
      restaurant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get All Restaurants
exports.getAllRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find();

    res.status(200).json({
      success: true,
      restaurants
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update Restaurant
exports.updateRestaurant = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, location } = req.body;

    let updateData = { name, description, location };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const restaurant = await Restaurant.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Restaurant updated',
      restaurant
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete Restaurant
exports.deleteRestaurant = async (req, res) => {
  try {
    const { id } = req.params;

    const restaurant = await Restaurant.findByIdAndDelete(id);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    // Delete all food items from this restaurant
    await FoodItem.deleteMany({ restaurant: id });

    res.status(200).json({
      success: true,
      message: 'Restaurant and its items deleted'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// FOOD ITEM MANAGEMENT
// ============================================

// Create Food Item
exports.createFoodItem = async (req, res) => {
  try {
    const { name, description, price, category, restaurant } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;

    if (!name || !description || !price || !category || !restaurant) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Check if restaurant exists
    const restaurantExists = await Restaurant.findById(restaurant);
    if (!restaurantExists) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found'
      });
    }

    const foodItem = new FoodItem({
      name,
      description,
      price,
      category,
      restaurant,
      image
    });

    await foodItem.save();

    res.status(201).json({
      success: true,
      message: 'Food item created',
      foodItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get All Food Items
exports.getAllFoodItems = async (req, res) => {
  try {
    const foodItems = await FoodItem.find().populate('restaurant', 'name');

    res.status(200).json({
      success: true,
      foodItems
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update Food Item
exports.updateFoodItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, isAvailable } = req.body;

    let updateData = { name, description, price, category, isAvailable };

    if (req.file) {
      updateData.image = `/uploads/${req.file.filename}`;
    }

    const foodItem = await FoodItem.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Food item updated',
      foodItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete Food Item
exports.deleteFoodItem = async (req, res) => {
  try {
    const { id } = req.params;

    const foodItem = await FoodItem.findByIdAndDelete(id);

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Food item deleted'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ============================================
// ORDER MANAGEMENT
// ============================================

// Get All Orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email phone')
      .populate('items.food', 'name price')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update Order Status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['pending', 'confirmed', 'delivered', 'cancelled'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Order status updated',
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get All Users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password');

    res.status(200).json({
      success: true,
      users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get Dashboard Stats
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalRestaurants = await Restaurant.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalRevenue = await Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } }
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        totalRestaurants,
        totalOrders,
        totalRevenue: totalRevenue[0]?.total || 0
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
