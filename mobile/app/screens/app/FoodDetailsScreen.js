import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { CartContext } from '../../context/CartContext';
import { CustomButton } from '../../components/UIComponents';

/**
 * Food Details Screen - Shows detailed information about a food item with add to cart
 */
const FoodDetailsScreen = ({ route, navigation }) => {
  const { food } = route.params;
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const { setCart } = useContext(CartContext);

  const handleAddToCart = () => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item._id === food._id);
      if (existingItem) {
        return prevCart.map(item =>
          item._id === food._id
            ? { 
                ...item, 
                quantity: item.quantity + quantity,
                specialInstructions: specialInstructions || item.specialInstructions
              }
            : item
        );
      }
      return [...prevCart, { 
        ...food, 
        quantity, 
        specialInstructions 
      }];
    });

    Alert.alert(
      'Success',
      `${quantity} × ${food.name} added to cart!`,
      [
        {
          text: 'View Cart',
          onPress: () => navigation.navigate('CartTab'),
        },
        {
          text: 'Continue Shopping',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const getTotalPrice = () => {
    return (food.price * quantity).toFixed(2);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Image Header */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: food.image || 'https://via.placeholder.com/300x200' }}
            style={styles.image}
            resizeMode="cover"
          />
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <View style={styles.ratingTablet}>
            <MaterialCommunityIcons
              name="star"
              size={16}
              color="#FFD700"
            />
            <Text style={styles.ratingText}>4.5</Text>
          </View>
        </View>

        {/* Food Info */}
        <View style={styles.contentContainer}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.titleSection}>
              <Text style={styles.foodName}>{food.name}</Text>
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryText}>
                  🏷️ {food.category?.toUpperCase() || 'FOOD'}
                </Text>
              </View>
            </View>
            <TouchableOpacity style={styles.favoriteButton}>
              <MaterialCommunityIcons
                name="heart-outline"
                size={24}
                color="#FF4500"
              />
            </TouchableOpacity>
          </View>

          {/* Restaurant Info */}
          <View style={styles.restaurantInfo}>
            <View style={styles.restaurantDetail}>
              <MaterialCommunityIcons
                name="store-outline"
                size={16}
                color="#999"
              />
              <Text style={styles.restaurantName}>
                {food.restaurant?.name || 'Restaurant'}
              </Text>
            </View>
            <View style={styles.restaurantDetail}>
              <MaterialCommunityIcons
                name="leaf"
                size={16}
                color="#4CAF50"
              />
              <Text style={styles.vegetarianText}>Pure Veg</Text>
            </View>
          </View>

          {/* Price */}
          <View style={styles.priceSection}>
            <Text style={styles.price}>₹{food.price}</Text>
            <Text style={styles.priceNote}>per serving</Text>
          </View>

          {/* Description */}
          <View style={styles.descriptionSection}>
            <Text style={styles.sectionTitle}>About this food</Text>
            <Text style={styles.description}>
              {food.description || 'Delicious and fresh food prepared with the finest ingredients. Perfect for your meals!'}
            </Text>
          </View>

          {/* Nutrition */}
          <View style={styles.nutritionSection}>
            <Text style={styles.sectionTitle}>Nutrition Information</Text>
            <View style={styles.nutritionGrid}>
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>250</Text>
                <Text style={styles.nutritionLabel}>Calories</Text>
              </View>
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>15g</Text>
                <Text style={styles.nutritionLabel}>Protein</Text>
              </View>
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>8g</Text>
                <Text style={styles.nutritionLabel}>Fat</Text>
              </View>
              <View style={styles.nutritionItem}>
                <Text style={styles.nutritionValue}>30g</Text>
                <Text style={styles.nutritionLabel}>Carbs</Text>
              </View>
            </View>
          </View>

          {/* Quantity Selector */}
          <View style={styles.quantitySection}>
            <Text style={styles.sectionTitle}>Quantity</Text>
            <View style={styles.quantitySelector}>
              <TouchableOpacity
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
                style={styles.quantityButton}
              >
                <MaterialCommunityIcons
                  name="minus"
                  size={20}
                  color="#FF4500"
                />
              </TouchableOpacity>
              <Text style={styles.quantityText}>{quantity}</Text>
              <TouchableOpacity
                onPress={() => setQuantity(quantity + 1)}
                style={styles.quantityButton}
              >
                <MaterialCommunityIcons
                  name="plus"
                  size={20}
                  color="#FF4500"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Special Instructions */}
          <View style={styles.instructionsSection}>
            <Text style={styles.sectionTitle}>Special Instructions (Optional)</Text>
            <View style={styles.instructionsBox}>
              <MaterialCommunityIcons
                name="pencil-outline"
                size={18}
                color="#999"
              />
              <TextInput
                placeholder="Add any special requests..."
                value={specialInstructions}
                onChangeText={setSpecialInstructions}
                style={styles.instructionsInput}
                multiline
                placeholderTextColor="#999"
              />
            </View>
          </View>

          {/* Bottom Spacing */}
          <View style={{ height: 20 }} />
        </View>
      </ScrollView>

      {/* Sticky Add to Cart */}
      <View style={styles.stickyBottom}>
        <View style={styles.totalInfo}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalPrice}>₹{getTotalPrice()}</Text>
        </View>
        <CustomButton
          title="Add to Cart"
          onPress={handleAddToCart}
          style={{ flex: 1, marginLeft: 12 }}
        />
      </View>
    </View>
  );
};

const { TextInput } = require('react-native');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  imageContainer: {
    position: 'relative',
    height: 250,
    backgroundColor: '#F0F0F0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  backButton: {
    position: 'absolute',
    top: 15,
    left: 15,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ratingTablet: {
    position: 'absolute',
    bottom: 15,
    right: 15,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  contentContainer: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  titleSection: {
    flex: 1,
  },
  foodName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF0E6',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 18,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#FF4500',
  },
  favoriteButton: {
    padding: 10,
  },
  restaurantInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  restaurantDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  restaurantName: {
    marginLeft: 6,
    fontSize: 13,
    color: '#666',
  },
  vegetarianText: {
    marginLeft: 6,
    fontSize: 13,
    color: '#4CAF50',
    fontWeight: '500',
  },
  priceSection: {
    marginBottom: 20,
  },
  price: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FF4500',
  },
  priceNote: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#333',
    marginBottom: 10,
  },
  descriptionSection: {
    marginBottom: 20,
  },
  description: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
  nutritionSection: {
    marginBottom: 20,
  },
  nutritionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nutritionItem: {
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    width: '23%',
  },
  nutritionValue: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FF4500',
  },
  nutritionLabel: {
    fontSize: 10,
    color: '#999',
    marginTop: 4,
  },
  quantitySection: {
    marginBottom: 20,
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 50,
  },
  quantityButton: {
    padding: 10,
  },
  quantityText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  instructionsSection: {
    marginBottom: 20,
  },
  instructionsBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#F5F5F5',
    borderRadius: 10,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  instructionsInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 13,
    color: '#333',
    minHeight: 60,
    textAlignVertical: 'top',
  },
  stickyBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  totalInfo: {
    paddingRight: 12,
  },
  totalLabel: {
    fontSize: 12,
    color: '#999',
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FF4500',
  },
});

export default FoodDetailsScreen;
