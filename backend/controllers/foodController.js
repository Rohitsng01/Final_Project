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

// Get Recommended Food (AI-like logic using MongoDB Aggregation)
exports.getRecommendedFood = async (req, res) => {
  try {
    // Pipeline: 
    // 1. Only available items
    // 2. Sort by rating and reviews (highest first)
    // 3. Group by category to ensure diversity
    // 4. Extract top item from each category, then project
    const pipeline = [
      { $match: { isAvailable: true } },
      { $sort: { rating: -1, numReviews: -1 } },
      { 
        $group: {
          _id: "$category",
          topItem: { $first: "$$ROOT" }
        }
      },
      { $replaceRoot: { newRoot: "$topItem" } },
      { $limit: 10 }
    ];

    let recommendedItems = await FoodItem.aggregate(pipeline);

    // If we don't have enough diverse items, fallback to top rated overall
    if (recommendedItems.length < 4) {
      recommendedItems = await FoodItem.find({ isAvailable: true })
        .sort({ rating: -1, numReviews: -1 })
        .limit(6)
        .populate('restaurant', 'name location');
    } else {
      // Populate restaurant for aggregated results
      await FoodItem.populate(recommendedItems, { path: 'restaurant', select: 'name location' });
    }

    res.status(200).json({
      success: true,
      foodItems: recommendedItems
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
