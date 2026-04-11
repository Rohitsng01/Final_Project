import React, { createContext } from 'react';

export const AuthContext = createContext({
  state: {
    isLoading: true,
    isSignout: false,
    userToken: null,
    user: null,
  },
  dispatch: () => null,
});
