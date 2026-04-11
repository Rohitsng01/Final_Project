import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
  TextInput,
} from 'react-native';

/**
 * Reusable Button Component
 */
export const CustomButton = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  style,
  textStyle,
  variant = 'primary', // 'primary', 'secondary', 'danger'
}) => {
  const variants = {
    primary: styles.primaryButton,
    secondary: styles.secondaryButton,
    danger: styles.dangerButton,
  };

  const textVariants = {
    primary: styles.primaryText,
    secondary: styles.secondaryText,
    danger: styles.dangerText,
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={loading || disabled}
      style={[variants[variant], style, (loading || disabled) && styles.disabled]}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color="white" />
      ) : (
        <Text style={[textVariants[variant], textStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

/**
 * Input Field Component
 */
export const InputField = ({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  icon,
  style,
  editable = true,
}) => {
  return (
    <View style={[styles.inputContainer, style]}>
      {icon && <View style={styles.iconLeft}>{icon}</View>}
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        editable={editable}
        style={[styles.input, icon && styles.inputWithIcon]}
        placeholderTextColor="#999"
      />
    </View>
  );
};

/**
 * Loader Component
 */
export const Loader = ({ visible }) => {
  if (!visible) return null;
  return (
    <View style={styles.loaderContainer}>
      <ActivityIndicator size="large" color="#FF4500" />
    </View>
  );
};

/**
 * Category Chip Component
 */
export const CategoryChip = ({
  title,
  selected = false,
  onPress,
  icon,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.chipContainer,
        selected && styles.chipSelected,
      ]}
      activeOpacity={0.7}
    >
      {icon && <View style={styles.chipIcon}>{icon}</View>}
      <Text
        style={[
          styles.chipText,
          selected && styles.chipTextSelected,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

/**
 * Food Card Component
 */
export const FoodCard = ({
  image,
  name,
  price,
  rating,
  restaurant,
  onPress,
  onAddToCart,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.foodCard}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: image }}
        style={styles.foodImage}
      />
      <View style={styles.ratingBadge}>
        <Text style={styles.ratingText}>⭐ {rating}</Text>
      </View>
      <View style={styles.foodInfo}>
        <Text style={styles.foodName} numberOfLines={2}>{name}</Text>
        <Text style={styles.foodRestaurant} numberOfLines={1}>{restaurant}</Text>
        <View style={styles.foodFooter}>
          <Text style={styles.foodPrice}>₹{price}</Text>
          <TouchableOpacity
            onPress={onAddToCart}
            style={styles.addButton}
            activeOpacity={0.7}
          >
            <Text style={styles.addButtonText}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

/**
 * Restaurant Card Component
 */
export const RestaurantCard = ({
  image,
  name,
  rating,
  distance,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.restaurantCard}
      activeOpacity={0.8}
    >
      <Image
        source={{ uri: image }}
        style={styles.restaurantImage}
      />
      <View style={styles.restaurantOverlay}>
        <View style={styles.restaurantBadge}>
          <Text style={styles.badgeText}>⭐ {rating}</Text>
        </View>
      </View>
      <View style={styles.restaurantInfo}>
        <Text style={styles.restaurantName}>{name}</Text>
        <Text style={styles.restaurantDistance}>{distance} km away</Text>
      </View>
    </TouchableOpacity>
  );
};

// Styles
const styles = StyleSheet.create({
  // Button Styles
  primaryButton: {
    backgroundColor: '#FF4500',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  secondaryButton: {
    backgroundColor: '#F0F0F0',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  dangerButton: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '600',
  },
  dangerText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.6,
  },

  // Input Styles
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    marginVertical: 10,
    paddingHorizontal: 15,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: '#333',
  },
  inputWithIcon: {
    marginLeft: 10,
  },
  iconLeft: {
    marginRight: 5,
  },

  // Loader Styles
  loaderContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },

  // Category Chip Styles
  chipContainer: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: '#F0F0F0',
    borderWidth: 1,
    borderColor: '#ddd',
    flexDirection: 'row',
    alignItems: 'center',
  },
  chipSelected: {
    backgroundColor: '#FF4500',
    borderColor: '#FF4500',
  },
  chipIcon: {
    marginRight: 6,
    fontSize: 18,
  },
  chipText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  chipTextSelected: {
    color: '#FFFFFF',
  },

  // Food Card Styles
  foodCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 8,
    marginVertical: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    width: 160,
  },
  foodImage: {
    width: '100%',
    height: 120,
    backgroundColor: '#f0f0f0',
  },
  ratingBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  foodInfo: {
    padding: 12,
  },
  foodName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  foodRestaurant: {
    fontSize: 11,
    color: '#999',
    marginBottom: 8,
  },
  foodFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  foodPrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FF4500',
  },
  addButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FF4500',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // Restaurant Card Styles
  restaurantCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginHorizontal: 8,
    marginVertical: 10,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    height: 200,
  },
  restaurantImage: {
    width: '100%',
    height: 140,
    backgroundColor: '#f0f0f0',
  },
  restaurantOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
    padding: 12,
  },
  restaurantBadge: {
    alignSelf: 'flex-end',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  restaurantInfo: {
    padding: 12,
  },
  restaurantName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  restaurantDistance: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});
