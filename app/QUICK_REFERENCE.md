# Quick Reference & Advanced Implementation

## 🚀 Quick Start Commands

```bash
# Navigate to app
cd app

# Install dependencies
npm install

# Start development
expo start

# Run on Android emulator
expo start --android

# Run on iOS simulator
expo start --ios

# Clear cache and rebuild
expo start --clear

# Build for production (Android)
eas build --platform android

# Build for production (iOS)
eas build --platform ios
```

---

## 📂 File Quick Reference

| File | Purpose |
|------|---------|
| `App.js` | App entry point, providers setup |
| `src/apis/api.js` | Axios instance, interceptors |
| `src/context/AuthContext.js` | Authentication state management |
| `src/context/CartContext.js` | Shopping cart state |
| `src/hooks/useAuth.js` | Hook to access auth context |
| `src/hooks/useCart.js` | Hook to access cart context |
| `src/screens/HomeScreen.js` | Main home screen UI |
| `src/components/FoodCard.js` | Reusable food item card |
| `src/utils/colors.js` | Color palette |
| `src/utils/constants.js` | App constants |

---

## 🎨 Customization Guide

### Change Primary Color

Edit `src/utils/colors.js`:
```javascript
primary: '#FF6B35',  // Change this color
secondary: '#004E89',
```

Then update `COLORS.primary` references in components.

### Change Font Size

Edit `src/utils/constants.js`:
```javascript
FONT_SIZES: {
  xs: 10,
  sm: 12,
  md: 14,      // Change these values
  lg: 16,
  // ...
}
```

### Add New Screen

1. Create file in `src/screens/NewScreen.js`
2. Add to Navigation in `src/navigation/Navigation.js`:
```javascript
<Stack.Screen name="NewScreen" component={NewScreen} />
```
3. Navigate from another screen:
```javascript
navigation.navigate('NewScreen')
```

### Add New Service

Create `src/services/newService.js`:
```javascript
import api from '../apis/api';

export const newService = {
  getData: async () => {
    const response = await api.get('/endpoint');
    return response.data;
  },
};
```

---

## 🔧 Common Patterns

### Loading State Pattern

```javascript
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
const [data, setData] = useState([]);

useEffect(() => {
  const fetch = async () => {
    try {
      setLoading(true);
      const response = await someService.getData();
      setData(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  fetch();
}, []);

if (loading) return <Loader isLoading={true} />;
if (error) return <Text>{error}</Text>;

return <View>{/* render data */}</View>;
```

### Validation Pattern

```javascript
const validateForm = () => {
  if (!email) {
    setError('Email required');
    return false;
  }
  if (!/\S+@\S+\.\S+/.test(email)) {
    setError('Invalid email');
    return false;
  }
  return true;
};

const handleSubmit = () => {
  if (!validateForm()) return;
  // Submit form
};
```

### Navigation with Parameters

```javascript
// Go to screen with params
navigation.navigate('Details', { id: 123, name: 'Pizza' });

// Receive in target screen
const route = useRoute();
const { id, name } = route.params;
```

---

## 💡 Performance Optimization

### Memoization

```javascript
import React, { memo } from 'react';

const FoodCardMemo = memo(({ item, onPress }) => (
  <FoodCard item={item} onPress={onPress} />
), (prevProps, nextProps) => {
  return prevProps.item.id === nextProps.item.id;
});

export default FoodCardMemo;
```

### Lazy Loading Images

```javascript
<Image
  source={{ uri: item.image }}
  style={styles.image}
  loadingIndicatorSource={require('./placeholder.png')}
/>
```

### FlatList Optimization

```javascript
<FlatList
  data={items}
  renderItem={renderItem}
  keyExtractor={(item) => item.id.toString()}
  removeClippedSubviews={true}
  maxToRenderPerBatch={10}
  updateCellsBatchingPeriod={50}
  initialNumToRender={10}
/>
```

---

## 🔐 Security Best Practices

### Store Sensitive Data

```javascript
import * as SecureStore from 'expo-secure-store';

// Store securely
await SecureStore.setItemAsync('token', jwtToken);

// Retrieve
const token = await SecureStore.getItemAsync('token');
```

### Validate Input

```javascript
// Always validate on client
const validateEmail = (email) => {
  const regex = /\S+@\S+\.\S+/;
  return regex.test(email);
};

// Always validate on server (done in your backend)
```

### Environment Variables

Create `.env` file:
```env
API_BASE_URL=https://food-backned.onrender.com/api
```

Access with:
```javascript
import Constants from 'expo-constants';
const apiUrl = Constants.expoConfig?.extra?.apiUrl;
```

---

## 🐛 Debugging Tips

### Enable Network Logging

```javascript
// In api.js
api.interceptors.request.use((config) => {
  console.log('API Request:', config.url, config.data);
  return config;
});

api.interceptors.response.use((response) => {
  console.log('API Response:', response.data);
  return response;
});
```

### Debug Redux/Context

```javascript
// Wrap context provider
const DebugAuthProvider = ({ children }) => {
  return (
    <AuthContext.Consumer>
      {(value) => {
        console.log('Auth State:', value);
        return <AuthProvider>{children}</AuthProvider>;
      }}
    </AuthContext.Consumer>
  );
};
```

### Network Tab in Expo Go

1. Shake device
2. Select "Network Inspect"
3. View all network requests

---

## 📱 Device Testing

### Test Different Screen Sizes

```javascript
import { useWindowDimensions } from 'react-native';

const MyComponent = () => {
  const { width, height } = useWindowDimensions();
  
  return (
    <View style={{
      width: width > 600 ? 400 : width * 0.9,
      // Responsive layout
    }}>
  );
};
```

### Test Dark Mode

```javascript
import { useColorScheme } from 'react-native';

const MyComponent = () => {
  const colorScheme = useColorScheme();
  
  const bgColor = colorScheme === 'dark' ? '#000' : '#fff';
  
  return <View style={{ backgroundColor: bgColor }} />;
};
```

---

## 🚀 Deployment Checklist

- [ ] Update version in `package.json`
- [ ] Test all screens thoroughly
- [ ] Check API endpoints
- [ ] Remove console.log statements
- [ ] Update app icons
- [ ] Update splash screen
- [ ] Test on real devices
- [ ] Check app permissions
- [ ] Update app.json configuration
- [ ] Generate signed APK/IPA
- [ ] Submit to stores

---

## 📊 Analytics Integration Example

```javascript
// Create analytics service
export const analyticsService = {
  logEvent: async (eventName, data) => {
    try {
      // Send to your analytics backend
      await api.post('/analytics/events', {
        event: eventName,
        data,
        timestamp: new Date()
      });
    } catch (err) {
      console.error('Analytics error:', err);
    }
  }
};

// Use in screens
import { analyticsService } from '../services/analyticsService';

const HomeScreen = () => {
  useEffect(() => {
    analyticsService.logEvent('home_screen_viewed', {
      timestamp: Date.now()
    });
  }, []);
};
```

---

## 🎯 Feature Implementation Checklist

### Core Features
- [x] Authentication (Login/Register)
- [x] Home Screen with Food Listing
- [x] Food Search
- [x] Cart Management
- [x] Order History
- [x] User Profile
- [x] Bottom Tab Navigation

### Advanced Features
- [ ] Payment Gateway Integration
- [ ] Order Tracking with Maps
- [ ] Push Notifications
- [ ] Image Upload (Profile, Reviews)
- [ ] Reviews & Ratings
- [ ] Wishlist/Favorites
- [ ] Referral System
- [ ] Chat Support
- [ ] Offline Mode
- [ ] Analytics

---

## 📚 Useful Libraries to Add

### For Enhanced UI
```json
"react-native-snap-carousel": "^3.9.1",
"lottie-react-native": "^6.4.1",
"react-native-bottom-sheet": "^4.4.5"
```

### For Location
```json
"expo-location": "~16.1.0",
"react-native-maps": "1.2.0"
```

### For Notifications
```json
"expo-notifications": "~0.27.1"
```

### For Image Handling
```json
"expo-image-picker": "~14.3.2",
"react-native-image-crop-picker": "^0.37.2"
```

---

## 🎓 Learning Resources

1. **React Native**: https://reactnative.dev/docs
2. **Expo**: https://docs.expo.dev/
3. **React Navigation**: https://reactnavigation.org/docs
4. **Context API**: https://react.dev/reference/react/useContext
5. **Axios**: https://axios-http.com/docs

---

## 🤝 Contributing

To add new features:
1. Create feature branch
2. Implement feature with proper error handling
3. Test thoroughly
4. Create pull request
5. Code review & merge

---

## ✨ Tips for Success

1. **Start Small**: Build MVP first
2. **Test Early**: Test features as you build
3. **Use Console**: Console.log for debugging
4. **Read Docs**: Always check official docs
5. **Ask Questions**: Use Stack Overflow & communities
6. **Version Control**: Commit frequently
7. **Performance**: Profile and optimize
8. **User Feedback**: Test with real users

---

## 🎉 You're Ready!

Your app is fully configured and ready for development. Start building amazing features!

For issues: Check SETUP_GUIDE.md or API_INTEGRATION_GUIDE.md

Happy coding! 🚀
