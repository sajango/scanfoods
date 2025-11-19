import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { hasCompletedOnboarding } from '@/services/onboarding';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const segments = useSegments();
  const [isOnboarded, setIsOnboarded] = useState<boolean | null>(null);
  const [hasNavigated, setHasNavigated] = useState(false);

  useEffect(() => {
    checkOnboarding();
  }, []);

  const checkOnboarding = async () => {
    const completed = await hasCompletedOnboarding();
    setIsOnboarded(completed);
  };

  useEffect(() => {
    if (isOnboarded === null) return; // Still loading

    const inOnboarding = segments[0] === 'onboarding';

    // Prevent navigation loops by only navigating once per state change
    if (!isOnboarded && !inOnboarding && !hasNavigated) {
      // User hasn't completed onboarding, redirect to onboarding
      setHasNavigated(true);
      router.replace('/onboarding/welcome1');
    } else if (isOnboarded && inOnboarding && !hasNavigated) {
      // User has completed onboarding but is in onboarding screens, redirect to tabs
      setHasNavigated(true);
      router.replace('/(tabs)');
    }
  }, [isOnboarded, segments]);

  // Reset hasNavigated when onboarding state changes
  useEffect(() => {
    setHasNavigated(false);
  }, [isOnboarded]);

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        <Stack.Screen
          name="food-result"
          options={{
            presentation: 'card',
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="edit-food"
          options={{
            presentation: 'card',
            headerShown: false,
          }}
        />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
