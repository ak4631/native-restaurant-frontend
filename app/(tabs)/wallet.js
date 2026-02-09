import React, { useState } from 'react';
import { View, Text, ScrollView, SafeAreaView, StatusBar, TouchableOpacity } from 'react-native';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Plus, Minus, ArrowUpRight, ArrowDownLeft, History } from 'lucide-react';

const WalletScreen = () => {
  const [balance] = useState(2450);
  
  const transactions = [
    {
      id: 1,
      type: 'credit',
      amount: 500,
      description: 'Referral Bonus',
      date: 'Today',
      icon: '🎁'
    },
    {
      id: 2,
      type: 'debit',
      amount: 150,
      description: 'Spice Garden Restaurant',
      date: 'Yesterday',
      icon: '🌶️'
    },
    {
      id: 3,
      type: 'credit',
      amount: 200,
      description: 'Cashback Reward',
      date: '2 days ago',
      icon: '💰'
    },
    {
      id: 4,
      type: 'debit',
      amount: 300,
      description: 'Café Delight',
      date: '3 days ago',
      icon: '☕'
    },
    {
      id: 5,
      type: 'credit',
      amount: 1000,
      description: 'Wallet Top-up',
      date: '1 week ago',
      icon: '💳'
    }
  ];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <StatusBar barStyle="dark-content" backgroundColor="#f9fafb" />
      
      {/* Header */}
      <View className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-6">
        <Text className="text-2xl font-bold text-white mb-2">Wallet</Text>
        <Text className="text-purple-200">Manage your rewards and payments</Text>
      </View>
      
      <ScrollView className="flex-1 px-6 py-4">
        {/* Balance Card */}
        <Card className="bg-gradient-to-r from-green-500 to-emerald-600 mb-6">
          <View className="items-center py-6">
            <Text className="text-green-100 text-sm mb-2">Current Balance</Text>
            <Text className="text-4xl font-bold text-white mb-4">₹{balance.toLocaleString()}</Text>
            <View className="flex-row gap-3">
              <Button variant="secondary" className="flex-1">
                <View className="flex-row items-center gap-2">
                  <Plus size={16} color="#059669" />
                  <Text className="text-green-600 font-medium">Add Money</Text>
                </View>
              </Button>
              <Button variant="outline" className="flex-1 border-white">
                <View className="flex-row items-center gap-2">
                  <Minus size={16} color="white" />
                  <Text className="text-white font-medium">Withdraw</Text>
                </View>
              </Button>
            </View>
          </View>
        </Card>
        
        {/* Quick Actions */}
        <View className="mb-6">
          <Text className="text-lg font-bold text-gray-800 mb-3">Quick Actions</Text>
          <View className="flex-row gap-3">
            <Card className="flex-1 items-center py-4">
              <View className="w-12 h-12 bg-blue-100 rounded-full items-center justify-center mb-2">
                <ArrowUpRight size={24} color="#3B82F6" />
              </View>
              <Text className="font-medium text-gray-800 text-sm">Send Money</Text>
            </Card>
            <Card className="flex-1 items-center py-4">
              <View className="w-12 h-12 bg-green-100 rounded-full items-center justify-center mb-2">
                <ArrowDownLeft size={24} color="#10B981" />
              </View>
              <Text className="font-medium text-gray-800 text-sm">Receive</Text>
            </Card>
            <Card className="flex-1 items-center py-4">
              <View className="w-12 h-12 bg-purple-100 rounded-full items-center justify-center mb-2">
                <History size={24} color="#7C3AED" />
              </View>
              <Text className="font-medium text-gray-800 text-sm">History</Text>
            </Card>
          </View>
        </View>
        
        {/* Recent Transactions */}
        <View className="mb-6">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-bold text-gray-800">Recent Transactions</Text>
            <TouchableOpacity>
              <Text className="text-purple-600 text-sm font-medium">View All</Text>
            </TouchableOpacity>
          </View>
          
          <View className="gap-3">
            {transactions.map((transaction) => (
              <Card key={transaction.id} className="p-4">
                <View className="flex-row items-center gap-4">
                  <View className="w-12 h-12 bg-gray-100 rounded-full items-center justify-center">
                    <Text className="text-xl">{transaction.icon}</Text>
                  </View>
                  <View className="flex-1">
                    <Text className="font-medium text-gray-800">{transaction.description}</Text>
                    <Text className="text-sm text-gray-500">{transaction.date}</Text>
                  </View>
                  <View className="items-end">
                    <Text className={`font-bold text-lg ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount}
                    </Text>
                    <Text className="text-xs text-gray-500">
                      {transaction.type === 'credit' ? 'Credit' : 'Debit'}
                    </Text>
                  </View>
                </View>
              </Card>
            ))}
          </View>
        </View>
        
        {/* Payment Methods */}
        <View className="mb-20">
          <Text className="text-lg font-bold text-gray-800 mb-3">Payment Methods</Text>
          <Card className="p-4">
            <View className="gap-3">
              <View className="flex-row items-center justify-between p-3 bg-gray-50 rounded-lg">
                <View className="flex-row items-center gap-3">
                  <Text className="text-2xl">💳</Text>
                  <View>
                    <Text className="font-medium text-gray-800">Credit Card</Text>
                    <Text className="text-sm text-gray-600">**** 1234</Text>
                  </View>
                </View>
                <TouchableOpacity>
                  <Text className="text-purple-600 text-sm font-medium">Edit</Text>
                </TouchableOpacity>
              </View>
              
              <View className="flex-row items-center justify-between p-3 bg-gray-50 rounded-lg">
                <View className="flex-row items-center gap-3">
                  <Text className="text-2xl">🏦</Text>
                  <View>
                    <Text className="font-medium text-gray-800">Bank Account</Text>
                    <Text className="text-sm text-gray-600">HDFC Bank</Text>
                  </View>
                </View>
                <TouchableOpacity>
                  <Text className="text-purple-600 text-sm font-medium">Edit</Text>
                </TouchableOpacity>
              </View>
              
              <TouchableOpacity className="flex-row items-center justify-center p-3 border-2 border-dashed border-gray-300 rounded-lg">
                <Plus size={20} color="#9CA3AF" />
                <Text className="text-gray-500 ml-2">Add Payment Method</Text>
              </TouchableOpacity>
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default WalletScreen;
