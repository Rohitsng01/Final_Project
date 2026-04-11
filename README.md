# Food Delivery App - Database Setup (MongoDB + Mongoose)

A complete MongoDB Atlas + Mongoose database setup for a food delivery application like Zomato. This package includes all database models, connection configuration, and sample data.

## 📋 What's Included

✅ **Database Connection** - MongoDB Atlas integration with Mongoose
✅ **4 Mongoose Schemas** - Users, Restaurants, Food Items, Orders
✅ **Schema Validation** - Built-in validation rules and constraints
✅ **Password Hashing** - bcrypt integration for secure password storage
✅ **Seed Script** - Automatic database population with sample data
✅ **Best Practices** - Proper indexing, relationships, and configurations

## 📁 Project Structure

```
.
├── config/
│   └── db.js                 # MongoDB connection configuration
├── models/
│   ├── index.js              # Models index for easy importing
│   ├── User.js               # User schema (users and admins)
│   ├── Restaurant.js         # Restaurant schema
│   ├── FoodItem.js           # Food items schema
│   └── Order.js              # Orders schema
├── seed/
│   └── seed.js               # Database seeding script
├── .env.example              # Example environment variables
├── package.json              # Dependencies
└── README.md                 # This file
```

## 🚀 Quick Start

### Step 1: Install Dependencies

```bash
npm install
```

This installs:
- **mongoose** - MongoDB object modeling
- **bcrypt** - Password hashing
- **dotenv** - Environment variable management

### Step 2: Create MongoDB Atlas Account & Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click **"Try Free"** and sign up with your email
3. Create a new project (or use default)
4. Create a new cluster:
   - Select **Free Tier** (M0 - fully free)
   - Choose your preferred region
   - Click **Create Cluster** (takes ~3-5 minutes)

### Step 3: Get Your Connection String

1. In MongoDB Atlas, click **"Connect"** button on your cluster
2. Select **"Drivers"** connection method
3. Choose **Node.js** driver
4. Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/...`)
5. **Replace** the placeholders:
   - `<password>` → your MongoDB password
   - `<username>` → your MongoDB username
   - `food_delivery` → database name

**Example connection string:**
```
mongodb+srv://admin:MyPassword123@cluster0.abc123.mongodb.net/food_delivery?retryWrites=true&w=majority
```

### Step 4: Create .env File

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Update `.env` with your MongoDB connection string:
   ```env
   MONGODB_URI=mongodb+srv://admin:MyPassword123@cluster0.abc123.mongodb.net/food_delivery?retryWrites=true&w=majority
   NODE_ENV=development
   ```

### Step 5: Run Seed Script

Populate the database with sample data:

```bash
npm run seed
```

**Output should look like:**

```
📊 Starting database seeding...

🗑️  Clearing existing data...
✓ Collections cleared
👤 Creating admin user...
✓ Admin user created
  Email: admin@gmail.com
  Role: admin

🏪 Creating restaurants...
✓ 2 restaurants created

🍽️  Creating food items...
✓ 6 food items created

==================================================
✅ DATABASE SEEDING COMPLETED SUCCESSFULLY
==================================================

📋 Summary:
  ✓ 1 Admin User created
    - Email: admin@gmail.com
    - Password: Rohit@12345
  ✓ 2 Restaurants created
    - Spice Kitchen
    - Sweet Cravings
  ✓ 6 Food Items created
    1. Butter Chicken Tiffin (₹250)
    2. Paneer Tikka Masala (₹220)
    3. Biryani Special (₹300)
    4. Gulab Jamun (₹120)
    5. Vanilla Ice Cream Sundae (₹150)
    6. Mango Ice Cream Cone (₹100)

💾 Database is ready for use!

🔌 Database connection closed
```

## 📊 Database Schema Details

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed with bcrypt),
  role: "user" | "admin",
  phone: String,
  address: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Default Admin User:**
- Email: `admin@gmail.com`
- Password: `Rohit@12345` (automatically hashed)

### Restaurants Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  location: String,
  image: String (URL),
  rating: Number (0-5),
  createdAt: Date,
  updatedAt: Date
}
```

### Food Items Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  category: "tiffin" | "sweets" | "ice-cream" | "fast food",
  image: String (URL),
  restaurant: ObjectId (references Restaurant),
  isAvailable: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Orders Collection
```javascript
{
  _id: ObjectId,
  user: ObjectId (references User),
  items: [
    {
      food: ObjectId (references FoodItem),
      quantity: Number,
      price: Number
    }
  ],
  totalPrice: Number,
  status: "pending" | "confirmed" | "delivered",
  deliveryAddress: String,
  createdAt: Date,
  updatedAt: Date
}
```

## 🔗 Data Relationships

```
User
  ↓
  └─→ Order (one user has many orders)
        └─→ FoodItem (embedded with quantity)
              ↓
              └─→ Restaurant (one food item belongs to one restaurant)

Restaurant
  ↓
  └─→ FoodItem (one restaurant has many food items)
```

## 🔒 Security Features

✅ **Password Hashing** - Passwords hashed with bcrypt (10 salt rounds)
✅ **Email Uniqueness** - Unique email constraint prevents duplicate accounts
✅ **Input Validation** - Schema-level validation for all fields
✅ **Type Enforcement** - Mongoose enforces field types
✅ **Default Values** - Sensible defaults (role, rating, isAvailable, status)

## 📝 Schema & Index Details

### Indexes Created

The models include strategic indexes for common queries:

| Field | Purpose |
|-------|---------|
| `User.email` | Fast login lookups |
| `User.role` | Quick admin/user filtering |
| `Restaurant.name` | Search by restaurant name |
| `Restaurant.location` | Location-based queries |
| `FoodItem.name` | Search food by name |
| `FoodItem.category` | Filter by category |
| `FoodItem.restaurant` | Find items by restaurant |
| `FoodItem.isAvailable` | Find available items |
| `FoodItem.{restaurant, isAvailable}` | Compound index |
| `Order.user` | Find user orders |
| `Order.status` | Filter by status |
| `Order.{user, status}` | User orders with status |

### Validation Rules

**User Model:**
- Name: 2-50 characters, required
- Email: Valid format, unique, required
- Password: Min 6 characters, required
- Phone: 10-digit format, required
- Role: Must be "user" or "admin"

**Restaurant Model:**
- Name: 3-100 characters, required
- Description: Max 500 characters, required
- Location: Required
- Image: Valid URL, required
- Rating: 0-5 range, default 0

**FoodItem Model:**
- Name: 2-100 characters, required
- Description: Max 500 characters, required
- Price: Non-negative, required
- Category: One of [tiffin, sweets, ice-cream, fast food]
- Restaurant: Valid reference, required
- isAvailable: Boolean, default true

**Order Model:**
- User: Valid reference, required
- Items: Non-empty array with {food, quantity, price}
- Status: One of [pending, confirmed, delivered]
- Quantity: 1-100 per item
- Total Price: Non-negative, required

## 🛠️ Using the Models in Your Backend

Once your database is set up, use the models in your Express routes/controllers:

```javascript
// Import models
const { User, Restaurant, FoodItem, Order } = require('./models');

// Or individual imports
const User = require('./models/User');
const FoodItem = require('./models/FoodItem');

// Example: Find all available food items from a restaurant
const items = await FoodItem.find({
  restaurant: restaurantId,
  isAvailable: true
}).populate('restaurant');

// Example: Create a new order
const order = new Order({
  user: userId,
  items: [
    { food: foodItemId, quantity: 2, price: 250 }
  ],
  totalPrice: 500,
  deliveryAddress: '123 Main St'
});
await order.save();

// Example: Compare passwords during login
const user = await User.findOne({ email }).select('+password');
const isPasswordValid = await user.comparePassword(enteredPassword);
```

## 🔄 Re-running Seed Script

To clear and reseed the database:

```bash
npm run seed
```

**Note:** This clears all existing data. If you want to preserve existing data, comment out the `clearCollections()` call in `seed/seed.js`.

## 🌐 MongoDB Atlas Tips

### Whitelist Your IP
1. Go to **Network Access** in MongoDB Atlas
2. Click **Add IP Address**
3. Enter your IP or click **Allow Access from Anywhere** (for development only)

### View Database in MongoDB Compass
1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Use your connection string to connect
3. Browse collections and data visually

### Monitor Database Usage
1. In MongoDB Atlas, go to **Metrics**
2. View connections, operations, storage usage
3. Free tier: Max 512 MB storage, auto-pauses after 15 days of inactivity

## ❓ Troubleshooting

### Error: "MONGODB_URI environment variable is not set"
**Solution:** Create `.env` file with your connection string
```bash
cp .env.example .env
# Edit .env with your MongoDB connection string
```

### Error: "MongoNetworkError: connect ECONNREFUSED"
**Solution:** 
- Check if MongoDB Atlas cluster is running
- Verify IP is whitelisted in Network Access
- Confirm connection string is correct

### Error: "E11000 duplicate key error"
**Solution:** 
- Admin user already exists in database
- Run seed script with a fresh cluster or manually delete the admin user

### Error: "Authentication failed"
**Solution:**
- Verify username and password in connection string
- Ensure special characters are URL-encoded (e.g., `@` → `%40`)
- Reset password in MongoDB Atlas if needed

### Models not loading correctly
**Solution:** Ensure models are required after `connectDB()` is called
```javascript
const connectDB = require('./config/db');
await connectDB();
const { User, Restaurant } = require('./models');
```

## 📚 MongoDB Resources

- [MongoDB Docs](https://docs.mongodb.com/)
- [Mongoose Guide](https://mongoosejs.com/docs/guide.html)
- [Schema Validation](https://docs.mongodb.com/manual/core/schema-validation/)
- [MongoDB Best Practices](https://docs.mongodb.com/manual/administration/)

## 📄 License

ISC

---

**Ready to build your backend?** Next phase: Create Express routes and controllers! 🚀
