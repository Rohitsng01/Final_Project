import React, { useEffect, useState } from 'react';
import { LogBox } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';

import { AuthContext } from './app/context/AuthContext';
import { CartContext } from './app/context/CartContext';
import RootNavigator from './app/navigation/RootNavigator';

// Ignore specific warnings
LogBox.ignoreLogs(['Non-serializable values', 'Animated: `useNativeDriver`']);

export default function App() {
  const [authState, setAuthState] = useState({
    isLoading: true,
    isSignout: false,
    userToken: null,
    user: null,
  });
  const [cartState, setCartState] = useState([]);

  // Check if user is already logged in
  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        const user = await AsyncStorage.getItem('userData');

        setAuthState({
          isLoading: false,
          isSignout: !token,
          userToken: token,
          user: user ? JSON.parse(user) : null,
        });
      } catch (e) {
        setAuthState({
          isLoading: false,
          isSignout: true,
          userToken: null,
          user: null,
        });
      }
    };

    bootstrapAsync();
  }, []);

  const authContext = {
    signIn: async (credentials) => {
      setAuthState({
        isLoading: false,
        isSignout: false,
        userToken: 'token',
        user: credentials,
      });
    },
    signUp: async (userData) => {
      setAuthState({
        isLoading: false,
        isSignout: false,
        userToken: 'token',
        user: userData,
      });
    },
    signOut: async () => {
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userData');
      setAuthState({
        isLoading: false,
        isSignout: true,
        userToken: null,
        user: null,
      });
    },
    signUp: async (userData) => {
      setAuthState({
        isLoading: false,
        isSignout: false,
        userToken: 'token',
        user: userData,
      });
    },
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AuthContext.Provider value={{ state: authState, dispatch: (action) => {
        switch(action.type) {
          case 'SIGN_IN':
            setAuthState(prev => ({...prev, ...action.payload}));
            break;
          case 'SIGN_OUT':
            setAuthState({isLoading: false, isSignout: true, userToken: null, user: null});
            break;
          default:
            break;
        }
      }}}>
        <CartContext.Provider value={{ cart: cartState, setCart: setCartState }}>
          <NavigationContainer>
            <RootNavigator state={authState} />
          </NavigationContainer>
        </CartContext.Provider>
      </AuthContext.Provider>
    </GestureHandlerRootView>
  );
}
