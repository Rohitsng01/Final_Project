import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, FlatList,
  ActivityIndicator, StatusBar
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS } from '../utils/colors';
import { useAddress } from '../context/AddressContext';
import { useAuth } from '../context/AuthContext';
import AddAddressModal from '../components/AddAddressModal';

const AddressSelectionScreen = ({ navigation }) => {
  const { addresses, selectedAddress, selectAddress, addAddress, deleteAddress, loading } = useAddress();
  const { isSignedIn } = useAuth();
  const [showAddModal, setShowAddModal] = useState(false);

  if (!isSignedIn) {
    return (
      <View style={styles.centerContainer}>
        <MaterialIcons name="lock" size={48} color={COLORS.gray400} />
        <Text style={styles.loginReqText}>Please log in to manage addresses</Text>
        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => navigation.navigate('Login')}
        >
          <Text style={styles.loginBtnText}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.backBtnAbsolute} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={COLORS.gray700} />
        </TouchableOpacity>
      </View>
    );
  }

  const handleSelect = (addr) => {
    selectAddress(addr);
    navigation.goBack();
  };

  const renderAddress = ({ item }) => {
    const isSelected = selectedAddress && (selectedAddress._id === item._id || selectedAddress.fullAddress === item.fullAddress);
    return (
      <TouchableOpacity
        style={[styles.addressCard, isSelected && styles.addressCardSelected]}
        onPress={() => handleSelect(item)}
      >
        <MaterialIcons
          name={isSelected ? "radio-button-checked" : "radio-button-unchecked"}
          size={24}
          color={COLORS.primary}
        />
        <View style={styles.addressInfo}>
          <Text style={styles.addressText}>
            {item.fullAddress || `${item.houseNo}, ${item.area}, ${item.city}`}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => deleteAddress(item._id || item.fullAddress)}
          style={styles.deleteBtn}
        >
          <MaterialIcons name="delete-outline" size={22} color={COLORS.error} />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <MaterialIcons name="arrow-back" size={24} color={COLORS.gray700} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Address</Text>
        <View style={{ width: 40 }} />
      </View>

      <View style={styles.body}>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => setShowAddModal(true)}
        >
          <MaterialIcons name="add" size={20} color={COLORS.primary} />
          <Text style={styles.addBtnText}>Add New Address</Text>
        </TouchableOpacity>

        {loading ? (
          <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 40 }} />
        ) : addresses.length === 0 ? (
          <View style={styles.emptyContainer}>
            <MaterialIcons name="location-off" size={48} color={COLORS.gray300} />
            <Text style={styles.emptyText}>No saved addresses found</Text>
          </View>
        ) : (
          <FlatList
            data={addresses}
            keyExtractor={(item, idx) => item._id || String(idx)}
            renderItem={renderAddress}
            contentContainerStyle={styles.listContainer}
          />
        )}
      </View>

      <AddAddressModal
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={addAddress}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, backgroundColor: COLORS.white,
    borderBottomWidth: 1, borderBottomColor: COLORS.gray200,
  },
  backBtn: { padding: 4 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: COLORS.gray900 },
  body: { flex: 1 },
  addBtn: {
    flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: COLORS.white,
    borderBottomWidth: 1, borderBottomColor: COLORS.gray200, marginBottom: 8,
  },
  addBtnText: { color: COLORS.primary, fontSize: 16, fontWeight: '600', marginLeft: 12 },
  listContainer: { padding: 12 },
  addressCard: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white,
    padding: 16, borderRadius: 12, marginBottom: 12,
    borderWidth: 1, borderColor: COLORS.gray200,
  },
  addressCardSelected: { borderColor: COLORS.primary, backgroundColor: COLORS.primary + '0A' },
  addressInfo: { flex: 1, marginLeft: 12, marginRight: 12 },
  addressText: { fontSize: 14, color: COLORS.gray800, lineHeight: 20 },
  deleteBtn: { padding: 4 },
  centerContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F9FAFB' },
  loginReqText: { marginTop: 12, fontSize: 16, color: COLORS.gray600, marginBottom: 20 },
  loginBtn: { backgroundColor: COLORS.primary, paddingHorizontal: 32, paddingVertical: 12, borderRadius: 8 },
  loginBtnText: { color: COLORS.white, fontWeight: '700', fontSize: 16 },
  backBtnAbsolute: { position: 'absolute', top: 16, left: 16, padding: 8 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 40 },
  emptyText: { fontSize: 16, color: COLORS.gray500, marginTop: 12 },
});

export default AddressSelectionScreen;
