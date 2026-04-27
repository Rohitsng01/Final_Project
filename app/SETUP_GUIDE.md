# React Native Food Delivery App - Complete Setup Guide

## 🚀 Project Overview

A modern, premium Food Delivery App built with React Native CLI, inspired by Blinkit and Zepto. Features include:

- ✅ Modern, premium UI with smooth animations
- ✅ Seamless authentication (Login/Register)
- ✅ Real-time cart management
- ✅ Order tracking and history
- ✅ Location-based services
- ✅ Multiple payment methods
- ✅ Responsive design for all devices

---

## 📋 Prerequisites

Before starting, ensure you have:

1. **Node.js & npm** (v16+)
   - Download: https://nodejs.org/
   
2. **Expo CLI**
   ```bash
   npm install -g expo-cli
   ```

3. **React Native CLI**
   ```bash
   npm install -g react-native-cli
   ```

4. **Git** (for version control)

5. **Android Studio** (for Android development)
   - Download: https://developer.android.com/studio

6. **Xcode** (for iOS development - macOS only)
   - Download from App Store

---

## 🔧 Installation & Setup

### 1. Initialize Expo Project

```bash
cd app
npm install
```

### 2. Install All Dependencies

All dependencies are listed in `package.json` and will be installed automatically.

Key packages:
- `react-native`: Core framework
- `@react-navigation`: Navigation (Stack + Bottom Tabs)
- `axios`: API calls
- `expo-linear-gradient`: Gradient UI elements
- `react-native-reanimated`: Smooth animations
- `@react-native-async-storage/async-storage`: Local storage
- `react-native-vector-icons`: Icons

### 3. Configure Environment Variables

Create a `.env` file in the `app` directory:

```env
API_BASE_URL=https://food-backned.onrender.com/api
RAZORPAY_KEY=your_razorpay_key_here
LOG_LEVEL=debug
```

### 4. Update API Configuration

The API is already configured in `src/apis/api.js` to connect to:
```
https://food-backned.onrender.com/api
```

No changes needed if you're using the provided backend.

---

## 📁 Project Structure

```
app/
├── App.js                          # Main App entry point
├── package.json                    # Dependencies
├── app.json                        # Expo config
├── assets/                         # Images, fonts, etc.
├── src/
│   ├── apis/
│   │   └── api.js                 # Axios instance with interceptors
│   ├── services/
│   │   ├── authService.js         # Authentication API calls
│   │   ├── userService.js         # User profile API calls
│   │   ├── foodService.js         # Food items API calls
│   │   ├── restaurantService.js   # Restaurant API calls
│   │   ├── orderService.js        # Order API calls
│   │   └── paymentService.js      # Payment API calls
│   ├── context/
│   │   ├── AuthContext.js         # Auth Context Provider
│   │   └── CartContext.js         # Cart Context Provider
│   ├── hooks/
│   │   ├── useAuth.js             # Hook for Auth context
│   │   └── useCart.js             # Hook for Cart context
│   ├── screens/
│   │   ├── SplashScreen.js        # Splash/Loading screen
│   │   ├── LoginScreen.js         # Login screen
│   │   ├── RegisterScreen.js      # Registration screen
│   │   ├── HomeScreen.js          # Home screen (main UI)
│   │   ├── CartScreen.js          # Shopping cart screen
│   │   ├── OrdersScreen.js        # Order history screen
│   │   └── ProfileScreen.js       # User profile screen
│   ├── components/
│   │   ├── CustomButton.js        # Reusable button component
│   │   ├── InputField.js          # Reusable input component
│   │   ├── Header.js              # App header component
│   │   ├── BannerCarousel.js      # Auto-scrolling banners
│   │   ├── CategoryList.js        # Food categories
│   │   ├── FoodCard.js            # Food item card
│   │   ├── RestaurantCard.js      # Restaurant card
│   │   └── Loader.js              # Loading overlay
│   ├── navigation/
│   │   └── Navigation.js          # Navigation setup (Stack + Tabs)
│   └── utils/
│       ├── colors.js              # Color palette (Blinkit/Zepto inspired)
│       └── constants.js           # App constants & config
```

---

## 🎨 UI/UX Features

### Modern Design Elements

1. **Color Palette** (Blinkit/Zepto inspired)
   - Primary: `#10B981` (Green)
   - Secondary: `#F59E0B` (Orange)
   - Accent: `#EF4444` (Red)

2. **Rounded Cards**
   - Border radius: 15-20px
   - Soft shadows
   - Clean separation

3. **Smooth Animations**
   - Toast notifications
   - Loading animations
   - Screen transitions
   - Card interactions

4. **Responsive Layout**
   - Grid system for food items
   - Flexible components
   - Mobile-first design

---

## 🛠️ Running the App

### Development Mode

```bash
cd app
expo start
```

Then:
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Press `w` for web browser

### Android Device

```bash
cd app
expo start --android
```

### iOS Device (macOS only)

```bash
cd app
expo start --ios
```

### Build for Production

**Android APK:**
```bash
eas build --platform android
```

**iOS App:**
```bash
eas build --platform ios
```

---

## 🔐 Authentication Flow

### Login Flow
1. User enters email and password
2. API validates credentials
3. JWT token returned and stored in AsyncStorage
4. User automatically logged in on app restart
5. Token attached to all API requests

### Register Flow
1. User enters name, email, phone, password
2. Form validation on client side
3. API creates new user account
4. User automatically logged in after registration
5. Redirect to home screen

### Logout Flow
1. User taps logout
2. JWT token removed from AsyncStorage
3. Local state cleared
4. Redirect to login screen

---

## 🛒 Cart System

### Features
- Add/remove items
- Update quantities
- Persistent storage (AsyncStorage)
- Automatic calculations:
  - Subtotal
  - Taxes (5%)
  - Delivery charges (₹40 or free above ₹500)
  - Total

### Code Example
```javascript
import { useCart } from '../hooks/useCart';

const MyComponent = () => {
  const { addToCart, cartItems, getTotal } = useCart();

  return (
    <CustomButton 
      title="Add to Cart"
      onPress={() => addToCart({
        id: 1,
        name: 'Biryani',
        price: 250,
        image: 'url'
      })}
    />
  );
};
```

---

## 🔌 API Integration

### Making API Calls

Example with Food Service:

```javascript
import foodService from '../services/foodService';

const HomeScreen = () => {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await foodService.getAllFoodItems();
        setFoods(response.data);
      } catch (error) {
        console.error('Error:', error);
      }
    };
    fetchFoods();
  }, []);

  return (
    // JSX here
  );
};
```

### API Endpoints

All endpoints expect requests to the backend at:
```
https://food-backned.onrender.com/api
```

**Authentication:**
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `POST /auth/logout` - Logout user
- `GET /auth/profile` - Get user profile

**Food Items:**
- `GET /food` - Get all food items
- `GET /food/:id` - Get specific food item
- `GET /food/search?q=query` - Search food items

**Restaurants:**
- `GET /restaurants` - Get all restaurants
- `GET /restaurants/:id` - Get specific restaurant
- `GET /restaurants/:id/food` - Get restaurant's food items

**Orders:**
- `POST /orders` - Create new order
- `GET /orders` - Get user's orders
- `GET /orders/:id` - Get specific order details

**Payments:**
- `POST /payments/create-order` - Create payment order
- `POST /payments/verify` - Verify payment

---

## 📦 State Management

### Context API Usage

**AuthContext:**
```javascript
import { useAuth } from '../hooks/useAuth';

const MyComponent = () => {
  const { user, token, login, logout, isSignedIn } = useAuth();
  
  // Use auth state and functions
};
```

**CartContext:**
```javascript
import { useCart } from '../hooks/useCart';

const MyComponent = () => {
  const { 
    cartItems, 
    addToCart, 
    removeFromCart,
    getTotal 
  } = useCart();
  
  // Use cart state and functions
};
```

---

## 🎯 Key Features Implementation

### 1. Search Functionality
Located in HomeScreen - integrates with `foodService.searchFood()`

### 2. Category Filtering
- Categories defined in `utils/constants.js`
- Used in `components/CategoryList.js`

### 3. Location Selection
Header shows current location
- Tap location to change
- Integration ready for `expo-location`

### 4. Image Uploads
- User profile: Tap camera icon in ProfileScreen
- Integration with `expo-image-picker` ready

### 5. Payment Integration
- Razorpay API ready in `services/paymentService.js`
- Call `createPaymentOrder()` before checkout
- Verify with `verifyPayment()`

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] Login with valid credentials
- [ ] Register new account
- [ ] Browse home screen
- [ ] Add items to cart
- [ ] View cart and checkout
- [ ] View order history
- [ ] Update profile
- [ ] Logout and re-login

### Debug Mode

Enable logs:
```javascript
// In App.js
import { LogBox } from 'react-native';
LogBox.ignoreAllLogs();  // Hide all warnings
```

---

## 🐛 Troubleshooting

### Issue: Blank Screen
**Solution:**
```bash
expo start --clear
```

### Issue: API Not Connecting
**Check:**
1. Backend URL in `src/apis/api.js`
2. Network connectivity
3. CORS headers on backend
4. Token expiry

### Issue: AsyncStorage Data Lost
**Solution:**
```bash
expo start -c  # Clear cache
```

### Issue: Navigation Not Working
**Check:**
1. Provider wrapping in App.js
2. Screen names match in Navigation.js
3. Navigation params passed correctly

---

## 📱 Platform-Specific Notes

### Android
- Minimum SDK: API 21+
- Target SDK: API 33+
- Permissions added automatically by Expo

### iOS
- Minimum iOS version: 13.0+
- Pod dependencies auto-installed
- Xcode 14+ recommended

---

## 🚀 Deployment

### iOS Deployment
```bash
eas build --platform ios --auto-submit
```

### Android Deployment  
```bash
eas build --platform android
eas submit --platform android
```

### Web (Beta)
```bash
expo start --web
expo export:web
```

---

## 📚 Additional Resources

- **React Native Docs:** https://reactnative.dev/
- **Expo Docs:** https://docs.expo.dev/
- **React Navigation:** https://reactnavigation.org/
- **Axios Docs:** https://axios-http.com/

---

## 💡 Next Steps

1. **Connect Real Backend**: Update API endpoints
2. **Add More Screens**: Food details, restaurant details, checkout
3. **Payment Integration**: Razorpay live integration
4. **Location Services**: Real location tracking with `expo-location`
5. **Push Notifications**: Implement with `expo-notifications`
6. **Performance**: Optimize with React.memo and lazy loading
7. **Testing**: Add unit and integration tests

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Review console logs
3. Check API response format
4. Verify all dependencies are installed

Happy coding! 🎉
