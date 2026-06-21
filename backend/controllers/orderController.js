const Order = require('../models/Order');
const FoodItem = require('../models/FoodItem');

/**
 * Order Controller - Create and manage orders
 */

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const { items, totalPrice, deliveryAddress, paymentMethod } = req.body;
    const userId = req.user.id;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Items are required'
      });
    }

    if (!totalPrice || !deliveryAddress) {
      return res.status(400).json({
        success: false,
        message: 'Total price and delivery address are required'
      });
    }

    // Validate items and get details
    const validatedItems = [];
    for (let item of items) {
      const foodItem = await FoodItem.findById(item.food);
      if (!foodItem) {
        return res.status(404).json({
          success: false,
          message: `Food item ${item.food} not found`
        });
      }
      
      if (!foodItem.isAvailable) {
        return res.status(400).json({
          success: false,
          message: `${foodItem.name} is not available`
        });
      }

      validatedItems.push({
        food: item.food,
        quantity: item.quantity,
        price: foodItem.price
      });
    }

    // Create order
    const isCod = paymentMethod === 'cod';
    const order = new Order({
      user: userId,
      items: validatedItems,
      totalPrice,
      deliveryAddress,
      paymentMethod: paymentMethod || 'cod',
      status: isCod ? 'confirmed' : 'pending',
      paymentStatus: 'pending'
    });

    await order.save();
    await order.populate('items.food', 'name price');

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get User Orders
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate('items.food', 'name price image')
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

// Get Order by ID
exports.getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id)
      .populate('user', 'name email phone')
      .populate('items.food');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check authorization
    if (order.user._id.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this order'
      });
    }

    res.status(200).json({
      success: true,
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Cancel Order
exports.cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (order.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to cancel this order'
      });
    }

    if (order.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Can only cancel pending orders'
      });
    }

    order.status = 'cancelled';
    await order.save();

    res.status(200).json({
      success: true,
      message: 'Order cancelled',
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
