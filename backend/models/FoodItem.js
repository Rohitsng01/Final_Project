const mongoose = require('mongoose');

const foodItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Food name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      index: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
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
        message: 'Invalid category',
      },
      required: [true, 'Category is required'],
      index: true,
    },
    image: {
      type: String,
      default: 'https://via.placeholder.com/400x300?text=Food',
    },
    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Restaurant',
      required: [true, 'Restaurant is required'],
      index: true,
    },
    isAvailable: {
      type: Boolean,
      default: true,
      index: true,
    },
    rating: {
      type: Number,
      default: 4.5,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index
foodItemSchema.index({ restaurant: 1, isAvailable: 1 });

module.exports = mongoose.model('FoodItem', foodItemSchema);
