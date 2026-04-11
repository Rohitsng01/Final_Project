# Food Delivery Backend API Documentation

Complete backend API for food delivery application with JWT authentication, Razorpay payment integration, and admin management.

## 📋 Table of Contents
1. [Setup Instructions](#setup-instructions)
2. [Project Structure](#project-structure)
3. [API Endpoints](#api-endpoints)
4. [Authentication](#authentication)
5. [Admin Features](#admin-features)
6. [Error Handling](#error-handling)

---

## 🚀 Setup Instructions

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

### Step 2: Create .env File
```bash
cp .env.example .env
```

### Step 3: Update .env with Your Credentials
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://admin:admin123@cluster0.arw0u1n.mongodb.net/foodAppDB
JWT_SECRET=your_jwt_secret_key
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

### Step 4: Seed Database (Optional)
```bash
node seed-backend.js
```

This creates:
- Admin user: `admin@gmail.com` / `Rohit@12345`
- 2 Restaurants with 6 food items

### Step 5: Start Server
```bash
npm start
# or for development with auto-restart
npm run dev
```

Server runs on `http://localhost:5000`

---

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── models/
│   ├── User.js              # User schema
│   ├── Restaurant.js        # Restaurant schema
│   ├── FoodItem.js          # Food item schema
│   └── Order.js             # Order schema
├── controllers/
│   ├── authController.js    # Register, Login
│   ├── userController.js    # User management
│   ├── adminController.js   # Admin CRUD
│   ├── restaurantController.js
│   ├── foodController.js
│   ├── orderController.js
│   └── paymentController.js # Razorpay
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── adminRoutes.js
│   ├── restaurantRoutes.js
│   ├── foodRoutes.js
│   ├── orderRoutes.js
│   └── paymentRoutes.js
├── middleware/
│   ├── auth.js              # JWT verification
│   ├── roleCheck.js         # Admin role check
│   └── upload.js            # Image upload (multer)
├── uploads/                 # Uploaded images
├── server.js               # Main entry point
├── seed-backend.js         # Database seeding
├── package.json
├── .env.example
└── .gitignore
```

---

## 🔐 Authentication

### JWT Token Structure
```
Header: Authorization: Bearer <token>
Token expires in: 7 days
```

### Token Payload
```javascript
{
  id: "user_id",
  email: "user@example.com",
  role: "user" | "admin"
}
```

---

## 📡 API Endpoints

### 1. AUTHENTICATION

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210"
}

Response:
{
  "success": true,
  "message": "User registered successfully",
  "token": "jwt_token",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@gmail.com",
  "password": "Rohit@12345"
}

Response: (same as register)
```

#### Get Current User
```
GET /api/auth/me
Authorization: Bearer <token>

Response:
{
  "success": true,
  "user": { user_object }
}
```

---

### 2. USER ROUTES (Protected)

#### Get User Profile
```
GET /api/users/profile
Authorization: Bearer <token>
```

#### Update Profile
```
PUT /api/users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Updated Name",
  "phone": "9999999999"
}
```

#### Add Address
```
POST /api/users/address
Authorization: Bearer <token>
Content-Type: application/json

{
  "address": "123 Main Street, City"
}
```

#### Get Addresses
```
GET /api/users/addresses
Authorization: Bearer <token>
```

#### Delete Address
```
DELETE /api/users/address
Authorization: Bearer <token>
Content-Type: application/json

{
  "address": "123 Main Street, City"
}
```

#### Get Order History
```
GET /api/users/orders
Authorization: Bearer <token>
```

---

### 3. RESTAURANT ROUTES (Public)

#### Get All Restaurants
```
GET /api/restaurants
```

#### Get Restaurant by ID
```
GET /api/restaurants/:id
```

#### Search Restaurants
```
GET /api/restaurants/search?query=spice
```

---

### 4. FOOD ROUTES (Public)

#### Get All Food Items
```
GET /api/food
```

#### Get Food by ID
```
GET /api/food/:id
```

#### Get Food by Category
```
GET /api/food/category/tiffin
GET /api/food/category/sweets
GET /api/food/category/ice-cream
GET /api/food/category/fast%20food
```

#### Get Food by Restaurant
```
GET /api/food/restaurant/:restaurantId
```

#### Search Food
```
GET /api/food/search?query=butter
```

---

### 5. ORDER ROUTES (Protected)

#### Create Order
```
POST /api/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "items": [
    {
      "food": "food_id",
      "quantity": 2
    }
  ],
  "totalPrice": 500,
  "deliveryAddress": "123 Main Street"
}

Response:
{
  "success": true,
  "message": "Order created successfully",
  "order": {
    "_id": "order_id",
    "user": "user_id",
    "items": [...],
    "totalPrice": 500,
    "status": "pending",
    "paymentStatus": "pending",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

#### Get User Orders
```
GET /api/orders
Authorization: Bearer <token>
```

#### Get Order by ID
```
GET /api/orders/:id
Authorization: Bearer <token>
```

#### Cancel Order
```
PUT /api/orders/:id/cancel
Authorization: Bearer <token>
```

---

### 6. PAYMENT ROUTES (Protected)

#### Create Razorpay Order
```
POST /api/payments/create-order
Authorization: Bearer <token>
Content-Type: application/json

{
  "orderId": "order_id"
}

Response:
{
  "success": true,
  "razorpayOrder": { razorpay_order_object },
  "key": "razorpay_key_id"
}
```

#### Verify Payment
```
POST /api/payments/verify
Authorization: Bearer <token>
Content-Type: application/json

{
  "razorpay_order_id": "order_id",
  "razorpay_payment_id": "payment_id",
  "razorpay_signature": "signature"
}

Response:
{
  "success": true,
  "message": "Payment verified successfully",
  "order": { updated_order }
}
```

#### Get Payment Details
```
GET /api/payments/details/:orderId
Authorization: Bearer <token>
```

---

### 7. ADMIN ROUTES (Protected + Admin Only)

#### Create Restaurant
```
POST /api/admin/restaurants
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "name": "Restaurant Name",
  "description": "Description",
  "location": "Location",
  "image": <file>
}
```

#### Update Restaurant
```
PUT /api/admin/restaurants/:id
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

#### Delete Restaurant
```
DELETE /api/admin/restaurants/:id
Authorization: Bearer <token>
```

#### Create Food Item
```
POST /api/admin/food
Authorization: Bearer <token>
Content-Type: multipart/form-data

{
  "name": "Food Name",
  "description": "Description",
  "price": 250,
  "category": "tiffin|sweets|ice-cream|fast food",
  "restaurant": "restaurant_id",
  "image": <file>
}
```

#### Update Food Item
```
PUT /api/admin/food/:id
Authorization: Bearer <token>
```

#### Delete Food Item
```
DELETE /api/admin/food/:id
Authorization: Bearer <token>
```

#### Get All Orders (Admin)
```
GET /api/admin/orders
Authorization: Bearer <token>
```

#### Update Order Status
```
PUT /api/admin/orders/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "pending|confirmed|delivered|cancelled"
}
```

#### Get All Users
```
GET /api/admin/users
Authorization: Bearer <token>
```

#### Get Dashboard Stats
```
GET /api/admin/stats
Authorization: Bearer <token>

Response:
{
  "success": true,
  "stats": {
    "totalUsers": 10,
    "totalRestaurants": 2,
    "totalOrders": 15,
    "totalRevenue": 5000
  }
}
```

---

## 🔐 Admin Features

Admin user has all these permissions:
- ✅ Create/Edit/Delete restaurants
- ✅ Create/Edit/Delete food items
- ✅ View all users
- ✅ View/Update all orders
- ✅ View dashboard statistics

**Default Admin:**
- Email: `admin@gmail.com`
- Password: `Rohit@12345`

---

## 📊 Data Models

### User
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: "user" | "admin",
  phone: String,
  addresses: [String],
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Restaurant
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  location: String,
  image: String,
  rating: Number (0-5),
  isActive: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### FoodItem
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  price: Number,
  category: "tiffin|sweets|ice-cream|fast food",
  image: String,
  restaurant: ObjectId,
  isAvailable: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Order
```javascript
{
  _id: ObjectId,
  user: ObjectId,
  items: [{
    food: ObjectId,
    quantity: Number,
    price: Number
  }],
  totalPrice: Number,
  deliveryAddress: String,
  status: "pending|confirmed|delivered|cancelled",
  paymentStatus: "pending|paid|failed",
  razorpayOrderId: String,
  razorpayPaymentId: String,
  razorpaySignature: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## ❌ Error Handling

All errors return JSON format:
```javascript
{
  "success": false,
  "message": "Error message"
}
```

### Common Error Codes
- **400**: Bad Request (validation error)
- **401**: Unauthorized (missing/invalid token)
- **403**: Forbidden (insufficient permissions)
- **404**: Not Found (resource doesn't exist)
- **500**: Internal Server Error

---

## 🖼️ Image Upload

- **Max size**: 5MB
- **Formats**: JPEG, PNG, GIF, WebP
- **Upload routes**: 
  - POST `/api/admin/restaurants` (image field)
  - POST `/api/admin/food` (image field)
- **Stored in**: `/uploads/` folder

---

## 🔑 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |
| MONGODB_URI | MongoDB connection | mongodb+srv://... |
| JWT_SECRET | JWT signing secret | your_secret_key |
| RAZORPAY_KEY_ID | Razorpay key | key_test_xxx |
| RAZORPAY_KEY_SECRET | Razorpay secret | secret_test_xxx |
| CLIENT_URL | Frontend URL | http://localhost:3000 |

---

## 💡 Useful Tips

### Getting Razorpay Credentials
1. Sign up at [Razorpay Dashboard](https://dashboard.razorpay.com)
2. Go to Settings → API Keys
3. Copy **Key ID** and **Key Secret**
4. Add to `.env` file

### Testing Payments in Sandbox
- Card: 4111111111111111
- Expiry: Any future date
- CVV: Any 3 digits

### Generate Strong JWT Secret
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 🐛 Troubleshooting

### "MONGODB_URI not set"
- Solution: Create `.env` file from `.env.example`

### "Token is not valid"
- Solution: Make sure token is sent in header: `Authorization: Bearer <token>`

### "Insufficient permissions"
- Solution: Only admin can access admin routes, sign in with admin account

### "Food item not found"
- Solution: Make sure food_id is valid before creating order

### Image upload fails
- Solution: Check file size (<5MB) and format (JPEG, PNG, GIF, WebP)

---

## 📞 Support

For issues or questions, check:
1. Error message in console
2. Response status code
3. Request body format
4. Authentication token validity

---

**Backend is ready to use!** 🚀
