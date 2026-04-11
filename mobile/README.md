# 🍔 FoodHub - React Native Mobile App

A complete, production-ready React Native food delivery mobile application built with modern UI patterns and best practices.

## ✨ Features

### 🔐 User Authentication
- Secure user registration and login
- JWT token-based authentication
- Auto-login with AsyncStorage
- Profile management
- Address management

### 🏠 Home Screen
- Search restaurants and food items
- Category filtering (Tiffin, Sweets, Ice Cream, Fast Food)
- Horizontal restaurant carousel
- Featured food items grid
- Pull-to-refresh functionality
- Smooth scroll animations

### 🍽️ Food & Restaurants
- Restaurant browsing with ratings
- Detailed food item pages
- Nutrition information
- Special instructions support
- Quantity selector
- Add to cart with animations

### 🛒 Shopping Cart
- Real-time cart management
- Quantity increment/decrement
- Price calculation with tax
- Delivery charges
- Checkout process

### 💳 Payments
- Razorpay payment gateway integration
- Secure payment verification
- Payment status tracking
- Order confirmation

### 📦 Orders
- Complete order history
- Real-time order status tracking
- Delivery address display
- Order details view
- Order cancellation

### 👤 User Profile
- View and edit user information
- Manage delivery addresses
- View order history
- Account settings
- Secure logout

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React Native** | Mobile framework |
| **React Navigation** | Navigation (Stack + Bottom Tabs) |
| **Axios** | HTTP client |
| **AsyncStorage** | Local storage |
| **Context API** | State management |
| **React Native Vector Icons** | Icon library |
| **React Native Reanimated** | Smooth animations |
| **React Native Gesture Handler** | Gesture support |

---

## 📁 Folder Structure

```
mobile/
├── app/
│   ├── screens/               # All app screens
│   │   ├── auth/              # Authentication screens
│   │   └── app/               # App screens
│   ├── components/            # Reusable UI components
│   ├── navigation/            # Navigation configuration
│   ├── context/               # State management (Auth, Cart)
│   ├── services/              # API service and endpoints
│   ├── hooks/                 # Custom hooks
│   ├── utils/                 # Utilities and helpers
│   └── assets/                # Images, fonts, etc.
├── App.js                     # Main app component
├── index.js                   # Entry point
└── package.json               # Dependencies
```

---

## 🎨 UI Components

### Reusable Components

- **CustomButton** - Primary, secondary, danger variants
- **InputField** - Text input with icons
- **FoodCard** - Food item display with add to cart
- **RestaurantCard** - Restaurant display with rating
- **CategoryChip** - Category filter chips
- **Loader** - Loading spinner overlay

### Component Files

- `app/components/UIComponents.js` - All reusable components

---

## 🔌 API Integration

### Base URL Configuration

Edit `app/services/api.js`:

```javascript
const BASE_URL = 'http://192.168.1.100:5000/api';
```

### Available API Methods

All endpoints are pre-configured:

- `authAPI` - Login, Register, Get Current User
- `userAPI` - Profile, Addresses, Orders
- `restaurantAPI` - Browse restaurants, search
- `foodAPI` - Browse food, filter, search
- `orderAPI` - Create, view, cancel orders
- `paymentAPI` - Razorpay integration

### JWT Token Management

Tokens are automatically:
- Stored in AsyncStorage
- Attached to every request
- Refreshed on 401 (Unauthorized)
- Removed on logout

---

## 🎯 Screens Overview

### 1. Splash Screen
- Animated app logo
- Loading indicator
- Initial authentication check

### 2. Login Screen
- Email and password fields
- Password visibility toggle
- Forgot password link
- Social login options
- Sign up redirect

### 3. Register Screen
- Full form with validation
- Email verification
- Phone number input
- Password confirmation
- Terms & Conditions

### 4. Home Screen
- Search bar with filters
- Category carousel
- Restaurant carousel
- Items grid with lazy loading
- Infinite scroll

### 5. Food Details Screen
- Large product image
- Detailed information
- Nutrition facts
- Quantity selector
- Special instructions
- Sticky add to cart button

### 6. Cart Screen
- Item list with images
- Quantity controls
- Price breakdown
- Tax calculation
- Checkout button

### 7. Orders Screen
- Order history list
- Status-based filtering
- Order details
- Order tracking

### 8. Profile Screen
- User information display
- Edit profile form
- Address management
- Settings
- Logout

---

## 🎨 Color Palette

```
Primary Color:    #FF4500 (Orange)
Secondary Color:  #4169E1 (Blue)
Success Color:    #32CD32 (Green)
Danger Color:     #FF6B6B (Red)
Warning Color:    #FFA500 (Orange)
Text Color:       #333333 (Dark)
Secondary Text:   #666666 (Gray)
Border Color:     #E0E0E0 (Light Gray)
```

---

## 📱 Navigation Structure

```
AppStack
├── AuthNavigator
│   ├── SplashScreen
│   ├── LoginScreen
│   └── RegisterScreen
└── AppNavigator
    ├── AppTabNavigator
    │   ├── HomeTab
    │   ├── OrdersTab
    │   ├── CartTab
    │   └── ProfileTab
    └── StackScreens
        └── FoodDetails
```

---

## 🚀 Getting Started

### Quick Start (5 minutes)

```bash
# 1. Navigate to mobile folder
cd mobile

# 2. Install dependencies
npm install

# 3. Update API URL in app/services/api.js
# Change: const BASE_URL = 'http://YOUR_IP:5000/api'

# 4. Run on Android
npm run android

# Or run on iOS
npm run ios
```

### Detailed Setup

See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for complete installation and configuration instructions.

---

## 🧪 Test Account

**Email:** `admin@gmail.com`  
**Password:** `Rohit@12345`

Or register a new account via the app.

---

## 🔄 State Management

### Auth Context
- User authentication state
- JWT token storage
- User profile data
- Login/Logout handlers

### Cart Context
- Shopping cart items
- Quantity management
- Total price calculation
- Cart persistence

### Custom Hooks
- `useAuth()` - Auth operations
- `useCart()` - Cart operations
- `useDebounce()` - Debouncing
- `useFetch()` - Data fetching

---

## 📚 Available Utilities

### Validators (`app/utils/helpers.js`)
```javascript
validateEmail(email)
validatePassword(password)
validatePhone(phone)
```

### Formatters
```javascript
formatPrice(price)        // ₹100.00
formatDate(date)          // Jan 01, 2024
formatDateTime(date)      // Jan 01, 2024 10:30 AM
```

### Calculations
```javascript
calculateTotal(items)     // Sum of all item prices
groupBy(array, key)       // Group array by key
```

---

## 🎬 Animations

App includes smooth animations using React Native's built-in animation API:

- 🎨 Splash screen fade-in and scale
- 🔄 Page transitions
- ✨ Button press feedback
- 🎯 Loading spinners
- 📊 List item animations

Can be enhanced with React Native Reanimated for more complex gestures.

---

## 🔒 Security Features

- ✅ JWT token-based authentication
- ✅ Password hashing on backend
- ✅ Secure AsyncStorage
- ✅ HTTPS-ready configuration
- ✅ Input validation
- ✅ API error handling

---

## 📊 Performance Optimizations

- Lazy loading of images
- FlatList for efficient scrolling
- Component memoization ready
- Async operations non-blocking
- Minimal bundle size

---

## 🐛 Error Handling

- Try-catch in all async operations
- User-friendly error messages
- API error responses
- Validation error displays
- Fallback UI states

---

## 📝 Code Style

- Functional components with hooks
- Clear naming conventions
- Comprehensive comments
- Consistent formatting
- Modular architecture

---

## 🔄 API Response Handling

All responses follow this pattern:

```javascript
{
  success: true,
  data: { /* response data */ },
  message: "Success message"
}
```

Errors return:

```javascript
{
  success: false,
  message: "Error message",
  status: 400
}
```

---

## 🚀 Deployment

### Android Play Store
1. Generate signed APK
2. Upload to Google Play Console
3. Complete store listing
4. Submit for review

### iOS App Store
1. Create App ID in Apple Developer
2. Generate certificates and provisioning
3. Archive app in Xcode
4. Upload to TestFlight
5. Submit for review

---

## 📖 Additional Resources

- [React Native Docs](https://reactnative.dev)
- [React Navigation Docs](https://reactnavigation.org)
- [Axios Docs](https://axios-http.com)
- [AsyncStorage Docs](https://react-native-async-storage.github.io/async-storage)

---

## 🤝 Contributing

This is a complete standalone app. Feel free to:
- Customize colors and fonts
- Add new screens and features
- Integrate additional services
- Improve animations
- Add unit tests

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🎉 What's Included

✅ Complete React Native CLI setup
✅ Modern UI inspired by Zomato/Swiggy
✅ Full authentication flow
✅ All CRUD operations
✅ Payment gateway integration
✅ Reusable components
✅ Navigation setup
✅ API integration
✅ Error handling
✅ Complete documentation

---

## 🎯 Next Steps

1. Install dependencies: `npm install`
2. Configure API endpoint
3. Run on device/emulator
4. Test all features
5. Customize for your needs
6. Deploy to stores

---

**Ready to deliver! 🚚**

For setup instructions, see [SETUP_GUIDE.md](./SETUP_GUIDE.md)
