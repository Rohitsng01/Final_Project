const mongoose = require('mongoose');

/**
 * Restaurant Schema
 * 
 * Represents restaurants on the platform.
 * Restaurants contain multiple food items, but we reference from FoodItem to Restaurant
 * to avoid unbounded arrays (following MongoDB best practices).
 */

const restaurantSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Restaurant name is required'],
      trim: true,
      minlength: [3, 'Name must be at least 3 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
      index: true, // Index for searching restaurants by name
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
      index: true, // Index for location-based searches
    },
    image: {
      type: String,
      required: [true, 'Image URL is required'],
      match: [/^https?:\/\/.+/, 'Please provide a valid URL'],
    },
    rating: {
      type: Number,
      default: 0,
      min: [0, 'Rating cannot be less than 0'],
      max: [5, 'Rating cannot exceed 5'],
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

module.exports = mongoose.model('Restaurant', restaurantSchema);
