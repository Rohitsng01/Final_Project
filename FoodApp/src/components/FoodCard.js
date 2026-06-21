import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SHADOWS } from '../utils/colors';
import { getImageUrl } from '../utils/helpers';

export const FoodCard = ({ item, onAddToCart, onPress }) => {
  return (
    <TouchableOpacity style={[styles.card, SHADOWS.small]} onPress={onPress}>
      {/* Image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: getImageUrl(item.image) }}
          style={styles.image}
        />
        {item.discount && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{item.discount}% OFF</Text>
          </View>
        )}
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.description} numberOfLines={1}>
          {item.restaurant}
        </Text>

        {/* Rating and Price */}
        <View style={styles.footer}>
          <View style={styles.ratingContainer}>
            <MaterialIcons name="star" size={14} color={COLORS.warning} />
            <Text style={styles.rating}>{item.rating || 4.5}</Text>
          </View>
          <Text style={styles.price}>₹{item.price}</Text>
        </View>

        {/* Add Button */}
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => onAddToCart(item)}
        >
          <Text style={styles.addBtnText}>+</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '48%',
    marginBottom: 12,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: 'hidden',
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 120,
    backgroundColor: COLORS.gray100,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  discountBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.error,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  discountText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: 'bold',
    fontFamily: 'System',
  },
  content: {
    padding: 10,
    position: 'relative',
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.gray900,
    marginBottom: 4,
    fontFamily: 'System',
  },
  description: {
    fontSize: 12,
    color: COLORS.gray500,
    marginBottom: 8,
    fontFamily: 'System',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
    gap: 2,
  },
  rating: {
    fontSize: 12,
    color: COLORS.white,
    fontWeight: '600',
    fontFamily: 'System',
  },
  price: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.gray900,
    fontFamily: 'System',
  },
  addBtn: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtnText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: 'bold',
    fontFamily: 'System',
  },
});
