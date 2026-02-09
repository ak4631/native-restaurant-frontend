import React from 'react';
import { View } from 'react-native';

export const Card = ({ children, className = '' }) => (
  <View className={`bg-white rounded-xl shadow-md p-4 ${className}`}>
    {children}
  </View>
);