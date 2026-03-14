import React from 'react';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          headerShown: false,
          animationEnabled: true,
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="booking" />
        <Stack.Screen name="contact" />
        <Stack.Screen name="admin-login" />
        <Stack.Screen name="admin-dashboard" />
      </Stack>
      <StatusBar style="auto" />
    </GestureHandlerRootView>
  );
}
