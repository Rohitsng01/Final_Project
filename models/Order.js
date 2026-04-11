const mongoose = require('mongoose');

/**
 * Order Schema
 * 
 * Represents food orders placed by users.
 * 
 * Relationships:
 * - User: ObjectId reference (one user has many orders)
 * - Items: Embedded array of order items (order-specific, always accessed together)
 *   Each item contains food reference, quantity, and calculated price
 * 
 * Embedding items array is optimal because:
 * 1. Items are only accessed with their parent order
 * 2. Avoids N+1 queries and expensive $lookup operations
 * 3. Allows atomic updates of entire order
 * 4. Array size is bounded (max 20-30 items per order)
 */

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User reference is required'],
      index: true, // Index for fast lookup of user orders
    },
    items: {
      type: [
        {
          food: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'FoodItem',
            required: [true, 'Food item reference is required'],
          },
          quantity: {
            type: Number,
            required: [true, 'Quantity is required'],
            min: [1, 'Quantity must be at least 1'],
            max: [100, 'Quantity cannot exceed 100'],
          },
          price: {
            type: Number,
            required: [true, 'Price is required'],
            min: [0, 'Price cannot be negative'],
          },
        },
      ],
      validate: {
        validator: (items) => items && items.length > 0,
        message: 'Order must contain at least one item',
      },
      required: [true, 'Items are required'],
    },
    totalPrice: {
      type: Number,
      required: [true, 'Total price is required'],
      min: [0, 'Total price cannot be negative'],
    },
    status: {
      type: String,
      enum: {
        values: ['pending', 'confirmed', 'delivered'],
        message: 'Status must be one of: pending, confirmed, delivered',
      },
      default: 'pending',
      index: true, // Index for filtering orders by status
    },
    deliveryAddress: {
      type: String,
      required: [true, 'Delivery address is required'],
      trim: true,
    },
  },
  {
    timestamps: true, // Automatically adds createdAt and updatedAt
  }
);

// Compound indexes for common query patterns
orderSchema.index({ user: 1, status: 1 }); // Find orders by user and status
orderSchema.index({ status: 1, createdAt: -1 }); // Find orders by status, sorted by date

module.exports = mongoose.model('Order', orderSchema);
