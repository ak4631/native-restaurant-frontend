import React from 'react';
import { Text, TouchableOpacity } from 'react-native';

export const Button = ({ children, variant = 'primary', onPress, className = '', disabled = false }) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-purple-600 px-6 py-3 rounded-lg';
      case 'secondary':
        return 'bg-gray-200 px-6 py-3 rounded-lg';
      case 'outline':
        return 'border-2 border-purple-600 px-6 py-3 rounded-lg';
      default:
        return 'bg-purple-600 px-6 py-3 rounded-lg';
    }
  };

  const getTextStyles = () => {
    switch (variant) {
      case 'primary':
        return 'text-white font-semibold text-center text-base';
      case 'secondary':
        return 'text-gray-800 font-semibold text-center text-base';
      case 'outline':
        return 'text-purple-600 font-semibold text-center text-base';
      default:
        return 'text-white font-semibold text-center text-base';
    }
  };
  
  return (
    <TouchableOpacity 
      onPress={onPress} 
      disabled={disabled}
      className={`${getVariantStyles()} ${className} ${disabled ? 'opacity-50' : ''}`}
    >
      <Text className={getTextStyles()}>
        {children}
      </Text>
    </TouchableOpacity>
  );
};