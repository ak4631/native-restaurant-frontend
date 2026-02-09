import axios from "axios";
import { Link } from "expo-router";
import * as SecureStore from 'expo-secure-store';
import React, { useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";

const Register = () => {
  const [email,setEmail] = useState<string>("");
  const [password,setPassword] = useState<string>("");
  const [fullName,setFullName] = useState<string>("");
  const API_URL = process.env.EXPO_PUBLIC_API_URL;
  const handleSignUp = async() =>{
    const result = await axios.post(`${API_URL}/api/signup`,{
      name:fullName,
      email,
      password
    })
    const res = await SecureStore.setItemAsync("my-token",result?.data?.token);
    console.log("result",res);
  }

  return (
    <View className="flex-1 bg-white justify-center px-6">
      <Text className="text-4xl font-bold text-center mb-10 text-gray-800">
        Register
      </Text>

      {/* Name Field */}
      <View className="mb-4">
        <Text className="text-gray-700 mb-2">Full Name</Text>
        <TextInput
          onChangeText={setFullName}
          placeholder="Enter your name"
          className="border border-gray-300 rounded-2xl p-3 text-base"
        />
      </View>

      {/* Email Field */}
      <View className="mb-4">
        <Text className="text-gray-700 mb-2">Email</Text>
        <TextInput
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
          className="border border-gray-300 rounded-2xl p-3 text-base"
        />
      </View>

      {/* Password Field */}
      <View className="mb-6">
        <Text className="text-gray-700 mb-2">Password</Text>
        <TextInput
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry
          className="border border-gray-300 rounded-2xl p-3 text-base"
        />
      </View>

      {/* Register Button */}
      <TouchableOpacity className="bg-blue-600 rounded-2xl py-3" onPress={handleSignUp}>
        <Text className="text-white text-center text-lg font-semibold">
          Register
        </Text>
      </TouchableOpacity>

      {/* Login Link */}
      <View className="flex-row justify-center mt-6">
        <Text className="text-gray-600">Already have an account? </Text>
        <TouchableOpacity>
          <Link href={"/"}>
          <Text className="text-blue-600 font-semibold">Login</Text>
          </Link>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Register;
