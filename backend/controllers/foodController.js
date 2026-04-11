const FoodItem = require('../models/FoodItem');

/**
 * Food Controller - Public access
 */

// Get All Food Items
exports.getAllFood = async (req, res) => {
  try {
    const foodItems = await FoodItem.find({ isAvailable: true })
      .populate('restaurant', 'name location');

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

// Get Food by Category
exports.getFoodByCategory = async (req, res) => {
  try {
    const { category } = req.params;

    const foodItems = await FoodItem.find({
      category,
      isAvailable: true
    }).populate('restaurant', 'name location');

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

// Get Food by Restaurant
exports.getFoodByRestaurant = async (req, res) => {
  try {
    const { restaurantId } = req.params;

    const foodItems = await FoodItem.find({
      restaurant: restaurantId,
      isAvailable: true
    });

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

// Search Food
exports.searchFood = async (req, res) => {
  try {
    const { query } = req.query;

    const foodItems = await FoodItem.find({
      isAvailable: true,
      name: { $regex: query, $options: 'i' }
    }).populate('restaurant', 'name location');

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

// Get Food by ID
exports.getFoodById = async (req, res) => {
  try {
    const foodItem = await FoodItem.findById(req.params.id).populate('restaurant');

    if (!foodItem) {
      return res.status(404).json({
        success: false,
        message: 'Food item not found'
      });
    }

    res.status(200).json({
      success: true,
      foodItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
