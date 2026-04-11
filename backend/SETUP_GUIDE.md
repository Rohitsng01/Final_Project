# Backend Setup Guide - Step by Step

Complete guide to get your backend running in 10 minutes.

## ⏱️ Total Time: ~10 minutes

---

## Step 1: Open Backend Folder

```bash
cd c:\Users\rs271\Desktop\Final\ Project\Final_Project\backend
```

Or open `backend` folder in VS Code.

---

## Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages:
- express
- mongoose
- jsonwebtoken
- bcrypt
- multer
- razorpay
- and more...

**Time: ~2-3 minutes** (depends on internet speed)

---

## Step 3: Create .env File

Copy the example file:

**Windows (PowerShell):**
```bash
copy .env.example .env
```

**Mac/Linux (Terminal):**
```bash
cp .env.example .env
```

---

## Step 4: Configure .env File

Open `.env` file and verify/update these values:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://admin:admin123@cluster0.arw0u1n.mongodb.net/foodAppDB?retryWrites=true&w=majority
JWT_SECRET=very_secret_key_change_this_in_production_12345
RAZORPAY_KEY_ID=your_razorpay_key_id_here
RAZORPAY_KEY_SECRET=your_razorpay_key_secret_here
CLIENT_URL=http://localhost:3000
```

### Getting Razorpay Keys (Optional for now)
1. Go to https://dashboard.razorpay.com
2. Sign up or log in
3. Go to Settings → API Keys
4. Copy **Key ID** and **Key Secret**
5. Add to `.env`

For now, you can use dummy values and add real ones later.

---

## Step 5: Seed Database (Optional)

Populate database with admin user and restaurants:

```bash
node seed-backend.js
```

Expected output:
```
📊 Starting backend database seeding...

🗑️  Clearing collections...
✓ Collections cleared

👤 Creating admin user...
✓ Admin user created

🏪 Creating restaurants...
✓ 2 restaurants created

🍽️  Creating food items...
✓ 6 food items created

==================================================
✅ SEEDING COMPLETED SUCCESSFULLY
==================================================

📋 Summary:
  ✓ 1 Admin User (admin@gmail.com / Rohit@12345)
  ✓ 2 Restaurants
  ✓ 6 Food Items

🔌 Database connection closed
```

---

## Step 6: Start the Server

```bash
npm start
```

Expected output:
```
╔════════════════════════════════════════╗
║   Food Delivery Backend Started        ║
║   Server: http://localhost:5000        ║
║   Database: Connected                  ║
╚════════════════════════════════════════╝
```

---

## ✅ Success!

Your backend is now running at `http://localhost:5000`

### Test It

Open your browser and visit:
```
http://localhost:5000/health
```

Response should be:
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

---

## 🧪 Test Some APIs

### Using Postman or cURL

#### 1. Register User
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210"
}
```

#### 2. Login
```bash
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@gmail.com",
  "password": "Rohit@12345"
}
```

Response:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "jwt_token_here",
  "user": {
    "id": "user_id",
    "name": "Admin User",
    "email": "admin@gmail.com",
    "role": "admin"
  }
}
```

Copy the `token` value.

#### 3. Get Admin Profile
```bash
GET http://localhost:5000/api/auth/me
Authorization: Bearer <paste_token_here>
```

#### 4. Get All Restaurants
```bash
GET http://localhost:5000/api/restaurants
```

Response:
```json
{
  "success": true,
  "restaurants": [
    {
      "_id": "...",
      "name": "Spice Kitchen",
      "description": "Authentic Indian cuisine",
      "location": "Downtown Market, Main Street",
      "rating": 4.5,
      ...
    }
  ]
}
```

---

## 📁 Folder Structure Explanation

```
backend/
│
├── 📄 server.js
│   Main entry point. Starts Express server, connects DB, sets up routes.
│
├── 📁 config/
│   ├── db.js - MongoDB connection setup
│
├── 📁 models/
│   ├── User.js - User schema with password hashing
│   ├── Restaurant.js - Restaurant schema
│   ├── FoodItem.js - Food items with categories
│   └── Order.js - Order schema with payment tracking
│
├── 📁 controllers/
│   ├── authController.js - Register, Login logic
│   ├── userController.js - Profile, Addresses, Orders
│   ├── adminController.js - Restaurant/Food/Order management
│   ├── restaurantController.js - Get restaurants
│   ├── foodController.js - Get food items
│   ├── orderController.js - Create, Cancel orders
│   └── paymentController.js - Razorpay integration
│
├── 📁 routes/
│   ├── authRoutes.js - /api/auth/* endpoints
│   ├── userRoutes.js - /api/users/* endpoints
│   ├── adminRoutes.js - /api/admin/* endpoints
│   ├── restaurantRoutes.js - /api/restaurants/* endpoints
│   ├── foodRoutes.js - /api/food/* endpoints
│   ├── orderRoutes.js - /api/orders/* endpoints
│   └── paymentRoutes.js - /api/payments/* endpoints
│
├── 📁 middleware/
│   ├── auth.js - JWT verification middleware
│   ├── roleCheck.js - Admin role authorization
│   └── upload.js - Image upload configuration
│
├── 📁 uploads/
│   └── (Image files saved here)
│
├── 📄 package.json - Dependencies list
├── 📄 .env - Environment variables (not in git)
├── 📄 .env.example - Template for .env
├── 📄 .gitignore - Files to ignore in git
├── 📄 seed-backend.js - Database seeding script
├── 📄 README.md - Backend documentation
└── 📄 API_DOCUMENTATION.md - Complete API reference
```

---

## 🔄 Development vs Production

### Development Mode (with auto-restart)
```bash
npm run dev
```

Automatically restarts server when you change files (requires `nodemon`).

### Production Mode
```bash
npm start
```

Runs without auto-restart.

---

## 🚀 Next Steps

### 1. Frontend Integration
Connect your React/Vue frontend to these APIs using fetch or axios.

### 2. Add More Features
- Order notifications
- Email verification
- Review and ratings
- Discount codes

### 3. Production Deployment
- Update `.env` with production MongoDB URI
- Set `NODE_ENV=production`
- Deploy to Heroku, Render, or your hosting platform

---

## 🆘 Troubleshooting

### Issue: "MONGODB_URI not set"
**Solution:** Create `.env` file with your MongoDB connection string

### Issue: "Port 5000 already in use"
**Solution:** 
```bash
# Change PORT in .env
PORT=5001
# Or kill the process using port 5000
```

### Issue: "Dependency not found"
**Solution:** 
```bash
npm install
```

### Issue: "JWT secret missing"
**Solution:** Generate a random secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Issue: "Cannot connect to MongoDB"
**Solution:**
1. Check MONGODB_URI in .env
2. Verify IP whitelist in MongoDB Atlas
3. Check internet connection

### Issue: "Razorpay keys invalid"
**Solution:** Use dummy keys for now, update later with real keys from Razorpay dashboard

---

## 📊 API Endpoints Quick Reference

### Public (No Auth Required)
```
GET  /api/restaurants           - Get all restaurants
GET  /api/restaurants/:id        - Get restaurant details
GET  /api/food                   - Get all food items
GET  /api/food/:id               - Get food details
GET  /api/food/category/:cat     - Filter by category
```

### User (Auth Required)
```
POST /api/auth/register          - Register user
POST /api/auth/login             - Login user
GET  /api/auth/me                - Get current user
GET  /api/users/profile          - Get profile
PUT  /api/users/profile          - Update profile
POST /api/users/address          - Add address
GET  /api/users/orders           - Get order history
```

### Orders (Auth Required)
```
POST /api/orders                 - Create order
GET  /api/orders                 - Get user orders
GET  /api/orders/:id             - Get order details
```

### Payments (Auth Required)
```
POST /api/payments/create-order  - Create Razorpay order
POST /api/payments/verify        - Verify payment
```

### Admin (Auth + Admin Role Required)
```
POST /api/admin/restaurants      - Create restaurant
PUT  /api/admin/restaurants/:id  - Update restaurant
DELETE /api/admin/restaurants/:id - Delete restaurant
POST /api/admin/food             - Create food item
PUT  /api/admin/food/:id         - Update food item
DELETE /api/admin/food/:id       - Delete food item
GET  /api/admin/orders           - Get all orders
PUT  /api/admin/orders/:id/status - Update order status
GET  /api/admin/users            - Get all users
GET  /api/admin/stats            - Dashboard statistics
```

---

## 📚 Need More Help?

- See **API_DOCUMENTATION.md** for detailed requests/responses
- See **README.md** for architecture overview
- Check error messages in server console
- Verify all `.env` variables are correct

---

## ✨ You're Ready!

Your backend is now:
✅ Connected to MongoDB
✅ Running on http://localhost:5000
✅ Ready to handle API requests
✅ Configured with JWT authentication
✅ Set up for Razorpay payments
✅ Ready for image uploads

**Start building your frontend and connect it to these APIs!** 🚀
