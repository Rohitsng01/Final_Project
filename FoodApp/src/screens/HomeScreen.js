import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  FlatList, RefreshControl, Dimensions, StatusBar, Image,
  Animated,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SHADOWS } from '../utils/colors';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useAddress } from '../context/AddressContext';
import { foodService } from '../services/foodService';
import { restaurantService } from '../services/restaurantService';
import api from '../config/axios';
import { FOOD_CATEGORIES } from '../utils/constants';
import { getImageUrl } from '../utils/helpers';
import Geolocation from '@react-native-community/geolocation';
import ChatbotModal from '../components/ChatbotModal';

const { width } = Dimensions.get('window');

// ─── BANNER DATA ────────────────────────────────────────────
const BANNERS = [
  { id: 1, title: 'Get 20% OFF', subtitle: 'On your first order', color: '#1A1A2E', accent: '#E94560', icon: 'local-offer' },
  { id: 2, title: 'Free Delivery', subtitle: 'On orders above ₹199', color: '#0D3B2E', accent: '#12B981', icon: 'delivery-dining' },
  { id: 3, title: 'Fresh & Tasty', subtitle: 'New items added daily', color: '#1A0A2E', accent: '#8B5CF6', icon: 'restaurant' },
  { id: 4, title: 'Refer & Earn', subtitle: 'Get ₹50 on every referral', color: '#2E1A0A', accent: '#F59E0B', icon: 'card-giftcard' },
];

// ─── SKELETON LOADER ────────────────────────────────────────
const SkeletonBox = ({ width: w, height: h, borderRadius = 8, style }) => {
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
    <Animated.View
      style={[{ width: w, height: h, borderRadius, backgroundColor: '#E5E7EB', opacity: anim }, style]}
    />
  );
};

// ─── FOOD CARD SKELETON ─────────────────────────────────────
const FoodCardSkeleton = () => (
  <View style={styles.foodCard}>
    <SkeletonBox width={160} height={110} borderRadius={0} />
    <View style={{ padding: 10, gap: 6 }}>
      <SkeletonBox width={120} height={12} />
      <SkeletonBox width={80} height={10} />
      <SkeletonBox width={60} height={14} />
    </View>
  </View>
);

// ─── RESTAURANT CARD SKELETON ───────────────────────────────
const CARD_W = (width - 48) / 2;
const RestaurantCardSkeleton = () => (
  <View style={[styles.restaurantCard, { width: CARD_W }]}>
    <SkeletonBox width={CARD_W} height={110} borderRadius={0} />
    <View style={{ padding: 10, gap: 6 }}>
      <SkeletonBox width={CARD_W - 40} height={12} />
      <SkeletonBox width={CARD_W - 60} height={10} />
    </View>
  </View>
);

// ─── BANNER CARD ─────────────────────────────────────────────
const BannerCard = ({ item }) => (
  <View style={[styles.bannerCard, { backgroundColor: item.color }]}>
    <View style={[styles.bannerCircle, { backgroundColor: item.accent }]} />
    <View style={styles.bannerContent}>
      <Text style={styles.bannerTitle}>{item.title}</Text>
      <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
      <TouchableOpacity style={[styles.bannerBtn, { backgroundColor: item.accent }]}>
        <Text style={styles.bannerBtnText}>Order Now</Text>
      </TouchableOpacity>
    </View>
    <MaterialIcons name={item.icon} size={80} color="rgba(255,255,255,0.1)" style={styles.bannerIcon} />
  </View>
);

// ─── CATEGORY CHIP ────────────────────────────────────────────
const CategoryChip = ({ item, selected, onPress }) => (
  <TouchableOpacity
    style={[styles.chip, selected && styles.chipSelected]}
    onPress={onPress}
    activeOpacity={0.75}
  >
    <MaterialIcons name={item.icon} size={16} color={selected ? COLORS.white : COLORS.primary} />
    <Text style={[styles.chipText, selected && styles.chipTextSelected]}>{item.name}</Text>
  </TouchableOpacity>
);

// ─── FOOD CARD ───────────────────────────────────────────────
const FoodItemCard = ({ item, onPress, onAddToCart }) => (
  <TouchableOpacity style={styles.foodCard} onPress={onPress} activeOpacity={0.85}>
    <Image
      source={{ uri: getImageUrl(item.image) }}
      style={styles.foodImage}
    />
    {!item.isAvailable && (
      <View style={styles.outOfStockBadge}>
        <Text style={styles.outOfStockText}>Unavailable</Text>
      </View>
    )}
    <View style={styles.foodInfo}>
      <Text style={styles.foodName} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.foodRestaurant} numberOfLines={1}>
        {item.restaurant?.name || ''}
      </Text>
      <View style={styles.foodFooter}>
        <Text style={styles.foodPrice}>₹{item.price}</Text>
        {item.isAvailable && (
          <TouchableOpacity style={styles.addBtn} onPress={() => onAddToCart(item)}>
            <MaterialIcons name="add" size={16} color={COLORS.white} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  </TouchableOpacity>
);

// ─── RESTAURANT CARD ─────────────────────────────────────────
const RestaurantItemCard = ({ item, onPress }) => (
  <TouchableOpacity style={[styles.restaurantCard, { width: CARD_W }]} onPress={onPress} activeOpacity={0.85}>
    <Image
      source={{ uri: getImageUrl(item.image) }}
      style={styles.restaurantImage}
    />
    <View style={styles.restaurantRatingBadge}>
      <MaterialIcons name="star" size={11} color="#FFD700" />
      <Text style={styles.restaurantRatingText}>{item.rating?.toFixed(1) || '4.0'}</Text>
    </View>
    <View style={styles.restaurantInfo}>
      <Text style={styles.restaurantName} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.restaurantLocation} numberOfLines={1}>
        📍 {item.location}
      </Text>
    </View>
  </TouchableOpacity>
);

// ─── TOAST ───────────────────────────────────────────────────
const Toast = ({ message, visible }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (visible) {
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 250, useNativeDriver: true }),
        Animated.delay(1500),
        Animated.timing(opacity, { toValue: 0, duration: 250, useNativeDriver: true }),
      ]).start();
    }
  }, [visible, opacity]);
  return (
    <Animated.View style={[styles.toast, { opacity }]} pointerEvents="none">
      <MaterialIcons name="check-circle" size={18} color={COLORS.white} />
      <Text style={styles.toastText}>{message}</Text>
    </Animated.View>
  );
};

// ─── MAIN COMPONENT ──────────────────────────────────────────
const HomeScreen = ({ navigation }) => {
  const [foods, setFoods] = useState([]);
  const [recommendedFoods, setRecommendedFoods] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeBanner, setActiveBanner] = useState(0);
  const [userAddress, setUserAddress] = useState('Detecting location...');
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [sortBy, setSortBy] = useState(null); // 'price_asc' | 'price_desc' | 'rating'
  const [showFilters, setShowFilters] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);

  const { addToCart } = useCart();
  const { selectedAddress, fetchAddresses } = useAddress();
  const { isSignedIn } = useAuth();

  // Auto-sliding banner
  const bannerRef = useRef(null);
  const bannerIndex = useRef(0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      bannerIndex.current = (bannerIndex.current + 1) % BANNERS.length;
      if (bannerRef.current) {
        bannerRef.current.scrollTo({
          x: bannerIndex.current * (width - 32),
          animated: true,
        });
      }
      setActiveBanner(bannerIndex.current);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData();
      getLocation();
      // Fetch saved addresses so "Delivering to" always shows the latest address
      if (isSignedIn) {
        fetchAddresses().catch((err) =>
          console.warn('[HomeScreen] fetchAddresses failed:', err?.message)
        );
      }
    }, [isSignedIn])
  );

  const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY'; // Replace with your actual key

  const getLocation = () => {
    Geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const response = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_MAPS_API_KEY}`
          );
          const data = await response.json();
          if (data.results && data.results.length > 0) {
            const addressComponents = data.results[0].address_components;
            let area = '', city = '';
            addressComponents.forEach(c => {
              if (c.types.includes('sublocality') || c.types.includes('neighborhood')) area = c.long_name;
              if (c.types.includes('locality')) city = c.long_name;
            });
            setUserAddress(`${area || city || 'My Location'}, ${city || ''}`);
          } else {
            setUserAddress('📍 Location Active');
          }
        } catch {
          setUserAddress('📍 Location Active');
        }
      },
      () => setUserAddress('Enable Location'),
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const [foodsRes, restaurantsRes, recRes] = await Promise.all([
        foodService.getAllFoods().catch(() => ({ foodItems: [] })),
        restaurantService.getAllRestaurants().catch(() => ({ restaurants: [] })),
        foodService.getRecommendedFoods().catch(() => ({ foodItems: [] }))
      ]);
      setFoods(Array.isArray(foodsRes?.foodItems) ? foodsRes.foodItems : (Array.isArray(foodsRes?.products) ? foodsRes.products : []));
      setRestaurants(Array.isArray(restaurantsRes?.restaurants) ? restaurantsRes.restaurants : []);
      setRecommendedFoods(Array.isArray(recRes?.foodItems) ? recRes.foodItems : []);
    } catch (error) {
      console.error('Error loading data:', error);
      setFoods([]);
      setRestaurants([]);
      setRecommendedFoods([]);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    getLocation();
    setRefreshing(false);
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 900);
  };

  const handleAddToCart = (food) => {
    addToCart({
      id: food._id,
      name: food.name,
      price: food.price,
      image: food.image,
      restaurant: food.restaurant?.name,
    });
    showToast(`${food.name} added to cart!`);
  };

  // Apply category + sort filters
  const displayedFoods = React.useMemo(() => {
    const safeFoods = Array.isArray(foods) ? foods : [];
    let filtered = selectedCategory
      ? safeFoods.filter(f => f?.category?.toLowerCase() === selectedCategory.toLowerCase())
      : safeFoods;

    if (sortBy === 'price_asc') return [...filtered].sort((a, b) => (a?.price || 0) - (b?.price || 0));
    if (sortBy === 'price_desc') return [...filtered].sort((a, b) => (b?.price || 0) - (a?.price || 0));
    if (sortBy === 'rating') return [...filtered].sort((a, b) => (b?.rating || 0) - (a?.rating || 0));

    return filtered;
  }, [foods, selectedCategory, sortBy]);

  const SORT_OPTIONS = [
    { key: 'price_asc', label: '₹ Low → High', icon: 'arrow-upward' },
    { key: 'price_desc', label: '₹ High → Low', icon: 'arrow-downward' },
    { key: 'rating', label: 'Top Rated', icon: 'star' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A1A" />

      {/* ── DARK HEADER ── */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity 
            style={styles.locationRow}
            onPress={() => navigation.navigate('AddressSelection')}
            activeOpacity={0.7}
          >
            <MaterialIcons name="location-on" size={18} color={COLORS.primary} />
            <View>
              <Text style={styles.deliveryLabel}>Delivering to</Text>
              <Text style={styles.locationText} numberOfLines={1}>
                {selectedAddress
                  ? (selectedAddress.area ||
                     selectedAddress.city ||
                     selectedAddress.fullAddress ||
                     'My Address') + ' ›'
                  : isSignedIn
                    ? 'Add a delivery address ›'
                    : userAddress + ' ›'}
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.profileBtn}
            onPress={() => navigation.navigate('Profile')}
          >
            <MaterialIcons name="person-outline" size={22} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        {/* ── SEARCH BAR (tappable → SearchScreen) ── */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => navigation.navigate('Search')}
          activeOpacity={0.85}
        >
          <MaterialIcons name="search" size={20} color={COLORS.gray500} />
          <Text style={styles.searchPlaceholder}>Search for food or restaurants…</Text>
          <MaterialIcons name="mic" size={18} color={COLORS.gray400} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.body}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />
        }
      >
        {/* ── AUTO SLIDING BANNER ── */}
        <View style={styles.bannerSection}>
          <ScrollView
            ref={bannerRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            snapToInterval={width - 32}
            decelerationRate="fast"
            onMomentumScrollEnd={e => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / (width - 32));
              setActiveBanner(idx);
              bannerIndex.current = idx;
            }}
          >
            {BANNERS.map((item) => (
              <BannerCard key={item.id} item={item} />
            ))}
          </ScrollView>
          <View style={styles.dotsRow}>
            {BANNERS.map((_, i) => (
              <View key={i} style={[styles.dot, activeBanner === i && styles.dotActive]} />
            ))}
          </View>
        </View>

        {/* ── AI RECOMMENDED FOR YOU ── */}
        {Array.isArray(recommendedFoods) && recommendedFoods.length > 0 && (
          <View style={{ marginBottom: 20 }}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>✨ Recommended for You</Text>
            </View>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
              {recommendedFoods.map(item => {
                if (!item?._id) return null;
                return (
                  <View key={item._id} style={{ marginRight: 16 }}>
                    <FoodItemCard item={item} onPress={() => navigation.navigate('FoodDetail', { food: item })} onAddToCart={handleAddToCart} />
                  </View>
                );
              })}
            </ScrollView>
          </View>
        )}

        {/* ── CATEGORIES ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <TouchableOpacity
            style={styles.filterToggleBtn}
            onPress={() => setShowFilters(p => !p)}
          >
            <MaterialIcons name="tune" size={16} color={COLORS.primary} />
            <Text style={styles.filterToggleText}>Filter</Text>
          </TouchableOpacity>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
          <CategoryChip
            item={{ id: null, name: 'All', icon: 'apps' }}
            selected={!selectedCategory}
            onPress={() => setSelectedCategory(null)}
          />
          {FOOD_CATEGORIES.map(cat => (
            <CategoryChip
              key={cat.id}
              item={cat}
              selected={selectedCategory === cat.name.toLowerCase()}
              onPress={() => setSelectedCategory(
                selectedCategory === cat.name.toLowerCase() ? null : cat.name.toLowerCase()
              )}
            />
          ))}
        </ScrollView>

        {/* ── SORT FILTER PANEL ── */}
        {showFilters && (
          <View style={styles.filterPanel}>
            {SORT_OPTIONS.map(opt => (
              <TouchableOpacity
                key={opt.key}
                style={[styles.sortBtn, sortBy === opt.key && styles.sortBtnActive]}
                onPress={() => setSortBy(sortBy === opt.key ? null : opt.key)}
              >
                <MaterialIcons name={opt.icon} size={14} color={sortBy === opt.key ? COLORS.white : COLORS.gray600} />
                <Text style={[styles.sortBtnText, sortBy === opt.key && styles.sortBtnTextActive]}>{opt.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* ── FOOD ITEMS ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {selectedCategory
              ? selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)
              : 'Popular Items'}
          </Text>
          <Text style={styles.countText}>{(Array.isArray(displayedFoods) ? displayedFoods.length : 0)} items</Text>
        </View>

        {loading ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
            {[1, 2, 3].map(k => <FoodCardSkeleton key={k} />)}
          </ScrollView>
        ) : !Array.isArray(displayedFoods) || displayedFoods.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyEmoji}>🍽️</Text>
            <Text style={styles.emptyTitle}>Item not available</Text>
            <Text style={styles.emptySubtitle}>Try a different category or search</Text>
          </View>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>
            {displayedFoods.map(food => {
              if (!food?._id) return null;
              return (
                <FoodItemCard
                  key={food._id}
                  item={food}
                  onPress={() => navigation.navigate('FoodDetail', { food })}
                  onAddToCart={handleAddToCart}
                />
              );
            })}
          </ScrollView>
        )}

        {/* ── RESTAURANTS ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Restaurants Near You</Text>
          <Text style={styles.countText}>{(Array.isArray(restaurants) ? restaurants.length : 0)} open</Text>
        </View>

        {loading ? (
          <View style={styles.restaurantGrid}>
            {[1, 2, 3, 4].map(k => <RestaurantCardSkeleton key={k} />)}
          </View>
        ) : !Array.isArray(restaurants) || restaurants.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyEmoji}>🏪</Text>
            <Text style={styles.emptyTitle}>No restaurants found</Text>
          </View>
        ) : (
          <View style={styles.restaurantGrid}>
            {restaurants.map(r => {
              if (!r?._id) return null;
              return (
                <RestaurantItemCard
                  key={r._id}
                  item={r}
                  onPress={() => navigation.navigate('Restaurant', { restaurant: r })}
                />
              );
            })}
          </View>
        )}

        <View style={{ height: 24 }} />
      </ScrollView>

      {/* ── TOAST ── */}
      <Toast message={toastMsg} visible={toastVisible} />

      {/* ── FLOATING CHATBOT BUTTON ── */}
      <TouchableOpacity 
        style={styles.chatbotBtn} 
        onPress={() => setShowChatbot(true)}
      >
        <MaterialIcons name="smart-toy" size={28} color={COLORS.white} />
      </TouchableOpacity>

      <ChatbotModal 
        visible={showChatbot} 
        onClose={() => setShowChatbot(false)}
        onNavigateToProduct={(item) => navigation.navigate('FoodDetail', { food: item })}
      />
    </View>
  );
};

// ─── STYLES ──────────────────────────────────────────────────
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },

  // Header
  header: {
    backgroundColor: '#0A0A1A',
    paddingTop: 44,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  headerTop: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-between', marginBottom: 14,
  },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 },
  deliveryLabel: { fontSize: 11, color: 'rgba(255,255,255,0.55)', marginBottom: 1 },
  locationText: { fontSize: 13, fontWeight: '600', color: '#FFFFFF', maxWidth: width - 100 },
  profileBtn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center', alignItems: 'center',
  },

  // Search
  searchBar: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#FFFFFF', borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 11, gap: 10,
  },
  searchPlaceholder: { flex: 1, color: COLORS.gray400, fontSize: 14 },

  body: { flex: 1 },

  // Banner
  bannerSection: { paddingTop: 16, paddingLeft: 16 },
  bannerCard: {
    width: width - 32, height: 145, borderRadius: 18,
    marginRight: 12, overflow: 'hidden', justifyContent: 'center',
  },
  bannerCircle: {
    position: 'absolute', width: 220, height: 220,
    borderRadius: 110, right: -70, top: -70, opacity: 0.3,
  },
  bannerContent: { padding: 22, zIndex: 2 },
  bannerTitle: { fontSize: 22, fontWeight: '800', color: '#FFFFFF', marginBottom: 4 },
  bannerSubtitle: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginBottom: 14 },
  bannerBtn: {
    paddingHorizontal: 18, paddingVertical: 8,
    borderRadius: 22, alignSelf: 'flex-start',
  },
  bannerBtnText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  bannerIcon: { position: 'absolute', right: 14, bottom: 8, zIndex: 1 },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 12 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.gray300 },
  dotActive: { width: 20, backgroundColor: COLORS.primary },

  // Section header
  sectionHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', paddingHorizontal: 16,
    marginTop: 20, marginBottom: 10,
  },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#0A0A1A' },
  countText: { fontSize: 12, color: COLORS.gray500 },

  // Filter toggle
  filterToggleBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: '#E8F5E9', borderRadius: 8,
    paddingHorizontal: 10, paddingVertical: 5,
  },
  filterToggleText: { fontSize: 12, color: COLORS.primary, fontWeight: '600' },

  // Filter panel
  filterPanel: {
    flexDirection: 'row', gap: 8, paddingHorizontal: 16, marginBottom: 8, flexWrap: 'wrap',
  },
  sortBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 5,
    backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.gray200,
    borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6,
  },
  sortBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  sortBtnText: { fontSize: 12, color: COLORS.gray600, fontWeight: '600' },
  sortBtnTextActive: { color: COLORS.white },

  // Category chips
  chipRow: { paddingHorizontal: 16, gap: 8 },
  chip: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: COLORS.white, borderRadius: 20,
    paddingHorizontal: 14, paddingVertical: 8,
    borderWidth: 1, borderColor: COLORS.gray200, ...SHADOWS.small,
  },
  chipSelected: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipText: { fontSize: 13, fontWeight: '600', color: COLORS.primary },
  chipTextSelected: { color: COLORS.white },

  // Food cards
  horizontalList: { paddingHorizontal: 16, gap: 12 },
  foodCard: {
    width: 160, backgroundColor: COLORS.white,
    borderRadius: 14, overflow: 'hidden', ...SHADOWS.small,
  },
  foodImage: { width: 160, height: 110, resizeMode: 'cover' },
  outOfStockBadge: {
    position: 'absolute', top: 8, left: 8,
    backgroundColor: 'rgba(0,0,0,0.65)', borderRadius: 6,
    paddingHorizontal: 8, paddingVertical: 3,
  },
  outOfStockText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  foodInfo: { padding: 10 },
  foodName: { fontSize: 13, fontWeight: '700', color: '#0A0A1A', marginBottom: 2 },
  foodRestaurant: { fontSize: 11, color: COLORS.gray500, marginBottom: 8 },
  foodFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  foodPrice: { fontSize: 14, fontWeight: '800', color: '#0A0A1A' },
  addBtn: {
    width: 28, height: 28, borderRadius: 8,
    backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center',
  },

  // Restaurant grid
  restaurantGrid: {
    paddingHorizontal: 12, flexDirection: 'row',
    flexWrap: 'wrap', gap: 12, justifyContent: 'space-between',
  },
  restaurantCard: {
    backgroundColor: COLORS.white, borderRadius: 14,
    overflow: 'hidden', ...SHADOWS.small,
  },
  restaurantImage: { width: '100%', height: 110, resizeMode: 'cover' },
  restaurantRatingBadge: {
    position: 'absolute', top: 8, right: 8,
    backgroundColor: 'rgba(0,0,0,0.6)', borderRadius: 8,
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 6, paddingVertical: 3, gap: 2,
  },
  restaurantRatingText: { color: '#FFFFFF', fontSize: 11, fontWeight: '600' },
  restaurantInfo: { padding: 10 },
  restaurantName: { fontSize: 13, fontWeight: '700', color: '#0A0A1A', marginBottom: 3 },
  restaurantLocation: { fontSize: 11, color: COLORS.gray500 },

  // Empty
  emptyBox: { alignItems: 'center', paddingVertical: 32, gap: 8 },
  emptyEmoji: { fontSize: 42 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: COLORS.gray700 },
  emptySubtitle: { fontSize: 13, color: COLORS.gray400 },

  // Toast
  toast: {
    position: 'absolute', bottom: 24, alignSelf: 'center',
    backgroundColor: '#0A0A1A', borderRadius: 24,
    flexDirection: 'row', alignItems: 'center', gap: 8,
    paddingHorizontal: 20, paddingVertical: 12, ...SHADOWS.medium,
  },
  toastText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600' },
  chatbotBtn: {
    position: 'absolute',
    bottom: 24, right: 24,
    width: 56, height: 56, borderRadius: 28,
    backgroundColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center',
    ...SHADOWS.medium, zIndex: 999,
  }
});

export default HomeScreen;
