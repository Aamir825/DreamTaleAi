import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { gradients } from "@/theme/gradients";

type IoniconName = keyof typeof Ionicons.glyphMap;

const TAB_META: Record<string, { label: string; icon: IoniconName }> = {
  index: { label: "Create", icon: "color-wand" },
  saved: { label: "Library", icon: "library" },
  settings: { label: "Settings", icon: "settings-sharp" },
};

// Display order in the bar (Create is centered) — independent of the order
// the routes are declared in the layout.
const DISPLAY_ORDER = ["saved", "index", "settings"];

/**
 * Premium floating tab bar.
 * - All icons sit on the SAME line (no lifted icons).
 * - The bar background bulges up in the middle as a connected rounded curve
 *   (a same-colored dome that overlaps the bar's top edge).
 * - The active tab shows a fully-rounded gradient circle behind its icon.
 */
export function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  const press = (routeName: string, routeKey: string, focused: boolean) => {
    const event = navigation.emit({
      type: "tabPress",
      target: routeKey,
      canPreventDefault: true,
    });
    if (!focused && !event.defaultPrevented) navigation.navigate(routeName);
  };

  return (
    <View
      style={{ paddingBottom: insets.bottom + 10 }}
      className="absolute inset-x-0 bottom-0 items-center px-6"
    >
      <View className="w-full">
        {/* Raised rounded background bump in the middle (connected to the bar) */}
        <View
          pointerEvents="none"
          style={{
            marginLeft: -34,
            shadowColor: "#0A3D2E",
            shadowOpacity: 0.1,
            shadowRadius: 6,
            shadowOffset: { width: 0, height: -3 },
            elevation: 4,
          }}
          className="absolute -top-5 left-1/2 h-[68px] w-[68px] rounded-full bg-white dark:bg-slate-900"
        />

        {/* The bar — paints over the lower half of the bump so it merges */}
        <View
          className="flex-row items-center justify-around rounded-full bg-white px-4 py-3.5 dark:bg-slate-900"
          style={{
            shadowColor: "#0A3D2E",
            shadowOpacity: 0.28,
            shadowRadius: 18,
            shadowOffset: { width: 0, height: 10 },
            elevation: 14,
          }}
        >
          {DISPLAY_ORDER.map((name) => {
            const index = state.routes.findIndex((r) => r.name === name);
            const route = state.routes[index];
            const meta = TAB_META[name];
            if (!route || !meta) return null;

            const focused = state.index === index;
            const onPress = () => press(route.name, route.key, focused);

            return (
              <Pressable
                key={route.key}
                onPress={onPress}
                accessibilityRole="button"
                accessibilityLabel={meta.label}
                className="items-center justify-center"
              >
                {focused ? (
                  <View className="h-12 w-12 overflow-hidden rounded-full">
                    <LinearGradient
                      colors={gradients.brand}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={{
                        flex: 1,
                        borderRadius: 24,
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Ionicons name={meta.icon} size={22} color="#FFFFFF" />
                    </LinearGradient>
                  </View>
                ) : (
                  <View className="h-12 w-12 items-center justify-center">
                    <Ionicons name={meta.icon} size={24} color="#94A3B8" />
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}
