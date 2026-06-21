const User = require('../models/User');

/**
 * Address Controller
 * Handles dedicated address endpoints at /api/address/*
 */

// GET /api/address/my
// Returns all saved addresses for the authenticated user
exports.getMyAddresses = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: user identity not found in token'
      });
    }

    const user = await User.findById(userId).select('addresses');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    return res.status(200).json({
      success: true,
      addresses: user.addresses || []
    });
  } catch (error) {
    console.error('❌ getMyAddresses error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch addresses: ' + error.message
    });
  }
};

// POST /api/address/add
// Add a new address for the authenticated user
exports.addAddress = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const newAddress = req.body;

    if (!newAddress) {
      return res.status(400).json({
        success: false,
        message: 'Address data is required'
      });
    }

    // Build fullAddress string for display
    if (!newAddress.fullAddress) {
      const { houseNo, landmark, area, city, state, pincode } = newAddress;
      newAddress.fullAddress = [houseNo, landmark, area, city, state, pincode]
        .filter(Boolean)
        .join(', ');
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { $push: { addresses: newAddress } },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found. Please log out and log in again.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Address added successfully',
      addresses: user.addresses
    });
  } catch (error) {
    console.error('❌ addAddress error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to add address: ' + error.message
    });
  }
};

// DELETE /api/address/remove
// Delete an address for the authenticated user
exports.deleteAddress = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const { addressId } = req.body;

    if (!addressId) {
      return res.status(400).json({
        success: false,
        message: 'Address ID is required'
      });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { $pull: { addresses: { _id: addressId } } },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found. Please log out and log in again.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Address removed successfully',
      addresses: user.addresses
    });
  } catch (error) {
    console.error('❌ deleteAddress error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete address: ' + error.message
    });
  }
};
