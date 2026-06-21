const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    image: { type: String, required: true },
    sku: { type: String, required: true, unique: true },
    price: { type: Number, required: true },
    discountPrice: { type: Number },
    rating: { type: Number, default: 0 },
    category: { type: String, required: true },
    description: { type: String, required: true },
    stockQuantity: { type: Number, required: true, default: 0 },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Pre-save hook to update availability based on stock
productSchema.pre('save', function(next) {
  if (this.stockQuantity <= 0) {
    this.isAvailable = false;
  } else {
    this.isAvailable = true;
  }
  next();
});

module.exports = mongoose.model('Product', productSchema);
