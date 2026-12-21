import { Stack } from 'expo-router';

import AuthWatcher from '@/components/AuthWatcher';
import { CartProvider } from '@/context/CartContext';

export default function RootLayout() {
  return (
    <CartProvider>
      <AuthWatcher />
      <Stack
        screenOptions={{
          headerTintColor: '#14532d',
          headerStyle: { backgroundColor: '#f4f7f2' },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="category/[id]" options={{ title: 'Category' }} />
        <Stack.Screen name="cart" options={{ title: 'Cart' }} />
        <Stack.Screen name="signup" options={{ title: 'Account' }} />
        <Stack.Screen name="profile" options={{ title: 'Profile' }} />
      </Stack>
    </CartProvider>
  );
}
