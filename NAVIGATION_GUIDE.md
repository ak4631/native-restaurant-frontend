# Navigation Guide - React Native App

## 🚀 Complete Navigation Setup

Your React Native app now has a complete navigation system with authentication flow and tab-based navigation. Here's how everything works:

## 📱 App Structure

```
app/
├── (tabs)/                    # Tab-based navigation group
│   ├── _layout.js            # Tab layout configuration
│   ├── index.js              # Home tab
│   ├── explore.js            # Explore tab
│   ├── wallet.js             # Wallet tab
│   └── profile.js            # Profile tab
├── context/
│   └── AuthContext.js        # Authentication context
├── components/               # Reusable components
├── index.js                  # Login screen (entry point)
├── register.js               # Registration screen
├── Login.js                  # Alternative login screen
└── _layout.tsx               # Main app layout
```

## 🔐 Authentication Flow

### 1. **Login Process**
- User enters email and password
- `AuthContext.login()` is called
- On success, user is redirected to `/(tabs)`
- On failure, error message is shown

### 2. **Registration Process**
- User fills registration form
- `AuthContext.register()` is called
- On success, user is redirected to `/(tabs)`
- On failure, error message is shown

### 3. **Logout Process**
- User taps logout in profile screen
- Confirmation dialog appears
- `AuthContext.logout()` is called
- User is redirected to login screen

## 🧭 Navigation Methods

### **Using Expo Router**

```javascript
import { router } from 'expo-router';

// Navigate to a screen
router.push('/screen-name');

// Replace current screen (can't go back)
router.replace('/screen-name');

// Go back
router.back();

// Navigate to tab
router.push('/(tabs)');
```

### **Navigation Examples**

```javascript
// Navigate to register screen
const navigateToRegister = () => {
  router.push('/register');
};

// Navigate to main app after login
const handleLogin = async () => {
  const result = await login(email, password);
  if (result.success) {
    router.replace('/(tabs)');
  }
};

// Navigate to specific tab
const goToWallet = () => {
  router.push('/(tabs)/wallet');
};
```

## 📋 Available Screens

### **Authentication Screens**
1. **Login Screen** (`/`)
   - Email and password input
   - Login button with loading state
   - Link to registration

2. **Register Screen** (`/register`)
   - Complete registration form
   - Form validation
   - Link to login

### **Main App Tabs**
1. **Home Tab** (`/(tabs)/`)
   - Welcome message with user name
   - Wallet balance card
   - Rewards statistics
   - Nearby offers
   - Referral section

2. **Explore Tab** (`/(tabs)/explore`)
   - Search functionality
   - Category filters
   - Restaurant listings
   - Trending offers

3. **Wallet Tab** (`/(tabs)/wallet`)
   - Current balance
   - Quick actions (Add money, Withdraw)
   - Transaction history
   - Payment methods

4. **Profile Tab** (`/(tabs)/profile`)
   - User profile information
   - Account statistics
   - Settings menu
   - Logout functionality

## 🎯 How to Navigate Between Screens

### **From Login to Main App**
```javascript
// In login screen
const handleLogin = async () => {
  const result = await login(email, password);
  if (result.success) {
    // Automatically navigates to main app
  }
};
```

### **From Main App to Login (Logout)**
```javascript
// In profile screen
const handleLogout = () => {
  Alert.alert('Logout', 'Are you sure?', [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Logout', onPress: logout } // Automatically navigates to login
  ]);
};
```

### **Between Tabs**
Tabs are automatically handled by the tab navigator. Users can tap on tab icons to switch between:
- 🏠 Home
- 🔍 Explore  
- 💰 Wallet
- 👤 Profile

### **Adding New Screens**

1. **Create a new screen file:**
```javascript
// app/new-screen.js
import React from 'react';
import { View, Text, SafeAreaView } from 'react-native';

const NewScreen = () => (
  <SafeAreaView className="flex-1 bg-white">
    <View className="flex-1 p-6">
      <Text className="text-2xl font-bold">New Screen</Text>
    </View>
  </SafeAreaView>
);

export default NewScreen;
```

2. **Add to navigation:**
```javascript
// In _layout.tsx
<Stack.Screen name="new-screen" />
```

3. **Navigate to it:**
```javascript
router.push('/new-screen');
```

## 🔧 Authentication Context Usage

### **In Components**
```javascript
import { useAuth } from './context/AuthContext';

const MyComponent = () => {
  const { user, login, logout, isAuthenticated } = useAuth();
  
  return (
    <View>
      {isAuthenticated ? (
        <Text>Welcome, {user.name}!</Text>
      ) : (
        <Text>Please login</Text>
      )}
    </View>
  );
};
```

### **Available Auth Methods**
- `login(email, password)` - Login user
- `register(userData)` - Register new user
- `logout()` - Logout user
- `user` - Current user data
- `isAuthenticated` - Boolean auth state
- `isLoading` - Loading state

## 🎨 Tab Navigation Features

### **Tab Icons**
- Home: 🏠 (Home icon)
- Explore: 🔍 (Search icon)
- Wallet: 💰 (Wallet icon)
- Profile: 👤 (User icon)

### **Tab Styling**
- Active tab: Purple color (#7C3AED)
- Inactive tab: Gray color (#9CA3AF)
- Custom tab bar height and padding
- No headers (handled by individual screens)

## 🚀 Testing the Navigation

1. **Start the app:**
   ```bash
   npm start
   ```

2. **Test the flow:**
   - App starts at login screen
   - Enter any email/password and tap "Login"
   - You'll be redirected to the main app with tabs
   - Navigate between tabs using bottom navigation
   - Go to Profile tab and test logout

3. **Test registration:**
   - Tap "Sign Up" on login screen
   - Fill the registration form
   - Tap "Create Account"
   - You'll be redirected to main app

## 🔄 State Management

The app uses React Context for:
- **Authentication state** (user data, login status)
- **Navigation state** (handled by Expo Router)
- **Component state** (local state with useState)

## 📝 Next Steps

1. **Add API Integration:**
   - Replace mock login/register with real API calls
   - Add token storage with SecureStore
   - Implement refresh token logic

2. **Add More Screens:**
   - Restaurant details screen
   - Order history screen
   - Settings screen
   - Help & support screen

3. **Enhance Navigation:**
   - Add deep linking
   - Add navigation guards
   - Add loading screens

4. **Add Features:**
   - Push notifications
   - Offline support
   - Search functionality
   - Real-time updates

Your navigation system is now complete and ready for development! 🎉
