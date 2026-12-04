import '@/lib/i18n';
import '../global.css';

import { AuthProvider } from '@/providers/AuthProvider';
import { LearnProvider } from '@/providers/LearnProvider';
import { PoolProvider } from '@/providers/PoolProvider';
import { ShopListProvider } from '@/providers/ShopListProvider';
import { TestStripProvider } from '@/providers/TestStripProvider';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import * as NavigationBar from 'expo-navigation-bar';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { KeyboardProvider } from 'react-native-keyboard-controller';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  // useEffect(() => {
  //   if (Platform.OS !== 'android') {
  //     return;
  //   }

  //   void NavigationBar.setVisibilityAsync('hidden');
  //   void NavigationBar.setBehaviorAsync('overlay-swipe');
  // }, []);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    // Tracks the keyboard's real size and position on both platforms, so screens can stay above it.
    <KeyboardProvider>
      <AuthProvider>
        <PoolProvider>
          <TestStripProvider>
            <ShopListProvider>
              <LearnProvider>
                <Stack
                  screenOptions={{
                    headerShown: false,
                  }}
                />
              </LearnProvider>
            </ShopListProvider>
          </TestStripProvider>
        </PoolProvider>
      </AuthProvider>
    </KeyboardProvider>
  );
}
