import React, { useState } from 'react';
import { Alert, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { Button } from './Button';
import { Card } from './Card';

const DebugPanel = () => {
  const { user, isAuthenticated, debugStorage, clearAllData, platform } = useAuth();
  const [isVisible, setIsVisible] = useState(false);

  const handleDebugStorage = async () => {
    await debugStorage();
    Alert.alert('Debug Info', 'Check console for storage details');
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will clear all stored authentication data. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear', 
          style: 'destructive',
          onPress: clearAllData
        }
      ]
    );
  };

  if (!isVisible) {
    return (
      <TouchableOpacity
        onPress={() => setIsVisible(true)}
        className="absolute bottom-20 right-4 bg-gray-800 p-3 rounded-full"
      >
        <Text className="text-white text-xs">🐛</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View className="absolute bottom-20 right-4 bg-white rounded-lg shadow-lg p-4 w-80 max-h-96">
      <View className="flex-row justify-between items-center mb-4">
        <Text className="font-bold text-gray-800">Debug Panel</Text>
        <TouchableOpacity onPress={() => setIsVisible(false)}>
          <Text className="text-gray-500">✕</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView className="max-h-80">
        <Card className="mb-3">
          <Text className="font-medium text-gray-800 mb-2">Platform Info</Text>
          <Text className="text-sm text-gray-600">Platform: {platform}</Text>
          <Text className="text-sm text-gray-600">Authenticated: {isAuthenticated ? 'Yes' : 'No'}</Text>
        </Card>
        
        {user && (
          <Card className="mb-3">
            <Text className="font-medium text-gray-800 mb-2">User Data</Text>
            <Text className="text-sm text-gray-600">Name: {user.name}</Text>
            <Text className="text-sm text-gray-600">Email: {user.email}</Text>
            <Text className="text-sm text-gray-600">Phone: {user.phone}</Text>
          </Card>
        )}
        
        <View className="gap-2">
          <Button 
            variant="secondary" 
            onPress={handleDebugStorage}
            className="w-full"
          >
            <Text className="text-gray-700">Debug Storage</Text>
          </Button>
          
          <Button 
            variant="outline" 
            onPress={handleClearData}
            className="w-full"
          >
            <Text className="text-red-600">Clear All Data</Text>
          </Button>
        </View>
        
        <Text className="text-xs text-gray-500 mt-3 text-center">
          Check console for detailed logs
        </Text>
      </ScrollView>
    </View>
  );
};

export default DebugPanel;
