import React, { useState, useContext, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  TextInput,
} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from '../../context/AuthContext';
import { CustomButton } from '../../components/UIComponents';
import { userAPI } from '../../services/api';

/**
 * Profile Screen - User information, addresses, and logout
 */
const ProfileScreen = ({ navigation }) => {
  const { state, dispatch } = useContext(AuthContext);
  const [userData, setUserData] = useState(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [addresses, setAddresses] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
  });

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const [userRes, addressRes] = await Promise.all([
        userAPI.getProfile(),
        userAPI.getAddresses(),
      ]);

      setUserData(userRes.data);
      setAddresses(addressRes.data);
      setFormData({
        name: userRes.data.name,
        phone: userRes.data.phone,
      });
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', onPress: () => {} },
        {
          text: 'Logout',
          onPress: async () => {
            await AsyncStorage.removeItem('userToken');
            await AsyncStorage.removeItem('userData');
            dispatch({ type: 'SIGN_OUT' });
          },
        },
      ]
    );
  };

  const handleUpdateProfile = async () => {
    try {
      setLoading(true);
      await userAPI.updateProfile({
        name: formData.name,
        phone: formData.phone,
      });
      setEditingProfile(false);
      fetchUserData();
      Alert.alert('Success', 'Profile updated successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#FF4500" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatar}>
            {userData?.name.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{userData?.name}</Text>
          <Text style={styles.userEmail}>{userData?.email}</Text>
          <View style={styles.userRole}>
            <MaterialCommunityIcons
              name="shield-check"
              size={14}
              color="#FF4500"
              style={{ marginRight: 4 }}
            />
            <Text style={styles.roleText}>
              {userData?.role === 'admin' ? 'Admin' : 'User'}
            </Text>
          </View>
        </View>
      </View>

      {/* Edit Profile Section */}
      {editingProfile && (
        <View style={styles.editSection}>
          <Text style={styles.sectionTitle}>Edit Profile</Text>
          <TextInput
            placeholder="Full Name"
            value={formData.name}
            onChangeText={(text) =>
              setFormData(prev => ({ ...prev, name: text }))
            }
            style={styles.input}
          />
          <TextInput
            placeholder="Phone Number"
            value={formData.phone}
            onChangeText={(text) =>
              setFormData(prev => ({ ...prev, phone: text }))
            }
            keyboardType="phone-pad"
            style={styles.input}
          />
          <View style={styles.buttonRow}>
            <CustomButton
              title="Save"
              onPress={handleUpdateProfile}
              variant="primary"
              style={{ flex: 1 }}
            />
            <View style={{ width: 10 }} />
            <CustomButton
              title="Cancel"
              onPress={() => setEditingProfile(false)}
              variant="secondary"
              style={{ flex: 1 }}
            />
          </View>
        </View>
      )}

      {/* Profile Options */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>

        <TouchableOpacity
          style={styles.optionRow}
          onPress={() => setEditingProfile(!editingProfile)}
        >
          <MaterialCommunityIcons
            name="account-edit"
            size={20}
            color="#FF4500"
          />
          <Text style={styles.optionText}>Edit Profile</Text>
          <MaterialCommunityIcons
            name="chevron-right"
            size={20}
            color="#999"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionRow}>
          <MaterialCommunityIcons
            name="lock-reset"
            size={20}
            color="#FF4500"
          />
          <Text style={styles.optionText}>Change Password</Text>
          <MaterialCommunityIcons
            name="chevron-right"
            size={20}
            color="#999"
          />
        </TouchableOpacity>
      </View>

      {/* Addresses Section */}
      <View style={styles.section}>
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Delivery Addresses</Text>
          <TouchableOpacity>
            <Text style={styles.addText}>+ Add Address</Text>
          </TouchableOpacity>
        </View>

        {addresses.length > 0 ? (
          addresses.map((address, index) => (
            <View key={index} style={styles.addressCard}>
              <View style={styles.addressHeader}>
                <Text style={styles.addressLabel}>{address.label}</Text>
                <TouchableOpacity>
                  <MaterialCommunityIcons
                    name="delete-outline"
                    size={18}
                    color="#FF6B6B"
                  />
                </TouchableOpacity>
              </View>
              <Text style={styles.addressText}>{address.address}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.noAddressText}>No addresses added yet</Text>
        )}
      </View>

      {/* More Options */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>More</Text>

        <TouchableOpacity style={styles.optionRow}>
          <MaterialCommunityIcons
            name="heart-outline"
            size={20}
            color="#FF4500"
          />
          <Text style={styles.optionText}>Favorites</Text>
          <MaterialCommunityIcons
            name="chevron-right"
            size={20}
            color="#999"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionRow}>
          <MaterialCommunityIcons
            name="help-circle-outline"
            size={20}
            color="#FF4500"
          />
          <Text style={styles.optionText}>Help & Support</Text>
          <MaterialCommunityIcons
            name="chevron-right"
            size={20}
            color="#999"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionRow}>
          <MaterialCommunityIcons
            name="file-document-outline"
            size={20}
            color="#FF4500"
          />
          <Text style={styles.optionText}>Terms & Conditions</Text>
          <MaterialCommunityIcons
            name="chevron-right"
            size={20}
            color="#999"
          />
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <View style={styles.logoutSection}>
        <CustomButton
          title="Logout"
          onPress={handleLogout}
          variant="danger"
        />
      </View>

      <View style={{ height: 20 }} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    margin: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FF4500',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatar: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 12,
    color: '#999',
    marginBottom: 6,
  },
  userRole: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roleText: {
    fontSize: 12,
    color: '#FF4500',
    fontWeight: '600',
  },
  editSection: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 16,
    backgroundColor: '#F9F9F9',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#333',
    marginBottom: 12,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  addText: {
    color: '#FF4500',
    fontSize: 12,
    fontWeight: '600',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    fontSize: 14,
    color: '#333',
  },
  buttonRow: {
    flexDirection: 'row',
    marginTop: 16,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  optionText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    marginLeft: 12,
  },
  addressCard: {
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  addressLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#333',
  },
  addressText: {
    fontSize: 12,
    color: '#666',
  },
  noAddressText: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
    padding: 12,
  },
  logoutSection: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
});

export default ProfileScreen;
