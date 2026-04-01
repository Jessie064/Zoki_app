/**
 * _layout.tsx
 * ──────────────────────────────────────────────
 * Root layout for the Expo Router app.
 * - headerShown: false  → every screen controls its own nav
 * - StatusBar translucent → gradient screens flow behind the
 *   clock/battery icons for an immersive look
 * - SafeAreaProvider → required so useSafeAreaInsets() and
 *   SafeAreaView return the correct top inset on every screen
 */

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      {/* Transparent status bar — content draws behind the clock/battery */}
      <StatusBar style="light" translucent backgroundColor="transparent" />
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaProvider>
  );
}
