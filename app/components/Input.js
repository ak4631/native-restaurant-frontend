import React from 'react';
import { Text, TextInput, View } from 'react-native';

export const Input = ({ label, placeholder, value, onChangeText, secureTextEntry = false, keyboardType = 'default', className = '' }) => (
  <View className={`mb-4 ${className}`}>
    {label && <Text className="text-sm font-medium text-gray-700 mb-2">{label}</Text>}
    <View className="relative">
      <TextInput
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        className="w-full px-4 py-3 border border-gray-300 rounded-lg text-base"
        placeholderTextColor="#9CA3AF"
      />
    </View>
  </View>
);