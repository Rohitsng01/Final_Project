# 🍔 FoodDelivery React Native App

A modern, premium food delivery mobile application built with React Native CLI. Inspired by Blinkit and Zepto with smooth animations, clean UI, and seamless functionality.

## ✨ Features

### Core Features
- ✅ **Modern Premium UI**: Inspired by Blinkit/Zepto with smooth animations
- ✅ **Authentication**: Secure login/register with JWT tokens
- ✅ **Wide Food Selection**: Browse restaurants and food items
- ✅ **Smart Search**: Search and filter food items
- ✅ **Shopping Cart**: Add/remove items, manage quantities
- ✅ **Order Management**: Place orders, track history
- ✅ **User Profile**: Manage profile and preferences
- ✅ **Responsive Design**: Works on all device sizes
- ✅ **Smooth Animations**: Polished user interactions
- ✅ **Persistent State**: Data saved across sessions

### Technical Highlights
- 🔐 JWT authentication with automatic token refresh
- 📱 Bottom tab navigation + Stack navigation
- 🎯 Context API for state management
- 🔄 Axios with global error handling
- 💾 AsyncStorage for local data persistence
- 🎨 Beautiful gradient components
- ⚡ Optimized performance with lazy loading
- 📍 Location-based features ready

## 🛠️ Tech Stack

```
Frontend:
├── React Native (v0.71.13)
├── Expo (v49.0.0)
├── React Navigation (v6.x)
├── Context API
├── AsyncStorage
├── Axios
├── React Native Reanimated
└── Expo Linear Gradient

Backend:
└── https://food-backned.onrender.com/api
```

## 📂 Project Structure

```
app/
├── App.js                          # Main app entry
├── package.json                    # Dependencies
├── SETUP_GUIDE.md                 # Complete setup guide
├── API_INTEGRATION_GUIDE.md        # API examples
├── QUICK_REFERENCE.md             # Quick commands
├── src/
│   ├── apis/                      # API configuration
│   ├── services/                  # API services
│   ├── context/                   # State management
│   ├── hooks/                     # Custom hooks
│   ├── screens/                   # App screens
│   ├── components/                # Reusable components
│   ├── navigation/                # Navigation setup
│   ├── utils/                     # Colors, constants
│   └── assets/                    # Images, fonts
└── [your-app-specific-files]/
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- Expo CLI: `npm install -g expo-cli`
- React Native CLI: `npm install -g react-native-cli`
- Android Studio or Xcode (for device testing)

### Installation

1. **Navigate to app directory**
   ```bash
   cd app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   expo start
   ```

4. **Run on your device/emulator**
   - Press `a` for Android
   - Press `i` for iOS (macOS only)
   - Press `w` for web

## 📖 Documentation

- **[SETUP_GUIDE.md](./SETUP_GUIDE.md)** - Complete setup and configuration guide
- **[API_INTEGRATION_GUIDE.md](./API_INTEGRATION_GUIDE.md)** - API usage examples
- **[QUICK_REFERENCE.md](./QUICK_REFERENCE.md)** - Commands and quick tips

## 🎨 UI Components

### Pre-built Components
- `CustomButton` - Gradient and outline buttons
- `InputField` - Form inputs with validation
- `Header` - App header with location
- `BannerCarousel` - Auto-scrolling image carousel
- `CategoryList` - Horizontal category scroll
- `FoodCard` - Food item card with add to cart
- `RestaurantCard` - Restaurant listing card
- `Loader` - Loading overlay

## 🔌 API Integration

**Base URL**: `https://food-backned.onrender.com/api`

### Services Available
- `authService` - Login, Register, Profile
- `foodService` - Browse and search food items
- `restaurantService` - Restaurant listings
- `orderService` - Order management
- `paymentService` - Payment processing
- `userService` - User profile management

All API calls automatically include JWT token authentication.

## 📱 Screens

1. **SplashScreen** - App loading animation
2. **LoginScreen** - User authentication
3. **RegisterScreen** - New user registration
4. **HomeScreen** - Main shopping interface
5. **CartScreen** - Shopping cart management
6. **OrdersScreen** - Order history
7. **ProfileScreen** - User profile and settings

## 🎯 State Management

### AuthContext
```javascript
import { useAuth } from './src/hooks/useAuth';

const { user, token, login, logout, isSignedIn } = useAuth();
```

### CartContext
```javascript
import { useCart } from './src/hooks/useCart';

const { 
  cartItems, 
  addToCart, 
  removeFromCart, 
  getTotal 
} = useCart();
```

## 🔐 Security Features

- JWT token authentication
- Secure token storage with Expo Secure Store
- Automatic token injection in API calls
- Global error handling for 401 responses
- Input validation on forms
- Secure logout implementation

## 🎨 Customization

### Change Color Theme
Edit `src/utils/colors.js`:
```javascript
export const COLORS = {
  primary: '#10B981',  // Change primary green
  secondary: '#F59E0B',
  // ... other colors
};
```

### Add New Screen
1. Create file in `src/screens/`
2. Add to Navigation in `src/navigation/Navigation.js`
3. Navigate from other screens using `navigation.navigate()`

### Add New API Service
1. Create file in `src/services/`
2. Use the `api` instance from `src/apis/api.js`
3. Import and use in screens/components

## 🚀 Deployment

### Android
```bash
eas build --platform android
eas submit --platform android
```

### iOS
```bash
eas build --platform ios
eas submit --platform ios
```

## 🧪 Testing

- Test on Android emulator
- Test on iOS simulator
- Test on physical devices
- Test with slow network
- Test with offline mode

## 🐛 Troubleshooting

### Issue: Blank Screen
```bash
expo start --clear
```

### Issue: Module not found
```bash
npm install
npx expo install missing-package-name
```

### Issue: API not connecting
- Check backend URL in `src/apis/api.js`
- Ensure network connectivity
- Check authentication token

### Issue: AsyncStorage error
```bash
expo start --clear
```

## 📚 Resources

- [React Native Docs](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Guide](https://reactnavigation.org/)
- [Axios Documentation](https://axios-http.com/)

## 🎯 Next Steps

1. **Customize Theme**: Update colors and fonts
2. **Add Fields**: Extend user model with additional data
3. **Payment Integration**: Implement Razorpay
4. **Location Services**: Add real location tracking
5. **Push Notifications**: Implement notifications
6. **Image Upload**: Add profile/product image upload
7. **Advanced Features**: Reviews, ratings, favorites

## 💡 Key Classes and Functions

### Authentication
```javascript
const { login, register, logout, user, token } = useAuth();
```

### Shopping Cart
```javascript
const { addToCart, removeFromCart, cartItems, getTotal } = useCart();
```

### Navigation
```javascript
navigation.navigate('ScreenName', { params: data });
navigation.goBack();
```

### API Calls
```javascript
const response = await foodService.getAllFoodItems();
```

## 📊 Performance Tips

- Use `React.memo` for expensive components
- Implement lazy loading for images
- Optimize FlatList rendering
- Use `useFocusEffect` for screen focus events
- Minimize re-renders with useCallback

## 🆘 Getting Help

1. Check the appropriate documentation file
2. Review console logs and error messages
3. Test API endpoints with Postman
4. Check network tab in Expo Inspector
5. Refer to React Native and Expo docs

## 📝 License

This project is open-source and available under the MIT License.

## ✅ Checklist Before Launch

- [ ] Test all screens on device
- [ ] Verify API connectivity
- [ ] Test authentication flow
- [ ] Check cart functionality
- [ ] Test on Android and iOS
- [ ] Remove console.log statements
- [ ] Update app version
- [ ] Update app icons
- [ ] Update splash screen
- [ ] Performance optimization
- [ ] Security review

## 🎉 Ready to Launch!

Your Food Delivery app is fully functional and ready for customization and deployment.

Start with [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed instructions.

---

**Built with ❤️ for amazing food delivery experiences** 🍔🍕🍜
