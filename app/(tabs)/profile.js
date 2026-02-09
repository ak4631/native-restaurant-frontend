import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView, StatusBar, TouchableOpacity, Alert } from 'react-native';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { User, Settings, Bell, HelpCircle, LogOut, Edit3, Star, Gift } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ProfileScreen = () => {
  const { user, logout } = useAuth();
  const [userStats] = useState({
    memberSince: 'January 2024',
    totalPoints: 850,
    totalRewards: 12
  });

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: logout }
      ]
    );
  };

  const menuItems = [
    { icon: Settings, title: 'Settings', subtitle: 'Account & preferences' },
    { icon: Bell, title: 'Notifications', subtitle: 'Manage notifications' },
    { icon: HelpCircle, title: 'Help & Support', subtitle: 'Get help and support' },
    { icon: LogOut, title: 'Logout', subtitle: 'Sign out of your account', isDestructive: true }
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />
      
      {/* Header */}
      <View className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-6">
        <Text className="text-2xl font-bold text-white mb-2">Profile</Text>
        <Text className="text-purple-200">Manage your account</Text>
      </View>
      
      <ScrollView className="flex-1 px-6 py-4">
        {/* Profile Card */}
        <Card className="mb-6">
          <View className="items-center py-6">
            <View className="w-24 h-24 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-full items-center justify-center mb-4">
              <Text className="text-white text-3xl font-bold">
                {user?.name ? user.name.split(' ').map(n => n[0]).join('') : 'U'}
              </Text>
            </View>
            <Text className="text-xl font-bold text-gray-800 mb-1">{user?.name || 'User'}</Text>
            <Text className="text-gray-600 mb-4">{user?.email || 'user@example.com'}</Text>
            <TouchableOpacity className="flex-row items-center gap-2 bg-purple-100 px-4 py-2 rounded-full">
              <Edit3 size={16} color="#7C3AED" />
              <Text className="text-purple-600 font-medium">Edit Profile</Text>
            </TouchableOpacity>
          </View>
        </Card>
        
        {/* Stats */}
        <View className="flex-row gap-3 mb-6">
          <Card className="flex-1 items-center py-4">
            <Star size={24} color="#F59E0B" />
            <Text className="text-2xl font-bold text-gray-800 mt-2">{userStats.totalPoints}</Text>
            <Text className="text-xs text-gray-600">Total Points</Text>
          </Card>
          <Card className="flex-1 items-center py-4">
            <Gift size={24} color="#7C3AED" />
            <Text className="text-2xl font-bold text-gray-800 mt-2">{userStats.totalRewards}</Text>
            <Text className="text-xs text-gray-600">Rewards</Text>
          </Card>
        </View>
        
        {/* Account Info */}
        <Card className="mb-6">
          <Text className="text-lg font-bold text-gray-800 mb-4">Account Information</Text>
          <View className="gap-4">
            <View className="flex-row justify-between items-center py-2 border-b border-gray-100">
              <Text className="text-gray-600">Email</Text>
              <Text className="font-medium text-gray-800">{user?.email || 'user@example.com'}</Text>
            </View>
            <View className="flex-row justify-between items-center py-2 border-b border-gray-100">
              <Text className="text-gray-600">Phone</Text>
              <Text className="font-medium text-gray-800">{user?.phone || '+91 98765 43210'}</Text>
            </View>
            <View className="flex-row justify-between items-center py-2">
              <Text className="text-gray-600">Member Since</Text>
              <Text className="font-medium text-gray-800">{userStats.memberSince}</Text>
            </View>
          </View>
        </Card>
        
        {/* Menu Items */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-800 mb-3">Settings</Text>
          <Card className="p-0">
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => {
                  if (item.title === 'Logout') {
                    handleLogout();
                  } else {
                    console.log(`${item.title} pressed`);
                  }
                }}
                className={`flex-row items-center gap-4 p-4 ${
                  index < menuItems.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <View className={`w-10 h-10 rounded-full items-center justify-center ${
                  item.isDestructive ? 'bg-red-100' : 'bg-gray-100'
                }`}>
                  <item.icon 
                    size={20} 
                    color={item.isDestructive ? '#EF4444' : '#6B7280'} 
                  />
                </View>
                <View className="flex-1">
                  <Text className={`font-medium ${
                    item.isDestructive ? 'text-red-600' : 'text-gray-800'
                  }`}>
                    {item.title}
                  </Text>
                  <Text className="text-sm text-gray-600">{item.subtitle}</Text>
                </View>
                <Text className="text-gray-400">›</Text>
              </TouchableOpacity>
            ))}
          </Card>
        </View>
        
        {/* App Info */}
        <View className="mb-20">
          <Card className="items-center py-4">
            <Text className="text-gray-600 text-sm mb-2">RewardsHub App</Text>
            <Text className="text-gray-500 text-xs">Version 1.0.0</Text>
            <Text className="text-gray-500 text-xs mt-1">© 2024 RewardsHub. All rights reserved.</Text>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;
