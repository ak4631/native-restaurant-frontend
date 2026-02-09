import React from 'react';
import { View, Text, ScrollView, SafeAreaView, StatusBar, TouchableOpacity } from 'react-native';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

const DashboardScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />
      
      {/* Header */}
      <View className="bg-white px-6 py-4 border-b border-gray-200">
        <Text className="text-2xl font-bold text-gray-800">Dashboard</Text>
        <Text className="text-gray-600 text-sm">Welcome to your rewards app</Text>
      </View>
      
      <ScrollView className="flex-1 px-6 py-4">
        {/* Stats Cards */}
        <View className="flex-row justify-between mb-6">
          <Card className="flex-1 mr-2">
            <Text className="text-2xl font-bold text-purple-600 mb-1">12</Text>
            <Text className="text-sm text-gray-600">Active Offers</Text>
          </Card>
          <Card className="flex-1 ml-2">
            <Text className="text-2xl font-bold text-green-600 mb-1">₹2,450</Text>
            <Text className="text-sm text-gray-600">Wallet Balance</Text>
          </Card>
        </View>
        
        {/* Recent Activity */}
        <Card className="mb-6">
          <Text className="text-lg font-bold text-gray-800 mb-4">Recent Activity</Text>
          <View className="space-y-3">
            <View className="flex-row justify-between items-center py-2 border-b border-gray-100">
              <View>
                <Text className="font-medium text-gray-800">Spice Garden</Text>
                <Text className="text-sm text-gray-600">30% off on orders above ₹500</Text>
              </View>
              <Text className="text-sm text-green-600 font-medium">Active</Text>
            </View>
            <View className="flex-row justify-between items-center py-2 border-b border-gray-100">
              <View>
                <Text className="font-medium text-gray-800">Café Delight</Text>
                <Text className="text-sm text-gray-600">Free dessert with main course</Text>
              </View>
              <Text className="text-sm text-green-600 font-medium">Active</Text>
            </View>
            <View className="flex-row justify-between items-center py-2">
              <View>
                <Text className="font-medium text-gray-800">Pizza Corner</Text>
                <Text className="text-sm text-gray-600">Buy 1 Get 1 Free</Text>
              </View>
              <Text className="text-sm text-gray-500">Expired</Text>
            </View>
          </View>
        </Card>
        
        {/* Quick Actions */}
        <Card>
          <Text className="text-lg font-bold text-gray-800 mb-4">Quick Actions</Text>
          <View className="space-y-3">
            <Button variant="primary" className="w-full">
              View All Offers
            </Button>
            <Button variant="outline" className="w-full">
              Add Money to Wallet
            </Button>
            <Button variant="secondary" className="w-full">
              View Transaction History
            </Button>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DashboardScreen;
