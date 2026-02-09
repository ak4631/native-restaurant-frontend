import { Stack } from 'expo-router';
import "../global.css";
import { AuthProvider } from './context/AuthContext';

export default function Layout() {
  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          headerShown: false
        }}>
        {/* Authentication Screens */}
        <Stack.Screen name="index" />
        <Stack.Screen name="register" />
        <Stack.Screen name="Login" />
        
        {/* Main App with Tabs */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </AuthProvider>
  );
}
