import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Alert } from 'react-native';
import { COLORS } from '../utils/colors';
import { foodService } from '../services/foodService';
import { FoodCard } from '../components/FoodCard';
import { Loader } from '../components/Loader';
import { useCart } from '../context/CartContext';
import { getImageUrl } from '../utils/helpers';

const RestaurantScreen = ({ route, navigation }) => {
  const { restaurant } = route.params;
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const loadRestaurantFoods = async () => {
      try {
        const response = await foodService.getFoodsByRestaurant ? foodService.getFoodsByRestaurant(restaurant._id) : { data: { foodItems: [] } };
        setFoods(response.foodItems || []);
      } catch (error) {
        console.error(error);
        setFoods([]);
      } finally {
        setLoading(false);
      }
    };
    loadRestaurantFoods();
  }, [restaurant._id]);


  const handleAddToCart = (food) => {
    addToCart({
      id: food._id,
      name: food.name,
      price: food.price,
      image: food.image,
      restaurant: restaurant.name,
    });
    Alert.alert('Success', `${food.name} added to cart!`);
  };

  if (loading) return <Loader visible={true} />;

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: getImageUrl(restaurant.image) }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>{restaurant.name}</Text>
        <Text style={styles.location}>{restaurant.location}</Text>
        <Text style={styles.description}>{restaurant.description}</Text>
        
        <Text style={styles.menuTitle}>Menu</Text>
        <View style={styles.gridContainer}>
          {foods.length > 0 ? foods.map((food, idx) => (
            <FoodCard
              key={idx}
              item={food}
              onAddToCart={handleAddToCart}
              onPress={() => navigation.navigate('FoodDetail', { food })}
            />
          )) : (
            <Text style={styles.emptyText}>No menu items found.</Text>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 4,
  },
  location: {
    fontSize: 16,
    color: COLORS.gray500,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: COLORS.gray600,
    marginBottom: 20,
    lineHeight: 20,
  },
  menuTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 16,
  },
  gridContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.gray500,
    fontStyle: 'italic',
  }
});

export default RestaurantScreen;
