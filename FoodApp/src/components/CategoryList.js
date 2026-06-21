import React from 'react';
import { FlatList, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, SHADOWS } from '../utils/colors';

export const CategoryList = ({ categories, onSelectCategory, selectedCategory }) => {
  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryItem,
        SHADOWS.small,
        selectedCategory === item.id && styles.categoryItemActive,
      ]}
      onPress={() => onSelectCategory(item.id)}
    >
      <View
        style={[
          styles.iconContainer,
          selectedCategory === item.id && styles.iconContainerActive,
        ]}
      >
        <MaterialCommunityIcons
          name={item.icon}
          size={24}
          color={selectedCategory === item.id ? COLORS.white : COLORS.primary}
        />
      </View>
      <Text
        style={[
          styles.categoryName,
          selectedCategory === item.id && styles.categoryNameActive,
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        scrollEventThrottle={16}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    backgroundColor: COLORS.white,
  },
  listContent: {
    paddingHorizontal: 16,
    gap: 12,
  },
  categoryItem: {
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: COLORS.white,
    borderRadius: 12,
  },
  categoryItemActive: {
    backgroundColor: COLORS.primary,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: COLORS.gray100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainerActive: {
    backgroundColor: COLORS.primary,
  },
  categoryName: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.gray700,
    textAlign: 'center',
    fontFamily: 'System',
  },
  categoryNameActive: {
    color: COLORS.white,
  },
});
