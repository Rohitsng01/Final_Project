import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, Modal, TouchableOpacity,
  ScrollView, ActivityIndicator
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SHADOWS } from '../utils/colors';
import api from '../config/axios';

const UserAnalyticsModal = ({ visible, user, onClose }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (visible && user) {
      loadData();
    }
  }, [visible, user]);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/admin/user/${user._id}/analytics`);
      setData(res.data.userAnalytics);
    } catch (error) {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={styles.modalContainer}>
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={onClose}>
            <MaterialIcons name="close" size={24} color={COLORS.gray700} />
          </TouchableOpacity>
          <Text style={styles.modalTitle}>User Analytics</Text>
          <View style={{ width: 24 }} />
        </View>

        {loading || !data ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={COLORS.primary} />
          </View>
        ) : (
          <ScrollView style={styles.modalBody}>
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{data.user.name?.[0]?.toUpperCase()}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.userName}>{data.user.name}</Text>
                  <Text style={styles.userEmail}>{data.user.email}</Text>
                  <Text style={styles.userPhone}>{data.user.phone}</Text>
                </View>
                <View style={styles.roleBadge}>
                  <Text style={styles.roleText}>{data.user.role}</Text>
                </View>
              </View>
              <Text style={styles.joinDate}>
                Joined: {new Date(data.user.createdAt).toLocaleDateString()}
              </Text>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <MaterialIcons name="shopping-bag" size={20} color={COLORS.primary} />
                <Text style={styles.statVal}>{data.totalOrders}</Text>
                <Text style={styles.statLabel}>Orders</Text>
              </View>
              <View style={styles.statBox}>
                <MaterialIcons name="account-balance-wallet" size={20} color={COLORS.success} />
                <Text style={styles.statVal}>₹{data.totalSpending}</Text>
                <Text style={styles.statLabel}>Spent</Text>
              </View>
              <View style={styles.statBox}>
                <MaterialIcons name="history" size={20} color={COLORS.warning} />
                <Text style={styles.statVal}>
                  {data.lastOrderDate ? new Date(data.lastOrderDate).toLocaleDateString() : 'N/A'}
                </Text>
                <Text style={styles.statLabel}>Last Order</Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>Recent Orders ({data.recentOrders?.length || 0})</Text>
            {data.recentOrders?.map(o => (
              <View key={o._id} style={styles.orderCard}>
                <View style={styles.orderHeader}>
                  <Text style={styles.orderId}>#{o._id.toString().slice(-6)}</Text>
                  <Text style={styles.orderDate}>{new Date(o.createdAt).toLocaleDateString()}</Text>
                </View>
                <Text style={styles.orderItems}>
                  {o.items.map(i => `${i.quantity}x ${i.food?.name || 'Item'}`).join(', ')}
                </Text>
                <View style={styles.orderFooter}>
                  <Text style={styles.orderTotal}>₹{o.totalPrice}</Text>
                  <View style={[styles.statusBadge, { backgroundColor: o.status === 'delivered' ? '#DCFCE7' : '#FEF3C7' }]}>
                    <Text style={[styles.statusText, { color: o.status === 'delivered' ? '#15803D' : '#B45309' }]}>
                      {o.status}
                    </Text>
                  </View>
                </View>
              </View>
            ))}
            <View style={{ height: 40 }} />
          </ScrollView>
        )}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: { flex: 1, backgroundColor: '#F5F5F5' },
  modalHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.gray200,
  },
  modalTitle: { fontSize: 16, fontWeight: '700', color: COLORS.gray900 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  modalBody: { flex: 1, padding: 16 },
  card: {
    backgroundColor: COLORS.white, borderRadius: 16, padding: 16,
    marginBottom: 16, ...SHADOWS.small,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  avatar: {
    width: 48, height: 48, borderRadius: 24, backgroundColor: COLORS.primary,
    justifyContent: 'center', alignItems: 'center',
  },
  avatarText: { fontSize: 20, fontWeight: '700', color: COLORS.white },
  userName: { fontSize: 16, fontWeight: '700', color: COLORS.gray900 },
  userEmail: { fontSize: 13, color: COLORS.gray600 },
  userPhone: { fontSize: 13, color: COLORS.gray600 },
  roleBadge: {
    backgroundColor: '#E8F5E9', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6,
  },
  roleText: { fontSize: 10, fontWeight: '700', color: '#2E7D32', textTransform: 'uppercase' },
  joinDate: { fontSize: 12, color: COLORS.gray500, fontStyle: 'italic' },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  statBox: {
    flex: 1, backgroundColor: COLORS.white, borderRadius: 12, padding: 12,
    alignItems: 'center', ...SHADOWS.small, gap: 4,
  },
  statVal: { fontSize: 14, fontWeight: '700', color: COLORS.gray900 },
  statLabel: { fontSize: 11, color: COLORS.gray500 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: COLORS.gray900, marginBottom: 10 },
  orderCard: {
    backgroundColor: COLORS.white, borderRadius: 12, padding: 16, marginBottom: 12, ...SHADOWS.small,
  },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  orderId: { fontSize: 13, fontWeight: '700', color: COLORS.gray900 },
  orderDate: { fontSize: 12, color: COLORS.gray500 },
  orderItems: { fontSize: 13, color: COLORS.gray700, marginBottom: 12, lineHeight: 18 },
  orderFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderTotal: { fontSize: 15, fontWeight: '800', color: COLORS.primary },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontSize: 10, fontWeight: '700', textTransform: 'uppercase' },
});

export default UserAnalyticsModal;
