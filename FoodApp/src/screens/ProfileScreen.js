import React, { useState, useCallback } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Alert,
  ScrollView, StatusBar, TextInput, Modal, RefreshControl,
  ActivityIndicator
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useAddress } from '../context/AddressContext';
import { COLORS, SHADOWS } from '../utils/colors';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import api from '../config/axios';
import { ENDPOINTS } from '../utils/constants';

// ─── PROFILE ITEM ROW ────────────────────────────────────────
const ProfileItem = ({ icon, label, value, onPress, rightIcon = 'chevron-right' }) => (
  <TouchableOpacity style={styles.profileItem} onPress={onPress} disabled={!onPress}>
    <View style={styles.itemContent}>
      <View style={styles.iconBox}>
        <MaterialIcons name={icon} size={20} color={COLORS.primary} />
      </View>
      <View style={styles.itemText}>
        <Text style={styles.itemLabel}>{label}</Text>
        {value ? <Text style={styles.itemValue} numberOfLines={1}>{value}</Text> : null}
      </View>
    </View>
    {onPress && <MaterialIcons name={rightIcon} size={22} color={COLORS.gray400} />}
  </TouchableOpacity>
);

// ─── EDIT PROFILE MODAL ──────────────────────────────────────
const EditProfileModal = ({ visible, user, onClose, onSave }) => {
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) { Alert.alert('Error', 'Name is required'); return; }
    if (!phone.trim() || !/^\d{10}$/.test(phone.trim())) {
      Alert.alert('Error', 'Valid 10-digit mobile number is required'); return;
    }
    setLoading(true);
    try {
      const response = await api.put(ENDPOINTS.UPDATE_PROFILE, { name: name.trim(), phone: phone.trim() });
      onSave(response.data.user);
      onClose();
    } catch (e) {
      Alert.alert('Error', e.response?.data?.message || 'Failed to update profile');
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
          <Text style={styles.modalTitle}>Edit Profile</Text>
          <TouchableOpacity onPress={handleSave} disabled={loading}>
            <Text style={[styles.saveText, loading && { opacity: 0.5 }]}>
              {loading ? 'Saving…' : 'Save'}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.modalBody}>
          <Text style={styles.inputLabel}>Full Name *</Text>
          <TextInput
            style={styles.textInput}
            value={name}
            onChangeText={setName}
            placeholder="Enter your full name"
            placeholderTextColor={COLORS.gray400}
          />

          <Text style={styles.inputLabel}>Mobile Number *</Text>
          <TextInput
            style={styles.textInput}
            value={phone}
            onChangeText={setPhone}
            placeholder="10-digit mobile number"
            placeholderTextColor={COLORS.gray400}
            keyboardType="phone-pad"
            maxLength={10}
          />

          <Text style={styles.reqNote}>* Name and Mobile Number are required fields</Text>
        </ScrollView>
      </View>
    </Modal>
  );
};



const ProfileScreen = ({ navigation }) => {
  const { user, signOut, isSignedIn, setUser } = useAuth();
  const { addresses, fetchAddresses, deleteAddress } = useAddress();
  const [showEditModal, setShowEditModal] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [localUser, setLocalUser] = useState(user);

  React.useEffect(() => {
    setLocalUser(user);
  }, [user]);

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      const res = await api.get(ENDPOINTS.PROFILE);
      if (res.data.user) {
        setLocalUser(res.data.user);
      }
      await fetchAddresses();
    } catch (e) { /* silent */ }
    setRefreshing(false);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: () => signOut() },
    ]);
  };

  const handleDeleteAddress = (addr) => {
    Alert.alert('Remove Address', 'Delete this address?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive',
        onPress: async () => {
          const addrId = addr._id || addr.fullAddress || addr;
          await deleteAddress(addrId);
        }
      },
    ]);
  };

  const handleProfileSaved = (updatedUser) => {
    setLocalUser(updatedUser);
  };

  // ── GUEST VIEW ──────────────────────────────────────────────
  if (!isSignedIn) {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#0A0A1A" />
        <View style={styles.guestHeader}>
          <View style={styles.guestAvatar}>
            <MaterialIcons name="person" size={40} color={COLORS.white} />
          </View>
          <Text style={styles.guestTitle}>Welcome to FoodApp!</Text>
          <Text style={styles.guestSubtitle}>
            Sign in to manage your profile, track orders, and save addresses
          </Text>
        </View>

        <View style={styles.authButtons}>
          <TouchableOpacity style={styles.loginBtn} onPress={() => navigation.navigate('Login')}>
            <MaterialIcons name="login" size={20} color={COLORS.white} />
            <Text style={styles.loginBtnText}>Sign In</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.registerBtn} onPress={() => navigation.navigate('Register')}>
            <Text style={styles.registerBtnText}>Create Account</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <ProfileItem icon="help" label="Help & Support" value="FAQs, contact us" />
          <ProfileItem icon="info" label="About App" value="Version 1.0.0" />
        </View>
      </View>
    );
  }

  // ── LOGGED IN VIEW ──────────────────────────────────────────
  const initials = localUser?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'U';

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0A0A1A" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
      >
        {/* ── PROFILE HEADER ── */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{initials}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{localUser?.name || 'User'}</Text>
            <Text style={styles.userEmail}>{localUser?.email || ''}</Text>
            {localUser?.phone && (
              <Text style={styles.userPhone}>📱 {localUser.phone}</Text>
            )}
            {(localUser?.role === 'admin' || localUser?.role === 'super_admin') && (
              <View style={[styles.adminBadge, localUser?.isSuperAdmin && styles.superAdminBadge]}>
                <MaterialIcons name="admin-panel-settings" size={12} color={COLORS.white} />
                <Text style={styles.adminBadgeText}>
                  {localUser?.isSuperAdmin ? 'Super Admin' : 'Admin'}
                </Text>
              </View>
            )}
          </View>
          <TouchableOpacity style={styles.editBtn} onPress={() => setShowEditModal(true)}>
            <MaterialIcons name="edit" size={18} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {/* ── ADMIN PANEL BUTTON ── */}
        {(localUser?.role === 'admin' || localUser?.role === 'super_admin') && (
          <TouchableOpacity
            style={styles.adminPanelBtn}
            onPress={() => navigation.navigate('AdminDashboard')}
          >
            <MaterialIcons name="admin-panel-settings" size={22} color={COLORS.white} />
            <Text style={styles.adminPanelText}>Open Admin Panel</Text>
            <MaterialIcons name="arrow-forward" size={20} color={COLORS.white} />
          </TouchableOpacity>
        )}

        {/* ── ACCOUNT SECTION ── */}
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.section}>
          <ProfileItem
            icon="receipt-long"
            label="My Orders"
            value="View order history"
            onPress={() => navigation.navigate('Orders')}
          />
          <ProfileItem
            icon="phone"
            label="Mobile"
            value={localUser?.phone || 'Not added'}
            onPress={() => setShowEditModal(true)}
          />
        </View>

        {/* ── ADDRESSES ── */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Saved Addresses</Text>
          <TouchableOpacity onPress={() => navigation.navigate('AddressSelection')} style={styles.addAddressBtn}>
            <MaterialIcons name="edit" size={16} color={COLORS.primary} />
            <Text style={styles.addAddressText}>Manage</Text>
          </TouchableOpacity>
        </View>

        {addresses.length === 0 ? (
          <TouchableOpacity style={styles.emptyAddressCard} onPress={() => navigation.navigate('AddressSelection')}>
            <MaterialIcons name="add-location" size={24} color={COLORS.primary} />
            <Text style={styles.emptyAddressText}>Tap to add your delivery address</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.section}>
            {addresses.map((addr, i) => {
              // Support both string (legacy) and object (new) address formats
              const displayText = typeof addr === 'object'
                ? (addr.fullAddress || `${addr.houseNo || ''}, ${addr.area || ''}, ${addr.city || ''}`.trim())
                : addr;
              return (
                <View key={addr._id || i} style={styles.addressRow}>
                  <MaterialIcons name="location-on" size={18} color={COLORS.primary} />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.addressText} numberOfLines={2}>{displayText}</Text>
                    {typeof addr === 'object' && addr.city && (
                      <Text style={{ fontSize: 11, color: COLORS.gray400, marginTop: 2 }}>
                        {[addr.area, addr.city, addr.state, addr.pincode].filter(Boolean).join(' · ')}
                      </Text>
                    )}
                  </View>
                  <TouchableOpacity onPress={() => handleDeleteAddress(addr)} style={styles.deleteAddrBtn}>
                    <MaterialIcons name="delete-outline" size={18} color={COLORS.error} />
                  </TouchableOpacity>
                </View>
              );
            })}
          </View>
        )}

        {/* ── PREFERENCES ── */}
        <Text style={styles.sectionTitle}>More</Text>
        <View style={styles.section}>
          <ProfileItem icon="help" label="Help & Support" value="FAQs, contact us" />
          <ProfileItem icon="info" label="About App" value="Version 1.0.0" />
        </View>

        {/* ── LOGOUT ── */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <MaterialIcons name="logout" size={20} color={COLORS.error} />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>

      {/* ── MODALS ── */}
      <EditProfileModal
        visible={showEditModal}
        user={localUser}
        onClose={() => setShowEditModal(false)}
        onSave={handleProfileSaved}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },

  // ── GUEST ───────────────────────────────────────────────────
  guestHeader: {
    backgroundColor: '#0A0A1A', alignItems: 'center',
    paddingTop: 60, paddingBottom: 36, paddingHorizontal: 24,
  },
  guestAvatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center', alignItems: 'center', marginBottom: 16,
  },
  guestTitle: { fontSize: 22, fontWeight: '700', color: COLORS.white, marginBottom: 8 },
  guestSubtitle: { fontSize: 13, color: 'rgba(255,255,255,0.7)', textAlign: 'center', lineHeight: 20 },
  authButtons: { paddingHorizontal: 20, paddingVertical: 20, gap: 12 },
  loginBtn: {
    backgroundColor: COLORS.primary, borderRadius: 14, paddingVertical: 14,
    alignItems: 'center', flexDirection: 'row', justifyContent: 'center', gap: 8,
  },
  loginBtnText: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
  registerBtn: {
    borderWidth: 1.5, borderColor: COLORS.primary, borderRadius: 14,
    paddingVertical: 13, alignItems: 'center',
  },
  registerBtnText: { color: COLORS.primary, fontSize: 16, fontWeight: '700' },

  // ── PROFILE HEADER ──────────────────────────────────────────
  profileHeader: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#0A0A1A', paddingTop: 44, paddingBottom: 20,
    paddingHorizontal: 16, gap: 14,
  },
  avatarCircle: {
    width: 62, height: 62, borderRadius: 31,
    backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center',
  },
  avatarText: { fontSize: 22, fontWeight: '800', color: COLORS.white },
  profileInfo: { flex: 1 },
  userName: { fontSize: 17, fontWeight: '700', color: COLORS.white, marginBottom: 2 },
  userEmail: { fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 2 },
  userPhone: { fontSize: 12, color: 'rgba(255,255,255,0.6)' },
  adminBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start',
    backgroundColor: COLORS.primary, paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: 6, marginTop: 4,
  },
  superAdminBadge: { backgroundColor: '#8B5CF6' },
  adminBadgeText: { color: COLORS.white, fontSize: 10, fontWeight: '700' },
  editBtn: {
    width: 36, height: 36, borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.12)',
    justifyContent: 'center', alignItems: 'center',
  },

  // ── ADMIN BUTTON ────────────────────────────────────────────
  adminPanelBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: '#1A1A2E', marginHorizontal: 16, marginTop: 14,
    borderRadius: 14, padding: 16, ...SHADOWS.small,
  },
  adminPanelText: { flex: 1, color: COLORS.white, fontSize: 15, fontWeight: '700' },

  // ── SECTIONS ────────────────────────────────────────────────
  sectionTitle: {
    fontSize: 12, fontWeight: '700', color: COLORS.gray500,
    marginHorizontal: 16, marginBottom: 4, marginTop: 16,
    textTransform: 'uppercase', letterSpacing: 0.6,
  },
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    marginHorizontal: 16, marginBottom: 4, marginTop: 16,
  },
  section: {
    backgroundColor: COLORS.white, borderRadius: 14,
    marginHorizontal: 12, overflow: 'hidden', ...SHADOWS.small,
  },
  addAddressBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: '#E8F5E9', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5,
  },
  addAddressText: { color: COLORS.primary, fontSize: 13, fontWeight: '700' },

  // Profile item
  profileItem: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 0.5, borderBottomColor: COLORS.gray200,
  },
  itemContent: { flexDirection: 'row', alignItems: 'center', flex: 1, gap: 12 },
  iconBox: {
    width: 36, height: 36, borderRadius: 8,
    backgroundColor: '#E8F5E9', justifyContent: 'center', alignItems: 'center',
  },
  itemText: { flex: 1 },
  itemLabel: { fontSize: 14, fontWeight: '600', color: COLORS.gray900, marginBottom: 1 },
  itemValue: { fontSize: 12, color: COLORS.gray500 },

  // Addresses
  emptyAddressCard: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    backgroundColor: COLORS.white, borderRadius: 14, marginHorizontal: 12,
    padding: 16, borderWidth: 1.5, borderColor: COLORS.primary,
    borderStyle: 'dashed', ...SHADOWS.small,
  },
  emptyAddressText: { color: COLORS.primary, fontSize: 14, fontWeight: '600' },
  addressRow: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 10,
    paddingHorizontal: 16, paddingVertical: 14,
    borderBottomWidth: 0.5, borderBottomColor: COLORS.gray200,
  },
  addressText: { flex: 1, fontSize: 13, color: COLORS.gray700, lineHeight: 19 },
  deleteAddrBtn: {
    width: 30, height: 30, borderRadius: 8,
    backgroundColor: '#FEE2E2', justifyContent: 'center', alignItems: 'center',
  },

  // Logout
  logoutBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 10,
    marginHorizontal: 12, marginTop: 16,
    backgroundColor: COLORS.white, borderRadius: 14,
    padding: 16, ...SHADOWS.small,
  },
  logoutText: { color: COLORS.error, fontSize: 15, fontWeight: '600' },

  // Modal
  modalContainer: { flex: 1, backgroundColor: COLORS.white },
  modalHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: 16, paddingBottom: 12, paddingHorizontal: 20,
    borderBottomWidth: 1, borderBottomColor: COLORS.gray200,
  },
  modalTitle: { fontSize: 16, fontWeight: '700', color: COLORS.gray900 },
  saveText: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  modalBody: { flex: 1, paddingHorizontal: 20, paddingTop: 24 },
  inputLabel: { fontSize: 13, fontWeight: '600', color: COLORS.gray700, marginBottom: 6 },
  textInput: {
    borderWidth: 1, borderColor: COLORS.gray300, borderRadius: 12,
    paddingHorizontal: 14, paddingVertical: 12, fontSize: 15,
    color: COLORS.gray900, backgroundColor: COLORS.gray100, marginBottom: 18,
  },
  reqNote: { fontSize: 12, color: COLORS.gray400, fontStyle: 'italic', marginTop: -10 },
  gpsBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    backgroundColor: '#3B82F6', borderRadius: 12, paddingVertical: 12, marginBottom: 20,
    ...SHADOWS.small,
  },
  gpsBtnText: { color: COLORS.white, fontSize: 14, fontWeight: '700' },
});

export default ProfileScreen;
