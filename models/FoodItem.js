const mongoose = require('mongoose');

/**
 * Food Item Schema
 * 
 * Represents individual food items/dishes available at restaurants.
 * References Restaurant model (one food item belongs to one restaurant).
 * 
 * Relationship Pattern: One-to-Many
 * - One Restaurant has many Food Items
 * - We reference from FoodItem → Restaurant (not embedding array in Restaurant)
 *   to avoid unbounded array anti-pattern
 */

const foodItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Food item name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [100, 'Name cannot exceed 100 characters'],
      index: true, // Index for searching food items by name
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    category: {
      type: String,
      enum: {
        values: ['tiffin', 'sweets', 'ice-cream', 'fast food'],
        message: 'Category must be one of: tiffin, sweets, ice-cream, fast food',
      },
      required: [true, 'Category is required'],
      index: true, // Index for filtering by category
    },
    image: {
      type: String,
      required: [true, 'Image URL is required'],
      match: [/^https?:\/\/.+/, 'Please provide a valid URL'],
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: [true, 'Restaurant reference is required'],
      index: true, // Index for fast lookup by restaurant
    },
    isAvailable: {
      type: Boolean,
      default: true,
      index: true, // Index for filtering available items
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

// Compound index for common queries (restaurant + availability)
foodItemSchema.index({ restaurant: 1, isAvailable: 1 });

module.exports = mongoose.model('FoodItem', foodItemSchema);
