import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SHADOWS } from '../utils/colors';
import { getImageUrl } from '../utils/helpers';

export const RestaurantCard = ({ item, onPress }) => {
  return (
    <TouchableOpacity style={[styles.card, SHADOWS.small]} onPress={onPress}>
      {/* Image */}
      <Image
        source={{ uri: getImageUrl(item.image) }}
        style={styles.image}
      />

      {/* Overlay with Info */}
      <View style={styles.overlay}>
        <View style={styles.infoContainer}>
          <Text style={styles.name} numberOfLines={2}>
            {item.name}
          </Text>

          <View style={styles.meta}>
            {/* Rating */}
            <View style={styles.ratingBadge}>
              <MaterialIcons name="star" size={14} color={COLORS.white} />
              <Text style={styles.rating}>{item.rating || 4.5}</Text>
            </View>

            {/* Delivery Time */}
            <View style={styles.timeBadge}>
              <MaterialIcons name="schedule" size={14} color={COLORS.gray600} />
              <Text style={styles.time}>{item.deliveryTime || '30'} min</Text>
            </View>
          </View>

          <Text style={styles.cuisine} numberOfLines={1}>
            {item.cuisine}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
    height: 200,
    marginBottom: 12,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
  },
  image: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  overlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    backdropFilter: 'blur(10px)',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  infoContainer: {
    gap: 8,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.white,
    fontFamily: 'System',
  },
  meta: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  rating: {
    fontSize: 12,
    color: COLORS.white,
    fontWeight: '600',
    fontFamily: 'System',
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  time: {
    fontSize: 12,
    color: COLORS.gray600,
    fontWeight: '600',
    fontFamily: 'System',
  },
  cuisine: {
    fontSize: 12,
    color: COLORS.gray200,
    fontFamily: 'System',
  },
});
