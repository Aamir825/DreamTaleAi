import "../global.css";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { useAppTheme } from "@/hooks/useAppTheme";

/**
 * Root layout: global styles, theme sync, safe-area provider, and the
 * top-level stack. All headers are custom gradient <Header /> components.
 */
export default function RootLayout() {
  const { isDark, colors } = useAppTheme();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
            animation: "slide_from_right",
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="story" />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
