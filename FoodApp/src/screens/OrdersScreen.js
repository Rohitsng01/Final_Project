import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  Alert, StatusBar, RefreshControl, FlatList,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { orderService } from '../services/orderService';
import { COLORS, SHADOWS } from '../utils/colors';

const STATUS_COLORS = {
  pending: '#F59E0B',
  confirmed: '#3B82F6',
  delivered: '#10B981',
  cancelled: '#EF4444',
};
const STATUS_ICONS = {
  pending: 'schedule',
  confirmed: 'verified',
  delivered: 'check-circle',
  cancelled: 'cancel',
};

// ─── ORDER CARD ─────────────────────────────────────────────
const OrderCard = ({ item }) => {
  const statusColor = STATUS_COLORS[item.status] || COLORS.gray400;
  return (
    <View style={styles.orderCard}>
      <View style={styles.orderTop}>
        <View>
          <Text style={styles.orderId}>Order #{item._id?.slice(-6)?.toUpperCase()}</Text>
          <Text style={styles.orderDate}>
            {new Date(item.createdAt).toLocaleDateString('en-IN', {
              day: '2-digit', month: 'short', year: 'numeric',
            })}
          </Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: statusColor + '20', borderColor: statusColor }]}>
          <MaterialIcons name={STATUS_ICONS[item.status] || 'info'} size={13} color={statusColor} />
          <Text style={[styles.statusText, { color: statusColor }]}>{item.status}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      <View style={styles.orderItems}>
        {item.items?.slice(0, 2).map((it, i) => (
          <Text key={i} style={styles.itemLine}>
            • {it.food?.name || 'Item'} × {it.quantity}
          </Text>
        ))}
        {item.items?.length > 2 && (
          <Text style={styles.moreItems}>+{item.items.length - 2} more items</Text>
        )}
      </View>

      <View style={styles.orderFooter}>
        <Text style={styles.addressLine} numberOfLines={1}>
          📍 {item.deliveryAddress}
        </Text>
        <Text style={styles.totalText}>₹{item.totalPrice?.toFixed(2)}</Text>
      </View>
    </View>
  );
};

// ─── ORDERS SCREEN ──────────────────────────────────────────
const OrdersScreen = ({ navigation }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const { isSignedIn } = useAuth();
  const { getTotalItems } = useCart();

  useFocusEffect(
    useCallback(() => {
      if (isSignedIn) loadOrders();
      else setLoading(false);
    }, [isSignedIn])
  );

  const loadOrders = async () => {
    setLoading(true);
    try {
      const response = await orderService.getOrders();
      setOrders(response.orders || []);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadOrders();
    setRefreshing(false);
  };

  // ── NOT LOGGED IN ────────────────────────────────────────
  if (!isSignedIn) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Orders</Text>
        </View>
        <View style={styles.guestBox}>
          <Text style={styles.guestEmoji}>🔐</Text>
          <Text style={styles.guestTitle}>Sign in to view orders</Text>
          <Text style={styles.guestSub}>Your order history will appear here after you log in.</Text>
          <TouchableOpacity
            style={styles.loginBtn}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.loginBtnText}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* ── HEADER ── */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Orders</Text>
        {orders.length > 0 && (
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{orders.length}</Text>
          </View>
        )}
      </View>

      {loading && !refreshing ? (
        <View style={styles.guestBox}>
          <Text style={styles.guestEmoji}>⏳</Text>
          <Text style={styles.guestTitle}>Loading orders…</Text>
        </View>
      ) : orders.length === 0 ? (
        <View style={styles.guestBox}>
          <Text style={styles.guestEmoji}>🛍️</Text>
          <Text style={styles.guestTitle}>No orders yet</Text>
          <Text style={styles.guestSub}>Your placed orders will show here.</Text>
          <TouchableOpacity style={styles.loginBtn} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.loginBtnText}>Browse Menu</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={orders}
          renderItem={({ item }) => <OrderCard item={item} />}
          keyExtractor={item => item._id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },

  header: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: COLORS.white, paddingTop: 44, paddingBottom: 14,
    paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: COLORS.gray200,
  },
  headerTitle: { fontSize: 20, fontWeight: '800', color: COLORS.gray900, flex: 1 },
  countBadge: {
    backgroundColor: COLORS.primary, borderRadius: 12,
    paddingHorizontal: 10, paddingVertical: 3,
  },
  countText: { color: COLORS.white, fontSize: 12, fontWeight: '700' },

  list: { padding: 16, gap: 12 },

  orderCard: {
    backgroundColor: COLORS.white, borderRadius: 16,
    padding: 16, ...SHADOWS.small,
  },
  orderTop: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
  },
  orderId: { fontSize: 15, fontWeight: '700', color: COLORS.gray900 },
  orderDate: { fontSize: 12, color: COLORS.gray400, marginTop: 2 },
  statusBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    borderRadius: 20, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 4,
  },
  statusText: { fontSize: 12, fontWeight: '700', textTransform: 'capitalize' },
  divider: { height: 1, backgroundColor: COLORS.gray200, marginVertical: 12 },
  orderItems: { gap: 4, marginBottom: 12 },
  itemLine: { fontSize: 13, color: COLORS.gray700 },
  moreItems: { fontSize: 12, color: COLORS.gray400, fontStyle: 'italic' },
  orderFooter: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  addressLine: { fontSize: 12, color: COLORS.gray500, flex: 1 },
  totalText: { fontSize: 16, fontWeight: '800', color: COLORS.primary },

  guestBox: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
    padding: 32, gap: 12,
  },
  guestEmoji: { fontSize: 52 },
  guestTitle: { fontSize: 18, fontWeight: '700', color: COLORS.gray800 },
  guestSub: { fontSize: 14, color: COLORS.gray400, textAlign: 'center', lineHeight: 20 },
  loginBtn: {
    backgroundColor: COLORS.primary, borderRadius: 14,
    paddingHorizontal: 32, paddingVertical: 13, marginTop: 8,
  },
  loginBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '700' },
});

export default OrdersScreen;
