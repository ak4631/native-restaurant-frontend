# React Native Project Setup Guide

This project has been properly configured for JavaScript component development with React Native and Expo Router.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Run on specific platforms:**
   ```bash
   npm run android  # For Android
   npm run ios      # For iOS
   npm run web      # For Web
   ```

## 📁 Project Structure

```
learnapp/
├── app/
│   ├── components/          # Reusable React Native components
│   │   ├── Button.js       # Custom button component
│   │   ├── Input.js        # Custom input component
│   │   └── Card.js         # Custom card component
│   ├── screens/            # Screen components
│   │   ├── Login.js        # Login screen
│   │   └── Dashboard.js    # Dashboard screen
│   ├── index.js            # Main entry point
│   ├── register.js         # Registration screen
│   └── _layout.tsx         # App layout configuration
├── assets/                 # Images and static assets
└── Configuration files...
```

## 🛠️ Configuration Changes Made

### 1. TypeScript Configuration (`tsconfig.json`)
- Disabled strict mode for JavaScript files
- Enabled `allowJs` and disabled `checkJs`
- Added support for `.jsx` files

### 2. Tailwind Configuration (`tailwind.config.js`)
- Updated content paths to include all JavaScript files
- Added support for `.js` and `.jsx` file patterns

### 3. Babel Configuration (`babel.config.js`)
- Configured for NativeWind with JavaScript support
- Added proper plugin structure

### 4. Components
- **Button.js**: React Native TouchableOpacity with NativeWind styling
- **Input.js**: React Native TextInput with proper props
- **Card.js**: React Native View with card styling

## 🎨 Styling with NativeWind

This project uses NativeWind for styling, which allows you to use Tailwind CSS classes in React Native:

```jsx
import { View, Text } from 'react-native';

const MyComponent = () => (
  <View className="flex-1 bg-white p-4">
    <Text className="text-xl font-bold text-gray-800">
      Hello World!
    </Text>
  </View>
);
```

## 📱 Available Screens

1. **Login Screen** (`app/index.js`)
   - Email and password input
   - Login button
   - Sign up link

2. **Register Screen** (`app/register.js`)
   - Full registration form
   - All required fields
   - Terms and conditions

3. **Dashboard Screen** (`app/screens/Dashboard.js`)
   - Stats cards
   - Recent activity
   - Quick actions

## 🔧 Development Tips

### Creating New Components
```jsx
import React from 'react';
import { View, Text } from 'react-native';

export const MyComponent = ({ title, children }) => (
  <View className="bg-white p-4 rounded-lg shadow-md">
    <Text className="text-lg font-bold mb-2">{title}</Text>
    {children}
  </View>
);
```

### Creating New Screens
```jsx
import React from 'react';
import { View, Text, SafeAreaView, StatusBar } from 'react-native';

const MyScreen = () => (
  <SafeAreaView className="flex-1 bg-white">
    <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
    <View className="flex-1 p-6">
      <Text className="text-2xl font-bold">My Screen</Text>
    </View>
  </SafeAreaView>
);

export default MyScreen;
```

### Navigation
The app uses Expo Router for navigation. To add new screens:
1. Create a new `.js` file in the `app/` directory
2. Add the screen to `app/_layout.tsx` if needed
3. Use `router.push('/screen-name')` for navigation

## 🎯 Next Steps

1. **Add Authentication**: Implement proper login/register logic
2. **Add State Management**: Consider using Context API or Redux
3. **Add API Integration**: Connect to your backend services
4. **Add More Screens**: Create additional screens for your app
5. **Add Navigation**: Implement proper navigation between screens

## 📚 Resources

- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
- [NativeWind Documentation](https://www.nativewind.dev/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🐛 Troubleshooting

### Common Issues:

1. **Metro bundler issues**: Clear cache with `npx expo start --clear`
2. **NativeWind not working**: Ensure `global.css` is imported in `_layout.tsx`
3. **TypeScript errors**: Check `tsconfig.json` configuration
4. **Styling not applied**: Verify Tailwind content paths in `tailwind.config.js`

### Getting Help:
- Check the Expo documentation
- Review the NativeWind setup guide
- Ensure all dependencies are properly installed
