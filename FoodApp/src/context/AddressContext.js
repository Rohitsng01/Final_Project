import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../config/axios';
import { useAuth } from './AuthContext';
import { ENDPOINTS } from '../utils/constants';

const AddressContext = createContext();

export const AddressProvider = ({ children }) => {
  const { user } = useAuth();
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchAddresses();
    } else {
      setAddresses([]);
      setSelectedAddress(null);
    }
  }, [user]);

  const fetchAddresses = async () => {
    setLoading(true);
    try {
      const response = await api.get(ENDPOINTS.GET_ADDRESSES);
      if (response.data.success) {
        setAddresses(response.data.addresses);
        if (response.data.addresses.length > 0 && !selectedAddress) {
          setSelectedAddress(response.data.addresses[0]);
        }
      }
    } catch (error) {
      console.warn('Error fetching addresses:', error.message || error);
    } finally {
      setLoading(false);
    }
  };

  const addAddress = async (newAddress) => {
    try {
      const response = await api.post(ENDPOINTS.ADD_ADDRESS, newAddress);
      if (response.data.success) {
        setAddresses(response.data.addresses);
        if (!selectedAddress) {
          setSelectedAddress(response.data.addresses[response.data.addresses.length - 1]);
        }
        return { success: true };
      }
    } catch (error) {
      console.warn('Error adding address:', error.message || error);
      return { success: false, error: error.message };
    }
  };

  const deleteAddress = async (addrId) => {
    try {
      const response = await api.delete(ENDPOINTS.DELETE_ADDRESS, { data: { addressId: addrId } });
      if (response.data.success) {
        setAddresses(response.data.addresses);
        if (
          selectedAddress && 
          ((selectedAddress._id && selectedAddress._id === addrId) || 
           (selectedAddress.fullAddress === addrId) || 
           (selectedAddress === addrId))
        ) {
          setSelectedAddress(response.data.addresses.length > 0 ? response.data.addresses[0] : null);
        }
        return { success: true };
      }
    } catch (error) {
      console.warn('Error deleting address:', error.message || error);
      return { success: false, error: error.message };
    }
  };

  const selectAddress = (addr) => {
    setSelectedAddress(addr);
  };

  return (
    <AddressContext.Provider
      value={{
        addresses,
        selectedAddress,
        loading,
        fetchAddresses,
        addAddress,
        deleteAddress,
        selectAddress,
      }}
    >
      {children}
    </AddressContext.Provider>
  );
};

export const useAddress = () => {
  const context = useContext(AddressContext);
  if (!context) {
    console.warn('[useAddress Warning] useAddress must be used within an AddressProvider. Returning fallback to prevent crash.');
    return {
      addresses: [],
      selectedAddress: null,
      loading: false,
      fetchAddresses: async () => {},
      addAddress: async () => ({ success: false }),
      deleteAddress: async () => ({ success: false }),
      selectAddress: () => {},
    };
  }
  return context;
};
