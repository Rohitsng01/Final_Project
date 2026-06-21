import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Alert } from 'react-native';
import { COLORS } from '../utils/colors';
import { CustomButton } from '../components/CustomButton';
import { useCart } from '../context/CartContext';
import { getImageUrl } from '../utils/helpers';

const FoodDetailScreen = ({ route, navigation }) => {
  const { food } = route.params;
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart({
      id: food._id,
      name: food.name,
      price: food.price,
      image: food.image,
      restaurant: food.restaurant?.name,
    });
    Alert.alert('Success', `${food.name} added to cart!`);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: getImageUrl(food.image) }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>{food.name}</Text>
        <Text style={styles.price}>₹{food.price}</Text>
        <Text style={styles.description}>{food.description}</Text>
        <Text style={styles.restaurant}>From: {food.restaurant?.name || 'Unknown Restaurant'}</Text>
        
        <View style={styles.buttonContainer}>
          <CustomButton title="Add to Cart" onPress={handleAddToCart} />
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
    height: 250,
    resizeMode: 'cover',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.black,
    marginBottom: 8,
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: COLORS.gray600,
    marginBottom: 16,
    lineHeight: 24,
  },
  restaurant: {
    fontSize: 14,
    color: COLORS.gray500,
    fontStyle: 'italic',
    marginBottom: 24,
  },
  buttonContainer: {
    marginTop: 20,
  }
});

export default FoodDetailScreen;
