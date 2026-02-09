import { Gift, MapPin, Star, Tag } from 'lucide-react';
import React from 'react';
import { SafeAreaView, ScrollView, StatusBar, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import DebugPanel from '../components/DebugPanel';

const HomeScreen = () => {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />
      
      {/* Header */}
      <View className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-6 pb-20">
        <View className="flex-row justify-between items-center mb-6">
          <View>
            <Text className="text-purple-200 text-sm">Welcome back,</Text>
            <Text className="text-2xl font-bold text-white">Rajesh Kumar</Text>
          </View>
          <TouchableOpacity className="bg-white/20 p-2 rounded-full">
            <Text className="text-white">🔔</Text>
          </TouchableOpacity>
        </View>
        
        {/* Wallet Card */}
        <Card className="bg-white/10 backdrop-blur-md border border-white/20">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-purple-200">Wallet Balance</Text>
            <Text className="text-white">💰</Text>
          </View>
          <Text className="text-3xl font-bold text-white mb-4">₹2,450</Text>
          <View className="flex-row gap-2">
            <Button variant="secondary" className="flex-1">
              <Text className="text-purple-600 font-medium text-sm">Add Money</Text>
            </Button>
            <TouchableOpacity className="flex-1 bg-white/20 backdrop-blur-sm py-2 rounded-lg">
              <Text className="text-white font-medium text-sm text-center">History</Text>
            </TouchableOpacity>
          </View>
        </Card>
      </View>
      
      {/* Content */}
      <ScrollView className="flex-1 px-6 -mt-8">
        {/* Rewards Section */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-bold text-gray-800">My Rewards</Text>
            <TouchableOpacity>
              <Text className="text-purple-600 text-sm font-medium">See All</Text>
            </TouchableOpacity>
          </View>
          <View className="flex-row gap-3">
            <Card className="flex-1 items-center">
              <Gift size={24} color="#7C3AED" />
              <Text className="text-2xl font-bold text-gray-800 mt-2">12</Text>
              <Text className="text-xs text-gray-600">Gifts</Text>
            </Card>
            <Card className="flex-1 items-center">
              <Tag size={24} color="#4F46E5" />
              <Text className="text-2xl font-bold text-gray-800 mt-2">8</Text>
              <Text className="text-xs text-gray-600">Offers</Text>
            </Card>
            <Card className="flex-1 items-center">
              <Star size={24} color="#F59E0B" />
              <Text className="text-2xl font-bold text-gray-800 mt-2">850</Text>
              <Text className="text-xs text-gray-600">Points</Text>
            </Card>
          </View>
        </View>
        
        {/* Location-based Offers */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-bold text-gray-800">Offers Near You</Text>
            <MapPin size={20} color="#7C3AED" />
          </View>
          <View className="gap-3">
            <Card className="flex-row items-center gap-4">
              <View className="w-20 h-20 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg items-center justify-center">
                <Text className="text-white font-bold text-2xl">30%</Text>
              </View>
              <View className="flex-1">
                <Text className="font-bold text-gray-800">Spice Garden Restaurant</Text>
                <Text className="text-sm text-gray-600">Get 30% off on orders above ₹500</Text>
                <View className="flex-row items-center gap-1 mt-1">
                  <MapPin size={14} color="#9CA3AF" />
                  <Text className="text-xs text-gray-500">1.2 km away</Text>
                </View>
              </View>
            </Card>
            
            <Card className="flex-row items-center gap-4">
              <View className="w-20 h-20 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-lg items-center justify-center">
                <Gift size={32} color="white" />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-gray-800">Café Delight</Text>
                <Text className="text-sm text-gray-600">Free dessert with main course</Text>
                <View className="flex-row items-center gap-1 mt-1">
                  <MapPin size={14} color="#9CA3AF" />
                  <Text className="text-xs text-gray-500">0.8 km away</Text>
                </View>
              </View>
            </Card>
          </View>
        </View>
        
        {/* Referral Section */}
        <Card className="bg-gradient-to-r from-green-400 to-emerald-500 mb-20">
          <Text className="font-bold text-lg text-white mb-2">Refer & Earn ₹100</Text>
          <Text className="text-sm text-green-50 mb-4">Invite friends and get ₹100 when they sign up</Text>
          <View className="flex-row items-center gap-2 bg-white/20 backdrop-blur-sm p-3 rounded-lg">
            <Text className="flex-1 font-mono text-sm text-white">REF-RAJ2024</Text>
            <TouchableOpacity className="bg-white px-4 py-1 rounded">
              <Text className="text-green-600 font-medium text-sm">Share</Text>
            </TouchableOpacity>
          </View>
        </Card>
      </ScrollView>
      
      {/* Debug Panel - Only visible in development */}
      <DebugPanel />
    </SafeAreaView>
  );
};

export default HomeScreen;
