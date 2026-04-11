# 🗺️ React Native App - Architecture & Flow Guide

## 🏗️ App Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        App.js (Root)                         │
│              (Manages Auth State & Contexts)                 │
└────────────┬────────────────────────────────────────────────┘
             │
    ┌────────┴─────────┐
    │                  │
    ▼                  ▼
┌─────────────┐   ┌──────────────┐
│AuthContext  │   │CartContext   │
│(JWT Token)  │   │(Cart Items)  │
└─────────────┘   └──────────────┘
    │                  │
    └────────┬─────────┘
             │
             ▼
      ┌────────────────┐
      │RootNavigator   │
      │(Conditional)   │
      └────┬───────────┘
           │
    ┌──────┴──────┐
    │             │
    ▼             ▼
┌──────────┐  ┌──────────────┐
│AuthStack │  │AppStack      │
│(Login)   │  │(Tab Nav)     │
└──────────┘  └──────────────┘
```

---

## 🔐 Authentication Flow

```
START
  │
  ▼
┌─────────────────────┐
│  SplashScreen       │
│  (Check Token)      │
└──────┬──────────────┘
       │
   ┌───┴───────────────┐
   │                   │
   ▼ (Token exists)    ▼ (No token)
┌────────────┐    ┌──────────────┐
│App Stack   │    │LoginScreen   │
└────────────┘    └──┬───────────┘
                     │
            ┌────────┴────────┐
            │                 │
         Login           Register
            │                 │
            └────────┬────────┘
                     │
                ┌────▼─────┐
                │ Validate  │
                └────┬─────┘
                     │
        ┌────────────┴──────────────┐
        │                           │
   Success                      Failure
        │                           │
        ▼                           ▼
   Save Token            Show Error
   Save User             Clear Form
        │
        ▼
   ┌──────────────┐
   │ App Stack    │
   │ (Home Tab)   │
   └──────────────┘
```

---

## 🏠 Home Screen Architecture

```
HomeScreen
    │
    ├── 1. Fetch Data (on mount)
    │   ├── restaurantAPI.getAllRestaurants()
    │   └── foodAPI.getAllFood()
    │
    ├── 2. Filter & Search
    │   ├── filterByCategory(selectedCategory)
    │   └── filterByQuery(searchQuery)
    │
    ├── 3. Render Components
    │   ├── SearchBar (input)
    │   ├── CategorySlider (chips)
    │   ├── RestaurantCarousel (FlatList)
    │   ├── FoodGrid (FoodCards)
    │   └── PullToRefresh
    │
    └── 4. User Interactions
        ├── onSearch() → Filter foods
        ├── onCategory() → Filter by category
        ├── onRestaurantPress() → Navigate to details
        ├── onAddToCart() → Update CartContext
        └── onRefresh() → Fetch new data
```

---

## 🛒 Cart & Checkout Flow

```
FoodDetailsScreen / HomeScreen
    │
    ├── User taps "Add to Cart"
    │
    ├── Check if item exists in cart
    │   ├── YES → Increment quantity
    │   └── NO → Add new item
    │
    ├── Update CartContext
    │
    ▼
CartScreen (Bottom Tab)
    │
    ├── Display all cart items
    │   ├── Show image
    │   ├── Show name & price
    │   ├── Quantity controls (-, qty, +)
    │   └── Delete button
    │
    ├── Calculate totals
    │   ├── Subtotal (qty × price)
    │   ├── Tax (5% of subtotal)
    │   ├── Delivery fee (fixed ₹50)
    │   └── Total = subtotal + tax + delivery
    │
    └── User taps "Checkout"
        │
        ▼
    PaymentScreen (Navigate)
        │
        ├── Display order summary
        ├── Show delivery address
        │
        ├── User taps "Pay with Razorpay"
        │
        ├── Call: paymentAPI.createPaymentOrder()
        │   └── Returns: razorpay order ID
        │
        ├── Show Razorpay checkout
        │
        ├── User completes payment
        │
        ├── Call: paymentAPI.verifyPayment()
        │   └── Verify signature
        │
        ├── If Success:
        │   ├── Call: orderAPI.createOrder()
        │   ├── Clear cart
        │   ├── Navigate to Orders tab
        │   └── Show success message
        │
        └── If Failure:
            ├── Show error message
            └── Stay on payment screen
```

---

## 📦 Order Tracking Flow

```
OrdersScreen
    │
    ├── 1. Fetch Orders (onMount)
    │   └── orderAPI.getUserOrders()
    │
    ├── 2. Display Orders List
    │   └── For each order:
    │       ├── Order ID
    │       ├── Items summary
    │       ├── Status badge (color-coded)
    │       ├── Total price
    │       └── Delivery address
    │
    ├── 3. Status Display
    │   ├── 🟡 Pending (Orange)
    │   ├── 🔵 Confirmed (Blue)
    │   ├── 🟢 Delivered (Green)
    │   └── 🔴 Cancelled (Red)
    │
    ├── 4. Pull-to-Refresh
    │   └── Fetch latest orders
    │
    └── 5. User Interactions
        ├── onOrderPress() → Show details
        ├── onCancel() → Cancel order (if pending)
        └── onRefresh() → Reload data
```

---

## 👤 Profile & Settings Flow

```
ProfileScreen
    │
    ├── 1. Fetch User Data (onMount)
    │   ├── userAPI.getProfile()
    │   └── userAPI.getAddresses()
    │
    ├── 2. Display Sections
    │   │
    │   ├── Profile Header
    │   │   ├── Avatar (first letter)
    │   │   ├── Name
    │   │   ├── Email
    │   │   └── Role badge
    │   │
    │   ├── Edit Profile Section
    │   │   ├── Name input
    │   │   ├── Phone input
    │   │   └── Save/Cancel buttons
    │   │
    │   ├── Addresses Section
    │   │   ├── List of addresses
    │   │   ├── Add new address button
    │   │   └── Delete button for each
    │   │
    │   └── Settings Section
    │       ├── Help & Support
    │       ├── Terms & Conditions
    │       ├── Change Password
    │       └── Logout button
    │
    └── 3. User Actions
        ├── onEditProfile() → Call userAPI.updateProfile()
        ├── onAddAddress() → Call userAPI.addAddress()
        ├── onDeleteAddress() → Call userAPI.deleteAddress()
        └── onLogout() → Clear token & navigate to login
```

---

## 📡 API Request Flow

```
Any Screen Component
    │
    ├── Import API service
    │   └── import { foodAPI, orderAPI, etc } from services/api
    │
    ├── Call API endpoint
    │   └── foodAPI.getFoodById(id)
    │
    ▼
┌─────────────────────────────────┐
│  API Service (app/services/api.js)
│  ┌───────────────────────────────┐
│  │ Axios Instance                │
│  │ baseURL: http://IP:5000/api   │
│  └───────────────────────────────┘
└─────────────────────────────────┘
    │
    ├── Request Interceptor
    │   └── Attach JWT token from AsyncStorage
    │       Authorization: "Bearer {token}"
    │
    ▼
┌──────────────────────────────────┐
│  Backend Express Server          │
│  http://IP:5000/api              │
│  (Running on your computer)      │
└──────────────────────────────────┘
    │
    ├── Server processes request
    ├── Validates JWT token
    ├── Accesses MongoDB database
    └── Returns response
    │
    ▼
    Response Interceptor
    │
    ├── Check status code
    │   ├── 200-299: Return data
    │   ├── 401: Token expired → Auto logout
    │   └── 4xx/5xx: Return error
    │
    ▼
Component
    │
    ├── Update state with response
    ├── Show data or error
    └── Update UI
```

---

## 🔄 State Management Flow

```
Component triggers action
    │
    ├── useCart() hook
    │   ├── Get cart context
    │   ├── Call addToCart(item)
    │   │   └── setCart([...cart, item])
    │   ├── Update CartContext
    │   └── All subscribed components re-render
    │
    ├── useAuth() hook
    │   ├── Get auth context
    │   ├── Call login(credentials)
    │   │   ├── API call
    │   │   ├── Save token to AsyncStorage
    │   │   └── dispatch({type: 'SIGN_IN'})
    │   ├── Update AuthContext
    │   ├── Navigate to home
    │   └── Re-render RootNavigator
    │
    └── useCustomHook()
        ├── Local useState for component
        └── Only re-renders this component
```

---

## 📱 Navigation Structure

```
RootNavigator (conditional)
    │
    ├─ User logged in? 
    │   ├── YES → AppNavigator
    │   │         │
    │   │         ├── TabNavigator (bottom tabs)
    │   │         │   ├── HomeTab (HomeScreen)
    │   │         │   ├── OrdersTab (OrdersScreen)
    │   │         │   ├── CartTab (CartScreen)
    │   │         │   └── ProfileTab (ProfileScreen)
    │   │         │
    │   │         └── StackNavigator (detail screens)
    │   │             └── FoodDetailsScreen
    │   │
    │   └── NO → AuthNavigator
    │           ├── SplashScreen
    │           ├── LoginScreen
    │           └── RegisterScreen
```

---

## 💾 Data Flow with Contexts

```
User Action
    │
    ├── Screen component triggered
    │
    ├── Call context action
    │   └── dispatch/setCart/etc
    │
    ├── Context updates state
    │   └── All consumers notified
    │
    ├── Subscribed components 
    │   re-render with new data
    │
    └── UI updates automatically
```

---

## 🎯 Component Relationship Map

```
                    App.js
                      ╱╲
                    ╱    ╲
            AuthContext    CartContext
              ╱              ╱
          RootNavigator
         ╱              ╲
    AuthStack         AppNavigator
    ╱  │  ╲          ╱         ╲
  S  L  R        TabNav      StackNav
  │  │  │         │             │
  S  L  R    H O C P      FoodDetails
  
  S = SplashScreen
  L = LoginScreen
  R = RegisterScreen
  H = HomeScreen
  O = OrdersScreen
  C = CartScreen
  P = ProfileScreen
```

---

## 🔌 Component Composition

```
UIComponents.js (Library)
    │
    ├── CustomButton
    │   └── Used by: All screens, Forms
    │
    ├── InputField
    │   └── Used by: LoginScreen, RegisterScreen, ProfileScreen
    │
    ├── FoodCard
    │   └── Used by: HomeScreen
    │
    ├── RestaurantCard
    │   └── Used by: HomeScreen
    │
    ├── CategoryChip
    │   └── Used by: HomeScreen
    │
    └── Loader
        └── Used by: All screens during loading
```

---

## 📊 Data Sources & Sinks

```
Data Sources (read from):
├── Backend API (all data)
├── AsyncStorage (JWT token, user data)
├── Phone storage (images, cache)

Data Sinks (written to):
├── Backend API (orders, payments, profiles)
├── AsyncStorage (JWT token, user data)
├── CartContext (cart items)
├── AuthContext (user session)
├── Local component state (UI state)
```

---

## 🔄 Lifecycle of a User Session

```
1. App Opens
   └── Check AsyncStorage for token
   
2. SplashScreen
   └── Show animation while checking
   
3. Decision:
   ├── Token exists? → Go to Home
   └── No token? → Go to Login
   
4. User Logs In
   ├── Enter credentials
   ├── Call authAPI.login()
   ├── Save token
   ├── Navigate to Home
   └── Auth state updated (isSignout = false)
   
5. Browse App
   ├── Home → View products
   ├── Orders → Check history
   ├── Cart → Manage items
   └── Profile → View settings
   
6. User Logs Out
   ├── Clear token from AsyncStorage
   ├── Update auth state (isSignout = true)
   ├── Navigate to LoginScreen
   └── Session ends
   
7. App Restarts
   └── Repeat from step 2
```

---

## 🎨 UI Component Hierarchy

```
Screen (Full screen container)
  │
  ├── ScrollView/FlatList
  │   │
  │   ├── Card Component
  │   │   ├── Image
  │   │   ├── Text (name, price)
  │   │   ├── Button
  │   │   └── Badge
  │   │
  │   └── List Item
  │       ├── Row Layout
  │       ├── Text Fields
  │       └── Action Button
  │
  └── Sticky Bottom
      └── CustomButton
```

---

## 📈 State Updates Timeline

```
T=0s  → User taps "Add to Cart"
T=1ms → onClick handler executes
T=2ms → addToCart() called
T=3ms → setCart updates context
T=4ms → Subscribed components re-render
T=5ms → UI shows updated cart count
T=10ms → Alert shown to user
T=100ms → Animation completes
```

---

## 🎯 Key Design Decisions

### 1. Context API (not Redux)
```
Why? Simpler for smaller app
Contexts: Auth + Cart
Hooks: useCart, useAuth for easy access
```

### 2. Functional Components
```
Why? Modern React standard
All screens use hooks
Easier testing and understanding
```

### 3. Bottom Tab Navigation
```
Home       Orders     Cart      Profile
├─ Main    ├─ List    ├─ List   ├─ Info
├─ Browse  ├─ Details ├─ Total  ├─ Edit
└─ Search  └─ Status  └─ Pay    └─ Logout
```

### 4. API Service Layer
```
Centralized Axios instance
Auto JWT attachment
Error handling
Request/response interceptors
```

---

## 🚀 Performance Optimizations

```
1. FlatList for long lists (not ScrollView)
   ├── Virtualizes items
   └── Only renders visible items

2. Lazy loading images
   └── Load on demand

3. Component memoization ready
   └── Can add React.memo()

4. Minimized bundle
   └── No heavy dependencies

5. Efficient state updates
   ├── Context only for Auth & Cart
   └── Local state for UI

6. API caching ready
   └── Can add request caching
```

---

**This architecture is scalable, maintainable, and production-ready!** 🚀
