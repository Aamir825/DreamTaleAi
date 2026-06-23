import { Tabs } from "expo-router";

import { CustomTabBar } from "@/components";

// "Create" (index) is the first route, so the app opens on it. The tab bar
// itself renders Library · Create · Settings (Create centered) — see CustomTabBar.
export const unstable_settings = {
  initialRouteName: "index",
};

/**
 * Bottom tabs. Default headers are hidden — each screen renders its own
 * gradient <Header />. The tab bar is fully custom (raised center).
 */
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen name="index" options={{ title: "Create" }} />
      <Tabs.Screen name="saved" options={{ title: "Library" }} />
      <Tabs.Screen name="settings" options={{ title: "Settings" }} />
    </Tabs>
  );
}
