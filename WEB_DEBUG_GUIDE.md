# Web Debugging Guide for React Native App

## 🚀 Enhanced AuthContext with Web Support

Your AuthContext now supports both mobile (SecureStore) and web (localStorage) platforms with comprehensive debugging capabilities.

## 🔧 What's New

### **Cross-Platform Storage**
- **Mobile**: Uses Expo SecureStore for secure token storage
- **Web**: Uses localStorage for debugging and development
- **Automatic Detection**: Platform-specific storage based on `Platform.OS`

### **Debug Features**
- **Console Logging**: Detailed logs for all storage operations
- **Debug Panel**: Visual debug interface in the app
- **Storage Inspection**: Easy access to stored data
- **Data Clearing**: Quick way to reset authentication state

## 🐛 Debugging on Web

### **1. Console Logging**
When you run the app on web, you'll see detailed logs in the browser console:

```javascript
[web] Checking for stored authentication...
[Web Debug] Retrieved auth_token: mock_token_1234567890_abc123
[Web Debug] Retrieved user_data: {"id":"1","email":"user@example.com",...}
[web] Found stored auth data, logging in user
```

### **2. Browser DevTools**
Open browser DevTools (F12) and check:
- **Console Tab**: See all debug logs
- **Application Tab → Local Storage**: View stored data
- **Network Tab**: Monitor API calls (when you add real endpoints)

### **3. Debug Panel**
The app now includes a floating debug panel (🐛 icon):
- **Platform Info**: Shows current platform and auth status
- **User Data**: Displays current user information
- **Debug Storage**: Logs all storage contents to console
- **Clear All Data**: Resets authentication state

## 📱 Testing the Flow

### **Web Testing**
1. **Start web development server:**
   ```bash
   npm run web
   ```

2. **Test Login Flow:**
   - Enter any email/password
   - Click "Login"
   - Check console for storage logs
   - Refresh page - should stay logged in

3. **Test Registration Flow:**
   - Click "Sign Up"
   - Fill form and submit
   - Check console for storage logs
   - Should redirect to main app

4. **Test Logout:**
   - Go to Profile tab
   - Click "Logout"
   - Check console for clearing logs
   - Should redirect to login

### **Mobile Testing**
1. **Start mobile development:**
   ```bash
   npm run android  # or npm run ios
   ```

2. **Same flow as web, but with SecureStore:**
   - Console logs will show `[Mobile]` instead of `[Web Debug]`
   - Data stored securely on device
   - App restart should maintain login state

## 🔍 Debug Commands

### **In Browser Console**
```javascript
// Check localStorage contents
console.log('Auth Token:', localStorage.getItem('auth_token'));
console.log('User Data:', localStorage.getItem('user_data'));

// Clear all data manually
localStorage.removeItem('auth_token');
localStorage.removeItem('user_data');

// Check all localStorage keys
console.log('All keys:', Object.keys(localStorage));
```

### **Using Debug Panel**
1. **Open Debug Panel**: Tap the 🐛 icon in bottom-right
2. **Debug Storage**: Tap to log all storage contents
3. **Clear All Data**: Tap to reset authentication
4. **View Info**: See platform and user details

## 🛠️ Storage Implementation Details

### **Storage Utility Functions**
```javascript
// Automatic platform detection
Storage.setItem('key', 'value')    // SecureStore on mobile, localStorage on web
Storage.getItem('key')             // Retrieves from appropriate storage
Storage.removeItem('key')          // Removes from appropriate storage
```

### **Stored Data Structure**
```javascript
// auth_token: String
"mock_token_1234567890_abc123"

// user_data: JSON String
'{"id":"1","email":"user@example.com","name":"Rajesh Kumar","phone":"+91 98765 43210"}'
```

## 🚀 Adding Real API Integration

### **Replace Mock Data**
In `AuthContext.js`, replace the mock login/register with real API calls:

```javascript
const login = async (email, password) => {
  try {
    setIsLoading(true);
    
    // Real API call
    const response = await fetch('https://your-api.com/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    const data = await response.json();
    
    if (data.success) {
      // Store real token and user data
      await Storage.setItem('auth_token', data.token);
      await Storage.setItem('user_data', JSON.stringify(data.user));
      
      setUser(data.user);
      router.replace('/(tabs)');
      return { success: true };
    } else {
      return { success: false, error: data.message };
    }
  } catch (error) {
    return { success: false, error: error.message };
  } finally {
    setIsLoading(false);
  }
};
```

## 🔧 Troubleshooting

### **Common Issues**

1. **Web not persisting login:**
   - Check browser console for errors
   - Verify localStorage is working
   - Check if cookies are disabled

2. **Mobile not persisting login:**
   - Check device logs for SecureStore errors
   - Verify app permissions
   - Test on different devices

3. **Debug panel not showing:**
   - Make sure you're on the Home tab
   - Check if component is imported correctly
   - Look for the 🐛 icon in bottom-right

### **Debug Steps**
1. **Check Console Logs**: Look for `[web]` or `[Mobile]` prefixed logs
2. **Use Debug Panel**: Tap 🐛 icon and use debug functions
3. **Inspect Storage**: Check localStorage (web) or use debug functions (mobile)
4. **Clear and Retry**: Use "Clear All Data" to reset state

## 📊 Monitoring Storage

### **Web Monitoring**
```javascript
// Add to browser console for real-time monitoring
setInterval(() => {
  console.log('Current auth state:', {
    token: localStorage.getItem('auth_token'),
    user: localStorage.getItem('user_data')
  });
}, 5000);
```

### **Mobile Monitoring**
Use the debug panel or add console logs in your components:

```javascript
const { user, isAuthenticated } = useAuth();
console.log('Current auth state:', { user, isAuthenticated });
```

## 🎯 Next Steps

1. **Add Real API**: Replace mock data with actual backend calls
2. **Add Token Refresh**: Implement automatic token refresh logic
3. **Add Error Handling**: Improve error messages and retry logic
4. **Add Offline Support**: Handle network connectivity issues
5. **Add Biometric Auth**: Implement fingerprint/face ID on mobile

Your app now has comprehensive debugging support for both web and mobile platforms! 🎉
