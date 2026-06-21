import React, { createContext, useState, useEffect, useCallback } from 'react';
import * as Keychain from 'react-native-keychain';
import { authService } from '../services/authService';

export const AuthContext = createContext();

const SERVICE_NAME = 'foodapp_auth';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Bootstrap async data
  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        // Use Promise.race to prevent infinite hang if keychain is corrupted (common Android issue)
        const credentials = await Promise.race([
          Keychain.getGenericPassword({ service: SERVICE_NAME }),
          new Promise((_, reject) => setTimeout(() => reject(new Error('Keychain timeout')), 1500))
        ]);

        if (credentials) {
          const data = JSON.parse(credentials.password);
          setToken(data.token);
          setUser(data.user);
        }
      } catch (e) {
        console.warn('Failed to restore token (might be first launch or keychain issue):', e.message || e);
      } finally {
        setIsLoading(false);
      }
    };

    bootstrapAsync();
  }, []);

  const signIn = useCallback(async (email, password) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await authService.login(email, password);
      const { token: authToken, user: userData } = response;

      setToken(authToken);
      setUser(userData);

      await Keychain.setGenericPassword(
        'foodapp_user',
        JSON.stringify({ token: authToken, user: userData }),
        { service: SERVICE_NAME }
      );

      return response;
    } catch (err) {
      const errorMessage = err.message || 'Login failed';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signUp = useCallback(async (name, email, password, phone) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await authService.register(name, email, password, phone);
      const { token: authToken, user: userData } = response;

      setToken(authToken);
      setUser(userData);

      await Keychain.setGenericPassword(
        'foodapp_user',
        JSON.stringify({ token: authToken, user: userData }),
        { service: SERVICE_NAME }
      );

      return response;
    } catch (err) {
      const errorMessage = err.message || 'Registration failed';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    setIsLoading(true);
    try {
      await authService.logout();
      setToken(null);
      setUser(null);
      await Keychain.resetGenericPassword({ service: SERVICE_NAME });
    } catch (err) {
      setError(err.message || 'Logout failed');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    user,
    token,
    isLoading,
    error,
    signIn,
    signUp,
    signOut,
    clearError,
    isSignedIn: !!token,
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
