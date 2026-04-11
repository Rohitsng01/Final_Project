# Food Delivery Backend

Complete Express.js backend for a food delivery application like Zomato with JWT authentication, Razorpay payment integration, and admin panel functionality.

## ✨ Features

✅ **User Authentication** - Register, Login with JWT
✅ **User Management** - Profile, addresses, order history
✅ **Restaurant Management** - Admin can add/edit/delete restaurants
✅ **Food Items** - Admin can manage food items, categories (tiffin, sweets, ice-cream, fast food)
✅ **Orders System** - Create orders, track status (pending → confirmed → delivered)
✅ **Payment Integration** - Razorpay payment gateway integration
✅ **Image Upload** - Restaurant and food item images with multer
✅ **Admin Dashboard** - View users, orders, restaurants statistics
✅ **Role-Based Access** - User and Admin roles with permissions
✅ **Input Validation** - Form validation with express-validator
✅ **Error Handling** - Comprehensive error handling middleware

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **File Upload**: multer
- **Payment**: Razorpay
- **Validation**: express-validator
- **CORS**: Enabled for cross-origin requests

## 📦 Installation

### Prerequisites
- Node.js (v14+)
- MongoDB Atlas account
- Razorpay account (for payment integration)

### Step 1: Install Dependencies
```bash
cd backend
npm install
```

### Step 2: Create Environment File
```bash
cp .env.example .env
```

### Step 3: Configure Environment Variables
Edit `.env` and add your credentials:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://admin:admin123@cluster0.arw0u1n.mongodb.net/foodAppDB
JWT_SECRET=your_jwt_secret_key_here
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CLIENT_URL=http://localhost:3000
```

### Step 4: Seed Database (Optional)
```bash
node seed-backend.js
```

Creates:
- **Admin User**: admin@gmail.com / Rohit@12345
- **2 Restaurants**: Spice Kitchen, Sweet Cravings
- **6 Food Items**: Various dishes across categories

### Step 5: Start Server
```bash
npm start
```

Server runs on `http://localhost:5000`

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js                      # MongoDB connection
├── controllers/
│   ├── authController.js          # Auth logic
│   ├── userController.js          # User management
│   ├── adminController.js         # Admin operations
│   ├── restaurantController.js    # Restaurant operations
│   ├── foodController.js          # Food items
│   ├── orderController.js         # Order management
│   └── paymentController.js       # Payment handling
├── models/
│   ├── User.js                    # User model with bcrypt
│   ├── Restaurant.js              # Restaurant model
│   ├── FoodItem.js                # Food items with categories
│   └── Order.js                   # Order model with payment tracking
├── middleware/
│   ├── auth.js                    # JWT verification
│   ├── roleCheck.js               # Role-based authorization
│   └── upload.js                  # Multer image upload config
├── routes/
│   ├── authRoutes.js              # Auth endpoints
│   ├── userRoutes.js              # User endpoints
│   ├── adminRoutes.js             # Admin endpoints
│   ├── restaurantRoutes.js        # Restaurant endpoints
│   ├── foodRoutes.js              # Food endpoints
│   ├── orderRoutes.js             # Order endpoints
│   └── paymentRoutes.js           # Payment endpoints
├── uploads/                       # Uploaded images directory
├── server.js                      # Main entry point
├── seed-backend.js                # Database seeding script
├── package.json                   # Dependencies
├── .env.example                   # Environment template
├── .gitignore
├── API_DOCUMENTATION.md           # Complete API reference
└── README.md                      # This file
```

## 🚀 Running the Server

### Development Mode (with auto-restart)
```bash
npm run dev
```

Requires `nodemon` to be installed

### Production Mode
```bash
npm start
```

## 🔑 API Endpoints Summary

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Users (Protected)
- `GET /api/users/profile` - Get profile
- `PUT /api/users/profile` - Update profile
- `POST /api/users/address` - Add address
- `GET /api/users/addresses` - Get addresses
- `DELETE /api/users/address` - Delete address
- `GET /api/users/orders` - Get order history

### Restaurants (Public)
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get restaurant details
- `GET /api/restaurants/search?query=name` - Search restaurants

### Food Items (Public)
- `GET /api/food` - Get all food items
- `GET /api/food/:id` - Get food details
- `GET /api/food/category/:category` - Filter by category
- `GET /api/food/restaurant/:restaurantId` - Get restaurant food
- `GET /api/food/search?query=name` - Search food

### Orders (Protected)
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/cancel` - Cancel order

### Payments (Protected)
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment
- `GET /api/payments/details/:orderId` - Get payment details

### Admin (Protected + Admin Only)
- `POST /api/admin/restaurants` - Create restaurant
- `PUT /api/admin/restaurants/:id` - Update restaurant
- `DELETE /api/admin/restaurants/:id` - Delete restaurant
- `POST /api/admin/food` - Create food item
- `PUT /api/admin/food/:id` - Update food item
- `DELETE /api/admin/food/:id` - Delete food item
- `GET /api/admin/orders` - Get all orders
- `PUT /api/admin/orders/:id/status` - Update order status
- `GET /api/admin/users` - Get all users
- `GET /api/admin/stats` - Get dashboard statistics

See [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for detailed endpoint documentation.

## 🔐 Authentication

### How JWT Works
1. User logs in with email/password
2. Server verifies credentials and returns JWT token
3. Client sends token in `Authorization` header for protected routes
4. Server validates token and grants access

### Token Header Format
```
Authorization: Bearer <token>
```

### Token Expiration
Tokens expire in 7 days. After expiration, user must log in again.

## 👨‍💼 Admin Functionality

### Default Admin Credentials
- **Email**: admin@gmail.com
- **Password**: Rohit@12345

### Admin Permissions
✅ Create/Edit/Delete restaurants
✅ Create/Edit/Delete food items
✅ View all users with details
✅ View/Update all orders
✅ Track order status
✅ View dashboard statistics

## 💳 Razorpay Integration

### Setup Steps
1. Sign up at [Razorpay Dashboard](https://dashboard.razorpay.com)
2. Get API Keys from Settings → API Keys
3. Add to `.env`:
   ```
   RAZORPAY_KEY_ID=key_xxx
   RAZORPAY_KEY_SECRET=secret_xxx
   ```

### Payment Flow
1. User creates order
2. Frontend calls `/api/payments/create-order` with order ID
3. Backend creates Razorpay order
4. Frontend displays Razorpay checkout
5. After payment, frontend calls `/api/payments/verify` with payment details
6. Backend validates signature and updates order status

### Test Card Details (Sandbox)
- Card: 4111111111111111
- Expiry: 12/25 (any future date)
- CVV: 123 (any 3 digits)

## 📤 Image Upload

### Supported Formats
- JPEG (.jpg, .jpeg)
- PNG (.png)
- GIF (.gif)
- WebP (.webp)

### Size Limits
- Maximum: 5MB per file

### Upload Endpoints
- `POST /api/admin/restaurants` - Restaurant image
- `POST /api/admin/food` - Food item image

### Uploaded Files Location
Images stored in `/backend/uploads/` folder
Accessible via `/uploads/filename` URL

## 🧪 Testing with Postman

1. Import all endpoints from API_DOCUMENTATION.md
2. Set up environment variable for token after login
3. Use `{{token}}` in Authorization header for protected routes

## 📚 Database Schema

### User Model
- name, email (unique), password (hashed), role, phone, addresses, isActive
- Methods: `comparePassword()`

### Restaurant Model
- name, description, location, image, rating, isActive

### FoodItem Model
- name, description, price, category, image, restaurant (ref), isAvailable

### Order Model
- user (ref), items (embedded), totalPrice, deliveryAddress, status
- Payment fields: paymentStatus, razorpayOrderId, razorpayPaymentId

## ⚠️ Error Handling

All errors return consistent JSON format:
```json
{
  "success": false,
  "message": "Error description"
}
```

### HTTP Status Codes
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Server Error

## 🔧 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |
| MONGODB_URI | MongoDB connection string | mongodb+srv://... |
| JWT_SECRET | JWT signing secret | your_secret_key |
| RAZORPAY_KEY_ID | Razorpay public key | key_test_xxx |
| RAZORPAY_KEY_SECRET | Razorpay secret key | secret_test_xxx |
| CLIENT_URL | Frontend URL | http://localhost:3000 |

## 🚀 Deployment

### Frontend + Backend Structure
```
Final_Project/
├── backend/          ← Your Express server
├── frontend/         ← Your React/Vue frontend
└── database/         ← MongoDB Atlas
```

### Deploy Backend to Heroku/Render
1. Create `.env` with production values
2. Set `NODE_ENV=production`
3. Use production MongoDB URI
4. Deploy server code

## 🐛 Troubleshooting

### "Cannot find module"
```bash
npm install
```

### "MONGODB_URI not set"
- Create `.env` file from `.env.example`
- Add your MongoDB connection string

### "JWT secret missing"
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### "Port already in use"
```bash
# Change PORT in .env or kill process
lsof -i :5000
kill -9 <PID>
```

### "CORS error"
- Check `CLIENT_URL` in `.env` matches frontend URL
- Add frontend URL to CORS allowed origins

## 📖 Documentation

- **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - Complete API reference with examples
- **[Backend README](README.md)** - This file
- **Controllers** - Business logic in each controller file
- **Models** - Schema validation and methods in each model

## ✅ Testing Checklist

- [ ] Server starts without errors
- [ ] Database connection successful
- [ ] Admin can login with default credentials
- [ ] Register new user works
- [ ] Can view restaurants and food items
- [ ] Can create order
- [ ] Payment integration with Razorpay works
- [ ] Admin can manage restaurants/food items
- [ ] JWT token validation works
- [ ] Image upload works

## 📝 Notes

- Always use environment variables for sensitive data
- Never commit `.env` file to git
- Keep JWT_SECRET strong and unique
- Update Razorpay keys for production
- Implement rate limiting in production
- Add request logging for monitoring
- Set up error logging service

## 🤝 Contributing

To extend this backend:
1. Follow existing folder structure
2. Use async/await for database operations
3. Add validation for all inputs
4. Write meaningful error messages
5. Document new endpoints in API_DOCUMENTATION.md

## 📄 License

ISC

---

**Ready to run!** Start the server and begin building your food delivery app! 🚀
