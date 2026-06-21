import React from 'react';
import {
  View, Text, FlatList, StyleSheet, TouchableOpacity,
  Image, StatusBar,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useCart } from '../context/CartContext';
import { COLORS, SHADOWS } from '../utils/colors';
import { getImageUrl } from '../utils/helpers';

const CartScreen = ({ navigation }) => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  const deliveryFee = cart.length > 0 ? 30 : 0;
  const subtotal = getTotalPrice();
  const total = subtotal + deliveryFee;

  const renderCartItem = ({ item }) => (
    <View style={styles.cartItem}>
      <Image
        source={{ uri: getImageUrl(item.image) }}
        style={styles.itemImage}
      />
      <View style={styles.itemInfo}>
        <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
        {item.restaurant && (
          <Text style={styles.itemRestaurant}>🍴 {item.restaurant}</Text>
        )}
        <Text style={styles.itemPrice}>₹{item.price}</Text>
      </View>
      <View style={styles.rightSection}>
        <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.deleteBtn}>
          <MaterialIcons name="delete-outline" size={18} color={COLORS.error} />
        </TouchableOpacity>
        <View style={styles.qtyControl}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => updateQuantity(item.id, item.quantity - 1)}
          >
            <MaterialIcons name="remove" size={16} color={COLORS.primary} />
          </TouchableOpacity>
          <Text style={styles.qtyText}>{item.quantity}</Text>
          <TouchableOpacity
            style={[styles.qtyBtn, styles.qtyBtnAdd]}
            onPress={() => updateQuantity(item.id, item.quantity + 1)}
          >
            <MaterialIcons name="add" size={16} color={COLORS.white} />
          </TouchableOpacity>
        </View>
        <Text style={styles.itemTotal}>₹{(item.price * item.quantity).toFixed(0)}</Text>
      </View>
    </View>
  );

  if (cart.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
        <Text style={styles.emptyEmoji}>🛒</Text>
        <Text style={styles.emptyTitle}>Your cart is empty</Text>
        <Text style={styles.emptySubtitle}>Add delicious items from our menu</Text>
        <TouchableOpacity
          style={styles.browseBtn}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.browseBtnText}>Browse Menu</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* ── HEADER ── */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
        <View style={styles.itemCountBadge}>
          <Text style={styles.itemCountText}>{cart.length} items</Text>
        </View>
      </View>

      <FlatList
        data={cart}
        renderItem={renderCartItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={() => (
          <View style={styles.billCard}>
            <Text style={styles.billTitle}>Bill Details</Text>
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Item Total</Text>
              <Text style={styles.billValue}>₹{subtotal.toFixed(2)}</Text>
            </View>
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Delivery Fee</Text>
              <Text style={styles.billValue}>₹{deliveryFee}</Text>
            </View>
            <View style={[styles.billRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Grand Total</Text>
              <Text style={styles.totalValue}>₹{total.toFixed(2)}</Text>
            </View>
          </View>
        )}
      />

      {/* ── FOOTER ── */}
      <View style={styles.footer}>
        <View>
          <Text style={styles.footerTotal}>₹{total.toFixed(2)}</Text>
          <Text style={styles.footerSub}>incl. delivery</Text>
        </View>
        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => navigation.navigate('Checkout')}
        >
          <Text style={styles.checkoutBtnText}>Proceed to Checkout →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },

  // Empty
  emptyContainer: {
    flex: 1, justifyContent: 'center', alignItems: 'center',
    backgroundColor: COLORS.white, gap: 12, padding: 24,
  },
  emptyEmoji: { fontSize: 64 },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: COLORS.gray900 },
  emptySubtitle: { fontSize: 14, color: COLORS.gray500 },
  browseBtn: {
    backgroundColor: COLORS.primary, borderRadius: 14,
    paddingHorizontal: 32, paddingVertical: 14, marginTop: 8,
  },
  browseBtnText: { color: COLORS.white, fontSize: 15, fontWeight: '700' },

  // Header
  header: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: COLORS.white, paddingTop: 44, paddingBottom: 14,
    paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: COLORS.gray200,
  },
  headerTitle: { fontSize: 20, fontWeight: '800', color: COLORS.gray900, flex: 1 },
  itemCountBadge: {
    backgroundColor: '#E8F5E9', borderRadius: 12,
    paddingHorizontal: 10, paddingVertical: 4,
  },
  itemCountText: { fontSize: 12, color: COLORS.primary, fontWeight: '700' },

  // Cart items
  listContent: { padding: 16, gap: 12 },
  cartItem: {
    flexDirection: 'row', backgroundColor: COLORS.white,
    borderRadius: 16, padding: 12, alignItems: 'center', ...SHADOWS.small,
  },
  itemImage: {
    width: 72, height: 72, borderRadius: 12, resizeMode: 'cover', marginRight: 12,
  },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 14, fontWeight: '700', color: COLORS.gray900, marginBottom: 3 },
  itemRestaurant: { fontSize: 11, color: COLORS.gray400, marginBottom: 6 },
  itemPrice: { fontSize: 13, color: COLORS.gray500 },
  rightSection: { alignItems: 'flex-end', gap: 8 },
  deleteBtn: {
    width: 28, height: 28, borderRadius: 8,
    backgroundColor: '#FEE2E2', justifyContent: 'center', alignItems: 'center',
  },
  qtyControl: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: COLORS.gray100, borderRadius: 10, padding: 4,
  },
  qtyBtn: {
    width: 26, height: 26, borderRadius: 8,
    backgroundColor: '#E8F5E9', justifyContent: 'center', alignItems: 'center',
  },
  qtyBtnAdd: { backgroundColor: COLORS.primary },
  qtyText: { fontSize: 14, fontWeight: '700', color: COLORS.gray900, minWidth: 20, textAlign: 'center' },
  itemTotal: { fontSize: 15, fontWeight: '800', color: COLORS.gray900 },

  // Bill card
  billCard: {
    backgroundColor: COLORS.white, borderRadius: 16,
    padding: 16, marginTop: 4, ...SHADOWS.small,
  },
  billTitle: { fontSize: 15, fontWeight: '700', color: COLORS.gray900, marginBottom: 12 },
  billRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  billLabel: { fontSize: 13, color: COLORS.gray500 },
  billValue: { fontSize: 13, color: COLORS.gray700, fontWeight: '500' },
  totalRow: {
    borderTopWidth: 1, borderTopColor: COLORS.gray200,
    marginTop: 4, paddingTop: 12,
  },
  totalLabel: { fontSize: 15, fontWeight: '700', color: COLORS.gray900 },
  totalValue: { fontSize: 17, fontWeight: '800', color: COLORS.primary },

  // Footer
  footer: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: COLORS.white, paddingHorizontal: 20, paddingVertical: 14,
    borderTopWidth: 1, borderTopColor: COLORS.gray200, ...SHADOWS.large,
  },
  footerTotal: { fontSize: 20, fontWeight: '800', color: COLORS.gray900 },
  footerSub: { fontSize: 11, color: COLORS.gray400 },
  checkoutBtn: {
    backgroundColor: COLORS.primary, borderRadius: 14,
    paddingHorizontal: 22, paddingVertical: 14,
  },
  checkoutBtnText: { color: COLORS.white, fontSize: 14, fontWeight: '800' },
});

export default CartScreen;
