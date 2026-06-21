const User = require('../models/User');
const Order = require('../models/Order');

/**
 * User Controller - Profile, addresses, order history
 */

// Get User Profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    res.status(200).json({
      success: true,
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update User Profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, phone } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, phone },
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Profile updated',
      user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Add Address
exports.addAddress = async (req, res) => {
  try {
    // Allow both single string or structured object
    const newAddress = req.body;
    let addressToPush = newAddress;

    if (newAddress.address) {
      // Legacy string format
      addressToPush = { fullAddress: newAddress.address };
    } else {
      // Create fullAddress for display purposes if not present
      const { houseNo, landmark, area, city, state, pincode } = newAddress;
      const fullAddrStr = `${houseNo}, ${landmark ? landmark + ', ' : ''}${area}, ${city}, ${state} - ${pincode}`;
      addressToPush.fullAddress = fullAddrStr;
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $push: { addresses: addressToPush } },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Address added',
      addresses: user.addresses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get Addresses
exports.getAddresses = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    res.status(200).json({
      success: true,
      addresses: user.addresses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get Order History
exports.getOrderHistory = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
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

// Delete Address
exports.deleteAddress = async (req, res) => {
  try {
    const { addressId, address } = req.body;
    let updateQuery;

    if (addressId) {
      // New format: delete by subdocument _id
      updateQuery = { $pull: { addresses: { _id: addressId } } };
    } else if (address) {
      // Legacy string format
      updateQuery = { $pull: { addresses: address } };
    } else {
      return res.status(400).json({ success: false, message: 'Address identifier required' });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      updateQuery,
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: 'Address deleted',
      addresses: user.addresses
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
