import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView, StatusBar, TextInput, TouchableOpacity } from 'react-native';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Search, MapPin, Star, Clock } from 'lucide-react';

const ExploreScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const restaurants = [
    {
      id: 1,
      name: 'Spice Garden Restaurant',
      rating: 4.7,
      distance: '1.2 km',
      offer: '30% off on orders above ₹500',
      category: 'Indian',
      image: '🌶️'
    },
    {
      id: 2,
      name: 'Café Delight',
      rating: 4.5,
      distance: '0.8 km',
      offer: 'Free dessert with main course',
      category: 'Café',
      image: '☕'
    },
    {
      id: 3,
      name: 'Pizza Corner',
      rating: 4.3,
      distance: '2.1 km',
      offer: 'Buy 1 Get 1 Free',
      category: 'Italian',
      image: '🍕'
    },
    {
      id: 4,
      name: 'Sushi Master',
      rating: 4.8,
      distance: '3.5 km',
      offer: '20% off on first order',
      category: 'Japanese',
      image: '🍣'
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />
      
      {/* Header */}
      <View className="bg-white px-6 py-4 border-b border-gray-200">
        <Text className="text-2xl font-bold text-gray-800 mb-4">Explore</Text>
        
        {/* Search Bar */}
        <View className="flex-row items-center bg-gray-100 rounded-lg px-4 py-3">
          <Search size={20} color="#9CA3AF" />
          <TextInput
            placeholder="Search restaurants, cuisines..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 ml-3 text-base"
            placeholderTextColor="#9CA3AF"
          />
        </View>
      </View>
      
      <ScrollView className="flex-1 px-6 py-4">
        {/* Categories */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-800 mb-3">Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-3">
            {['All', 'Indian', 'Chinese', 'Italian', 'Japanese', 'Café', 'Fast Food'].map((category) => (
              <TouchableOpacity
                key={category}
                className={`px-4 py-2 rounded-full ${
                  category === 'All' ? 'bg-purple-600' : 'bg-white'
                }`}
              >
                <Text className={`font-medium ${
                  category === 'All' ? 'text-white' : 'text-gray-700'
                }`}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
        
        {/* Restaurants List */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-800 mb-3">Nearby Restaurants</Text>
          <View className="gap-4">
            {restaurants.map((restaurant) => (
              <Card key={restaurant.id} className="p-4">
                <View className="flex-row gap-4">
                  <View className="w-16 h-16 bg-gray-200 rounded-lg items-center justify-center">
                    <Text className="text-2xl">{restaurant.image}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="font-bold text-gray-800 text-lg">{restaurant.name}</Text>
                    <Text className="text-sm text-gray-600 mb-2">{restaurant.category}</Text>
                    
                    <View className="flex-row items-center gap-4 mb-2">
                      <View className="flex-row items-center gap-1">
                        <Star size={14} color="#F59E0B" fill="#F59E0B" />
                        <Text className="text-sm text-gray-600">{restaurant.rating}</Text>
                      </View>
                      <View className="flex-row items-center gap-1">
                        <MapPin size={14} color="#9CA3AF" />
                        <Text className="text-sm text-gray-600">{restaurant.distance}</Text>
                      </View>
                    </View>
                    
                    <View className="bg-green-100 px-3 py-1 rounded-full self-start">
                      <Text className="text-green-700 text-xs font-medium">{restaurant.offer}</Text>
                    </View>
                  </View>
                </View>
              </Card>
            ))}
          </View>
        </View>
        
        {/* Trending Offers */}
        <View className="mb-20">
          <Text className="text-lg font-bold text-gray-800 mb-3">Trending Offers</Text>
          <Card className="bg-gradient-to-r from-purple-600 to-indigo-600 p-4">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="text-white font-bold text-lg">Weekend Special</Text>
                <Text className="text-purple-200 text-sm mb-2">Get 40% off on all orders</Text>
                <View className="flex-row items-center gap-1">
                  <Clock size={14} color="#C4B5FD" />
                  <Text className="text-purple-200 text-xs">Valid till Sunday</Text>
                </View>
              </View>
              <Button variant="secondary" className="px-4 py-2">
                <Text className="text-purple-600 font-medium">Claim</Text>
              </Button>
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ExploreScreen;
