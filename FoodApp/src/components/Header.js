import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SHADOWS } from '../utils/colors';

export const Header = ({ onSearchPress, onLocationPress, location = 'Select Location' }) => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Location Section */}
        <TouchableOpacity style={styles.locationBtn} onPress={onLocationPress}>
          <MaterialIcons name="location-on" size={20} color={COLORS.primary} />
          <View style={styles.locationText}>
            <Text style={styles.locationLabel}>Delivery to</Text>
            <Text style={styles.location} numberOfLines={1}>
              {location}
            </Text>
          </View>
          <MaterialIcons name="expand-more" size={20} color={COLORS.gray500} />
        </TouchableOpacity>

        {/* Search Bar */}
        <TouchableOpacity style={[styles.searchContainer, SHADOWS.small]} onPress={onSearchPress}>
          <MaterialIcons name="search" size={20} color={COLORS.gray500} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search food, restaurants..."
            placeholderTextColor={COLORS.gray400}
            editable={false}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: COLORS.white,
  },
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
  },
  locationBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  locationText: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 12,
    color: COLORS.gray500,
    fontFamily: 'System',
  },
  location: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.gray900,
    fontFamily: 'System',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gray100,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: COLORS.gray900,
    fontFamily: 'System',
  },
});
