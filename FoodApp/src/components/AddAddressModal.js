import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, Alert,
  ScrollView, TextInput, Modal, ActivityIndicator
} from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { COLORS, SHADOWS } from '../utils/colors';

const GOOGLE_MAPS_API_KEY = 'YOUR_GOOGLE_MAPS_API_KEY'; // Replace with real key

const AddAddressModal = ({ visible, onClose, onAdd }) => {
  const [form, setForm] = useState({
    houseNo: '',
    landmark: '',
    area: '',
    city: '',
    state: '',
    pincode: '',
    latitude: null,
    longitude: null,
  });
  const [loading, setLoading] = useState(false);
  const [fetchingLoc, setFetchingLoc] = useState(false);

  const fetchLocation = () => {
    setFetchingLoc(true);
    Geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setForm(prev => ({ ...prev, latitude, longitude }));
        try {
          const res = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${GOOGLE_MAPS_API_KEY}`
          );
          const data = await res.json();
          if (data.results && data.results.length > 0) {
            const addressComponents = data.results[0].address_components;
            let area = '', city = '', state = '', pincode = '';
            
            addressComponents.forEach(component => {
              if (component.types.includes('sublocality') || component.types.includes('neighborhood')) area = component.long_name;
              if (component.types.includes('locality')) city = component.long_name;
              if (component.types.includes('administrative_area_level_1')) state = component.long_name;
              if (component.types.includes('postal_code')) pincode = component.long_name;
            });

            setForm(prev => ({
              ...prev,
              area: area || prev.area,
              city: city || prev.city,
              state: state || prev.state,
              pincode: pincode || prev.pincode,
            }));
            Alert.alert('Success', 'Address fetched successfully!');
          } else {
            Alert.alert('Notice', 'Unable to fetch address, please enter manually.');
          }
        } catch {
          Alert.alert('Error', 'Unable to fetch address, please enter manually.');
        } finally {
          setFetchingLoc(false);
        }
      },
      () => {
        setFetchingLoc(false);
        Alert.alert('Permission Denied', 'Please enable location permissions.');
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
  };

  const updateField = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleAdd = async () => {
    const { houseNo, area, city, state, pincode, landmark, latitude, longitude } = form;
    if (!houseNo || !area || !city || !state || !pincode) {
      Alert.alert('Error', 'Please fill all required fields (House, Area, City, State, Pincode)');
      return;
    }
    const payload = {
      houseNo, landmark, area, city, state, pincode, latitude, longitude
    };
    
    setLoading(true);
    try {
      const res = await onAdd(payload);
      if (res && res.success === false) {
        throw new Error(res.error);
      }
      setForm({ houseNo: '', landmark: '', area: '', city: '', state: '', pincode: '', latitude: null, longitude: null });
      onClose();
    } catch (e) {
      Alert.alert('Error', e.message || 'Failed to add address');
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
          <Text style={styles.modalTitle}>Add Address</Text>
          <TouchableOpacity onPress={handleAdd} disabled={loading}>
            <Text style={[styles.saveText, loading && { opacity: 0.5 }]}>
              {loading ? 'Adding…' : 'Save'}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.modalBody} keyboardShouldPersistTaps="handled">
          <TouchableOpacity 
            style={styles.gpsBtn} 
            onPress={fetchLocation} 
            disabled={fetchingLoc}
          >
            {fetchingLoc ? (
              <ActivityIndicator size="small" color={COLORS.white} style={{ marginRight: 6 }} />
            ) : (
              <MaterialIcons name="my-location" size={18} color={COLORS.white} />
            )}
            <Text style={styles.gpsBtnText}>
              {fetchingLoc ? 'Detecting...' : 'Auto-Fetch Location'}
            </Text>
          </TouchableOpacity>

          <Text style={styles.inputLabel}>House No. / Flat / Floor *</Text>
          <TextInput
            style={styles.textInput}
            value={form.houseNo}
            onChangeText={(v) => updateField('houseNo', v)}
            placeholder="e.g. Flat 402, Building A"
            placeholderTextColor={COLORS.gray400}
          />

          <Text style={styles.inputLabel}>Landmark (Optional)</Text>
          <TextInput
            style={styles.textInput}
            value={form.landmark}
            onChangeText={(v) => updateField('landmark', v)}
            placeholder="e.g. Near City Mall"
            placeholderTextColor={COLORS.gray400}
          />

          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Text style={styles.inputLabel}>Area / Locality *</Text>
              <TextInput
                style={styles.textInput}
                value={form.area}
                onChangeText={(v) => updateField('area', v)}
                placeholder="e.g. Andheri East"
                placeholderTextColor={COLORS.gray400}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.inputLabel}>City *</Text>
              <TextInput
                style={styles.textInput}
                value={form.city}
                onChangeText={(v) => updateField('city', v)}
                placeholder="e.g. Mumbai"
                placeholderTextColor={COLORS.gray400}
              />
            </View>
          </View>

          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1 }}>
              <Text style={styles.inputLabel}>State *</Text>
              <TextInput
                style={styles.textInput}
                value={form.state}
                onChangeText={(v) => updateField('state', v)}
                placeholder="e.g. Maharashtra"
                placeholderTextColor={COLORS.gray400}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.inputLabel}>Pincode *</Text>
              <TextInput
                style={styles.textInput}
                value={form.pincode}
                onChangeText={(v) => updateField('pincode', v)}
                placeholder="e.g. 400069"
                placeholderTextColor={COLORS.gray400}
                keyboardType="numeric"
                maxLength={6}
              />
            </View>
          </View>

          <Text style={styles.reqNote}>* indicates required field</Text>
          <View style={{ height: 40 }} />
        </ScrollView>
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
  saveText: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  modalBody: { flex: 1, padding: 16 },
  gpsBtn: {
    backgroundColor: COLORS.gray900, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    paddingVertical: 12, borderRadius: 8, marginBottom: 20, ...SHADOWS.small
  },
  gpsBtnText: { color: COLORS.white, fontSize: 14, fontWeight: '600', marginLeft: 6 },
  inputLabel: { fontSize: 13, fontWeight: '600', color: COLORS.gray700, marginBottom: 6, marginTop: 12 },
  textInput: {
    backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.gray300,
    borderRadius: 8, paddingHorizontal: 12, height: 44, fontSize: 14, color: COLORS.gray900,
  },
  reqNote: { fontSize: 12, color: COLORS.gray500, fontStyle: 'italic', marginTop: 16 },
});

export default AddAddressModal;
