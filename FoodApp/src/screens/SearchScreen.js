import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity,
  Image, Animated, StatusBar,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SHADOWS } from '../utils/colors';
import { foodService } from '../services/foodService';
import { useCart } from '../context/CartContext';
import { getImageUrl } from '../utils/helpers';


// Skeleton loader for search results
const ResultSkeleton = () => {
  const anim = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0.4, duration: 700, useNativeDriver: true }),
      ])
    ).start();
  }, [anim]);
  return (
    <View style={styles.skeletonRow}>
      <Animated.View style={[styles.skeletonImg, { opacity: anim }]} />
      <View style={{ flex: 1, gap: 8 }}>
        <Animated.View style={[styles.skeletonLine, { width: '70%', opacity: anim }]} />
        <Animated.View style={[styles.skeletonLine, { width: '45%', opacity: anim }]} />
        <Animated.View style={[styles.skeletonLine, { width: '30%', opacity: anim }]} />
      </View>
    </View>
  );
};

// Toast notification
const Toast = ({ message, visible }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (visible) {
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.delay(1500),
        Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start();
    }
  }, [visible, opacity]);
  return (
    <Animated.View style={[styles.toast, { opacity }]} pointerEvents="none">
      <MaterialIcons name="check-circle" size={16} color={COLORS.white} />
      <Text style={styles.toastText}>{message}</Text>
    </Animated.View>
  );
};

const CATEGORIES = [
  { key: 'tiffin', label: 'Tiffin', icon: 'lunch-dining' },
  { key: 'sweets', label: 'Sweets', icon: 'cake' },
  { key: 'ice-cream', label: 'Ice Cream', icon: 'icecream' },
  { key: 'fast food', label: 'Fast Food', icon: 'fastfood' },
];

const SearchScreen = ({ navigation }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const inputRef = useRef(null);
  const { addToCart } = useCart();

  // Live search with debounce
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setSearched(false);
      return;
    }
    const debounce = setTimeout(() => {
      doSearchRef.current(query);
    }, 400);
    return () => clearTimeout(debounce);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const doSearch = async (q) => {
    setLoading(true);
    setSearched(true);
    try {
      const response = await foodService.searchFoods(q);
      let items = response.foodItems || [];
      if (activeCategory) {
        items = items.filter(i => i.category === activeCategory);
      }
      setResults(items);
    } catch (error) {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };
  const doSearchRef = useRef(doSearch);
  useEffect(() => { doSearchRef.current = doSearch; });

  const handleCategoryPress = useCallback(async (cat) => {
    const next = activeCategory === cat ? null : cat;
    setActiveCategory(next);
    setLoading(true);
    setSearched(true);
    try {
      let items = [];
      if (query.trim()) {
        const res = await foodService.searchFoods(query);
        items = res.foodItems || [];
      } else {
        const res = await foodService.getFoodsByCategory(next || '');
        items = res.foodItems || [];
      }
      if (next) items = items.filter(i => i.category === next);
      setResults(items);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [activeCategory, query]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 900);
  };

  const handleAddToCart = useCallback((food) => {
    addToCart({
      id: food._id,
      name: food.name,
      price: food.price,
      image: food.image,
      restaurant: food.restaurant?.name,
    });
    showToast(`${food.name} added to cart!`);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [addToCart]);

  const renderItem = useCallback(({ item }) => (
    <TouchableOpacity
      style={styles.resultCard}
      onPress={() => navigation.navigate('FoodDetail', { food: item })}
      activeOpacity={0.85}
    >
      <Image
        source={{ uri: getImageUrl(item.image) }}
        style={styles.resultImg}
      />
      <View style={styles.resultInfo}>
        <Text style={styles.resultName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.resultRestaurant} numberOfLines={1}>
          🍴 {item.restaurant?.name || ''}
        </Text>
        <View style={styles.resultCategoryRow}>
          <Text style={styles.categoryPill}>{item.category}</Text>
        </View>
        <View style={styles.resultFooter}>
          <Text style={styles.resultPrice}>₹{item.price}</Text>
          {item.isAvailable ? (
            <TouchableOpacity style={styles.addBtn} onPress={() => handleAddToCart(item)}>
              <MaterialIcons name="add" size={14} color={COLORS.white} />
              <Text style={styles.addBtnText}>Add</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.unavailableText}>Unavailable</Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  ), [navigation, handleAddToCart]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* ── SEARCH HEADER ── */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={22} color={COLORS.gray700} />
        </TouchableOpacity>

        <View style={styles.inputWrapper}>
          <MaterialIcons name="search" size={20} color={COLORS.gray400} style={{ marginLeft: 12 }} />
          <TextInput
            ref={inputRef}
            style={styles.input}
            placeholder="Search food, restaurants…"
            placeholderTextColor={COLORS.gray400}
            value={query}
            onChangeText={setQuery}
            autoFocus
            returnKeyType="search"
            clearButtonMode="while-editing"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => { setQuery(''); setResults([]); setSearched(false); }} style={styles.clearBtn}>
              <MaterialIcons name="close" size={18} color={COLORS.gray500} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* ── CATEGORY FILTER CHIPS ── */}
      <View style={styles.categoryRow}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat.key}
            style={[styles.catChip, activeCategory === cat.key && styles.catChipActive]}
            onPress={() => handleCategoryPress(cat.key)}
          >
            <MaterialIcons name={cat.icon} size={14} color={activeCategory === cat.key ? COLORS.white : COLORS.primary} />
            <Text style={[styles.catChipText, activeCategory === cat.key && styles.catChipTextActive]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* ── RESULTS ── */}
      {loading ? (
        <View style={{ paddingHorizontal: 16, paddingTop: 8 }}>
          {[1, 2, 3].map(k => <ResultSkeleton key={k} />)}
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={item => item._id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            results.length > 0 ? (
              <Text style={styles.resultsCount}>{results.length} result{results.length > 1 ? 's' : ''} found</Text>
            ) : null
          }
          ListEmptyComponent={
            searched && !loading ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyEmoji}>🍽️</Text>
                <Text style={styles.emptyTitle}>Item not available</Text>
                <Text style={styles.emptySubtitle}>
                  We couldn't find "{query}" in our menu.{'\n'}Try a different keyword or browse categories.
                </Text>
              </View>
            ) : !query && !searched ? (
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyEmoji}>🔍</Text>
                <Text style={styles.emptyTitle}>Search for anything</Text>
                <Text style={styles.emptySubtitle}>
                  Try "burger", "tiffin", "ice cream"…
                </Text>
              </View>
            ) : null
          }
        />
      )}

      <Toast message={toastMsg} visible={toastVisible} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },

  // Header
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: COLORS.white, paddingTop: 44, paddingBottom: 12,
    paddingHorizontal: 12, borderBottomWidth: 1, borderBottomColor: COLORS.gray200,
  },
  backBtn: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: COLORS.gray100, justifyContent: 'center', alignItems: 'center',
  },
  inputWrapper: {
    flex: 1, flexDirection: 'row', alignItems: 'center',
    backgroundColor: COLORS.gray100, borderRadius: 12, height: 44,
  },
  input: {
    flex: 1, paddingHorizontal: 10, fontSize: 15,
    color: COLORS.gray900,
  },
  clearBtn: { padding: 10 },

  // Category chips
  categoryRow: {
    flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 12,
    backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.gray200,
  },
  catChip: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: '#E8F5E9', borderRadius: 20, paddingHorizontal: 11, paddingVertical: 6,
  },
  catChipActive: { backgroundColor: COLORS.primary },
  catChipText: { fontSize: 12, fontWeight: '600', color: COLORS.primary },
  catChipTextActive: { color: COLORS.white },

  // Results
  listContainer: { padding: 16, gap: 12 },
  resultsCount: {
    fontSize: 13, color: COLORS.gray500, fontWeight: '500', marginBottom: 4,
  },
  resultCard: {
    flexDirection: 'row', backgroundColor: COLORS.white,
    borderRadius: 14, overflow: 'hidden', marginBottom: 12, ...SHADOWS.small,
  },
  resultImg: { width: 100, height: 100, resizeMode: 'cover' },
  resultInfo: { flex: 1, padding: 12, justifyContent: 'space-between' },
  resultName: { fontSize: 14, fontWeight: '700', color: COLORS.gray900 },
  resultRestaurant: { fontSize: 12, color: COLORS.gray500 },
  resultCategoryRow: { flexDirection: 'row' },
  categoryPill: {
    fontSize: 10, fontWeight: '600', color: COLORS.primary,
    backgroundColor: '#E8F5E9', borderRadius: 6, paddingHorizontal: 7, paddingVertical: 2,
    textTransform: 'capitalize',
  },
  resultFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  resultPrice: { fontSize: 15, fontWeight: '800', color: COLORS.gray900 },
  addBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    backgroundColor: COLORS.primary, borderRadius: 8,
    paddingHorizontal: 10, paddingVertical: 5,
  },
  addBtnText: { color: COLORS.white, fontSize: 12, fontWeight: '700' },
  unavailableText: { fontSize: 11, color: COLORS.gray400, fontStyle: 'italic' },

  // Empty
  emptyContainer: { alignItems: 'center', paddingTop: 60, gap: 10 },
  emptyEmoji: { fontSize: 52 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: COLORS.gray700 },
  emptySubtitle: { fontSize: 13, color: COLORS.gray400, textAlign: 'center', lineHeight: 20 },

  // Skeleton
  skeletonRow: {
    flexDirection: 'row', gap: 12, padding: 16,
    backgroundColor: COLORS.white, borderRadius: 14, marginBottom: 12,
  },
  skeletonImg: { width: 100, height: 100, borderRadius: 10, backgroundColor: COLORS.gray200 },
  skeletonLine: { height: 12, borderRadius: 6, backgroundColor: COLORS.gray200 },

  // Toast
  toast: {
    position: 'absolute', bottom: 24, alignSelf: 'center',
    backgroundColor: '#0A0A1A', borderRadius: 24,
    flexDirection: 'row', alignItems: 'center', gap: 8,
    paddingHorizontal: 20, paddingVertical: 12, ...SHADOWS.medium,
  },
  toastText: { color: COLORS.white, fontSize: 13, fontWeight: '600' },
});

export default SearchScreen;
