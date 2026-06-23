import { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { gradients } from "@/theme/gradients";
import { useSettingsStore } from "@/store/useSettingsStore";

interface HeaderProps {
  title: string;
  subtitle?: string;
  /** Optional back button (used on the pushed Story screen). */
  onBack?: () => void;
  /** Show the quick dark-mode toggle on the right. */
  showThemeToggle?: boolean;
  /** Optional custom slot rendered on the far right. */
  rightSlot?: ReactNode;
  /** Small glassy pill rendered under the title (e.g. a count). */
  badge?: string;
}

/**
 * Gradient top navigation bar. Rounds off at the bottom and floats above the
 * screen content. Includes a greeting/subtitle and a quick theme toggle.
 */
export function Header({
  title,
  subtitle,
  onBack,
  showThemeToggle,
  rightSlot,
  badge,
}: HeaderProps) {
  const insets = useSafeAreaInsets();
  const darkMode = useSettingsStore((s) => s.darkMode);
  const toggleDarkMode = useSettingsStore((s) => s.toggleDarkMode);

  return (
    <LinearGradient
      colors={darkMode ? gradients.night : gradients.brand}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        paddingTop: insets.top + 12,
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
      }}
      className="px-5 pb-5 shadow-lg"
    >
      <View className="flex-row items-center justify-between">
        <View className="flex-1 flex-row items-center">
          {onBack ? (
            <Pressable
              onPress={onBack}
              hitSlop={10}
              className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-white/20"
            >
              <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
            </Pressable>
          ) : null}

          <View className="flex-1">
            {subtitle ? (
              <Text className="text-xs font-medium uppercase tracking-wider text-white/70">
                {subtitle}
              </Text>
            ) : null}
            <Text
              numberOfLines={1}
              className="text-2xl font-extrabold text-white"
            >
              {title}
            </Text>
            {badge ? (
              <View className="mt-2 self-start rounded-full bg-white/20 px-3 py-1">
                <Text className="text-xs font-semibold text-white">{badge}</Text>
              </View>
            ) : null}
          </View>
        </View>

        {rightSlot ??
          (showThemeToggle ? (
            <Pressable
              onPress={toggleDarkMode}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Toggle dark mode"
              className="h-11 w-11 items-center justify-center rounded-full bg-white/20 active:bg-white/30"
            >
              <Ionicons
                name={darkMode ? "sunny" : "moon"}
                size={22}
                color="#FFFFFF"
              />
            </Pressable>
          ) : null)}
      </View>
    </LinearGradient>
  );
}
