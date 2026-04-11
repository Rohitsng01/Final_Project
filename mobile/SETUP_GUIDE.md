# React Native Food Delivery App - Complete Setup Guide

This is a complete, production-ready React Native mobile app for your food delivery backend.

## 📋 Table of Contents

1. [Project Structure](#project-structure)
2. [Prerequisites](#prerequisites)
3. [Installation](#installation)
4. [Configuration](#configuration)
5. [Running the App](#running-the-app)
6. [Features](#features)
7. [API Integration](#api-integration)
8. [Troubleshooting](#troubleshooting)

---

## 🏗️ Project Structure

```
mobile/
├── app/
│   ├── screens/
│   │   ├── auth/
│   │   │   ├── SplashScreen.js      (Animated splash)
│   │   │   ├── LoginScreen.js       (User login)
│   │   │   └── RegisterScreen.js    (New user registration)
│   │   └── app/
│   │       ├── HomeScreen.js        (Main feed with categories)
│   │       ├── FoodDetailsScreen.js (Food item details)
│   │       ├── CartScreen.js        (Shopping cart)
│   │       ├── OrdersScreen.js      (Order history)
│   │       └── ProfileScreen.js     (User profile)
│   │
│   ├── components/
│   │   └── UIComponents.js          (Reusable UI components)
│   │
│   ├── navigation/
│   │   └── RootNavigator.js         (Navigation setup)
│   │
│   ├── context/
│   │   ├── AuthContext.js           (Auth state)
│   │   └── CartContext.js           (Cart state)
│   │
│   ├── services/
│   │   └── api.js                   (API client & endpoints)
│   │
│   ├── hooks/
│   │   └── index.js                 (Custom hooks)
│   │
│   ├── utils/
│   │   ├── theme.js                 (Colors, fonts, spacing)
│   │   └── helpers.js               (Utility functions)
│   │
│   └── assets/
│       └── (Images, fonts, etc.)
│
├── App.js                           (Main app component)
├── index.js                         (Entry point)
├── app.json                         (App config)
├── package.json                     (Dependencies)
└── .gitignore
```

---

## 📱 Prerequisites

### Required Software
- **Node.js** v14+ (recommended v18+)
- **npm** or **yarn** version 6+
- **React Native CLI** - Install globally: `npm install -g react-native-cli`

### For Android Development
- Android Studio or Android SDK
- Android SDK version 10+ (API level 29)
- Java JDK 11+
- Emulator or Physical Device

### For iOS Development (macOS only)
- Xcode 13+
- CocoaPods
- iOS Deployment Target: 11.0+
- Simulator or Physical Device

---

## 🚀 Installation

### Step 1: Setup React Native Environment

Follow the official React Native documentation:
- **Android Setup**: https://reactnative.dev/docs/environment-setup
- **iOS Setup**: https://reactnative.dev/docs/environment-setup

### Step 2: Navigate to Mobile Directory

```bash
cd mobile
```

### Step 3: Install Dependencies

```bash
npm install
# or
yarn install
```

### Step 4: Install Pod Dependencies (iOS Only)

```bash
cd ios
pod install
cd ..
```

---

## ⚙️ Configuration

### Step 1: Update API Base URL

Edit `app/services/api.js` and change the BASE_URL:

```javascript
// Change this to your backend IP address
const BASE_URL = 'http://192.168.1.100:5000/api';
```

⚠️ **Important:** 
- For Android emulator: Use your computer's IP address (check with `ipconfig` on Windows)
- For iOS simulator: Use `localhost` if backend is on same machine
- For physical device: Use your computer's local network IP

### Step 2: Create .env File (Optional)

You can create `.env` file in the mobile root for environment variables:

```bash
API_BASE_URL=http://192.168.1.100:5000/api
RAZORPAY_KEY_ID=your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
```

---

## ▶️ Running the App

### Android

#### Using Emulator:
```bash
# Start Metro bundler (Terminal 1)
npm start

# In another terminal, run on Android
npm run android

# Or with specific emulator
npx react-native run-android --simulator="Pixel_4a_API_30"
```

#### Using Physical Device:
1. Enable USB Debugging on your device
2. Connect via USB cable
3. Run: `npm run android`

### iOS

#### Using Simulator:
```bash
# Start Metro bundler (Terminal 1)
npm start

# In another terminal, run on iOS
npm run ios

# Or with specific simulator
npm run ios -- --simulator="iPhone 14"
```

#### Using Physical Device:
1. Open Xcode: `open ios/FoodDeliveryApp.xcworkspace`
2. Configure signing and provisioning
3. Select device and build

### Reset Cache (if needed)

```bash
npm run reset
```

---

## ✨ Features Included

### 🔐 Authentication
- ✅ User Registration with validation
- ✅ Secure Login with JWT
- ✅ Auto-login via AsyncStorage
- ✅ Forgot Password (UI ready)
- ✅ Logout with confirmation

### 🏠 Home Screen
- ✅ Search restaurants and food
- ✅ Category filtering (Tiffin, Sweets, Ice Cream, Fast Food)
- ✅ Horizontal restaurant carousel
- ✅ Food items grid
- ✅ Pull-to-refresh
- ✅ Smooth animations

### 🍔 Food Details
- ✅ High-quality image display
- ✅ Rating and reviews
- ✅ Price display
- ✅ Quantity selector
- ✅ Special instructions
- ✅ Nutrition information
- ✅ Quick add to cart

### 🛒 Shopping Cart
- ✅ Item list with quantity controls
- ✅ Real-time price calculation
- ✅ Delete items
- ✅ Price breakdown (subtotal, tax, delivery)
- ✅ Checkout button

### 💳 Payments (Razorpay)
- ✅ Order creation
- ✅ Razorpay integration
- ✅ Payment verification
- ✅ Success/Failure handling

### 📦 Orders
- ✅ Order history
- ✅ Status tracking (Pending, Confirmed, Delivered)
- ✅ Order details
- ✅ Delivery address
- ✅ Pull-to-refresh

### 👤 Profile
- ✅ User information
- ✅ Edit profile
- ✅ Address management
- ✅ Favorites (UI ready)
- ✅ Help & Support
- ✅ Secure logout

### 📱 Navigation
- ✅ Bottom tab navigation
- ✅ Stack navigation for details
- ✅ Smooth transitions
- ✅ Gesture handling

---

## 🌐 API Integration

The app is fully integrated with your Express.js backend. No additional setup needed!

### Configured API Endpoints:

**Authentication**
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user

**Users**
- `GET /users/profile` - Get profile
- `PUT /users/profile` - Update profile
- `GET/POST/DELETE /users/address` - Manage addresses
- `GET /users/orders` - Get order history

**Restaurants**
- `GET /restaurants` - Get all restaurants
- `GET /restaurants/:id` - Get by ID
- `GET /restaurants/search` - Search

**Food Items**
- `GET /food` - Get all food
- `GET /food/:id` - Get by ID
- `GET /food/category/:cat` - Filter by category
- `GET /food/restaurant/:id` - Get by restaurant
- `GET /food/search` - Search food

**Orders**
- `POST /orders` - Create order
- `GET /orders` - Get user orders
- `GET /orders/:id` - Get order details
- `PUT /orders/:id/cancel` - Cancel order

**Payments**
- `POST /payments/create-order` - Create Razorpay order
- `POST /payments/verify` - Verify payment

All API requests automatically include JWT token from AsyncStorage.

---

## 🎨 Customization

### Change App Colors

Edit `app/utils/theme.js`:

```javascript
export const colors = {
  primary: '#FF4500',        // Main orange
  primaryLight: '#FFF0E6',
  primaryDark: '#E63E00',
  // ... more colors
};
```

### Change App Name

Edit `app.json`:

```json
{
  "name": "FoodDeliveryApp",
  "displayName": "Your App Name"
}
```

### Add App Logo

Replace assets in `app/assets/` folder and import in SplashScreen.

### Customize Fonts

Install a custom font package and update typography in `app/utils/theme.js`.

---

## 🐛 Troubleshooting

### Problem: "Metro Bundler" connection error

**Solution:**
```bash
npm start -- --reset-cache
# Or kill process and restart
```

### Problem: Badge-related errors

**Solution:**
Install missing dependency:
```bash
npm install react-native-gesture-handler
npm install react-native-reanimated
npx react-native link
```

### Problem: "Connection Refused" to backend

**Solution:**
1. Check backend is running: `npm start` in backend folder
2. Verify correct IP address in `app/services/api.js`
3. Ensure same WiFi network for physical device
4. Disable firewall temporarily to test

### Problem: AsyncStorage errors

**Solution:**
```bash
npm install @react-native-async-storage/async-storage
npx react-native link @react-native-async-storage/async-storage
```

### Problem: Gradle/Build errors (Android)

**Solution:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### Problem: Pod install errors (iOS)

**Solution:**
```bash
cd ios
rm -rf Pods
rm Podfile.lock
pod install
cd ..
npm run ios
```

---

## 📊 Default Login Credentials

Use these credentials to test the app:

**Admin Account:**
- Email: `admin@gmail.com`
- Password: `Rohit@12345`

**Or Register New Account:**
- Use the Register screen to create new user

---

## 🚀 Production Build

### Android APK

```bash
cd android
./gradlew assembleRelease
# APK location: android/app/build/outputs/apk/release/app-release.apk
```

### iOS IPA

```bash
cd ios
xcodebuild -workspace FoodDeliveryApp.xcworkspace \
  -scheme FoodDeliveryApp \
  -configuration Release \
  -derivedDataPath build
```

---

## 📚 Dependencies

Main packages used:

| Package | Version | Purpose |
|---------|---------|---------|
| react | 18.2.0 | UI framework |
| react-native | 0.73.4 | Mobile framework |
| @react-navigation | 6.x | Navigation |
| axios | 1.6.2 | HTTP requests |
| @react-native-async-storage | 1.21.0 | Local storage |
| react-native-vector-icons | 10.0.0 | Icons |
| react-native-reanimated | 3.6.0 | Animations |
| react-native-gesture-handler | 2.14.0 | Gestures |

---

## 📝 Notes

- App uses Context API for state management (no Redux)
- All API calls use JWT authentication
- Offline support can be added with Redux Persist
- Image caching can be improved with react-native-cached-image
- Push notifications can be added with Firebase Cloud Messaging

---

## 🎯 Next Steps

1. ✅ Install dependencies
2. ✅ Configure API URL
3. ✅ Run on Android/iOS
4. ✅ Login with test account
5. ✅ Test all features
6. ✅ Customize to your needs
7. ✅ Deploy to stores

---

## 📞 Support

For issues or questions:
1. Check troubleshooting section above
2. Verify backend is running
3. Check API endpoint connectivity
4. Review console logs in React Native Debugger
5. Check firewall/antivirus settings

---

**Happy Coding! 🚀**

Last Updated: April 2026
React Native Version: 0.73.4
