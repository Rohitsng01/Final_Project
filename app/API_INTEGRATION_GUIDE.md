# API Integration Guide & Examples

## 🔗 API Connection Overview

**Base URL:** `https://food-backned.onrender.com/api`

All API calls go through the Axios instance configured in `src/apis/api.js`, which automatically:
- Attaches JWT token to requests
- Handles authentication errors
- Manages timeouts
- Handles network errors

---

## 📍 Authentication Service Examples

### Login Example

```javascript
import { useAuth } from '../hooks/useAuth';
import { useState } from 'react';

const MyLoginComponent = () => {
  const { login, loading, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const response = await login(email, password);
      console.log('Logged in:', response.user);
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  return (
    <CustomButton 
      title="Login"
      onPress={handleLogin}
      loading={loading}
    />
  );
};
```

### Register Example

```javascript
import { useAuth } from '../hooks/useAuth';

const MyRegisterComponent = () => {
  const { register, loading } = useAuth();

  const handleRegister = async () => {
    try {
      await register({
        name: 'John Doe',
        email: 'john@example.com',
        phone: '9876543210',
        password: 'password123'
      });
      // Automatically logged in after registration
    } catch (err) {
      console.error('Registration failed:', err);
    }
  };

  return <CustomButton title="Register" onPress={handleRegister} />;
};
```

---

## 🍔 Food Service Examples

### Get All Food Items

```javascript
import foodService from '../services/foodService';
import { useState, useEffect } from 'react';

const FoodListComponent = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await foodService.getAllFoodItems();
        setFoods(response.data);
      } catch (err) {
        console.error('Error:', err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, []);

  if (loading) return <Loader isLoading={true} />;

  return (
    <FlatList
      data={foods}
      renderItem={({ item }) => <FoodCard item={item} />}
      keyExtractor={(item) => item.id.toString()}
    />
  );
};
```

### Search Food Items

```javascript
import foodService from '../services/foodService';
import { useState } from 'react';

const SearchComponent = () => {
  const [results, setResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = async (query) => {
    setSearchQuery(query);
    
    if (query.length < 2) {
      setResults([]);
      return;
    }

    try {
      const response = await foodService.searchFood(query);
      setResults(response.data);
    } catch (err) {
      console.error('Search failed:', err);
    }
  };

  return (
    <InputField
      placeholder="Search food..."
      value={searchQuery}
      onChangeText={handleSearch}
      icon="magnify"
    />
  );
};
```

---

## 🏪 Restaurant Service Examples

### Get All Restaurants

```javascript
import restaurantService from '../services/restaurantService';
import { useState, useEffect } from 'react';

const RestaurantListComponent = () => {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        const response = await restaurantService.getAllRestaurants();
        setRestaurants(response.data);
      } catch (err) {
        console.error('Error:', err);
      }
    };

    fetchRestaurants();
  }, []);

  return (
    <FlatList
      data={restaurants}
      renderItem={({ item }) => <RestaurantCard item={item} />}
      keyExtractor={(item) => item.id.toString()}
      scrollEnabled={false}
    />
  );
};
```

### Get Restaurant Food Items

```javascript
const RestaurantDetailsComponent = ({ restaurantId }) => {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await restaurantService.getRestaurantFood(restaurantId);
        setFoods(response.data);
      } catch (err) {
        console.error('Error:', err);
      }
    };

    fetchFoods();
  }, [restaurantId]);

  return (
    // Show foods for specific restaurant
  );
};
```

### Get Nearby Restaurants

```javascript
const NearbyComponent = () => {
  useEffect(() => {
    const getNearbyCafes = async () => {
      try {
        // Get user location first (using expo-location or similar)
        const response = await restaurantService.getNearbyRestaurants(
          28.6139,  // latitude
          77.2090,  // longitude
          5         // radius in km
        );
        console.log('Nearby restaurants:', response.data);
      } catch (err) {
        console.error('Error:', err);
      }
    };

    getNearbyCafes();
  }, []);

  return <View />;
};
```

---

## 🛒 Cart Management Examples

### Add Item to Cart

```javascript
import { useCart } from '../hooks/useCart';

const ProductComponent = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image
    });
    // Show toast: Item added to cart!
  };

  return (
    <CustomButton 
      title="Add to Cart"
      onPress={handleAddToCart}
    />
  );
};
```

### Get Cart Total

```javascript
import { useCart } from '../hooks/useCart';

const CartSummaryComponent = () => {
  const { 
    cartItems, 
    getSubtotal, 
    getTax, 
    getDeliveryCharge, 
    getTotal 
  } = useCart();

  return (
    <View>
      <Text>Items: {cartItems.length}</Text>
      <Text>Subtotal: ₹{getSubtotal()}</Text>
      <Text>Tax: ₹{getTax()}</Text>
      <Text>Delivery: ₹{getDeliveryCharge()}</Text>
      <Text style={{ fontWeight: 'bold' }}>
        Total: ₹{getTotal()}
      </Text>
    </View>
  );
};
```

### Remove Item from Cart

```javascript
import { useCart } from '../hooks/useCart';

const CartItemComponent = ({ item }) => {
  const { removeFromCart } = useCart();

  return (
    <View>
      <Text>{item.name}</Text>
      <CustomButton
        title="Remove"
        variant="danger"
        onPress={() => removeFromCart(item.id)}
      />
    </View>
  );
};
```

### Update Quantity

```javascript
import { useCart } from '../hooks/useCart';

const QuantityControlComponent = ({ item }) => {
  const { updateQuantity } = useCart();

  return (
    <View style={{ flexDirection: 'row' }}>
      <TouchableOpacity 
        onPress={() => updateQuantity(item.id, item.quantity - 1)}
      >
        <Text>-</Text>
      </TouchableOpacity>
      <Text>{item.quantity}</Text>
      <TouchableOpacity 
        onPress={() => updateQuantity(item.id, item.quantity + 1)}
      >
        <Text>+</Text>
      </TouchableOpacity>
    </View>
  );
};
```

---

## 📦 Order Service Examples

### Create Order

```javascript
import orderService from '../services/orderService';
import { useCart } from '../hooks/useCart';

const CheckoutComponent = ({ navigation }) => {
  const { cartItems, getTotal, clearCart } = useCart();

  const handlePlaceOrder = async () => {
    try {
      const response = await orderService.createOrder({
        restaurant_id: 1,
        items: cartItems,
        delivery_address: '123 Main St',
        total: getTotal(),
        payment_method: 'razorpay'
      });

      console.log('Order created:', response.data.order_id);
      clearCart();
      navigation.navigate('OrderConfirmation', { 
        orderId: response.data.order_id 
      });
    } catch (err) {
      console.error('Order failed:', err);
    }
  };

  return (
    <CustomButton 
      title="Place Order"
      onPress={handlePlaceOrder}
    />
  );
};
```

### Get Order History

```javascript
import orderService from '../services/orderService';
import { useFocusEffect } from '@react-navigation/native';

const OrderHistoryComponent = () => {
  const [orders, setOrders] = useState([]);

  useFocusEffect(
    React.useCallback(() => {
      const fetchOrders = async () => {
        try {
          const response = await orderService.getOrders();
          setOrders(response.data);
        } catch (err) {
          console.error('Error:', err);
        }
      };

      fetchOrders();
    }, [])
  );

  return (
    <FlatList
      data={orders}
      renderItem={({ item }) => (
        <View>
          <Text>Order #{item.id}</Text>
          <Text>Status: {item.status}</Text>
        </View>
      )}
      keyExtractor={(item) => item.id.toString()}
    />
  );
};
```

### Track Order

```javascript
const OrderTrackingComponent = ({ orderId }) => {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const trackOrder = async () => {
      try {
        const response = await orderService.trackOrder(orderId);
        setOrder(response.data);
      } catch (err) {
        console.error('Error:', err);
      }
    };

    // Track every 5 seconds
    const interval = setInterval(trackOrder, 5000);
    return () => clearInterval(interval);
  }, [orderId]);

  if (!order) return <Loader isLoading={true} />;

  return (
    <View>
      <Text>Status: {order.status}</Text>
      <Text>ETA: {order.eta} mins</Text>
      {order.tracking_url && (
        <MapView
          initialRegion={{
            latitude: order.driver_location.lat,
            longitude: order.driver_location.lng,
            latitudeDelta: 0.1,
            longitudeDelta: 0.1
          }}
        />
      )}
    </View>
  );
};
```

---

## 💳 Payment Examples

### Create Payment Order

```javascript
import paymentService from '../services/paymentService';

const checkoutComponent = async () => {
  try {
    const response = await paymentService.createPaymentOrder(
      totalAmount // in rupees
    );
    
    const order_id = response.data.order_id;
    console.log('Payment order created:', order_id);
    
    // Pass to Razorpay checkout
    initiateRazorpayPayment(order_id);
  } catch (err) {
    console.error('Payment order creation failed:', err);
  }
};
```

### Verify Payment

```javascript
const verifyPayment = async (paymentData) => {
  try {
    const response = await paymentService.verifyPayment({
      order_id: paymentData.razorpay_order_id,
      payment_id: paymentData.razorpay_payment_id,
      signature: paymentData.razorpay_signature
    });

    if (response.data.success) {
      console.log('Payment verified successfully');
      // Create order in system
      createOrder();
    }
  } catch (err) {
    console.error('Payment verification failed:', err);
  }
};
```

---

## 🔄 Error Handling

### Global Error Handling

All API errors are caught by the Axios interceptor in `src/apis/api.js`:

```javascript
// Errors follow this format:
{
  status: 401,  // or 'NETWORK_ERROR'
  message: "Unauthorized",
  data: { /* error details */ }
}
```

### Handle in Components

```javascript
const MyComponent = () => {
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      const response = await someService.getData();
      // Handle success
    } catch (err) {
      // Handle errors
      if (err.status === 401) {
        // Token expired - redirect to login
      } else if (err.status === 'NETWORK_ERROR') {
        setError('No internet connection');
      } else {
        setError(err.message);
      }
    }
  };
};
```

---

## 🧪 Testing API Calls

### Using Postman

1. Base URL: `https://food-backned.onrender.com/api`
2. Add header: `Authorization: Bearer <your_jwt_token>`
3. Content-Type: `application/json`

### Testing with curl

```bash
# Get all food items
curl -X GET "https://food-backned.onrender.com/api/food"

# Login
curl -X POST "https://food-backned.onrender.com/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"pass123"}'
```

---

## 📚 Next Steps

1. Implement Real Location Services
2. Add Image Upload Functionality
3. Implement Payment Gateway (Razorpay)
4. Add Push Notifications
5. Add Reviews & Ratings
6. Implement Referral System

Happy coding! 🎉
