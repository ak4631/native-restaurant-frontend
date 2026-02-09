import { router } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';

const AuthContext = createContext();

// Storage utility functions with web fallback
const Storage = {
  async setItem(key, value) {
    try {
      if (Platform.OS === 'web') {
        // Use localStorage for web
        localStorage.setItem(key, value);
        console.log(`[Web Debug] Stored ${key}:`, value);
      } else {
        // Use SecureStore for mobile
        await SecureStore.setItemAsync(key, value);
        console.log(`[Mobile] Stored ${key} securely`);
      }
    } catch (error) {
      console.error('Error storing data:', error);
      throw error;
    }
  },

  async getItem(key) {
    try {
      if (Platform.OS === 'web') {
        // Use localStorage for web
        const value = localStorage.getItem(key);
        console.log(`[Web Debug] Retrieved ${key}:`, value);
        return value;
      } else {
        // Use SecureStore for mobile
        const value = await SecureStore.getItemAsync(key);
        console.log(`[Mobile] Retrieved ${key} securely`);
        return value;
      }
    } catch (error) {
      console.error('Error retrieving data:', error);
      return null;
    }
  },

  async removeItem(key) {
    try {
      if (Platform.OS === 'web') {
        // Use localStorage for web
        localStorage.removeItem(key);
        console.log(`[Web Debug] Removed ${key}`);
      } else {
        // Use SecureStore for mobile
        await SecureStore.deleteItemAsync(key);
        console.log(`[Mobile] Removed ${key} securely`);
      }
    } catch (error) {
      console.error('Error removing data:', error);
      throw error;
    }
  }
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in from stored data
    const checkAuth = async () => {
      try {
        console.log(`[${Platform.OS}] Checking for stored authentication...`);
        
        // Check for stored auth token
        const token = await Storage.getItem('auth_token');
        const userData = await Storage.getItem('user_data');
        
        if (token && userData) {
          console.log(`[${Platform.OS}] Found stored auth data, logging in user`);
          setUser(JSON.parse(userData));
          
          // Navigate to main app if we're not already there
          if (router.canGoBack()) {
            router.replace('/(tabs)');
          }
        } else {
          console.log(`[${Platform.OS}] No stored auth data found`);
        }
      } catch (error) {
        console.error('Error checking auth:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    checkAuth();
  }, []);

  const login = async (email, password) => {
    try {
      setIsLoading(true);
      console.log(`[${Platform.OS}] Attempting login for:`, email);
      
      // Replace with your actual login API call
      // const response = await fetch('/api/login', { 
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ email, password })
      // });
      // const data = await response.json();
      
      // Simulate successful login
      const userData = {
        id: '1',
        email,
        name: 'Rajesh Kumar',
        phone: '+91 98765 43210'
      };
      
      // Generate a mock token (replace with real token from API)
      const authToken = `mock_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // Store authentication data
      await Storage.setItem('auth_token', authToken);
      await Storage.setItem('user_data', JSON.stringify(userData));
      
      console.log(`[${Platform.OS}] Login successful, stored auth data`);
      
      setUser(userData);
      
      // Navigate to main app
      router.replace('/(tabs)');
      
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setIsLoading(true);
      console.log(`[${Platform.OS}] Attempting registration for:`, userData.email);
      
      // Replace with your actual registration API call
      // const response = await fetch('/api/register', { 
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(userData)
      // });
      // const data = await response.json();
      
      // Simulate successful registration
      const newUser = {
        id: '1',
        email: userData.email,
        name: userData.fullName,
        phone: userData.phone
      };
      
      // Generate a mock token (replace with real token from API)
      const authToken = `mock_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      
      // Store authentication data
      await Storage.setItem('auth_token', authToken);
      await Storage.setItem('user_data', JSON.stringify(newUser));
      
      console.log(`[${Platform.OS}] Registration successful, stored auth data`);
      
      setUser(newUser);
      
      // Navigate to main app
      router.replace('/(tabs)');
      
      return { success: true };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      console.log(`[${Platform.OS}] Logging out user`);
      
      // Clear stored authentication data
      await Storage.removeItem('auth_token');
      await Storage.removeItem('user_data');
      
      console.log(`[${Platform.OS}] Cleared stored auth data`);
      
      setUser(null);
      
      // Navigate to login screen
      router.replace('/');
    } catch (error) {
      console.error('Logout error:', error);
      // Still clear user state even if storage clearing fails
      setUser(null);
      router.replace('/');
    }
  };

  // Debug function to check stored data (useful for web debugging)
  const debugStorage = async () => {
    if (Platform.OS === 'web') {
      console.log('[Web Debug] Current localStorage contents:');
      console.log('auth_token:', localStorage.getItem('auth_token'));
      console.log('user_data:', localStorage.getItem('user_data'));
      console.log('All localStorage keys:', Object.keys(localStorage));
    } else {
      console.log('[Mobile Debug] Checking SecureStore...');
      try {
        const token = await Storage.getItem('auth_token');
        const userData = await Storage.getItem('user_data');
        console.log('auth_token:', token);
        console.log('user_data:', userData);
      } catch (error) {
        console.error('Error checking SecureStore:', error);
      }
    }
  };

  // Function to clear all stored data (useful for debugging)
  const clearAllData = async () => {
    try {
      await Storage.removeItem('auth_token');
      await Storage.removeItem('user_data');
      setUser(null);
      console.log(`[${Platform.OS}] Cleared all stored data`);
    } catch (error) {
      console.error('Error clearing data:', error);
    }
  };

  const value = {
    user,
    isLoading,
    login,
    register,
    logout,
    isAuthenticated: !!user,
    debugStorage,
    clearAllData,
    platform: Platform.OS
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
