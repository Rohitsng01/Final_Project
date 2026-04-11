# Quick Reference Guide

Fast reference for using your MongoDB + Mongoose database setup.

## 🚀 Quick Start (TL;DR)

```bash
# 1. Install dependencies
npm install

# 2. Create .env file with MongoDB Atlas connection string
cp .env.example .env
# Edit .env and add your MONGODB_URI

# 3. Test connection
node test-connection.js

# 4. Populate database with sample data
npm run seed

# Done! Your database is ready 🎉
```

---

## 📊 Database Collections

### Users
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "user" | "admin",
  phone: String,
  address: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Restaurants
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  location: String,
  image: String,
  rating: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Food Items
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  category: "tiffin" | "sweets" | "ice-cream" | "fast food",
  image: String,
  restaurant: ObjectId,
  isAvailable: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Orders
```javascript
{
  _id: ObjectId,
  user: ObjectId,
  items: [{food: ObjectId, quantity: Number, price: Number}],
  totalPrice: Number,
  status: "pending" | "confirmed" | "delivered",
  deliveryAddress: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔑 Default Admin User

After running `npm run seed`:
- **Email**: `admin@gmail.com`
- **Password**: `Rohit@12345`
- **Role**: `admin`

---

## 📁 Project Structure

```
config/
  └── db.js              # Connection setup

models/
  ├── index.js           # Export all models
  ├── User.js            # User schema
  ├── Restaurant.js      # Restaurant schema
  ├── FoodItem.js        # Food item schema
  └── Order.js           # Order schema

seed/
  └── seed.js            # Seed script (creates sample data)

.env.example             # Environment variables template
package.json             # Dependencies
test-connection.js       # Connection test
README.md                # Full documentation
MONGODB_SETUP.md         # MongoDB Atlas setup guide
```

---

## 🛠️ Common Commands

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run seed` | Populate database with sample data |
| `node test-connection.js` | Test database connection |

---

## 💾 Using Models in Your Code

```javascript
// Import all models
const { User, Restaurant, FoodItem, Order } = require('./models');

// OR import individual models
const User = require('./models/User');

// Create a user
const newUser = new User({
  name: 'John Doe',
  email: 'john@example.com',
  password: 'secure123',
  role: 'user',
  phone: '9876543210',
  address: '123 Main St'
});
await newUser.save();

// Find user and check password
const user = await User.findOne({ email: 'john@example.com' }).select('+password');
const isValid = await user.comparePassword('secure123');

// Find all restaurants
const restaurants = await Restaurant.find();

// Find food items by restaurant
const items = await FoodItem.find({ restaurant: restaurantId });

// Create an order
const order = new Order({
  user: userId,
  items: [{ food: foodId, quantity: 2, price: 250 }],
  totalPrice: 500,
  deliveryAddress: '456 Oak Ave',
  status: 'pending'
});
await order.save();

// Find orders with populated user and food details
const orders = await Order.find({ user: userId })
  .populate('user')
  .populate('items.food');
```

---

## 🔐 Environment Variables

Create `.env` file in project root:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/food_delivery
NODE_ENV=development
```

---

## 📋 Seed Data (Default)

After running `npm run seed`, you get:

**Users:**
- 1 Admin user

**Restaurants:**
- Spice Kitchen
- Sweet Cravings

**Food Items:**
- Butter Chicken Tiffin (₹250)
- Paneer Tikka Masala (₹220)
- Biryani Special (₹300)
- Gulab Jamun (₹120)
- Vanilla Ice Cream Sundae (₹150)
- Mango Ice Cream Cone (₹100)

---

## ✨ Schema Features

✅ **Automatic timestamps** - createdAt, updatedAt added to every document
✅ **Password hashing** - bcrypt automatically hashes passwords
✅ **Validation** - Schema validates all inputs
✅ **Indexes** - Optimized queries for common operations
✅ **References** - Proper ObjectId relationships between collections
✅ **Enum fields** - Valid values enforced (role, category, status)
✅ **Unique constraints** - Email can't be duplicated

---

## 🔗 Data Relationships

```
User ──→ Order ──→ FoodItem
                      ↓
                   Restaurant
```

- One user has many orders
- One order contains many food items
- One restaurant has many food items
- FoodItems reference (not embedded in) restaurants to avoid unbounded arrays

---

## 📊 Sample Queries (for backend)

```javascript
// Find all available food by category
const fastFood = await FoodItem.find({
  category: 'fast food',
  isAvailable: true
});

// Find restaurants by location
const nearbyRestaurants = await Restaurant.find({
  location: { $regex: 'Downtown', $options: 'i' }
});

// Find pending orders for a user
const pendingOrders = await Order.find({
  user: userId,
  status: 'pending'
}).populate('user').populate('items.food');

// Update order status
await Order.findByIdAndUpdate(orderId, { status: 'delivered' });

// Count items in a restaurant
const itemCount = await FoodItem.countDocuments({
  restaurant: restaurantId
});

// Get average rating of all restaurants
const avgRating = await Restaurant.aggregate([
  { $group: { _id: null, avgRating: { $avg: '$rating' } } }
]);
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "MONGODB_URI not set" | Create `.env` file with connection string |
| "Connection refused" | Check IP whitelist in MongoDB Atlas |
| "Authentication failed" | Verify username/password in connection string |
| "Duplicate key error" | Database already seeded; run seed on fresh cluster |
| "Cluster connection timeout" | Whitelist your IP or use "Allow Anywhere" |

---

## 📚 Files Description

| File | Purpose |
|------|---------|
| `config/db.js` | MongoDB connection with optimized pool settings |
| `models/User.js` | User schema with password hashing |
| `models/Restaurant.js` | Restaurant schema with validation |
| `models/FoodItem.js` | Food item schema with category validation |
| `models/Order.js` | Order schema with embedded items array |
| `seed/seed.js` | Populates DB with sample data |
| `test-connection.js` | Test your MongoDB connection |

---

## ✅ Verification Checklist

- [ ] `.env` file created with MongoDB URI
- [ ] `npm install` completed
- [ ] `node test-connection.js` shows "Connection Successful"
- [ ] `npm run seed` shows all data created
- [ ] Can view data in MongoDB Atlas or Compass
- [ ] Ready to build Express API!

---

## 🚀 Next Steps

Once database is ready:
1. Create Express.js server
2. Build API routes for CRUD operations
3. Add authentication middleware
4. Deploy to hosting platform

---

**Need help?** See README.md or MONGODB_SETUP.md for detailed guides.
