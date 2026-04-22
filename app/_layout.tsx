import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from '../context/AppContext';
import { logger } from '../utils/logger';

export default function RootLayout() {
  useEffect(() => {
    logger.log('NAVIGATION_LOADED');
  }, []);

  return (
    <SafeAreaProvider>
      <AppProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: '#020617' },
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen name="index" options={{ animation: 'none' }} />
          <Stack.Screen name="login" />
          <Stack.Screen name="register" />
          <Stack.Screen name="parentDashboard" />
          <Stack.Screen name="childDevice" />
          <Stack.Screen name="pairing" />
          <Stack.Screen name="alerts" />
          <Stack.Screen name="settings" />
        </Stack>
      </AppProvider>
    </SafeAreaProvider>
  );
}
