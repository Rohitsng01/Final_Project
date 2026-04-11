import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
  RefreshControl,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { CartContext } from '../../context/CartContext';
import { FoodCard, RestaurantCard, CategoryChip } from '../../components/UIComponents';
import { restaurantAPI, foodAPI } from '../../services/api';

/**
 * Home Screen - Main app screen with search, categories, and food listings
 */
const HomeScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [restaurants, setRestaurants] = useState([]);
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { setCart } = React.useContext(CartContext);
  const scrollAnim = useRef(new Animated.Value(0)).current;

  // Fetch restaurants and food on mount
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [restaurantRes, foodRes] = await Promise.all([
        restaurantAPI.getAllRestaurants(),
        foodAPI.getAllFood(),
      ]);

      setRestaurants(restaurantRes.data);
      setFoods(foodRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  // Filter foods based on category and search
  const filteredFoods = foods.filter(food => {
    const matchesCategory = selectedCategory === 'all' || food.category === selectedCategory;
    const matchesSearch = food.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (food) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item._id === food._id);
      if (existingItem) {
        return prevCart.map(item =>
          item._id === food._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...food, quantity: 1 }];
    });
  };

  const categories = [
    { id: 'all', name: 'All', icon: '🍽️' },
    { id: 'tiffin', name: 'Tiffin', icon: '🍛' },
    { id: 'sweets', name: 'Sweets', icon: '🍰' },
    { id: 'ice-cream', name: 'Ice Cream', icon: '🍦' },
    { id: 'fast food', name: 'Fast Food', icon: '🍔' },
  ];

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#FF4500" />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* Header with Welcome */}
      <View style={styles.headerSection}>
        <Text style={styles.headerTitle}>🚀 Welcome to FoodHub</Text>
        <Text style={styles.headerSubtitle}>Fast & Fresh Food Delivery</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <MaterialCommunityIcons
          name="magnify"
          size={20}
          color="#FF4500"
          style={styles.searchIcon}
        />
        <TextInput
          placeholder="Search restaurants, food..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
          placeholderTextColor="#999"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <MaterialCommunityIcons
              name="close-circle"
              size={20}
              color="#999"
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Categories */}
      <View style={styles.categoriesSection}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesList}
        >
          {categories.map(category => (
            <CategoryChip
              key={category.id}
              title={category.name}
              selected={selectedCategory === category.id}
              onPress={() => setSelectedCategory(category.id)}
              icon={<Text style={styles.categoryIcon}>{category.icon}</Text>}
            />
          ))}
        </ScrollView>
      </View>

      {/* Restaurants Section */}
      {restaurants.length > 0 && (
        <View style={styles.restaurantsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Restaurants</Text>
            <TouchableOpacity>
              <Text style={styles.viewAllText}>See All →</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            scrollEventThrottle={16}
            style={styles.restaurantsList}
          >
            {restaurants.slice(0, 5).map(restaurant => (
              <RestaurantCard
                key={restaurant._id}
                image={restaurant.image || 'https://via.placeholder.com/250x150'}
                name={restaurant.name}
                rating={restaurant.rating || 4.5}
                distance={Math.floor(Math.random() * 5) + 1}
                onPress={() => {
                  // Navigate to restaurant details
                  navigation.navigate('FoodDetails', { restaurantId: restaurant._id });
                }}
              />
            ))}
          </ScrollView>
        </View>
      )}

      {/* Foods Section */}
      <View style={styles.foodsSection}>
        <Text style={styles.sectionTitle}>
          {selectedCategory === 'all' ? 'Featured Foods' : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}`}
        </Text>

        {filteredFoods.length > 0 ? (
          <View style={styles.foodsList}>
            {filteredFoods.map(food => (
              <FoodCard
                key={food._id}
                image={food.image || 'https://via.placeholder.com/160x120'}
                name={food.name}
                price={food.price}
                rating={4.5}
                restaurant={food.restaurant?.name || 'Restaurant'}
                onPress={() =>
                  navigation.navigate('FoodDetails', {
                    foodId: food._id,
                    food: food,
                  })
                }
                onAddToCart={() => {
                  handleAddToCart(food);
                  alert('Added to cart!');
                }}
              />
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateEmoji}>😔</Text>
            <Text style={styles.emptyStateText}>No foods found</Text>
            <Text style={styles.emptyStateSubtext}>Try a different search or category</Text>
          </View>
        )}
      </View>

      {/* Bottom Spacing */}
      <View style={{ height: 20 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#333',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#999',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 15,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    height: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  categoriesSection: {
    marginVertical: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginLeft: 20,
    marginBottom: 12,
  },
  categoriesList: {
    paddingHorizontal: 20,
  },
  categoryIcon: {
    fontSize: 18,
  },
  restaurantsSection: {
    marginVertical: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  viewAllText: {
    color: '#FF4500',
    fontSize: 13,
    fontWeight: '600',
  },
  restaurantsList: {
    paddingHorizontal: 12,
  },
  foodsSection: {
    paddingHorizontal: 20,
    marginVertical: 10,
  },
  foodsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyStateEmoji: {
    fontSize: 50,
    marginBottom: 10,
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
  },
  emptyStateSubtext: {
    fontSize: 13,
    color: '#999',
  },
});

export default HomeScreen;
